import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#e4e2da] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-[#f7f6f2] px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#171a1e] text-xs uppercase tracking-wider text-[#f6e4c4]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-[#faf9f5]" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-slate-700 ${
                    ci === 0 ? "font-semibold text-[#12151a]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] ||
    FEATURED_AMAZON_CATALOG["pinturas-interior-y-exterior"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Comparativa de los modelos enfrentados"
          : "Análisis de los productos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      ...(cluster
        ? [{ "@type": "ListItem", position: 2, name: cluster.shortName, item: `${SITE_URL}/${cluster.id}/` }]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "es",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: `Equipo Editorial de ${SITE_DOMAIN}`,
      url: `${SITE_URL}/sobre-nosotros/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };
  if (hasPhoto && article.image) {
    articleJsonLd.image = [`${SITE_URL}${article.image}`];
  }

  const itemListJsonLd =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <div className="pb-16">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* Dual Variant Header: Photo (20 Flagship Transactional) vs Typographic Technical (Rest) */}
      <header className="dusk-stage py-10 sm:py-14">
        <div className="dusk-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#f6e4c4]">{article.title}</span>
          </nav>

          <div
            className={`mt-6 grid gap-8 ${
              hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#d9913b]/50 bg-[#d9913b]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica de Pintura"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>Por Equipo Editorial de {SITE_DOMAIN}</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>
                  Actualizado: {article.updatedAt || article.publishedAt}
                </time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {article.paintSpecBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.paintSpecBadge.surfaceType && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Superficie:{" "}
                      <strong className="text-[#f6e4c4]">{article.paintSpecBadge.surfaceType}</strong>
                    </span>
                  )}
                  {article.paintSpecBadge.coveragePerLiter && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Rendimiento:{" "}
                      <strong className="text-sky-300">{article.paintSpecBadge.coveragePerLiter}</strong>
                    </span>
                  )}
                  {article.paintSpecBadge.coatsRecommended && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Manos: <strong>{article.paintSpecBadge.coatsRecommended}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#12151a] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </figure>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <article className="prose-cpc lg:col-span-8">
          {/* Transparent Affiliate Disclosure near Top */}
          <p className="!mb-5 rounded-xl border border-[#e4e2da] bg-white px-4 py-2.5 font-mono !text-[11px] !leading-relaxed !text-slate-500">
            Transparencia de afiliados: {SITE_DOMAIN} participa en el Programa de Afiliados de Amazon (España y USA/Latam). Si compras desde nuestras recomendaciones verificadas, recibimos una pequeña comisión sin coste adicional para ti.
          </p>

          {/* Direct Answer / Quick Verdict Box (Featured Snippets & Retention) */}
          <section className="rounded-2xl border-l-4 border-[#d9913b] bg-white p-5 shadow-sm sm:p-6">
            <p className="!mb-1.5 font-mono !text-[11px] font-bold uppercase tracking-wider !text-[#a5641a]">
              {article.type === "transactional"
                ? "Veredicto Rápido del Equipo Técnico"
                : "Respuesta Directa y Puntos Clave"}
            </p>
            <p className="!mb-0 !text-[15px] !font-medium !leading-relaxed !text-[#12151a]">
              {article.directAnswer}
            </p>
            {article.paintSpecBadge?.keyAlert && (
              <p className="!mb-0 mt-3 rounded-xl bg-amber-50 px-3.5 py-2.5 !text-xs !font-semibold !text-amber-950">
                Aviso de obra: {article.paintSpecBadge.keyAlert}
              </p>
            )}
          </section>

          {/* Mobile/Inline TOC for Google Jump Links */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-6 rounded-2xl border border-[#e4e2da] bg-white p-5"
            >
              <p className="!mb-2.5 font-mono !text-xs font-bold uppercase tracking-wider !text-slate-500">
                En esta guía verás
              </p>
              <ol className="grid gap-1.5 sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id} className="text-sm">
                    <a
                      href={`#${item.id}`}
                      className="font-medium text-slate-700 hover:text-[#a5641a] hover:underline"
                    >
                      {idx + 1}. {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Transactional Top Comparison Table */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="mt-8 scroll-mt-24">
              <h2>Tabla comparativa rápida de modelos reales</h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Detailed Product Cards */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-8 scroll-mt-24 space-y-6">
              <h2>
                {article.transactionalSubtype === "single-product"
                  ? "Análisis técnico del modelo protagonista y alternativas en Amazon"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Análisis detallado de los modelos comparados"
                  : "Análisis individual de los mejores modelos en Amazon"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="rounded-2xl border border-[#e4e2da] bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      {prod.badge && (
                        <span className="inline-flex rounded-full bg-[#171a1e] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                          {prod.badge}
                        </span>
                      )}
                      <h3 className="!mt-2 !mb-1 font-display !text-xl font-extrabold !text-[#12151a]">
                        {idx + 1}. {prod.name}
                      </h3>
                      <p className="!mb-0 !text-xs font-semibold !text-[#a5641a]">
                        Ideal para: {prod.bestFor}
                      </p>
                    </div>
                    {prod.priceRange && (
                      <span className="rounded-xl bg-[#f7f6f2] px-3 py-1.5 font-mono text-xs font-bold text-[#12151a]">
                        {prod.priceRange}
                      </span>
                    )}
                  </div>

                  {/* Mini Technical Strip */}
                  {(prod.surfaceType || prod.coverage || prod.finishOrPower) && (
                    <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-slate-600">
                      {prod.surfaceType && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1">
                          Uso: <strong>{prod.surfaceType}</strong>
                        </span>
                      )}
                      {prod.coverage && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1">
                          Rendimiento/Capacidad: <strong>{prod.coverage}</strong>
                        </span>
                      )}
                      {prod.finishOrPower && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1">
                          Clave: <strong>{prod.finishOrPower}</strong>
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-4">{prod.analysis}</p>

                  {prod.keySpecs?.length > 0 && (
                    <ul className="my-4 space-y-1.5 rounded-xl bg-[#faf9f5] p-4 text-sm text-slate-700">
                      {prod.keySpecs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <span className="font-bold text-[#a5641a]">•</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                      <p className="!mb-2 font-mono !text-[11px] font-bold uppercase !text-emerald-900">
                        Puntos fuertes
                      </p>
                      <ul className="space-y-1 text-xs leading-relaxed text-emerald-950">
                        {prod.pros.map((pro) => (
                          <li key={pro}>✓ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4">
                      <p className="!mb-2 font-mono !text-[11px] font-bold uppercase !text-rose-900">
                        Aspectos a mejorar
                      </p>
                      <ul className="space-y-1 text-xs leading-relaxed text-rose-950">
                        {prod.cons.map((con) => (
                          <li key={con}>✕ {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <AmazonButton
                      queryES={prod.queryES}
                      queryUS={prod.queryUS}
                      asinES={prod.asinES}
                      asinUS={prod.asinUS}
                      label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Editorial Sections */}
          {(article.sections || []).map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={`${secId}-${idx}`} id={secId} className="mt-8 scroll-mt-24">
                {(sec.level || 2) === 3 ? <h3>{sec.heading}</h3> : <h2>{sec.heading}</h2>}
                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 rounded-2xl border border-[#e4e2da] bg-white p-5 text-sm text-slate-700">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-0.5 font-bold text-[#d9913b]">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && <DataTable table={sec.table} />}
                {sec.callout && (
                  <div className="my-5 rounded-2xl border border-[#d9913b]/35 bg-[#fdf8ee] p-5">
                    <p className="!mb-1 font-mono !text-[11px] font-bold uppercase tracking-wider !text-[#a5641a]">
                      {sec.callout.label}
                    </p>
                    <p className="!mb-0 !text-sm !text-slate-800">{sec.callout.text}</p>
                  </div>
                )}
              </section>
            );
          })}

          {/* Informational Contextual Amazon Product Box (Mandatory on 100% of informational pages) */}
          {article.type === "informational" && (
            <div className="my-8">
              {article.products && article.products.length > 0 ? (
                <AmazonProductCard
                  product={{
                    id: article.slug,
                    badge: article.products[0].badge || "Producto Recomendado para esta Guía",
                    title: article.products[0].name,
                    subtitle: article.products[0].analysis,
                    features: article.products[0].keySpecs || article.products[0].pros || [],
                    queryES: article.products[0].queryES,
                    queryUS: article.products[0].queryUS,
                    asinES: article.products[0].asinES,
                    asinUS: article.products[0].asinUS,
                    ctaLabel: "Ver precio en Amazon",
                  }}
                />
              ) : (
                <AmazonProductCard product={fallbackAmazon} />
              )}
            </div>
          )}

          {/* Buyer's Guide Section (Transactional) */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="mt-8 scroll-mt-24 rounded-2xl border border-[#e4e2da] bg-white p-6"
            >
              <h2 className="!mt-0">{article.buyersGuide.heading}</h2>
              {article.buyersGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}

          {/* FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2>Preguntas frecuentes</h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((f) => (
                  <details
                    key={f.question}
                    className="group rounded-2xl border border-[#e4e2da] bg-white p-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#12151a]">
                      <span>{f.question}</span>
                      <span className="font-mono text-lg text-[#d9913b] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="!mb-0 mt-3 !text-sm !leading-relaxed !text-slate-600">
                      {f.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Authority Box */}
          <section className="mt-10 rounded-2xl border border-[#e4e2da] bg-[#171a1e] p-6 text-slate-200">
            <p className="!mb-1 font-mono !text-[11px] font-bold uppercase tracking-wider !text-[#f6e4c4]">
              Metodología Editorial y Verificación E-E-A-T
            </p>
            <p className="!mb-3 !text-sm !leading-relaxed !text-slate-300">
              Todas las fichas técnicas, rendimientos en m²/L, equivalencias en galones y comparativas de {SITE_DOMAIN} se contrastan con hojas técnicas oficiales de fabricantes (Bruguer, Titanlux, Zinsser, Sika, Bosch, Wagner, Graco, Purdy, Wooster, Tesa y 3M) y experiencia real en obra residencial. Sitio editado bajo responsabilidad de {LEGAL_OWNER.name}.
            </p>
            <Link
              href="/sobre-nosotros/"
              className="font-mono text-xs font-bold text-[#f6e4c4] hover:underline"
            >
              Cómo investigamos y evaluamos los productos →
            </Link>
          </section>
        </article>

        {/* RIGHT SIDEBAR: Calculator CTA + Related Published Cluster Articles */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl border border-[#d9913b]/40 bg-[#171a1e] p-6 text-white shadow-lg">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                Herramienta Gratuita
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                Calcula tus litros y presupuesto exactos
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Introduce largo, ancho, alto, tipo de pared y herramienta (rodillo, HVLP o Airless) para saber cuántos botes o galones comprar sin pasarte.
              </p>
              <Link
                href="/calculadora/"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#f4f3eb] px-4 py-3 font-display text-xs font-extrabold text-[#14171c] hover:bg-white"
              >
                Abrir Calculadora de Pintura →
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-[#e4e2da] bg-white p-5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">
                  Guías y comparativas relacionadas
                </h3>
                <ul className="mt-4 space-y-3.5">
                  {related.map((r) => (
                    <li key={r.slug} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                      <Link href={`/${r.slug}/`} className="group block">
                        <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                          {r.type === "transactional" && r.transactionalSubtype
                            ? SUBTYPE_LABELS[r.transactionalSubtype]
                            : "Guía Técnica"}
                        </span>
                        <p className="mt-0.5 font-display text-sm font-bold leading-snug text-[#12151a] group-hover:text-[#a5641a]">
                          {r.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
