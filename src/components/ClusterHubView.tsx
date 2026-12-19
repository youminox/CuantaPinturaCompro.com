import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, type ClusterMeta } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  articles,
  page,
}: {
  cluster: ClusterMeta;
  articles: ArticleCardDTO[];
  page: number;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * ITEMS_PER_HUB_PAGE;
  const visible = articles.slice(start, start + ITEMS_PER_HUB_PAGE);
  const amazonRec =
    FEATURED_AMAZON_CATALOG[cluster.id] || FEATURED_AMAZON_CATALOG["pinturas-interior-y-exterior"];

  return (
    <div className="pb-16">
      <header className="dusk-stage py-12 sm:py-16">
        <div className="dusk-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#f6e4c4]">{cluster.shortName}</span>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-3xl" aria-hidden="true">{cluster.icon}</span>
            <span className="rounded-full border border-[#d9913b]/50 bg-[#d9913b]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
              {cluster.badge}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
              {articles.length} guías publicadas
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-3xl font-extrabold text-white sm:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {cluster.description}
          </p>
        </div>
      </header>

      <div className="wrap mt-10 space-y-10">
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              Nuevas guías en preparación para esta categoría.
            </p>
            <Link
              href="/calculadora/"
              className="mt-4 inline-flex rounded-xl bg-[#171a1e] px-5 py-2.5 font-display text-xs font-bold text-white"
            >
              Ir a la Calculadora de Pintura →
            </Link>
          </div>
        ) : (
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
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a5641a]">
                      {art.type === "transactional" && art.transactionalSubtype
                        ? SUBTYPE_LABELS[art.transactionalSubtype]
                        : "Guía Técnica"}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{art.readTime}</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#12151a]">
                    <Link href={`/${art.slug}/`} className="hover:text-[#a5641a]">
                      {art.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {art.metaDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="font-mono text-[11px] text-slate-400">{art.updatedAt}</span>
                    <Link
                      href={`/${art.slug}/`}
                      className="font-mono text-xs font-bold text-[#12151a] hover:text-[#a5641a]"
                    >
                      Leer guía →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Crawl-friendly HTML Pagination */}
        {totalPages > 1 && (
          <nav className="flex flex-wrap items-center justify-center gap-2 pt-2" aria-label="Paginación">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              const href = p === 1 ? `/${cluster.id}/` : `/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition-colors ${
                    p === currentPage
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

        <AmazonProductCard product={amazonRec} />

        {/* Cross-Cluster Navigation */}
        <section className="rounded-3xl border border-[#e4e2da] bg-white p-6">
          <h2 className="font-display text-lg font-extrabold text-[#12151a]">
            Otras categorías de pintura y renovación
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {CLUSTERS.filter((c) => c.id !== cluster.id).map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="rounded-xl border border-slate-200 bg-[#f7f6f2] px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-[#d9913b] hover:text-[#a5641a]"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
