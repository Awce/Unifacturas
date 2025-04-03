import { NextAuthOptions, SessionStrategy } from 'next-auth';
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { admin } from "./lib/firebase/admin";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string;
    }
  }
  interface User {
    id: string;
    email: string;
    name?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        firebaseToken: { label: "Firebase Token", type: "text" }
      },
      async authorize(credentials) {
        console.log('Starting authorization process');
        if (!credentials) {
            console.error("Authentication failed: credentials are missing");
            return null;
        }

        try {
            console.log('Credentials received:', {
                email: credentials.email,
                hasPassword: !!credentials.password,
                hasFirebaseToken: !!credentials.firebaseToken
            });

            // Si el usuario inicia sesión con Firebase Token
            if (credentials.firebaseToken) {
                console.log('Attempting Firebase token authentication');
                const decodedToken = await admin.auth().verifyIdToken(credentials.firebaseToken);
                const { uid, email, name } = decodedToken;

                if (!email) {
                    console.error(`Authentication failed: no email found in Firebase token`);
                    return null;
                }

                let user = await prisma.user.findUnique({ where: { firebaseId: uid } });
                console.log('Firebase user found:', !!user);

                // Si el usuario no existe, lo creamos en la base de datos
                if (!user) {
                    console.log('Creating new user from Firebase token');
                    user = await prisma.user.create({
                        data: {
                            firebaseId: uid,
                            email,
                            name: name ?? "",
                            hashedPassword: "",
                        },
                    });
                }

                return {
                    id: user.id,
                    email: user.email,
                    name: user.name ?? "",
                };
            }

            // Si el usuario inicia sesión con email y contraseña
            if (credentials.email && credentials.password) {
                console.log('Attempting email/password authentication');
                const user = await prisma.user.findUnique({ 
                    where: { email: credentials.email },
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        hashedPassword: true
                    }
                });

                console.log('User found:', !!user);

                if (!user) {
                    console.error(`Authentication failed: no user found for email ${credentials.email}`);
                    return null;
                }

                if (!user.hashedPassword) {
                    console.error(`Authentication failed: user ${credentials.email} has no password set`);
                    return null;
                }

                const isValid = await compare(credentials.password, user.hashedPassword);
                console.log('Password validation result:', isValid);

                if (!isValid) {
                    console.error(`Authentication failed: invalid password for user ${credentials.email}`);
                    return null;
                }

                return {
                    id: user.id,
                    email: user.email,
                    name: user.name ?? "",
                };
            }

            console.log('No valid authentication method found');
            return null;
        } catch (error) {
            console.error("Authentication error:", error);
            return null;
        }
      }
    })
  ],
  session: {
    strategy: "jwt" as SessionStrategy,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET,
};
