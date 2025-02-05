import { BiSupport } from "react-icons/bi";
import { TbDevices } from "react-icons/tb";
import {
  SparklesIcon,
  ArrowPathRoundedSquareIcon,
} from "@heroicons/react/20/solid";

const features = [
  {
    name: "Reportes con IA",
    description:
      "Toma las mejores decisiones con métricas en tiempo real usando inteligencia artificial.",
    icon: SparklesIcon,
  },
  {
    name: "Todo Integrado",
    description:
      "Emite tus CFDI desde tu tableta, teléfono o computadora, sin necesidad de instalación.",
    icon: TbDevices,
  },
  {
    name: "Soporte Premium",
    description:
      "Contamos con un equipo especializado que te proporciona ayuda 24/7/365.",
    icon: BiSupport,
  },
  {
    name: "Actualizado",
    description:
      "Cumple con cada requisito fiscal, gracias a las actualizaciones automáticas.",
    icon: ArrowPathRoundedSquareIcon,
  },
];

const Details = () => {
  return (
    <div className="py-14 sm:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Conoce todos los beneficios
          </p>
          <p className="mt-4 text-lg text-gray-500 sm:text-xl">
            Descubre cómo podemos ayudarte a mejorar tu negocio.
          </p>
        </div>
        <br />
        <div className="mb-32 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:text-left">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="group rounded-lg border border-transparent px-5 py-6 transition-all duration-300 ease-in-out transform hover:scale-105 hover:opacity-90 hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-200 hover:dark:bg-neutral-800/30"
            >
              <feature.icon className="w-8 h-8 md:w-6 left-1 top-1 text-indigo-600" />
              <h2 className="inline mb-3 text-2xl font-semibold">
                {feature.name}
              </h2>
              <p className="m-0 max-w-[30ch] text-sm opacity-50">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Details;
