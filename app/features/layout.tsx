import type { Metadata } from "next";

import Footer from "../ui/landing/footer";

export const metadata: Metadata = {
  title: "Unifacturas | Explora todas las funciones",
  description:
    "Unifacturas | Sistema de facturación electrónica, factura facíl, en un sistema flexible y rápido.",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
        <div className="flex-grow w-screen flex flex-col md:overflow-y-auto md:p-12">
          {children}
        </div>
      </div>
      <Footer />
    </>
  );
}
