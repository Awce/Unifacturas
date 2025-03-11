"use client";

import { useState, useRef, useEffect } from "react";
import { BellIcon, MagnifyingGlassIcon, UserCircleIcon, Cog6ToothIcon, PowerIcon } from "@heroicons/react/24/outline";
import Image from "next/image";


// Definir tipos de datos
type SearchResult = {
  id: number;
  type: string;
  name: string;
};

type Notification = {
  id: number;
  message: string;
  read: boolean;
};

export default function TopNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Simular nuevas notificaciones cada 10 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setNotifications((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          message: `Nueva notificación #${prev.length + 1}`,
          read: false,
        },
      ]);
    }, 100000);

    return () => clearInterval(interval);
  }, []);

  // Cierra los menús si se hace clic fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        !menuRef.current?.contains(e.target as Node) &&
        !searchRef.current?.contains(e.target as Node) &&
        !notificationsRef.current?.contains(e.target as Node) &&
        !profileRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setShowNotifications(false);
        setSearchResults([]);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Simulación de búsqueda en base de datos
  useEffect(() => {
    if (searchTerm.length > 1) {
      setTimeout(() => {
        setSearchResults([
          { id: 1, type: "Producto", name: "Driver Callaway" },
          { id: 2, type: "Usuario", name: "Raul Hernandez" },
          { id: 3, type: "Factura", name: "Factura #1234" },
          { id: 4, type: "Contacto", name: "Juan Pérez" },
        ]);
      }, 500);
    } else {
      setSearchResults([]);
    }
  }, [searchTerm]);

  // Marcar todas las notificaciones como leídas
  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 py-2 px-4">
      {/* Búsqueda */}
      <div className="relative" ref={searchRef}>
        <div className="relative text-gray-400 focus-within:text-gray-600">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-2 h-5 w-5" />
          <input
            type="search"
            placeholder="Buscar productos, usuarios, facturas..."
            className="w-72 rounded-md border border-gray-300 bg-gray-50 py-2 pl-10 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {searchTerm.length > 1 && (
          <div className="absolute left-0 mt-1 w-72 bg-white border border-gray-300 rounded-md shadow-lg">
            {searchResults.length > 0 ? (
              <ul className="max-h-48 overflow-y-auto">
                {searchResults.map((result) => (
                  <li key={result.id} className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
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
        {/* Notificaciones */}
        <div className="relative" ref={notificationsRef}>
          <button
            className="relative rounded-full p-2 text-gray-400 hover:text-gray-600 focus:outline-none"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <BellIcon className="h-6 w-6" />
            {notifications.some((n) => !n.read) && (
              <span className="absolute top-0 right-0 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-md shadow-lg">
              <div className="flex justify-between px-4 py-2 border-b">
                <span className="font-medium text-gray-700">Notificaciones</span>
                <button className="text-xs text-indigo-500 hover:underline" onClick={markAllAsRead}>
                  Marcar todas como leídas
                </button>
              </div>
              <ul className="max-h-48 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <li key={notification.id} className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-100">
                      {notification.message}
                    </li>
                  ))
                ) : (
                  <p className="px-4 py-2 text-sm text-gray-500">No hay notificaciones</p>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Menú usuario */}
        <div className="relative" ref={profileRef}>
          <button className="flex items-center space-x-2" onClick={() => setIsOpen(!isOpen)}>
            <Image src="/yo.png" alt="Raul Hernandez" width={32} height={32} className="rounded-full" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
              <ul className="py-2 text-gray-700">
                <li className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <UserCircleIcon className="h-5 w-5 mr-2" />
                  Perfil
                </li>
                <li className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <Cog6ToothIcon className="h-5 w-5 mr-2" />
                  Configuración
                </li>
                <li className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer text-indigo-500">
                  <PowerIcon className="h-5 w-5 mr-2" />
                  Cerrar sesión
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}