"use client";

import React from "react";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  TagIcon,
  PencilSquareIcon,
  UserPlusIcon,
  UserIcon,
  PrinterIcon,
} from "@heroicons/react/24/outline";

export default function PosContent() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sección Izquierda: Búsqueda y Acciones */}
      <aside className="w-full max-w-sm border-r border-gray-200 bg-white p-4 lg:w-1/3">
        {/* Campo de Búsqueda */}
        <div className="mb-4">
          <label
            htmlFor="search"
            className="mb-1 block text-sm font-medium text-indigo-600"
          >
            Buscar productos
          </label>
          <div className="relative">
            <input
              type="text"
              id="search"
              placeholder="Buscar por nombre, SKU o código de barras"
              className="w-full rounded-md border border-gray-300 py-2 pl-8 pr-3 text-sm focus:border-indigo-500 focus:outline-none"
            />
            <MagnifyingGlassIcon
              className="absolute left-2 top-2 h-4 w-4 text-gray-400"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="grid grid-cols-2 gap-4">
          {/* Crear producto */}
          <button className="flex flex-col items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-4 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
            <PlusIcon className="mb-2 h-6 w-6 text-indigo-400" />
            Crear producto
          </button>

          {/* Añadir descuento */}
          <button className="flex flex-col items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-4 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
            <TagIcon className="mb-2 h-6 w-6 text-indigo-400" />
            Añadir descuento
          </button>

          {/* Entrada manual */}
          <button className="flex flex-col items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-4 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
            <PencilSquareIcon className="mb-2 h-6 w-6 text-indigo-400" />
            Entrada manual
          </button>

          {/* Añadir cliente */}
          <button className="flex flex-col items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-4 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
            <UserPlusIcon className="mb-2 h-6 w-6 text-indigo-400" />
            Añadir cliente
          </button>

          {/* Añadir vendedor */}
          <button className="flex flex-col items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-4 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
            <UserIcon className="mb-2 h-6 w-6 text-indigo-400" />
            Añadir vendedor
          </button>
          {/* Agrega más botones si es necesario */}
        </div>

        {/* Impresora de Tickets (ejemplo de configuración) */}
        <div className="mt-4 flex items-center justify-between rounded-md border border-gray-200 p-4">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-indigo-600">
              Impresora de Tickets
            </span>
            <span className="text-xs text-gray-500">Sin configurar</span>
          </div>
          <button className="flex items-center space-x-1 text-sm font-medium text-indigo-600 hover:text-indigo-800">
            <PrinterIcon className="h-5 w-5" />
            <span>Configurar</span>
          </button>
        </div>
      </aside>

      {/* Sección Derecha: Detalle de la Venta */}
      <main className="flex-1 p-4">
        {/* Encabezado */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-indigo-600">Nueva Venta</h1>
            <p className="text-sm text-gray-500">Venta</p>
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="flex h-[calc(100vh-8rem)] flex-col justify-center rounded-md border border-dashed border-gray-300 bg-white p-6 text-center">
          <h2 className="mb-2 text-xl font-semibold text-gray-700">
            Tu carrito está vacío
          </h2>
          <p className="mb-4 text-sm text-gray-500">
            Agrega productos a tus tickets o <br /> ¡escanea tus productos!
          </p>
          <div className="mx-auto mb-4 w-full max-w-sm">
            <label
              htmlFor="scan"
              className="mb-1 block text-sm font-medium text-indigo-600"
            >
              Escanear o buscar
            </label>
            <div className="relative">
              <input
                type="text"
                id="scan"
                placeholder="Escanea tus productos"
                className="w-full rounded-md border border-gray-300 py-2 pl-8 pr-3 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <MagnifyingGlassIcon
                className="absolute left-2 top-2 h-4 w-4 text-gray-400"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Botón Cobrar */}
        <div className="mt-4">
          <button className="w-full rounded-md bg-indigo-500 py-3 text-center text-lg font-semibold text-white hover:bg-indigo-600">
            Cobrar $0.00
          </button>
        </div>
      </main>
    </div>
  );
}

