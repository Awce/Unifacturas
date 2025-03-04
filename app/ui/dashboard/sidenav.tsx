import Link from "next/link";
import Image from "next/image";
import { PowerIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import NavLinks from "@/app/ui/dashboard/nav-links";
import TeamLinks from "@/app/ui/dashboard/team-links"; // Ejemplo opcional para la sección "Tus equipos"

export default function SideNav() {
  return (
    <div className="flex h-screen w-64 flex-col bg-gray-800 text-white">
      {/* Logo / Marca */}
      <div className="flex items-center h-16 px-4">
        <Link href="/" className="flex items-center gap-2">
        <Image
          alt="Product screenshot"
          src="/logow.svg"
          width={32}
          height={42}
          className="max-w-none sm:w-[12rem]"
        />
        </Link>
      </div>

      {/* Navegación principal */}
      <nav className="mt-4 flex-1 px-2 space-y-1">
        <NavLinks />
      </nav>

      {/* Sección "Tus empresas" */}
      <div className="mt-4 px-2">
        <h3 className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Tus Empresas
        </h3>
        <TeamLinks />
      </div>

      {/* Separador opcional */}
      <div className="my-4 border-t border-gray-700" />

      {/* Link de Configuración (opcional) */}
      <div className="px-2 mb-4">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <Cog6ToothIcon className="h-5 w-5" />
          <span>Configuración</span>
        </Link>
      </div>

      {/* Botón de Cerrar sesión */}
      <form className="px-2 mb-4">
        <button
          type="button"
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <PowerIcon className="h-5 w-5" />
          <span>Cerrar sesión</span>
        </button>
      </form>
    </div>
  );
}
