"use client";

import Link from "next/link";

const teams = [
  { id: 1, name: "Heroicons", initials: "H", href: "#" },
  { id: 2, name: "Tailwind Labs", initials: "T", href: "#" },
  { id: 3, name: "Workcation", initials: "W", href: "#" },
];

export default function TeamLinks() {
  return (
    <div className="mt-2 space-y-1">
      {teams.map((team) => (
        <Link
          key={team.id}
          href={team.href}
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          {/* Iniciales del equipo (estilo circular) */}
          <span className="flex h-6 w-6 items-center justify-center rounded bg-gray-700 text-xs uppercase">
            {team.initials}
          </span>
          <span className="truncate">{team.name}</span>
        </Link>
      ))}
    </div>
  );
}

