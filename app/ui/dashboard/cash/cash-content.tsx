"use client";

import React from "react";

export default function CashContent() {
  return (
    <div className="p-4">
      {/* Contenido principal */}
      <main className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Sección de métodos de pago (tabla) */}
        <section className="col-span-2 rounded-md bg-white p-4 shadow">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 text-left text-sm font-semibold text-gray-600">
                  Método de Pago
                </th>
                <th className="py-2 text-right text-sm font-semibold text-gray-600">
                  Total Esperado
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 text-sm text-gray-700">Efectivo</td>
                <td className="py-2 text-right text-sm text-gray-700">$200.00</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 text-sm text-gray-700">Tarjeta de Crédito</td>
                <td className="py-2 text-right text-sm text-gray-700">$0.00</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 text-sm text-gray-700">Tarjeta de Débito</td>
                <td className="py-2 text-right text-sm text-gray-700">$0.00</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 text-sm text-gray-700">Transferencia</td>
                <td className="py-2 text-right text-sm text-gray-700">$0.00</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold text-gray-800">Total</td>
                <td className="py-2 text-right font-semibold text-gray-800">
                  $200.00
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Sección de efectivo disponible */}
        <aside className="rounded-md bg-white p-4 shadow">
          <h2 className="mb-1 text-sm font-semibold text-indigo-600">Efectivo</h2>
          <p className="text-sm text-gray-500">Al inicio</p>
          <p className="mt-2 text-2xl font-bold text-gray-800">$0.00</p>
        </aside>
      </main>
    </div>
  );
}
