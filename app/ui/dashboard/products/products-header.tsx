"use client";

import { useState, useRef, useEffect } from "react";
import {
  EllipsisVerticalIcon,
  BarsArrowUpIcon,
  PlusIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  QrCodeIcon
} from "@heroicons/react/24/outline";
import { RiFileExcel2Line } from "react-icons/ri";

export default function ProductsHeader() {
  // Estado para el dropdown (menú de tres puntos)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cierra el dropdown al hacer clic fuera de él
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Pestañas
  const tabs = ["Todos", "Catálogo de Productos", "Inventario", "Almacenes"];
  const [activeTab, setActiveTab] = useState("Todos");

  return (
    <div className="w-full">
      {/* Fila superior: Título a la izquierda, botones a la derecha */}
      <div className="flex items-center justify-between">
        {/* Título */}
        <div >
          <h1 className="text-2xl font-bold sm:truncate sm:text-3xl sm:tracking-tight text-black">Productos</h1>
          <p className="mt-2 flex items-center text-sm text-gray-700">Crea, edita y administra productos de venta, gestiona toda su información.</p>
        </div>
        
        {/* Botones a la derecha */}
        <div className="flex items-center space-x-2">
          {/* Botón Sort */}
          <button className="inline-flex items-center space-x-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <BarsArrowUpIcon className="h-5 w-5" />
            <span>Ordenar</span>
          </button>

              {/* Botón Sort */}
          <button className="inline-flex items-center space-x-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <QrCodeIcon className="h-5 w-5" />
            <span>Crear etiquetas</span>
          </button>

          {/* Botón Create */}
          <button className="inline-flex rounded-md space-x-1 bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            <PlusIcon className="h-5 w-5" />
            Crear producto
          </button>

          {/* Menú de tres puntos */}
          <div className="flex" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="p-2 text-gray-500 hover:text-gray-700"
            >
              <EllipsisVerticalIcon className="h-5 w-5" />
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-4 w-36 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <button className="inline-flex w-full gap-x-4 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
                  <ArrowDownTrayIcon className="h-5 w-5" />
                  Importar a Excel
                </button>
                <button className="inline-flex w-full gap-x-4 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
                 <ArrowUpTrayIcon className="h-5 w-5" />
                 Exportar a Excel
                </button>
                <button className="inline-flex w-full gap-x-4 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
                <RiFileExcel2Line className="h-5 w-5"/>
                  Descarga la plantilla
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fila inferior: Tabs a lo ancho */}
      <div className="mt-2 py-2 border-b border-gray-200">
        <ul className="flex space-x-4">
          {tabs.map((tab) => (
            <li
              key={tab}
              className={`cursor-pointer pb-2 text-sm font-medium ${
                activeTab === tab
                  ? "border-b-2 border-indigo-500 text-indigo-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}