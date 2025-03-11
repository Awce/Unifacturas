"use client"; 

import React from "react";

export default function InvoiceDetails() {
  return (
    <div className="min-h-screen p-6">
      {/* Encabezado */}
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-indigo-600">Venta #1</h1>

        <div className="flex space-x-2">
          {/* Botón "Más Acciones" con menú desplegable (ejemplo estático) */}
          <div className="relative inline-block text-left">
            <button className="flex items-center space-x-2 rounded-md bg-indigo-100 px-3 py-2 text-indigo-700 hover:bg-indigo-200">
              <span>Más Acciones</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11l3.71-3.77a.75.75 0 111.08 1.04l-4.25 4.33a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            {/* Menú desplegable (opcional, ocultar/mostrar con estado) */}
            <div className="absolute right-0 mt-2 w-44 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
              <div className="py-1">
                <button className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50">
                  Enviar Venta por WhatsApp
                </button>
                <button className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50">
                  Devolver Venta
                </button>
                <button className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50">
                  Imprimir Ticket de Regalo
                </button>
                <button className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50 text-red-500">
                  Eliminar Venta
                </button>
              </div>
            </div>
          </div>

          <button className="rounded-md bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600">
            Imprimir Ticket
          </button>
          <button className="rounded-md bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600">
            Descargar PDF
          </button>
          <button className="rounded-md bg-green-500 px-4 py-2 text-white hover:bg-green-600">
            Facturar Venta
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex flex-col gap-6 lg:flex-row">
        {/* Columna izquierda */}
        <section className="w-full rounded-md bg-white p-4 shadow lg:w-2/3">
          {/* Estados de la venta */}
          <div className="mb-4 flex items-center space-x-2">
            <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-600">
              Entregado
            </span>
            <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-600">
              Pagada
            </span>
          </div>

          {/* Lista de productos */}
          <div className="mb-4 space-y-2">
            <div className="flex justify-between border-b pb-2">
              <span>Zapato</span>
              <span>$180.00</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span>Jean Recto</span>
              <span>$170.00</span>
            </div>
          </div>

          {/* Totales */}
          <div className="flex justify-end space-x-4">
            <div className="text-right">
              <p>Subtotal: $350.00</p>
              <p className="font-semibold">Total: $710.00</p>
            </div>
          </div>

          {/* Historial */}
          <div className="mt-6">
            <h2 className="mb-2 text-lg font-semibold text-indigo-600">
              Historial
            </h2>
            <textarea
              className="w-full rounded-md border p-2"
              placeholder="Añadir un comentario"
              rows={3}
            />
            <button className="mt-2 rounded-md bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600">
              Guardar
            </button>
          </div>
        </section>

        {/* Columna derecha */}
        <aside className="flex w-full flex-col gap-4 lg:w-1/3">
          <div className="rounded-md bg-white p-4 shadow">
            <h3 className="mb-1 text-sm font-bold text-indigo-600">Estado</h3>
            <p className="text-sm">Pagada</p>
          </div>

          <div className="rounded-md bg-white p-4 shadow">
            <h3 className="mb-1 text-sm font-bold text-indigo-600">Factura</h3>
            <p className="cursor-pointer text-sm text-indigo-500 underline">
              Ver detalles
            </p>
          </div>

          <div className="rounded-md bg-white p-4 shadow">
            <h3 className="mb-1 text-sm font-bold text-indigo-600">Fecha</h3>
            <p className="text-sm">10/03/2025</p>
          </div>

          <div className="rounded-md bg-white p-4 shadow">
            <h3 className="mb-1 text-sm font-bold text-indigo-600">Canal</h3>
            <p className="text-sm">Punto de Venta</p>
          </div>

          <div className="rounded-md bg-white p-4 shadow">
            <h3 className="mb-1 text-sm font-bold text-indigo-600">Caja</h3>
            <p className="text-sm">Caja Principal</p>
          </div>

          <div className="rounded-md bg-white p-4 shadow">
            <h3 className="mb-1 text-sm font-bold text-indigo-600">Receptor</h3>
            <p className="text-sm">Raul Neo Hernandez Rosas</p>
          </div>
        </aside>
      </main>
    </div>
  );
}
