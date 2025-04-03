"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const countries = [
  { name: "México", code: "MX", flag: "/mx.png" },
  { name: "Colombia", code: "CO", flag: "/co.png" },
  { name: "Chile", code: "CH", flag: "/ch.png" },
  { name: "España", code: "ES", flag: "/es.png" },
  { name: "Argentina", code: "AR", flag: "/ar.png" },
];

export default function CountrySelector() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-64" ref={dropdownRef}>
      <button
        className="flex items-center justify-between w-full px-4 py-2 bg-white border rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <Image
          src={selectedCountry.flag}
          alt={selectedCountry.name}
          width={24}
          height={16}
          className="mr-2"
        />
        <span className="text-gray-600">{selectedCountry.name}</span>
      </button>
      {isOpen && (
        <ul className="absolute left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg overflow-hidden z-10">
          {countries.map((country) => (
            <li
              key={country.code}
              className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setSelectedCountry(country);
                setIsOpen(false);
              }}
            >
              <Image
                src={country.flag}
                alt={country.name}
                width={24}
                height={16}
                className="mr-2"
              />
              <span className="text-gray-600">{country.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
