import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Catálogo Completo de Guías y Comparativas de Pintura",
  description:
    "Todas nuestras guías técnicas de cálculo, preparación de paredes, humedades y comparativas reales de pinturas, pistolas, rodillos y herramientas en Amazon.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasPage() {
  const published = getPublishedArticleIndex().sort(
    (a, b) =>
      Number(b.requiresImage) - Number(a.requiresImage) ||
      b.releaseAt.localeCompare(a.releaseAt) ||
      a.slug.localeCompare(b.slug)
  );
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  const visible = published.slice(0, ITEMS_PER_HUB_PAGE);

  return (
    <div className="pb-16">
      <header className="dusk-stage py-10 sm:py-14">
        <div className="dusk-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Todas las guías y comparativas publicadas
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            {published.length} artículos activos verificados sobre pintura, herramientas, humedades y presupuestos.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-200 hover:border-[#d9913b] hover:text-white"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div className="wrap mt-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((art) => (
            <article key={art.slug} className="paint-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image && (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#171a1e]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a5641a]">
                  {art.type === "transactional" && art.transactionalSubtype
                    ? SUBTYPE_LABELS[art.transactionalSubtype]
                    : "Guía Técnica"}
                </span>
                <h2 className="mt-1.5 font-display text-lg font-extrabold text-[#12151a]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#a5641a]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 inline-flex font-mono text-xs font-bold text-[#12151a] hover:text-[#a5641a]"
                >
                  Leer guía →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Paginación">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              return (
                <Link
                  key={p}
                  href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                    p === 1
                      ? "bg-[#171a1e] text-[#f6e4c4]"
                      : "border border-slate-300 bg-white text-slate-700 hover:border-[#d9913b]"
                  }`}
                >
                  Página {p}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
