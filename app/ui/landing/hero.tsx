// import Link from "next/link";

// import { ArrowRightIcon } from "@heroicons/react/24/outline";

// export default function Hero() {
//   return (
//     <div className="flex grow mt-4 flex-col gap-4 md:flex-row">
//       <div className="relative isolate px-6 pt-10 lg:px-8">
//         <div
//           aria-hidden="true"
//           className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
//         >
//           <div
//             style={{
//               clipPath:
//                 "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
//             }}
//             className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
//           />
//         </div>
//         <div className="mx-auto max-w-2xl py-32 sm:py-28 lg:py-36">
//           <div className="text-center">
//             <h2 className=" font-semibold text-xl tracking-tight text-indigo-600">
//               Ahorra tiempo y dinero en el
//             </h2>
//             <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
//               Sistema de Facturación Electrónica y Punto de Venta
//             </h1>
//             <p className="mt-6 text-lg leading-8 ">
//               Más simple y fácil de usar, desde cualquier dispositivo.
//             </p>
//             <div className="mt-10 flex items-center justify-center gap-x-6">
//               <Link
//                 href="/login"
//                 className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//               >
//                 <span>¡Pruebaló Gratis! {""}</span>
//                 <ArrowRightIcon className="w-5 md:w-6 inline-block transition-transform hover:translate-x-1 motion-reduce:transform-none" />
//               </Link>
//               <Link
//                 href="/features"
//                 className="text-sm font-semibold leading-6 hover:text-indigo-600"
//               >
//                 Aprender más
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [currentText, setCurrentText] = useState(
    "Sistema de Facturación Electrónica"
  );

  const texts = [
    "Sistema de Facturación Electrónica",
    "Sistema Punto de Venta",
    "Sistema de Inventario",
    "Sistema de Nomina",
    "Sistema de Contabilidad",
  ];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % texts.length;
      setCurrentText(texts[currentIndex]);
    }, 3000); // Cambiar cada 3 segundos

    return () => clearInterval(interval); // Limpiar el intervalo al desmontar el componente
  }, []);

  return (
    <div className="flex grow mt-4 flex-col gap-4 md:flex-row">
      <div className="relative isolate px-6 pt-10 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          />
        </div>
        <div className="mx-auto max-w-2xl py-32 sm:py-28 lg:py-36">
          <div className="text-center">
            <h2 className="font-semibold text-xl tracking-tight text-indigo-600">
              Ahorra tiempo y dinero en el
            </h2>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
              <motion.span
                key={currentText} // Asegura que Framer Motion detecte el cambio de texto
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{
                  duration: 1.2,
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                className="transition-opacity"
              >
                {currentText}
              </motion.span>
            </h1>
            <p className="mt-6 text-lg leading-8">
              Más simple y fácil de usar, desde cualquier dispositivo.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/login"
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <span>¡Pruebaló Gratis! {""}</span>
                <ArrowRightIcon className="w-5 md:w-6 inline-block transition-transform hover:translate-x-1 motion-reduce:transform-none" />
              </Link>
              <Link
                href="/features"
                className="text-sm font-semibold leading-6 hover:text-indigo-600"
              >
                Aprender más
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
