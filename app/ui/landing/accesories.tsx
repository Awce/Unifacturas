import Link from "next/link";
import {
  HiOutlineTruck,
  HiOutlineTicket,
  HiOutlineReceiptTax,
  HiOutlineReceiptRefund,
} from "react-icons/hi";

const features = [
  {
    name: "Remisiones de venta",
    description:
      "Crea recibos por todas tus ventas y factura fácilmente sólo los que necesites.",
    icon: HiOutlineTicket,
  },
  {
    name: "Nota de crédito",
    description:
      "Emite comprobantes fiscales para amparar descuentos y devoluciones.",
    icon: HiOutlineReceiptTax,
  },
  {
    name: "Complemento de pago",
    description:
      "Genera comprobantes fiscales y registra pagos parciales o totales.",
    icon: HiOutlineReceiptRefund,
  },
  {
    name: "Complemento Carta porte",
    description:
      "Registra la información de tus destinos y tipos de transportes e informa tus mercancías.",
    icon: HiOutlineTruck,
  },
];

export default function Accesories() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Todo en un solo lugar
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Descubre todos los tipos de comprobantes y complementos
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                    <feature.icon
                      aria-hidden="true"
                      className="h-6 w-6 text-white"
                    />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 opacity-50">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/features"
            className="rounded-md w-64 text-center bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <span>Conoce más...</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
