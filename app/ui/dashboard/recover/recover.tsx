'use client';

import { useState } from 'react';
import Logo from "@/app/components/Logo";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Link from "next/link";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePasswordRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/recover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Error en la recuperación de contraseña. Intenta de nuevo.");
      } else {
        toast.success("Si el correo existe, se envió un enlace de recuperación.");
      }
    } catch (error) {
      console.error("Error en la recuperación de contraseña", error);
      toast.error("Error en la recuperación de contraseña. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-6 p-6 shadow-md rounded-lg">
        <div className="items-center justify-items-center">
          <Logo/>
        </div>
        <h2 className="text-center text-2xl font-bold">Recuperar Contraseña</h2>
        <form onSubmit={handlePasswordRecovery} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              placeholder="tuemail@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:outline-indigo-600"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-indigo-600 p-2 text-white font-semibold hover:bg-indigo-500 disabled:bg-gray-400"
          >
            {loading ? "Enviando..." : "Recuperar contraseña"}
          </button>
        </form>
        <p className="mt-10 text-center text-sm text-gray-500">
          ¿Ya tienes una cuenta?{' '}
          <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
            Inicia sesión
          </Link>
        </p>
        <ToastContainer />
      </div>
    </div>
  );
}
