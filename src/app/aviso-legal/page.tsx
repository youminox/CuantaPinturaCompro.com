import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular, propiedad intelectual y vías de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap py-12 max-w-4xl">
      <h1 className="font-display text-3xl font-extrabold text-[#12151a] sm:text-4xl">
        Aviso Legal y Contacto
      </h1>
      <div className="prose-cpc mt-6 space-y-4">
        <h2>1. Titularidad del sitio web</h2>
        <p>
          En cumplimiento de la normativa aplicable de servicios de la sociedad de la información y comercio electrónico, se informa que el dominio <strong>{SITE_DOMAIN}</strong> ({SITE_URL}) pertenece a:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-slate-700">
          <li><strong>Titular:</strong> {LEGAL_OWNER.name}</li>
          <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
          <li><strong>Correo electrónico de contacto:</strong> {LEGAL_OWNER.email}</li>
          <li><strong>Sitio web:</strong> {SITE_URL}</li>
        </ul>

        <h2>2. Objeto y naturaleza informativa</h2>
        <p>
          {SITE_DOMAIN} ofrece herramientas de cálculo orientativo de consumo de pintura, guías divulgativas sobre bricolaje y renovación de superficies, y comparativas editoriales con enlaces de afiliado hacia tiendas de terceros (Amazon). Los cálculos de rendimiento son estimaciones técnicas que pueden variar según la absorción real del muro, la dilución y la técnica de aplicación.
        </p>

        <h2>3. Propiedad intelectual</h2>
        <p>
          Todos los textos, tablas técnicas, código de la calculadora interactiva, diseños gráficos y fotografías originales publicadas en {SITE_DOMAIN} son propiedad de {LEGAL_OWNER.name} o cuentan con licencia de uso. Queda prohibida su reproducción total o parcial sin autorización expresa por escrito. Las marcas comerciales citadas (Bosch, Wagner, Graco, Bruguer, Titanlux, Zinsser, Sika, Amazon, etc.) pertenecen a sus respectivos propietarios y se mencionan con fines estrictamente informativos y comparativos.
        </p>

        <h2>4. Contacto directo</h2>
        <p>
          Para cualquier consulta legal, solicitud de retirada o comunicación directa con el titular, escribe a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#a5641a] underline">
            {LEGAL_OWNER.email}
          </a>.
        </p>
      </div>
    </div>
  );
}
