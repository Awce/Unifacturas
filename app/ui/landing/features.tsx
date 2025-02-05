import { LuFileHeart } from "react-icons/lu";
import { PiStepsBold } from "react-icons/pi";
import { MdBolt } from "react-icons/md";
import { useMemo } from "react";
import ImageSlider from "../../components/ImageSlider";

export default function Features() {
  const features = useMemo(
    () => [
      {
        name: "Sigue muy pocos pasos:",
        description:
          "Cuéntanos sobre tu negocio y carga tus Certificados de sellos digitales *CSD.",
        icon: PiStepsBold,
      },
      {
        name: "Personaliza todo:",
        description:
          "Carga tu logo, ingresa información extra y mejora el diseño de tu factura.",
        icon: LuFileHeart,
      },
      {
        name: "Timbrado en segundos:",
        description:
          "Emite tus CFDI desde un mensaje de WhatsApp con envío inmediato del comprobante fiscal.",
        icon: MdBolt,
      },
    ],
    []
  );

  return (
    <div className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
          {/* Columna de texto */}
          <div>
            <h2 className="text-base font-semibold text-indigo-600">
              Baterías incluidas: tiene todo lo que necesitas.
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Fácil, flexible e intuitivo
            </p>
            <p className="mt-6 text-lg text-gray-600">
              Estamos listos para los CFDi versión 4.0
            </p>
            <dl className="mt-10 space-y-8 text-base leading-7">
              {features.map(({ name, description, icon: Icon }) => (
                <div key={name} className="relative pl-9">
                  <dt className="inline font-semibold">
                    <Icon
                      aria-hidden="true"
                      className="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                    />
                    {name}
                  </dt>{" "}
                  <dd className="inline text-gray-500">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          {/* Columna de la imagen alineada con la lista */}
          <div className="flex items-start">
            <ImageSlider />
          </div>
        </div>
      </div>
    </div>
  );
}
