"use client";

import Link from "next/link";

const notifications = () => {
  return (
    <div className="hidden sm:mb-8 sm:flex sm:justify-center">
      <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
        Anunciamos nuestra próxima ronda de financiación.{" "}
        <Link href="/docs" className="font-semibold text-indigo-600">
          <span aria-hidden="true" className="absolute inset-0" />
          Saber más <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </div>
  );
};

export default notifications;
