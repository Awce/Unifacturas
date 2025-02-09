"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loadStripe } from "@stripe/stripe-js";

import { CheckIcon } from "@heroicons/react/20/solid";
import { ToggleSwitch } from "../../components/ToggleSwitch";

// const stripePromise = loadStripe(process.env.STRIPE_PUBLIC_KEY!);

export const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || ""
);

const tiers = [
  {
    name: "Emprendedor",
    id: "tier-hobby",
    priceMonthly: "$179",
    priceYearly: "$1,800",
    stripePriceIdMonthly: "price_xxx_monthly", // Reemplaza con tu Price ID
    stripePriceIdYearly: "price_xxx_yearly", // Reemplaza con tu Price ID
    description:
      "El plan perfecto si ya probaste nuestro producto y eres un autonomo.",
    features: [
      "Timbres ilimitados",
      "Personaliza tus Facturas",
      "Catálogo de Clientes y Productos",
      "1 usuario y 1 RFC",
    ],
    featured: false,
  },
  {
    name: "Empresa",
    id: "tier-enterprise",
    priceMonthly: "$360",
    priceYearly: "$3,840",
    stripePriceIdMonthly: "price_yyy_monthly", // Reemplaza con tu Price ID
    stripePriceIdYearly: "price_yyy_yearly", // Reemplaza con tu Price ID
    description: "Ideal si quieres llevar a tu empresa al siguiente nivel.",
    features: [
      "Todo el plan emprendedor",
      "3 usuarios",
      "Multi RFC",
      "Multiples reportes",
      "Gestión de inventario",
      "Cuentas por cobrar y por pagar",
    ],
    featured: true,
  },
];

const classNames = (...classes: string[]) => classes.filter(Boolean).join(" ");

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const handleCheckout = async (priceId: string) => {
    const stripe = await stripePromise;
    if (!stripe) return;

    const { error } = await stripe.redirectToCheckout({
      lineItems: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      successUrl: `${window.location.origin}/success`,
      cancelUrl: `${window.location.origin}/cancel`,
    });

    if (error) {
      console.error(error);
    }
  };

  return (
    <div className="relative isolate px-6 py-24 sm:py-32 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-3 -z-10 transform-gpu overflow-hidden px-36 blur-3xl"
      >
        <div
          className="mx-auto aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-2xl lg:text-center">
        <h2 className="text-base font-semibold leading-7 text-indigo-600">
          Planes y precios
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Selecciona tu plan
        </p>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg font-medium sm:text-xl">
        Tenemos uno perfecto a tus necesidades
      </p>

      <div className="flex justify-center items-center gap-4 mt-10">
        <span className="font-medium">Pago Mensual</span>
        <ToggleSwitch checked={isYearly} onCheckedChange={setIsYearly} />
        <span className="font-medium">Pago Anual </span>
      </div>

      <div className="mx-auto mt-12 grid max-w-lg grid-cols-1 items-center gap-y-6 sm:gap-y-0 lg:max-w-4xl lg:grid-cols-2">
        {tiers.map((tier, tierIdx) => (
          <div
            key={tier.id}
            className={classNames(
              "rounded-3xl p-8 ring-1 ring-gray-900/10 sm:p-10 transition-all duration-300 hover:scale-[1.02]",
              tier.featured
                ? "relative bg-gray-900 shadow-2xl text-white"
                : "bg-white/60 text-gray-900 sm:mx-8 lg:mx-0",
              tierIdx === 0
                ? "rounded-t-3xl sm:rounded-b-none lg:rounded-tr-none lg:rounded-bl-3xl"
                : "sm:rounded-t-none lg:rounded-tr-3xl lg:rounded-bl-none"
            )}
          >
            <h3 className="text-lg font-semibold text-indigo-600">
              {tier.name}
            </h3>

            <div className="mt-4 flex items-baseline gap-x-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={isYearly ? "yearly" : "monthly"}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="text-5xl font-semibold tracking-tight"
                >
                  {isYearly ? tier.priceYearly : tier.priceMonthly}
                </motion.span>
              </AnimatePresence>
              <span className="text-base text-gray-500">
                {isYearly ? "MXN/Anual" : "MXN/Mensual"}
              </span>
            </div>

            <p className="mt-6 text-gray-600">{tier.description}</p>

            <ul className="mt-8 space-y-3 text-sm sm:mt-10">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-x-3">
                  <CheckIcon className="h-6 w-5 text-indigo-600" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() =>
                handleCheckout(
                  isYearly
                    ? tier.stripePriceIdYearly
                    : tier.stripePriceIdMonthly
                )
              }
              className={classNames(
                "mt-8 block w-full rounded-md px-3.5 py-2.5 text-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 sm:mt-10",
                tier.featured
                  ? "bg-indigo-500 text-white shadow-lg hover:bg-indigo-400"
                  : "text-indigo-600 ring-1 ring-indigo-200 hover:ring-indigo-300"
              )}
            >
              Elegir y pagar
            </button>
          </div>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-center gap-x-6">
        * Todos los planes de suscripción te dan acceso al servicio de:{" "}
        <b>Soporte Premium</b>
      </div>
    </div>
  );
}
