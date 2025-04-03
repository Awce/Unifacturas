// app/api/auth/recover/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { randomBytes } from 'crypto';
import { hash } from 'bcryptjs';
// En producción, configura un servicio de envío de emails (como nodemailer)
const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Buscar al usuario por email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Para no dar pistas, se responde igual aunque no exista el usuario
      return NextResponse.json(
        { message: "Si el correo existe, se envió un enlace de recuperación." },
        { status: 200 }
      );
    }

    // Generar token y almacenarlo (puedes optar por guardar el token en una tabla separada)
    const token = randomBytes(32).toString('hex');
    const hashedToken = await hash(token, 12);

    // Asumamos que tienes una tabla passwordResetToken con los campos: token, userId y expires.
    await prisma.passwordResetToken.create({
      data: {
        token: hashedToken,
        userId: user.id,
        expires: new Date(Date.now() + 3600000) // Token válido por 1 hora
      }
    });

    // Construir el enlace de restablecimiento
    const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}&id=${user.id}`;
    console.log("Reset link:", resetLink);
    
    // Aquí debes enviar el correo utilizando un servicio como nodemailer, SendGrid, etc.
    // Ejemplo con nodemailer:
    // await sendResetEmail(user.email, resetLink);

    return NextResponse.json(
      { message: "Si el correo existe, se envió un enlace de recuperación." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en la recuperación de contraseña:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
