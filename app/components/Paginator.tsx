"use client";

interface PaginatorProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Paginator({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: PaginatorProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  };

  // Función para mostrar los números de página con "..."
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      pages.push(1, 2, 3, "...", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
    }
    return pages;
  };

  return (
    <div className="flex items-center text-sm justify-between mt-4 p-4">
      {/* Botón Anterior */}
      <button
        className="text-gray-500 disabled:text-gray-300 disabled:cursor-not-allowed"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        ← Anterior
      </button>

      {/* Números de página */}
      <div className="flex items-center space-x-2">
        {getPageNumbers().map((page, index) =>
          typeof page === "number" ? (
            <span
              key={index}
              className={`cursor-pointer px-2 ${
                currentPage === page ? "text-indigo-500 font-bold border-b-2 border-indigo-500" : "text-gray-500 hover:text-indigo-500"
              }`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </span>
          ) : (
            <span key={index} className="text-gray-400"> {page} </span>
          )
        )}
      </div>

      {/* Botón Siguiente */}
      <button
        className="text-gray-500 disabled:text-gray-300 disabled:cursor-not-allowed"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Siguiente →
      </button>
    </div>
  );
}




