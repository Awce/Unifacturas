import type { Metadata } from "next";
import SideNav from "../ui/dashboard/sidenav";

export const metadata: Metadata = {
  title: "Unifacturas | Bienvenido",
  description:
    "Unifacturas | Sistema de facturación electrónica, factura facíl, en un sistema flexible y rápido.",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="flex-grow w-screen flex flex-col md:overflow-y-auto md:p-12">
        {children}
      </div>
    </div>
  );
}
