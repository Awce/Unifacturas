import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import CountrySelector from "../../components/ContrySelector";

const social = [
  {
    name: "Facebook",
    icon: FaFacebook,
    link: "https://www.facebook.com/unifacturas",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    link: "https://www.instagram.com/unifacturas",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    link: "https://twitter.com/unifacturas",
  },
  {
    name: "Linkedin",
    icon: FaLinkedinIn,
    link: "https://www.linkedin.com/company/unifacturas",
  },
];

const sections = [
  {
    name: "Productos",
    items: [
      { description: "Factura Electrónica", url: "/cdfi" },
      { description: "Punto de Venta", url: "/pos" },
      { description: "Control de Iventario", url: "/store" },
      { description: "Nómina", url: "/payroll" },
      { description: "Contabilidad", url: "/accounting" },
    ],
  },
  {
    name: "Utilidades",
    items: [
      { description: "Distribuidores", url: "/partners" },
      { description: "Blog y Recursos", url: "/blog" },
      { description: "Contacto y Soporte", url: "/support" },
    ],
  },
];

export default function Footer() {
  return (
    <div className="w-full items-center mt-24 bg-slate-900 text-gray-300 py-y px-2">
      <div className="max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-6 border-b-2 border-gray-600 py-8">
        <div className="col-span-2 pt-8 md:pt-2">
          <Image
            src="/logow.svg"
            alt="Unifacturas Logo"
            width={280}
            height={120}
            className="mr-4 h-10 left-0"
          />
          <div className="col-span-2 pt-12 md:pt-2 px-2">
            <p className="text-sm">Selecciona el país</p>
            <CountrySelector />
          </div>
        </div>
        {sections.map((section, index) => (
          <div key={index} className="col-span-2 pt-8 md:pt-2">
            <p className="text-lg font-bold">{section.name}</p>
            <ul>
              {section.items.map((item, i) => (
                <li key={i} className="py-1 text-gray-500 hover:text-white">
                  <Link href={item.url}>{item.description}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col max-w-[1240px] px-2 py-4 mx-auto justify-between sm:flex-row text-center text-gray-500">
        <p className="py-4">
          &copy; 2025{" "}
          <Link
            href="/"
            className="hover:text-gray-100 hover:no-underline"
            passHref
          >
            Unifacturas
          </Link>
        </p>
        <div className="py-6 text-center text-xs">
          <Link href="/terms" className="text-pretty hover:text-white">
            Terminos y Condiciones
          </Link>{" "}
          {" | "}
          <Link href="/cookies" className="text-pretty hover:text-white">
            Politica de Cookies
          </Link>{" "}
          {" | "}
          <Link href="/legal" className="text-pretty hover:text-white">
            Aviso Legal
          </Link>
        </div>
        <div className="flex justify-between sm:w-[300px] pt-4 text-2xl">
          {social.map((x, index) => {
            return (
              <Link href={x.link} key={index}>
                <x.icon key={index} className="hover:text-white" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
