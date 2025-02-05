import Image from "next/image";

const posts = [
  {
    id: 1,
    title: "¿Qué es la Facturación Electrónica 4.0 en México?",
    href: "/cfdi-4-0",
    description:
      "La versión 4.0 del CFDI (Comprobante Fiscal Digital por Internet) es el estándar actual de facturación en México. Implementada por el SAT, esta versión introduce nuevos requisitos como la obligatoriedad de incluir el régimen fiscal del receptor y su código postal. Además, busca mayor precisión en la validación de datos y mejor control fiscal. Si aún emites facturas en versiones anteriores, es momento de actualizarte para evitar problemas con el SAT. ¿Ya estás listo para la transición? ",
    date: "Mar 16, 2020",
    datetime: "2020-03-16",
    category: { title: "CFDi 4.0", href: "/cfdi" },
    author: {
      name: "Raul Hernandez",
      role: "Unifacturas Co-Founder / CTO",
      href: "/awce",
      imageUrl: "/yo.png",
    },
  },
  {
    id: 2,
    title: "CFDI 4.0: ¿Cuáles son los principales cambios?",
    href: "/cambios-cfdi-4-0",
    description:
      "La versión 4.0 del CFDI trae cambios clave que debes conocer:\n✅ RFC y nombre del receptor: Deben coincidir exactamente con los datos registrados en el SAT.\n✅ Régimen fiscal y código postal: Ahora son obligatorios para emitir la factura.\n✅ Motivo de cancelación: Todas las facturas canceladas deben incluir un motivo válido.\n✅ Mayor validación de datos: Se reducen los errores gracias a verificaciones más estrictas.\n\nCumplir con estos cambios es crucial para evitar rechazos en tus facturas. ¿Tu negocio ya está preparado?",
    date: "Mar 16, 2020",
    datetime: "2020-03-16",
    category: { title: "CFDI 4.0", href: "/cfdi" },
    author: {
      name: "Raul Hernandez",
      role: "Unifacturas Co-Founder / CTO",
      href: "/awce",
      imageUrl: "/yo.png",
    },
  },
  {
    id: 3,
    title: "¿Cómo evitar errores al emitir CFDI 4.0?",
    href: "/errores-cfdi-4-0",
    description:
      "Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.",
    date: "Mar 16, 2020",
    datetime: "2020-03-16",
    category: { title: "CFDI 4.0", href: "/cfdi" },
    author: {
      name: "Unifacturas Team",
      role: "Unifacturas Marketing Team",
      href: "/acerca",
      imageUrl: "/isologoround.png",
    },
  },
];

export default function Blog() {
  return (
    <div className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Concoce más sobre la factura electrónica
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tightsm:text-4xl">
            Todo lo que necesitas saber en nuestros articulos del blog
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex max-w-xl flex-col items-start justify-between"
            >
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={post.datetime} className="text-gray-500">
                  {post.date}
                </time>
                <a
                  href={post.category.href}
                  className="relative z-10 rounded-full px-3 py-1.5 font-medium hover:bg-gray-700 hover:text-color-white "
                >
                  {post.category.title}
                </a>
              </div>
              <div className="group relative">
                <h3 className="mt-3 text-lg font-semibold leading-6 group-hover:text-indigo-600">
                  <a href={post.href}>
                    <span className="absolute inset-0" />
                    {post.title}
                  </a>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm leading-6">
                  {post.description}
                </p>
              </div>
              <div className="relative mt-8 flex items-center gap-x-4">
                <Image
                  alt=""
                  src={post.author.imageUrl}
                  className="h-10 w-10 rounded-full bg-gray-50"
                  width="100"
                  height="100"
                />
                <div className="text-sm leading-6">
                  <p className="font-semibold">
                    <a href={post.author.href}>
                      <span className="absolute inset-0" />
                      {post.author.name}
                    </a>
                  </p>
                  <p className="hover:text-indigo-600">{post.author.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
