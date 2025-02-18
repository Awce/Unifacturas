"use client";

import { useState } from "react";
import { Magic } from "magic-sdk";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Logo from "../../components/Logo";

export default function MagicLogin() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const magic = new Magic(process.env.NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY!);
      const didToken = await magic.auth.loginWithEmailOTP({ email });

      const res = await signIn("credentials", {
        redirect: false,
        email,
        didToken,
      });

      if (res?.ok) router.push("/dashboard");
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-6 p-6 shadow-md rounded-lg">
        <div className="items-center justify-items-center">
          <Logo />
        </div>
        <h2 className="text-center text-2xl font-bold">
          Inicia sesión o crea una cuenta
        </h2>
        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-md  px-4 py-2 text-white bg-slate-900"
        >
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            version="1.1"
            x="0px"
            y="0px"
            viewBox="0 0 48 48"
            enableBackground="new 0 0 48 48"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFC107"
              d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12
	c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24
	c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
            <path
              fill="#FF3D00"
              d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657
	C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            ></path>
            <path
              fill="#4CAF50"
              d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36
	c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            ></path>
            <path
              fill="#1976D2"
              d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571
	c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
          </svg>
          Inicia con Google
        </button>
        <div className="mt-6 flex items-center justify-center">
          <div className="border-t border-gray-300 w-full" />
          <span className="mx-4 text-sm">o</span>
          <div className="border-t border-gray-300 w-full" />
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <div className="items-center justify-items-center py-4">
              <p className=" text-center">
                Inicia sesión solo con tu correo, usa un link mágico para
                ingresar sin contraseña.
              </p>
            </div>

            <label htmlFor="email" className="block text-sm font-medium ">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              placeholder="tuemail@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border-gray-800 bg-white p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-indigo-600 p-2 text-white font-semibold hover:bg-indigo-500 disabled:bg-gray-400"
          >
            {loading ? "Iniciar sesión..." : "Solicitar link mágico"}
          </button>
        </form>
      </div>
    </div>
  );
}
