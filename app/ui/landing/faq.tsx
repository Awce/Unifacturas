"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sections = [
    {
      title: "¿Qué debo hacer para comenzar a Facturar?",
      content:
        "Puedes comenzar a utilizar el servicio con solo pasar por una rápida configuración, el sistema te guiará con 3 sencillos pasos. Para hacer esto, necesitas tener un correo electrónico y un número de teléfono activo, constancia de situación fiscal, régimen fiscal y tus archivos CSD (Certificado de Sello Digital) o si lo prefieres, nuestro equipo lo cargará de forma gratuita por ti.",
    },
    {
      title: "¿Qué tipos de comprobante puedo generar en este sistema?",
      content:
        "En Unifacturas tenemos la convicción que el software es personal, así que pensamos que debe adaptarse a ti y a tus procesos. Sin embargo, facilitamos más su funcionamiento, ya que puedes hacer cualquier tipo de comprobante desde la misma pantalla. Estos son los comprobantes que puedes realizar: Remisiones de venta, Complemento de pago, Nota de crédito, Nota de débito, Factura electrónica simple CFDI, Factura electrónica Global, Complemento Carta porte, Factura con factoraje y Addendas.",
    },
    {
      title: "¿Funciona en cualquier computadora o dispositivo electrónico?",
      content:
        "¡Sí! nuestro sistema no requiere ningún dispositivo específico, por lo que funciona en cualquier computadora, tablet o celular con acceso a internet y no necesitas instalar nada.",
    },
    {
      title: "¿Cómo se carga el inventario inicial?",
      content:
        "Puedes hacerlo sencillamente subiendo una planilla de Excel o si lo prefieres, nuestro equipo lo cargará de forma gratuita por ti.",
    },
    {
      title:
        "¿Es compatible con cualquier impresora y lectoras de codigo de barras?",
      content:
        "Puedes utilizar cualquier impresora térmica de tipo USB o Bluetooth y es compatible con cualquier tipo de lectora de códigos de barra y también puedes utilizar tu celular para escanear tus códigos!",
    },
    {
      title: "¿Puedo usar otra moneda diferente al Peso Mexicano (MXN)?",
      content:
        "Sí, el sistema Multimoneda *(Disponible desde el plan Emprendedor)*, por lo que puedes usar monedas con USD / EUR, etc.",
    },
    {
      title: "¿Puedo enviar una factura electrónica por WhatsApp?",
      content:
        "Sí, para enviar una factura electrónica por WhatsApp, genera la factura utilizando el asistente virtual. Una vez creada, el bot te proporcionará los archivos PDF y XML que podrás reenviar directamente a tus contactos de WhatsApp, facilitando una entrega rápida y eficiente sin salir de la aplicación.",
    },
    {
      title: "¿Se puede cancelar mi suscripción?",
      content:
        "Puedes cancelar tu suscripción en cualquier momento. Contactándonos a nuestro Whatsapp (+52 56 2809 3996) inmediatamente te ayudaremos con la cancelación.",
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
      <div className="w-full mt-16 px-6 max-w-5xl mx-auto">
        {sections.map((section, index) => (
          <div key={index} className="border rounded-lg overflow-hidden mb-4">
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex justify-between items-center p-4 transition-colors"
            >
              <span className="text-left flex-1">{section.title}</span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDownIcon className="w-5 h-5" />
              </motion.div>
            </button>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={
                openIndex === index
                  ? { height: "auto", opacity: 1 }
                  : { height: 0, opacity: 0 }
              }
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="p-4 border-t">{section.content}</div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
