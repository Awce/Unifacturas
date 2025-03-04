"use client";

import { useState, useRef, useEffect } from "react";
import { BellIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

// Definir el tipo de datos que manejará la búsqueda
type SearchResult = {
  id: number;
  type: string;
  name: string;
};

export default function TopNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]); // Definir tipo
  const [isSearching, setIsSearching] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Cierra los menús si se hace clic fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        menuRef.current && !menuRef.current.contains(e.target as Node) &&
        searchRef.current && !searchRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setSearchResults([]);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Simulación de búsqueda en base de datos
  useEffect(() => {
    if (searchTerm.length > 1) {
      setIsSearching(true);
      // Aquí conectarás con la API en el futuro
      setTimeout(() => {
        setSearchResults([
          { id: 1, type: "Producto", name: "Driver Callaway" },
          { id: 2, type: "Usuario", name: "Raul Hernandez" },
          { id: 3, type: "Factura", name: "Factura #1234" },
          { id: 4, type: "Contacto", name: "Juan Pérez" },
        ]);
        setIsSearching(false);
      }, 500);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchTerm]);

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 py-2 px-4">
      {/* Búsqueda */}
      <div className="relative" ref={searchRef}>
        <div className="relative text-gray-400 focus-within:text-gray-600">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-2 h-5 w-5" />
          <input
            type="search"
            placeholder="Buscar..."
            className="w-72 rounded-md border border-gray-300 bg-gray-50 py-2 pl-10 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {/* Resultados de búsqueda */}
        {searchTerm.length > 1 && (
          <div className="absolute left-0 mt-1 w-72 bg-white border border-gray-300 rounded-md shadow-lg">
            {isSearching ? (
              <p className="px-4 py-2 text-sm text-gray-500">Buscando...</p>
            ) : searchResults.length > 0 ? (
              <ul className="max-h-48 overflow-y-auto">
                {searchResults.map((result) => (
                  <li
                    key={result.id}
                    className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    onClick={() => setSearchTerm(result.name)}
                  >
                    <span className="font-medium text-indigo-500">{result.type}:</span> {result.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-2 text-sm text-gray-500">No se encontraron resultados</p>
            )}
          </div>
        )}
      </div>

      {/* Notificaciones y usuario */}
      <div className="flex items-center space-x-4">
        <button className="rounded-full p-2 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <BellIcon className="h-6 w-6" />
        </button>

        {/* Menú usuario */}
        <div className="relative" ref={menuRef}>
          <button
            className="flex items-center space-x-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Image src="/yo.png" alt="Raul Hernandez" width={32} height={32} className="rounded-full" />
            <span className="font-medium text-gray-700">Raul Hernandez</span>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
              <Link href="/dashboard/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Your profile
              </Link>
              <Link href="/" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Sign out
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}





