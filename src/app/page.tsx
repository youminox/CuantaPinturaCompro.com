import type { Metadata } from "next";
import Link from "next/link";
import SolarDuskHero from "@/components/SolarDuskHero";
import PaintCalculator from "@/components/PaintCalculator";
import FinishCompareBlock from "@/components/FinishCompareBlock";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Calculadora de Pintura (Litros y Galones) y Guías de Reforma`,
  description:
    "Calcula cuántos litros o galones de pintura necesitas según dimensiones, porosidad, capas y herramienta, estima tu presupuesto y compara pinturas y pistolas en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "1 Galón USA = 3,785 Litros · Cubeta 5 gal = 18,9 L",
  "Pared lisa pintada: 10–12 m²/L por mano",
  "Gotelé y fachadas rugosas: +35% de consumo real",
  "Pistola HVLP (+18%) · Máquina Airless (+25% merma)",
  "Pladur / Drywall nuevo: imprimación obligatoria antes del color",
  "Humedad de muro < 15% antes de emplastecer o pintar",
  "Cambio de oscuro a blanco: sellador gris claro + 2 manos",
];

const TICKER_ROW_2 = [
  "Bosch PFS 5000 E · Wagner Control Pro 250 M · Graco Magnum X5",
  "Bruguer Ultra Resist · Titan Una Capa · Montó · V33",
  "Zinsser B-I-N · Kilz Original · SikaFill-200 · Rubson",
  "Rust-Oleum Chalked · Hammerite · Xylazel · Bona",
  "Purdy Clearcut · Wooster Silver Tip · Pentrilo Velourex",
  "Tesa Precision 4334 · FrogTape · 3M 6200 · Bosch GLM 50-27 CG",
  "Amazon.es (España) y Amazon.com (USA / Latinoamérica)",
];

const COMMON_MISTAKES = [
  {
    mistake: "Calcular solo los m² del suelo del piso",
    impact: "Error de hasta −60% de pintura",
    fix: "Un departamento de 80 m² de suelo suele tener entre 190 y 230 m² reales de paredes útiles tras descontar puertas y ventanas.",
  },
  {
    mistake: "Aplicar pintura plástica directa sobre gotelé o pladur nuevo sin fijador",
    impact: "Manchas, parches y consumo doble",
    fix: "Sella primero con imprimación acrílica o fijador penetrante; iguala la absorción y ahorra una mano entera de pintura cara.",
  },
  {
    mistake: "Comprar pintura normal sin diluir para una pistola HVLP barata",
    impact: "Atasco de boquilla y efecto gota gruesa",
    fix: "Mide viscosidad con copa DIN y diluye 5–10% con agua (o sube a una turbina de 1.200 W como Bosch PFS 5000 E o Airless).",
  },
  {
    mistake: "Pintar directamente sobre manchas de moho negro o goteras secas",
    impact: "El hongo y el cerco amarillo reaparecen en semanas",
    fix: "Desinfecta la raíz del moho, deja secar por debajo del 15% de humedad y bloquea manchas con Zinsser B-I-N o Kilz Original.",
  },
  {
    mistake: "Elegir el color solo bajo la luz de la tienda (4000K)",
    impact: "El tono cambia totalmente por la noche en casa",
    fix: "Prueba una muestra en la pared real y obsérvala con luz natural de día (5500K) y luz cálida interior nocturna (2700K).",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cuántos metros cuadrados cubre 1 litro o 1 galón de pintura?",
    a: "En una pared interior lisa ya pintada, una pintura plástica de calidad rinde entre 10 y 12 m² por litro y mano (unos 38 a 45 m² por galón de 3,785 L). En pladur nuevo, yeso poroso, ladrillo o gotelé el rendimiento baja a 6–8 m²/L en la primera capa. Usa nuestra calculadora arriba para ajustarlo automáticamente.",
  },
  {
    q: "¿Cuánta pintura necesito para pintar un piso o departamento de 80 m²?",
    a: "Un piso de 80 m² construidos equivale aproximadamente a 190–220 m² de paredes (más ~75 m² de techos). A dos manos en pared lisa necesitarás unos 35 a 42 litros de pintura de pared (dos botes de 15 L + dos de 4 L en España, o dos cubetas de 5 galones en Latinoamérica) más unos 12–15 litros para techos.",
  },
  {
    q: "¿Conviene más pintar con pistola eléctrica / Airless o con rodillo?",
    a: "Para una sola habitación amueblada, un buen rodillo de microfibra antigoteo ahorra horas de encintado y gasta un 15–25% menos de pintura. Para pisos vacíos, techos grandes, fachadas, vallas o lacar puertas y muebles con acabado de fábrica, una pistola HVLP (Wagner/Bosch) o Airless (Control Pro/Graco) reduce el tiempo de trabajo a menos de la mitad.",
  },
  {
    q: "¿Por qué los enlaces de compra se abren en Amazon.es o Amazon.com?",
    a: "Detectamos automáticamente tu región para llevarte a la tienda más cómoda en envíos e impuestos: España y Europa abren Amazon.es y Latinoamérica/USA abren Amazon.com. Además, cada botón incluye un selector rápido para cambiar de tienda en un clic.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Calculadora interactiva de litros, galones y presupuesto de pintura, junto con guías técnicas y comparativas de pinturas, pistolas, rodillos y herramientas en Amazon.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. SOLAR ENERGY HERO EFFECT ADAPTED TO HOME PAINTING (DAY 5500K ↔ NIGHT 2700K) */}
      <SolarDuskHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-[#e4e2da] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-[#12151a]"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#d9913b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a5641a]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE PAINT & BUDGET CALCULATOR */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <PaintCalculator />
      </section>

      {/* 4. MANDATORY FEATURED PHOTO COMPARISONS GALLERY (ONLY 20 requiresImage: true .webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section className="border-y border-[#e4e2da] bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#171a1e] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                  Rankings y Análisis Destacados
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#12151a] sm:text-4xl">
                  Comparativas principales con fotografía editorial
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Selección de nuestras 20 guías comerciales estrella en Amazon: pistolas eléctricas, máquinas Airless, pinturas lavables, antimoho, rodillos y herramientas de medición.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-slate-300 bg-[#f7f6f2] px-4 py-2.5 font-display text-xs font-bold text-[#12151a] hover:border-[#d9913b]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="paint-card flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#171a1e]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a5641a]">
                      {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Comparativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#12151a]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#a5641a]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-mono text-[11px] font-bold text-[#12151a] hover:text-[#a5641a]"
                    >
                      Ver análisis →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 THEMATIC SILO HUBS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
            8 Categorías Especializadas
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#12151a] sm:text-4xl">
            Explora por tipo de pintura, problema o herramienta
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => {
            const count = clusterCounts.get(c.id) || 0;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="paint-card group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden="true">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#f7f6f2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      {count} guías
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#a5641a]">
                    {c.badge}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-[#12151a] group-hover:text-[#a5641a]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {c.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex font-display text-xs font-bold text-[#12151a]">
                  Entrar al hub →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. FINISH SELECTOR + 5 COSTLY PAINTING MISTAKES + AMAZON FEATURED PICK */}
      <section className="wrap pb-14 space-y-8" data-reveal>
        <FinishCompareBlock />

        <div className="rounded-3xl border border-[#e4e2da] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
            5 errores costosos que arruinan un presupuesto de pintura
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Resumen técnico de los fallos más frecuentes al comprar pintura o herramientas en reformas domésticas.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#171a1e] font-mono text-xs uppercase text-[#f6e4c4]">
                <tr>
                  <th className="rounded-tl-xl px-4 py-3">Error habitual</th>
                  <th className="px-4 py-3">Consecuencia</th>
                  <th className="rounded-tr-xl px-4 py-3">Solución profesional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMMON_MISTAKES.map((row) => (
                  <tr key={row.mistake}>
                    <td className="px-4 py-3 font-semibold text-[#12151a]">{row.mistake}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-md bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-900">
                        {row.impact}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["pistolas-de-pintar-y-equipos-airless"]} />
      </section>

      {/* 7. FEATURED INFORMATIONAL GUIDES + FAQS */}
      <section className="wrap pb-10 grid gap-10 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-extrabold text-[#12151a]">
            Guías técnicas de cálculo, preparación y humedades
          </h2>
          <div className="mt-5 space-y-3">
            {featuredInfo.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="paint-card block p-4"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a5641a]">
                  Guía Técnica · {art.readTime}
                </span>
                <h3 className="mt-1 font-display text-base font-extrabold text-[#12151a] hover:text-[#a5641a]">
                  {art.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">{art.metaDescription}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-extrabold text-[#12151a]">
            Preguntas frecuentes
          </h2>
          <div className="mt-5 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#e4e2da] bg-white p-4"
              >
                <summary className="cursor-pointer list-none font-display text-sm font-bold text-[#12151a]">
                  <span className="flex items-center justify-between gap-3">
                    <span>{faq.q}</span>
                    <span className="font-mono text-lg text-[#d9913b] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
