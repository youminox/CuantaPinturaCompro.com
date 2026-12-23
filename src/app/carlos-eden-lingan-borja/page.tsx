import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Declaración oficial de propiedad, dirección editorial de nuestras calculadoras de pintura, trayectoria de marca y contacto directo de CuantaPinturaCompro.com: Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja — Titular y Director Editorial de ${SITE_DOMAIN}`,
    description:
      "Identidad verificada, propósito técnico de las calculadoras de pintura y herramientas de reforma, credenciales empresariales y contacto oficial en CuantaPinturaCompro.com.",
  },
  robots: { index: true, follow: true },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PAGE_URL,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja — Titular oficial de ${SITE_DOMAIN}`,
  description:
    "Página verificada de propiedad legal, dirección editorial y contacto oficial de CuantaPinturaCompro.com.",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    knowsAbout: [
      "Cálculo de litros y galones de pintura por metro cuadrado",
      "Rendimiento de imprimaciones, fachadas y esmaltes",
      "Comparativas de pistolas HVLP, Airless y rodillos antigoteo",
      "Dirección editorial digital y estándares E-E-A-T",
    ],
    affiliation: [
      { "@type": "Organization", name: "You Minox" },
      { "@type": "Organization", name: "Venzzio" },
      { "@type": "Organization", name: "Proflimsa" },
    ],
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 2: Full-Bleed Architectural Dusk Header with Split Identity Card */}
      <section className="dusk-stage border-b border-white/10 py-14 sm:py-20">
        <div className="dusk-grid" aria-hidden="true" />
        <div className="wrap relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d9913b]/40 bg-[#d9913b]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
              Titularidad Verificada · CuantaPinturaCompro.com
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="mt-3 text-lg font-medium text-[#f6e4c4]">
              Conocido en el ámbito digital como Charlie Lingan · Creador,
              propietario y editor técnico al frente de {SITE_DOMAIN}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Con el compromiso de brindar absoluta claridad sobre quién firma
              nuestras fórmulas de rendimiento y reseñas de herramientas de
              pintura, dejamos constancia de que{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong> es propiedad
              legal y responsabilidad editorial de{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
              </strong>
              , operando en pleno cumplimiento de{" "}
              <strong className="text-white">Google AdSense</strong>, el{" "}
              <strong className="text-white">
                Acuerdo Operativo de Amazon Afiliados
              </strong>{" "}
              y los principios <strong className="text-white">E-E-A-T</strong>{" "}
              de Google.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#22262c]/90 p-6 backdrop-blur-md">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#d9913b]">
                Registro Editorial del Titular
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Titular legal</dt>
                  <dd className="font-semibold text-white">
                    {LEGAL_OWNER.name}
                  </dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Nombre público</dt>
                  <dd className="font-semibold text-white">Charlie Lingan</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Responsabilidad</dt>
                  <dd className="font-semibold text-white">
                    Fundador y Director Editorial
                  </dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Ubicación</dt>
                  <dd className="font-semibold text-white">
                    {LEGAL_OWNER.address}
                  </dd>
                </div>
                <div className="flex flex-col pt-1 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Correo oficial</dt>
                  <dd>
                    <a
                      href="mailto:info@charlielingan.com"
                      className="font-mono font-semibold text-[#f6e4c4] underline decoration-[#d9913b] underline-offset-4 hover:text-white"
                    >
                      info@charlielingan.com
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap py-12 sm:py-16 space-y-12">
        {/* Section 1: Business Trajectory Horizontal Showcase */}
        <section>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">
              Trayectoria de Marca y Operación
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
              Respaldo empresarial de CuantaPinturaCompro.com: marcas y
              experiencia en obra real
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4b5563]">
              El criterio práctico aplicado en las tablas de cobertura y
              presupuestos de <strong>{SITE_DOMAIN}</strong> proviene del
              recorrido de <strong>Charlie Lingan</strong> como emprendedor
              digital y constructor de marcas consolidadas, combinando gestión
              operativa real con desarrollo de plataformas técnicas de consulta:
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="paint-card p-6">
              <span className="inline-block rounded-md bg-[#f6e4c4] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Plataformas y Tecnología
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#12151a]">
                You Minox
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                Estructura enfocada en construir calculadoras web precisas,
                ecosistemas editoriales en español y herramientas digitales de
                apoyo directo para decisiones de compra.
              </p>
            </div>

            <div className="paint-card p-6">
              <span className="inline-block rounded-md bg-[#f6e4c4] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Identidad Comercial
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#12151a]">
                Venzzio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                Marca propia que refleja experiencia directa en diferenciación
                de producto, estándares de acabado y expectativas reales del
                cliente final.
              </p>
            </div>

            <div className="paint-card p-6">
              <span className="inline-block rounded-md bg-[#f6e4c4] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Servicios y Calidad
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#12151a]">
                Proflimsa
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                Referente corporativo en operaciones, mantenimiento de
                superficies y control de costes que inspira el rigor práctico de
                nuestras guías de reforma.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Real Niche Purpose */}
        <section className="paint-card p-7 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">
            Propósito Editorial de {SITE_NAME}
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
            Cómo nació CuantaPinturaCompro.com para calcular litros, galones y
            presupuesto sin desperdicio
          </h2>
          <div className="prose-cpc mt-5">
            <p>
              Al renovar paredes interiores, techos con manchas, fachadas
              castigadas por el clima o muebles de madera, el error más común
              ocurre en la tienda: calcular a ojo y volver por un bote extra de
              un lote distinto, o gastar de más en cubetas que acaban secas en
              el garaje. La porosidad del yeso nuevo, la textura del gotelé y la
              merma propia de pistolas HVLP o equipos Airless cambian por
              completo el consumo indicado en la etiqueta.
            </p>
            <p>
              Creamos <strong>{SITE_DOMAIN}</strong> para que cualquier persona
              en España o Latinoamérica pueda cubicar su proyecto en minutos
              —tanto en litros como en galones—, anticipar su presupuesto total
              de materiales y comparar con objetividad pinturas plásticas,
              imprimaciones antihumedad, rodillos antigoteo, lijadoras y
              pulverizadores disponibles en Amazon.
            </p>
            <p>
              Nuestro propósito es práctico: ayudarte a pintar bien a la
              primera, ahorrando viajes innecesarios, retrabajos y dinero mal
              invertido en herramientas inadecuadas para tu superficie.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/calculadora/"
              className="inline-flex items-center rounded-xl bg-[#14171c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a5641a]"
            >
              Usar la Calculadora de Pintura
            </Link>
            <Link
              href="/sobre-nosotros/"
              className="inline-flex items-center rounded-xl border border-[#e4e2da] bg-[#f7f6f2] px-5 py-2.5 text-sm font-semibold text-[#12151a] transition hover:border-[#d9913b]"
            >
              Ver Metodología Editorial
            </Link>
          </div>
        </section>

        {/* Section 3: Compliance + Contact & Official Portal (Single Dofollow Link) */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="paint-card p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">
              Transparencia y Financiación
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a]">
              Política editorial de CuantaPinturaCompro.com: rigor técnico,
              AdSense y Amazon Afiliados
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4b5563]">
              El desarrollo gratuito de la calculadora y el análisis continuo de
              pinturas y equipos en {SITE_DOMAIN} se sostienen mediante
              publicidad de <strong>Google AdSense</strong> y comisiones bajo el{" "}
              <strong>Acuerdo Operativo de Amazon Afiliados</strong>. Ningún
              fabricante condiciona nuestros cálculos de rendimiento ni nuestras
              comparativas, y el comprador paga siempre el mismo precio en
              Amazon.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4b5563]">
              Para revisar el detalle normativo completo del portal, tienes
              acceso directo a nuestro{" "}
              <Link
                href="/aviso-legal/"
                className="font-semibold text-[#a5641a] underline"
              >
                Aviso Legal
              </Link>
              , el{" "}
              <Link
                href="/aviso-de-afiliados/"
                className="font-semibold text-[#a5641a] underline"
              >
                Aviso de Afiliados
              </Link>{" "}
              y la{" "}
              <Link
                href="/politica-de-privacidad/"
                className="font-semibold text-[#a5641a] underline"
              >
                Política de Privacidad
              </Link>
              .
            </p>

            {/* Single external dofollow link to https://charlielingan.com */}
            <div className="mt-6 rounded-2xl border border-[#d9913b]/35 bg-[#f6e4c4]/40 p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Portal Personal del Fundador
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#12151a]">
                Quienes deseen conocer otras herramientas digitales, guías de
                compra y el perfil empresarial completo de Carlos Eden Lingan
                Borja pueden consultar su sitio oficial en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#a5641a] underline decoration-[#d9913b] decoration-2 underline-offset-4 hover:text-[#12151a]"
                >
                  charlielingan.com
                </a>
                , donde centraliza su actividad editorial y emprendedora.
              </p>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#14171c] p-7 text-slate-200">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#f6e4c4]">
              Contacto Directo Oficial
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
              Buzón oficial de CuantaPinturaCompro.com para correcciones, fichas
              técnicas y acuerdos
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Si encontraste un cambio en el rendimiento de una pintura, deseas
              proponer una nueva superficie para nuestra calculadora de reformas
              o quieres comunicarte directamente con{" "}
              <strong>CARLOS EDEN LINGAN BORJA</strong> por temas editoriales o
              comerciales, escríbenos a nuestro correo oficial:
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#22262c] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Correo directo del propietario
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1.5 inline-block break-all font-mono text-lg font-bold text-[#f6e4c4] underline decoration-[#d9913b] underline-offset-4 hover:text-white"
              >
                info@charlielingan.com
              </a>
              <p className="mt-2 text-xs text-slate-400">
                Canal oficial de {SITE_DOMAIN} · CARLOS EDEN LINGAN BORJA (Lima,
                Perú).
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
