import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    // Validar que el usuario no exista ya
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "El usuario ya existe" }, { status: 400 });
    }

    // Hashear la contraseña
    const hashedPassword = await hash(password, 12);

    // Crear el usuario
    const user = await prisma.user.create({
      data: {
        email,
        name: name || "",
        hashedPassword,
      },
    });

    return NextResponse.json({ message: "Usuario registrado", user });
  } catch (error) {
    console.error("Error en el registro:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
