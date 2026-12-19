import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const p = Number(page) || 1;
  return {
    title: `Guías y Comparativas de Pintura — Página ${p}`,
    description: `Listado de guías técnicas y comparativas de pintura en Amazon (página ${p}).`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const published = getPublishedArticleIndex().sort(
    (a, b) =>
      Number(b.requiresImage) - Number(a.requiresImage) ||
      b.releaseAt.localeCompare(a.releaseAt) ||
      a.slug.localeCompare(b.slug)
  );
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));

  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) {
    notFound();
  }

  const start = (pageNum - 1) * ITEMS_PER_HUB_PAGE;
  const visible = published.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <div className="wrap py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#12151a]">
        Guías de Pintura — Página {pageNum} de {totalPages}
      </h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((art) => (
          <article key={art.slug} className="paint-card flex flex-col p-5">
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
              className="mt-4 inline-flex font-mono text-xs font-bold text-[#12151a]"
            >
              Leer guía →
            </Link>
          </article>
        ))}
      </div>
      <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Paginación">
        {Array.from({ length: totalPages }).map((_, idx) => {
          const p = idx + 1;
          return (
            <Link
              key={p}
              href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                p === pageNum
                  ? "bg-[#171a1e] text-[#f6e4c4]"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-[#d9913b]"
              }`}
            >
              Página {p}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
