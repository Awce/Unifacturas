"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sections = [
    {
      title: "¿Qué debo hacer para comenzar a Facturar?",
      content:
        "Puedes comenzar a utilizar el servicio con solo pasar por una rápida configuración, el sistema te guiara con 3 sencillos pasos. Para hacer esto, necesitas tener un correo electrónico y un número de teléfono activo, constancia de situacion fiscal, régimen fiscal y sus tus archivos CSD (Certificado de Sello Digital).",
    },
    {
      title: "¿Qué tipos de comprobante puedo generar en este sistema?",
      content:
        "En Unifacturas tenemos la convicción que el software es personal, así que pensamos que debe de adaptarse a ti y a tus procesos. Sin embargo, facilitamos mas su funcionamiento, ya que puedes hacer cualquier tipo de comprobante desde la misma pantalla, estos son los comprobantes que puedes realizar: Remisiones de venta, Complemento de pago, Nota de crédito, Nota de débito, Factura electrónica simple CFDI, Factura electrónica Global, Complemento Carta porte, Factura con factoraje, Addendas.",
    },
    {
      title: "¿Puedo usar otra moneda diferente al Peso Mexicano (MXN)?",
      content:
        "Sí, el sistema Multimoneda *(Disponible desde el plan Emprendedor), por lo que puedes usar monedas con USD / EUR, etc.",
    },
    {
      title: "¿Puedo enviar una factura electrónica por WhatsApp?",
      content:
        "Sí, para enviar una factura electrónica por WhatsApp, genera la factura utilizando el asistente virtual. Una vez creada, el bot te proporcionará los archivos PDF y XML que podrás reenviar directamente a tus contactos de WhatsApp, facilitando una entrega rápida y eficiente sin salir de la aplicación.",
    },
  ];

  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Centro de ayuda
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Preguntas frecuentes
          </p>
        </div>
      </div>
      <div className="w-full mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
        {sections.map((section, index) => (
          <div key={index} className="border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex justify-between items-center p-4 transition"
            >
              <span className="text-left flex-1">{section.title}</span>
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="p-4 border-t">{section.content}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
