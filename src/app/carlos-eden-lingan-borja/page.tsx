import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  description:
    "Página oficial de titularidad, propósito editorial, trayectoria empresarial y contacto directo de CuantaPinturaCompro.com, proyecto propiedad de Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja — Propietario y Director Editorial de ${SITE_DOMAIN}`,
    description:
      "Conoce al titular legal y responsable editorial detrás de las calculadoras de pintura y guías técnicas de CuantaPinturaCompro.com.",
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
    "Información verificada sobre la propiedad legal, dirección editorial y contacto oficial de CuantaPinturaCompro.com.",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    knowsAbout: [
      "Cálculo de rendimiento de pintura en reformas",
      "Selección de revestimientos, imprimaciones y acabados",
      "Comparativas técnicas de herramientas de bricolaje",
      "Publicación digital independiente y estándares E-E-A-T",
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
              Titularidad Oficial · E-E-A-T
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="mt-3 text-lg font-medium text-[#f6e4c4]">
              Más conocido como Charlie Lingan · Fundador y Director Editorial de {SITE_DOMAIN}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Para ofrecer total claridad a nuestros lectores y cumplir estrictamente con los
              principios de <strong className="text-white">Google E-E-A-T</strong>, las políticas
              de <strong className="text-white">Google AdSense</strong> y el{" "}
              <strong className="text-white">Acuerdo Operativo de Amazon Afiliados</strong>,
              declaramos de forma abierta que <strong className="text-white">{SITE_DOMAIN}</strong>{" "}
              es propiedad legal, creación y responsabilidad editorial directa de{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
              </strong>
              .
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#22262c]/90 p-6 backdrop-blur-md">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#d9913b]">
                Ficha Verificada del Propietario
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Titular legal</dt>
                  <dd className="font-semibold text-white">{LEGAL_OWNER.name}</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Nombre público</dt>
                  <dd className="font-semibold text-white">Charlie Lingan</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Rol en el proyecto</dt>
                  <dd className="font-semibold text-white">Propietario y Director Editorial</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-2.5 sm:flex-row sm:justify-between">
                  <dt className="text-slate-400">Ubicación</dt>
                  <dd className="font-semibold text-white">{LEGAL_OWNER.address}</dd>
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
              Trayectoria Empresarial y Credenciales
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
              Experiencia emprendedora detrás de cada proyecto digital
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4b5563]">
              Charlie Lingan es un emprendedor digital y constructor de marcas consolidadas con
              experiencia práctica en gestión empresarial, comercio electrónico y desarrollo de
              plataformas útiles para el consumidor. Su recorrido profesional está respaldado por
              iniciativas empresariales reales que aportan rigor operativo y visión de largo plazo:
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="paint-card p-6">
              <span className="inline-block rounded-md bg-[#f6e4c4] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Ecosistema Digital
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#12151a]">
                You Minox
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                Iniciativa vinculada al desarrollo de activos digitales, soluciones tecnológicas y
                publicaciones especializadas orientadas a resolver dudas concretas de compra y
                cálculo.
              </p>
            </div>

            <div className="paint-card p-6">
              <span className="inline-block rounded-md bg-[#f6e4c4] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Marca Consolidada
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#12151a]">Venzzio</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                Referente comercial en su trayectoria empresarial, enfocado en propuesta de valor
                clara, experiencia de cliente y estándares exigentes de calidad.
              </p>
            </div>

            <div className="paint-card p-6">
              <span className="inline-block rounded-md bg-[#f6e4c4] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
                Respaldo Corporativo
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#12151a]">
                Proflimsa
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                Trayectoria empresarial sólida en servicios y operaciones reales, fundamento de la
                disciplina analítica con la que se auditan especificaciones y costes en este portal.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Real Niche Purpose */}
        <section className="paint-card p-7 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">
            Propósito Real de {SITE_NAME}
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
            Por qué construimos una guía honesta para calcular pintura y herramientas de reforma
          </h2>
          <div className="prose-cpc mt-5">
            <p>
              Pintar una vivienda, renovar una fachada expuesta a la lluvia o restaurar un mueble
              antiguo suele tropezar con dos errores costosos: quedarse corto de pintura a mitad de
              una pared —perdiendo el tono exacto del lote— o comprar cubetas sobrantes que terminan
              caducando en el trastero. A esto se suma la confusión habitual entre litros y galones,
              la absorción dispar del pladur nuevo frente al gotelé y el sobreconsumo real al usar
              pistolas HVLP o equipos Airless.
            </p>
            <p>
              <strong>{SITE_DOMAIN}</strong> nació para aportar precisión práctica a propietarios y
              aficionados al bricolaje en España y Latinoamérica. Nuestra calculadora y nuestras
              guías traducen fichas técnicas oficiales en datos comprensibles: metros cuadrados
              reales por mano, imprimaciones adecuadas contra moho o salitre y comparativas sinceras
              de pinturas, rodillos antigoteo, lijadoras y sistemas de pulverización disponibles en
              Amazon.
            </p>
            <p>
              Cada recomendación busca que el lector ahorre tiempo, evite repeticiones de trabajo y
              destine su presupuesto a materiales que realmente funcionen sobre el soporte que tiene
              en casa.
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
              Cumplimiento y Monetización Transparente
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a]">
              Independencia editorial, AdSense y Amazon Afiliados
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4b5563]">
              El mantenimiento técnico y la investigación editorial de {SITE_DOMAIN} se financian
              mediante anuncios de <strong>Google AdSense</strong> y comisiones del programa de{" "}
              <strong>Amazon Afiliados</strong> conforme a su Acuerdo Operativo. Ninguna marca paga
              por alterar nuestras métricas de cobertura ni nuestros veredictos técnicos, y el
              usuario nunca paga un recargo por comprar mediante nuestros enlaces.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4b5563]">
              Puedes consultar además nuestro{" "}
              <Link href="/aviso-legal/" className="font-semibold text-[#a5641a] underline">
                Aviso Legal
              </Link>
              , el{" "}
              <Link href="/aviso-de-afiliados/" className="font-semibold text-[#a5641a] underline">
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
                Sitio Personal Oficial
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#12151a]">
                Si deseas ampliar información sobre la trayectoria completa, los proyectos digitales
                activos y la línea editorial de Carlos Eden Lingan Borja, visita su espacio personal
                verificado en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#a5641a] underline decoration-[#d9913b] decoration-2 underline-offset-4 hover:text-[#12151a]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[#14171c] p-7 text-slate-200">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#f6e4c4]">
              Contacto Directo Oficial
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
              ¿Dudas, correcciones o consultas comerciales?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Valoramos la comunicación directa con lectores, profesionales de la pintura,
              fabricantes y anunciantes. Si detectas una actualización en una ficha técnica, quieres
              sugerir una nueva superficie para nuestra calculadora o necesitas tratar un asunto
              editorial o comercial, escríbenos directamente a nuestro correo oficial:
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#22262c] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Correo electrónico verificado
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1.5 inline-block break-all font-mono text-lg font-bold text-[#f6e4c4] underline decoration-[#d9913b] underline-offset-4 hover:text-white"
              >
                info@charlielingan.com
              </a>
              <p className="mt-2 text-xs text-slate-400">
                Atención directa del titular y dirección editorial de {SITE_DOMAIN}.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
