import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Declaración transparente sobre el Programa de Afiliados de Amazon en España y Estados Unidos/Latinoamérica en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap py-12 max-w-4xl">
      <h1 className="font-display text-3xl font-extrabold text-[#12151a] sm:text-4xl">
        Aviso de Afiliados de Amazon
      </h1>
      <div className="prose-cpc mt-6 space-y-4">
        <p className="rounded-2xl border-l-4 border-[#d9913b] bg-white p-5 font-medium text-[#12151a]">
          <strong>Declaración oficial:</strong> En calidad de Afiliado de Amazon, <strong>{SITE_DOMAIN}</strong> (propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, correo {LEGAL_OWNER.email}) obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
        </p>

        <h2>Cómo funcionan los enlaces de afiliado</h2>
        <p>
          Muchos de los enlaces hacia pinturas, imprimaciones, pistolas eléctricas, máquinas Airless, rodillos, brochas, lijadoras, cintas protectoras, medidores láser y escaleras publicados en {SITE_DOMAIN} redirigen a <strong>Amazon.es</strong> (para usuarios en España y Europa) o a <strong>Amazon.com</strong> (para usuarios en Estados Unidos y Latinoamérica).
        </p>
        <p>
          Cuando realizas una compra elegible tras hacer clic en uno de esos enlaces, Amazon nos asigna una pequeña comisión por recomendación. <strong>El precio que pagas es exactamente el mismo</strong>: jamás se añade ningún recargo ni comisión sobre tu compra.
        </p>

        <h2>Compromiso de objetividad y cumplimiento</h2>
        <p>
          Todos los enlaces salientes hacia Amazon incorporan los atributos técnicos <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices oficiales de Google Search Essentials y los términos operativos del Programa de Afiliados de Amazon. Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o sus filiales.
        </p>
      </div>
    </div>
  );
}
