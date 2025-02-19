import type { Metadata } from "next";
import Navigation from "../ui/dashboard/topnav";
import Footer from "../ui/landing/footer";

export const metadata: Metadata = {
  title: "Unifacturas | Tenemos un plan justo a la medida de tus necesidades.",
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
        <Navigation />
        <div className="flex-grow w-screen flex flex-col md:overflow-y-auto md:p-12">
          {children}
        </div>
      </div>
      <Footer />
    </>
  );
}
