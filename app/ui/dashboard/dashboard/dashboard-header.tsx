"use client";


import {
  PlusIcon
} from "@heroicons/react/24/outline";


export default function ProductsHeader() {
  return (
    <div className="w-full">
      {/* Fila superior: Título a la izquierda, botones a la derecha */}
      <div className="flex items-center justify-between">
        {/* Título */}
        <div >
          <h1 className="text-2xl font-bold sm:truncate sm:text-3xl sm:tracking-tight text-black">Mi Resumen</h1>
        </div>
        
        
        {/* Botones a la derecha */}
        <div className="flex items-center space-x-2">
          {/* Botón Create */}
          <button className="inline-flex rounded-md space-x-1 bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            <PlusIcon className="h-5 w-5" />
            Crear comprobante
          </button>
 
          </div>
        </div>
      </div>
   
  );
}
