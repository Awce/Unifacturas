
import {
  DocumentArrowUpIcon,
  DocumentArrowDownIcon,
  PrinterIcon,
} from "@heroicons/react/24/outline";


export default function CashHeader() {
  return (
    <div className="w-full">
      {/* Fila superior: Título a la izquierda, botones a la derecha */}
      <div className="flex items-center justify-between">
        {/* Título */}
        <div >
          <h1 className="text-2xl font-bold sm:truncate sm:text-3xl sm:tracking-tight text-black">Caja</h1>
          <p className="mt-2 flex items-center text-sm text-gray-700">Registra ingresos y egresos en efectivo de tu caja chica</p>
        </div>
        
        {/* Botones a la derecha */}
        <div className="flex items-center space-x-2">
          {/* Botón ingresar */}
          <button className="inline-flex items-center space-x-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <DocumentArrowUpIcon className="h-5 w-5" />
            <span>Ingresar efectivo</span>
          </button>

          {/* Botón retirar */}
          <button className="inline-flex items-center space-x-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            < DocumentArrowDownIcon className="h-5 w-5" />
            <span>Retirar efectivo</span>
          </button>

           {/* Botón corte */}
          <button className="inline-flex items-center space-x-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <PrinterIcon className="h-5 w-5" />
            <span>Hacer corte</span>
          </button>
        </div>
      </div>  
    </div>
  );
}