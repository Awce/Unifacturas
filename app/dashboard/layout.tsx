import type { Metadata } from "next";
import SideNav from "../ui/dashboard/sidenav";
import TopNav from "../ui/dashboard/topnav";

export const metadata: Metadata = {
  title: "Unifacturas | Bienvenido",
  description:
    "Unifacturas | Sistema de facturación electrónica, factura facíl, en un sistema flexible y rápido.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="flex-grow w-screen flex flex-col md:overflow-y-auto bg-white px-4">
        <TopNav />
        <div className="p-4 md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

