"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  {
    alt: "Transistor",
    src: "https://tailwindui.com/plus-assets/img/logos/158x48/transistor-logo-gray-900.svg",
  },
  {
    alt: "Reform",
    src: "/reform-logo-gray-900.svg",
  },
  {
    alt: "Tuple",
    src: "/tuple-logo-gray-900.svg",
  },
  {
    alt: "SavvyCal",
    src: "/savvycal-logo-gray-900.svg",
  },
  {
    alt: "Statamic",
    src: "/statamic-logo-gray-900.svg",
  },
];

export default function Brands() {
  return (
    <div className="py-6 sm:py-12 lg:py-6 overflow-hidden">
      <motion.div
        className="mx-auto mt-10 flex max-w-lg items-center sm:max-w-xl lg:mx-0 lg:max-w-none"
        initial={{ x: "100%" }}
        animate={{ x: "-100%" }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      >
        {logos.map((logo, index) => (
          <Image
            key={index}
            alt={logo.alt}
            src={logo.src}
            width={158}
            height={48}
            className="mx-4 max-h-12 w-auto object-contain"
          />
        ))}
      </motion.div>
    </div>
  );
}
