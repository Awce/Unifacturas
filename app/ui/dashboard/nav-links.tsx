"use client";

import {
  UserGroupIcon,
  HomeIcon,
  CubeIcon,
  DocumentDuplicateIcon,
  BanknotesIcon,
  BuildingStorefrontIcon,
  CalculatorIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { name: "Inicio", href: "/dashboard", icon: HomeIcon },
  { name: "Productos", href: "/dashboard/products", icon: CubeIcon },
  { name: "Contactos", href: "/dashboard/customers", icon: UserGroupIcon },
  { name: "Comprobantes", href: "/dashboard/invoices", icon: DocumentDuplicateIcon },
  { name: "POS", href: "/dashboard/pos", icon: BuildingStorefrontIcon },
  { name: "Caja", href: "/dashboard/cash", icon: BanknotesIcon },
  { name: "Contabilidad", href: "/dashboard/books", icon: CalculatorIcon },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              "group flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white",
              isActive && "bg-gray-900 text-white"
            )}
          >
            <LinkIcon className="h-5 w-5" />
            <span className="truncate">{link.name}</span>
          </Link>
        );
      })}
    </>
  );
}

