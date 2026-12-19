import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Información sobre el tratamiento de datos, cookies, Google AdSense, Amazon Afiliados y chat online en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap py-12 max-w-4xl">
      <h1 className="font-display text-3xl font-extrabold text-[#12151a] sm:text-4xl">
        Política de Privacidad
      </h1>
      <div className="prose-cpc mt-6 space-y-4">
        <h2>1. Responsable del tratamiento</h2>
        <p>
          El responsable del tratamiento de los datos recabados a través de <strong>{SITE_DOMAIN}</strong> es <strong>{LEGAL_OWNER.name}</strong>, con domicilio en <strong>{LEGAL_OWNER.address}</strong> y correo electrónico{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#a5641a] underline">
            {LEGAL_OWNER.email}
          </a>.
        </p>

        <h2>2. Datos recabados y finalidad</h2>
        <p>
          La navegación general y el uso de la calculadora interactiva de pintura en {SITE_DOMAIN} no requieren registro ni envío de datos personales identificativos. Únicamente se procesan datos cuando:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
          <li>El usuario utiliza voluntariamente el chat asesor online (se registra un identificador anónimo de sesión y el historial de consulta para prestar la respuesta y mejorar la atención).</li>
          <li>El usuario se comunica voluntariamente mediante correo electrónico a {LEGAL_OWNER.email}.</li>
          <li>Se cargan servicios de terceros estrictamente descritos a continuación (Google AdSense y Amazon Afiliados).</li>
        </ul>

        <h2>3. Publicidad (Google AdSense) y Cookies</h2>
        <p>
          {SITE_DOMAIN} utiliza Google AdSense para mostrar anuncios relevantes. Google y sus socios publicitarios pueden emplear cookies para publicar anuncios basados en visitas previas del usuario a este u otros sitios web. Puedes gestionar o inhabilitar la publicidad personalizada en la configuración de anuncios de Google.
        </p>

        <h2>4. Enlaces a Amazon Afiliados</h2>
        <p>
          Al hacer clic en un botón de producto hacia Amazon.es o Amazon.com, se abrirá la plataforma de Amazon sujeta a su propia política de privacidad y cookies. {SITE_DOMAIN} no tiene acceso a tus datos bancarios, dirección de envío ni historial de compras en Amazon.
        </p>

        <h2>5. Derechos del usuario</h2>
        <p>
          Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, limitación u oposición enviando un correo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#a5641a] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          indicando el asunto «Protección de Datos — {SITE_DOMAIN}».
        </p>
      </div>
    </div>
  );
}
