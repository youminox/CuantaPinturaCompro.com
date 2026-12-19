import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description: `Condiciones de acceso, uso de la calculadora de pintura y limitación de responsabilidad de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap py-12 max-w-4xl">
      <h1 className="font-display text-3xl font-extrabold text-[#12151a] sm:text-4xl">
        Términos y Condiciones de Uso
      </h1>
      <div className="prose-cpc mt-6 space-y-4">
        <h2>1. Aceptación de las condiciones</h2>
        <p>
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en <strong>{LEGAL_OWNER.address}</strong>, correo {LEGAL_OWNER.email}), implica la aceptación plena de los presentes Términos y Condiciones.
        </p>

        <h2>2. Uso de la calculadora y guías técnicas</h2>
        <p>
          La calculadora de litros, galones y presupuesto, así como los tutoriales de preparación de paredes, eliminación de humedades, lijado y manejo de pistolas eléctricas, tienen carácter orientativo e informativo. Antes de aplicar cualquier pintura, disolvente, imprimación o equipo eléctrico, el usuario debe leer y respetar la hoja técnica, ficha de seguridad (FDS) y el manual del fabricante del producto adquirido.
        </p>

        <h2>3. Precios, disponibilidad y compras en tiendas externas</h2>
        <p>
          {SITE_DOMAIN} no vende directamente pinturas ni herramientas. Los precios orientativos mencionados en tablas y reseñas pueden cambiar en cualquier momento en Amazon.es o Amazon.com. El precio, disponibilidad, envío, devoluciones y garantía definitivos son siempre los mostrados por Amazon o el vendedor externo en el momento de completar el pedido.
        </p>

        <h2>4. Seguridad en obra y exención de responsabilidad</h2>
        <p>
          Los trabajos en altura (escaleras, andamios), el decapado de pinturas antiguas anteriores a 1980 (posible presencia de plomo) y la pulverización con disolventes requieren equipos de protección individual adecuados (mascarillas con filtro A1P2/A2P3, gafas estancas y ventilación). {LEGAL_OWNER.name} no se responsabiliza por daños materiales o personales derivados de una ejecución incorrecta o de la omisión de medidas de seguridad.
        </p>
      </div>
    </div>
  );
}
