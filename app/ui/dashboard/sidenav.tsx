import Link from "next/link";
import NavLinks from "@/app/ui/dashboard/nav-links";

import Image from "next/image";

import { PowerIcon } from "@heroicons/react/24/outline";

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2 bg-gray-800">
      <Link
        className="mb-2 flex h-20 items-center justify-start p-4 md:h-40"
        href="/"
      >
        <Image
          alt="Product screenshot"
          src="/logow.svg"
          width={32}
          height={42}
          className="max-w-none sm:w-[27rem]"
        />
      </Link>
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2 text-white">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md md:block "></div>
        <form>
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md p-3 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block">Cerrar sessión</div>
          </button>
        </form>
      </div>
    </div>
  );
}
