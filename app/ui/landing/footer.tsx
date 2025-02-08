import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaGithub, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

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
  { name: "Github", icon: FaGithub, link: "https://github.com/unifacturas" },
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
            className="mr-4 h-10"
          />
        </div>
        <div className="col-span-2 pt-8 md:pt-2"></div>
      </div>
      <div className="flex flex-col max-w-[1240px] px-2 py-4 mx-auto justify-between sm:flex-row text-center text-gray-500">
        <p className="py-4">
          COPYRIGHT &copy; 2025{" "}
          <Link
            href="/"
            className="hover:text-gray-100 hover:no-underline"
            passHref
          >
            Unifacturas
          </Link>
        </p>
        <div className="flex justify-between sm:w-[300px] pt-4 text-2xl">
          {social.map((x, index) => {
            return <x.icon key={index} className="hover:text-white" />;
          })}
        </div>
      </div>
    </div>
  );
}
