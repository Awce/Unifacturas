"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  PencilIcon,
  EllipsisVerticalIcon,
  EyeIcon,
  EyeSlashIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import Paginator from "@/app/components/Paginator";

const people = [
  {
    name: "Leslie Alexander",
    email: "leslie.alexander@example.com",
    role: "Co-Founder / CEO",
    imageUrl: "/isologoround.png",
    lastSeen: "3h ago",
    lastSeenDateTime: "2023-01-23T13:23Z",
  },
  {
    name: "Michael Foster",
    email: "michael.foster@example.com",
    role: "Co-Founder / CTO",
    imageUrl: "/isologoround.png",
    lastSeen: "3h ago",
    lastSeenDateTime: "2023-01-23T13:23Z",
  },
  {
    name: "Dries Vincent",
    email: "dries.vincent@example.com",
    role: "Business Relations",
    imageUrl: "/isologoround.png",
    lastSeen: null,
  },
  {
    name: "Lindsay Walton",
    email: "lindsay.walton@example.com",
    role: "Front-end Developer",
    imageUrl: "/isologoround.png",
    lastSeen: "3h ago",
    lastSeenDateTime: "2023-01-23T13:23Z",
  },
  {
    name: "Courtney Henry",
    email: "courtney.henry@example.com",
    role: "Designer",
    imageUrl: "/isologoround.png",
    lastSeen: "3h ago",
    lastSeenDateTime: "2023-01-23T13:23Z",
  },
  {
    name: "Tom Cook",
    email: "tom.cook@example.com",
    role: "Director of Product",
    imageUrl: "/isologoround.png",
    lastSeen: null,
  },
];

const itemsPerPage = 5;

export default function ProductTable() {
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedPeople = people.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="overscroll-auto md:overscroll-contain bg-white shadow">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        {/* Encabezados de la tabla */}
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th scope="col" className="px-6 py-3 text-left font-semibold">Código</th>
            <th scope="col" className="px-6 py-3 text-left font-semibold">Descripcion</th>
            <th scope="col" className="px-6 py-3 text-left font-semibold">Referencia</th>
            <th scope="col" className="px-6 py-3 text-left font-semibold">Status</th>
            <th scope="col" className="px-6 py-3 text-left font-semibold">Acciones</th>
          </tr>
        </thead>

        {/* Cuerpo de la tabla */}
        <tbody className="divide-y divide-gray-100 text-gray-700">
          {paginatedPeople.map((person) => (
            <tr key={person.email} className="hover:bg-gray-50">
              {/* Columna: Name (con avatar) */}
              <td className="whitespace-nowrap px-6 py-4">
                <div className="flex items-center space-x-2">
                  <Image
                    src={person.imageUrl}
                    alt={person.name}
                    width={32}
                    height={32}
                    className="rounded bg-gray-50"
                  />
                  <span>{person.name}</span>
                </div>
              </td>

              {/* Columna: Email */}
              <td className="whitespace-nowrap px-6 py-4">{person.email}</td>

              {/* Columna: Role */}
              <td className="whitespace-nowrap px-6 py-4">{person.role}</td>

              {/* Columna: Status (Online o "Last seen") */}
              <td className="whitespace-nowrap px-6 py-4">
                {person.lastSeen ? (
                  <span className="text-gray-500">
                    Last seen{" "}
                    <time dateTime={person.lastSeenDateTime}>
                      {person.lastSeen}
                    </time>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-x-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
                    </span>
                    <span className="text-gray-500">Online</span>
                  </span>
                )}
              </td>

              {/* Columna: Acciones (Editar + menú de tres puntos) */}
              <td className="whitespace-nowrap px-6 py-4">
                <div className="flex items-center space-x-2">
                  {/* Botón Editar */}
                  <button
                    type="button"
                    className="rounded p-2 text-gray-500 hover:text-gray-700"
                    onClick={() => alert("Editar")}
                  >
                    <PencilIcon className="h-5 w-5" />
                  </button>

                  {/* Menú desplegable (tres puntos) */}
                  <DropdownMenu />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginador */}
      <Paginator
        totalItems={people.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

/**
 * DropdownMenu: Botón de tres puntos con menú emergente
 */
function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Cierra el menú al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
        onClick={() => setOpen(!open)}
      >
        <EllipsisVerticalIcon className="h-5 w-5" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 w-36 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
          <button
            className="flex w-full items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
            onClick={() => {
              alert("Ver detalle");
              setOpen(false);
            }}
          >
            <EyeIcon className="h-4 w-4" />
            <span>Ver detalle</span>
          </button>
          <button
            className="flex w-full items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
            onClick={() => {
              alert("Desactivar");
              setOpen(false);
            }}
          >
            <EyeSlashIcon className="h-4 w-4" />
            <span>Desactivar</span>
          </button>
          <button
            className="flex w-full items-center gap-2 px-4 py-2 text-left text-red-600 hover:bg-gray-100"
            onClick={() => {
              alert("Eliminar");
              setOpen(false);
            }}
          >
            <TrashIcon className="h-4 w-4" />
            <span>Eliminar</span>
          </button>
        </div>
      )}
    </div>
  );
}