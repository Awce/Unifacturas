import type { Metadata } from "next";



export const metadata: Metadata = {
  title: "Unifacturas | Bienvenido a bordo",
  description:
    "Unifacturas | Vamos a configurar tu cuenta.",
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
    </>
  );
}
