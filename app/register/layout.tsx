import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unifacturas | Registra una cuenta",
  description:
    "Unifacturas | Sistema de facturación electrónica, factura facíl, en un sistema flexible y rápido.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>{children}</div>;
}
