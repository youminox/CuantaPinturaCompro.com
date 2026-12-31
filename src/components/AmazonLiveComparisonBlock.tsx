"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_TAG_ES,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonCreatorsBundle,
  formatAmazonFetchedAt,
  pickInStockAlternatives,
  pickPrimaryLiveItem,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

type ViewMode = "cards" | "table";

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [liveByIndex, setLiveByIndex] = useState<
    Record<number, AmazonLiveItem | null>
  >({});
  const [altsByIndex, setAltsByIndex] = useState<
    Record<number, AmazonLiveItem[]>
  >({});
  const [variationsByIndex, setVariationsByIndex] = useState<
    Record<number, AmazonLiveVariation[]>
  >({});
  const [selectedVariationByIndex, setSelectedVariationByIndex] = useState<
    Record<number, AmazonLiveVariation | null>
  >({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const queryFingerprint = useMemo(
    () =>
      products
        .map((p) => `${p.asinES || ""}|${p.queryES || ""}`)
        .join("||"),
    [products]
  );

  useEffect(() => {
    setSelectedVariationByIndex({});
    setVariationsByIndex({});
    setFailedImages({});

    if (region !== "ES" || products.length === 0) {
      setLiveByIndex({});
      setAltsByIndex({});
      return;
    }

    let cancelled = false;
    const asins = products
      .map((p) => p.asinES)
      .filter((a): a is string => Boolean(a));
    const searchQueries = products
      .map((p) => p.queryES)
      .filter((q): q is string => Boolean(q));

    fetchAmazonCreatorsBundle({
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
      asins,
      searchQueries,
      variationAsin: products[0]?.asinES || undefined,
    }).then((res) => {
      if (cancelled) return;

      const nextLive: Record<number, AmazonLiveItem | null> = {};
      const nextAlts: Record<number, AmazonLiveItem[]> = {};
      const asinsForVariations: Array<{ idx: number; asin: string }> = [];

      products.forEach((prod, idx) => {
        const direct = prod.asinES ? res.items[prod.asinES] : null;
        const list = prod.queryES ? res.searches[prod.queryES] : [];
        const chosen = direct || pickPrimaryLiveItem(list);
        nextLive[idx] = chosen || null;
        nextAlts[idx] = pickInStockAlternatives(list, chosen?.asin);
        if (chosen?.asin && idx < 3) {
          asinsForVariations.push({ idx, asin: chosen.asin });
        }
      });

      setLiveByIndex(nextLive);
      setAltsByIndex(nextAlts);

      if (res.variations.length > 1) {
        setVariationsByIndex((prev) => ({ ...prev, 0: res.variations }));
      }

      // Fetch GetVariations for up to top 3 resolved ASINs (deduplicated & cached)
      for (const target of asinsForVariations) {
        if (target.idx === 0 && products[0]?.asinES && res.variations.length > 0) {
          continue;
        }
        fetchAmazonCreatorsBundle({
          country: "ES",
          partnerTag: AMAZON_TAG_ES,
          variationAsin: target.asin,
        }).then((vRes) => {
          if (!cancelled && vRes.variations.length > 1) {
            setVariationsByIndex((prev) => ({
              ...prev,
              [target.idx]: vRes.variations,
            }));
          }
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, queryFingerprint, products]);

  const getEffectiveProductState = (prod: ArticleProduct, idx: number) => {
    const liveItem = region === "ES" ? liveByIndex[idx] || null : null;
    const selectedVar = region === "ES" ? selectedVariationByIndex[idx] || null : null;
    const isLiveES = region === "ES" && Boolean(liveItem);

    const imageUrl = isLiveES
      ? selectedVar?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;

    const priceDisplay = isLiveES
      ? selectedVar?.price_display ?? liveItem?.price_display ?? null
      : null;
    const listPriceDisplay = isLiveES
      ? selectedVar?.list_price_display ?? liveItem?.list_price_display ?? null
      : null;
    const savingsPct = isLiveES
      ? selectedVar?.savings_percentage ?? liveItem?.savings_percentage ?? null
      : null;
    const inStock = isLiveES
      ? selectedVar
        ? selectedVar.in_stock
        : Boolean(liveItem?.in_stock)
      : false;
    const outOfStock = isLiveES
      ? selectedVar
        ? selectedVar.is_out_of_stock
        : Boolean(liveItem?.is_out_of_stock)
      : false;
    const liveUrlES = isLiveES
      ? selectedVar?.detail_page_url || liveItem?.detail_page_url || null
      : null;
    const showLivePrice = isLiveES && Boolean(priceDisplay);
    const ctaHref =
      region === "ES" && liveUrlES
        ? liveUrlES
        : buildAmazonUrl(
            {
              queryES: prod.queryES,
              queryUS: prod.queryUS,
              asinES: liveItem?.asin || prod.asinES,
              asinUS: prod.asinUS,
            },
            region
          );

    return {
      liveItem,
      selectedVar,
      isLiveES,
      imageUrl,
      priceDisplay,
      listPriceDisplay,
      savingsPct,
      inStock,
      outOfStock,
      liveUrlES,
      showLivePrice,
      ctaHref,
    };
  };

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    for (let i = 0; i < products.length; i++) {
      const it = liveByIndex[i];
      if (it?.price_display && it.fetched_at) {
        return formatAmazonFetchedAt(it.fetched_at);
      }
    }
    return "";
  }, [region, liveByIndex, products.length]);

  const anyLivePriceES = Boolean(latestFetchedAt);

  return (
    <section id="modelos-analizados" className="mt-8 scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="!my-0">{heading}</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Region Switcher */}
          <div className="inline-flex rounded-xl border border-[#e4e2da] bg-white p-1 font-mono text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`rounded-lg px-2.5 py-1 transition-colors ${
                region === "ES"
                  ? "bg-[#171a1e] text-[#f6e4c4]"
                  : "text-slate-600 hover:text-[#12151a]"
              }`}
            >
              España (ES)
            </button>
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`rounded-lg px-2.5 py-1 transition-colors ${
                region === "US"
                  ? "bg-[#171a1e] text-[#f6e4c4]"
                  : "text-slate-600 hover:text-[#12151a]"
              }`}
            >
              USA / Latam
            </button>
          </div>

          {/* Cards vs Table Toggle */}
          <div
            className="inline-flex rounded-xl border border-[#e4e2da] bg-white p-1 font-mono text-[11px] font-bold"
            role="tablist"
            aria-label="Modo de visualización de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-lg px-3 py-1 transition-colors ${
                viewMode === "cards"
                  ? "bg-[#d9913b] text-[#12151a]"
                  : "text-slate-600 hover:text-[#12151a]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-lg px-3 py-1 transition-colors ${
                viewMode === "table"
                  ? "bg-[#d9913b] text-[#12151a]"
                  : "text-slate-600 hover:text-[#12151a]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="overflow-x-auto rounded-2xl border border-[#e4e2da] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#171a1e] text-xs uppercase tracking-wider text-[#f6e4c4]">
              <tr>
                <th className="px-4 py-3 font-mono font-bold">Modelo</th>
                <th className="px-4 py-3 font-mono font-bold">Ideal para</th>
                <th className="px-4 py-3 font-mono font-bold">Clave técnica</th>
                {anyLivePriceES && (
                  <th className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                    Amazon.es hoy
                  </th>
                )}
                <th className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                  Enlace
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((prod, idx) => {
                const st = getEffectiveProductState(prod, idx);
                const imgKey = `tbl-${idx}-${st.imageUrl || ""}`;
                return (
                  <tr
                    key={`${prod.name}-${idx}`}
                    className={idx % 2 === 1 ? "bg-[#faf9f5]" : "bg-white"}
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex items-center gap-3">
                        {st.imageUrl && !failedImages[imgKey] && (
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#e4e2da] bg-white p-1 flex items-center justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={st.imageUrl}
                              alt={prod.name}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((p) => ({ ...p, [imgKey]: true }))
                              }
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          {prod.badge && (
                            <span className="inline-block rounded bg-[#171a1e] px-2 py-0.5 font-mono text-[10px] font-bold text-[#f6e4c4]">
                              {prod.badge}
                            </span>
                          )}
                          <p className="!my-1 font-display text-sm font-extrabold text-[#12151a]">
                            {idx + 1}. {prod.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-slate-600">
                      {prod.bestFor}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-slate-700">
                      {prod.finishOrPower || prod.coverage || prod.surfaceType || "—"}
                    </td>
                    {anyLivePriceES && (
                      <td className="whitespace-nowrap px-4 py-3.5 align-top">
                        {st.showLivePrice ? (
                          <div className="space-y-0.5">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-display text-base font-extrabold text-[#12151a]">
                                {st.priceDisplay}
                              </span>
                              {st.listPriceDisplay &&
                                st.listPriceDisplay !== st.priceDisplay && (
                                  <span className="font-mono text-[11px] text-slate-400 line-through">
                                    {st.listPriceDisplay}
                                  </span>
                                )}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {typeof st.savingsPct === "number" &&
                                st.savingsPct > 0 && (
                                  <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{st.savingsPct}%
                                  </span>
                                )}
                              {st.inStock && (
                                <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                                  ✓ En stock
                                </span>
                              )}
                              {st.outOfStock && (
                                <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                  Sin stock
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="font-mono text-[11px] text-slate-500">
                            Consultar en Amazon
                          </span>
                        )}
                      </td>
                    )}
                    <td className="whitespace-nowrap px-4 py-3.5 align-top">
                      <a
                        href={st.ctaHref}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl bg-[#d9913b] px-3 py-2 font-display text-xs font-extrabold text-[#12151a] transition-colors hover:bg-[#e5a24d]"
                      >
                        Ver en {region === "ES" ? "Amazon.es" : "Amazon.com"} ↗
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const st = getEffectiveProductState(prod, idx);
            const variations = region === "ES" ? variationsByIndex[idx] || [] : [];
            const alternatives = region === "ES" ? altsByIndex[idx] || [] : [];
            const imgKey = `card-${idx}-${st.imageUrl || ""}`;

            return (
              <div
                key={`${prod.name}-${idx}`}
                className="rounded-2xl border border-[#e4e2da] bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {st.imageUrl && !failedImages[imgKey] && (
                    <a
                      href={st.ctaHref}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e4e2da] bg-white p-3 sm:h-40 sm:w-40"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={st.imageUrl}
                        alt={st.liveItem?.title || prod.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((p) => ({ ...p, [imgKey]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    </a>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {prod.badge && (
                        <span className="inline-flex rounded-full bg-[#171a1e] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                          {prod.badge}
                        </span>
                      )}
                      {st.showLivePrice && st.inStock && (
                        <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900">
                          ✓ En stock
                        </span>
                      )}
                      {st.showLivePrice &&
                        typeof st.savingsPct === "number" &&
                        st.savingsPct > 0 && (
                          <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                            -{st.savingsPct}%
                          </span>
                        )}
                    </div>

                    <h3 className="!mt-2 !mb-1 font-display !text-xl font-extrabold !text-[#12151a]">
                      {idx + 1}. {prod.name}
                    </h3>
                    <p className="!mb-0 !text-xs font-semibold !text-[#a5641a]">
                      Ideal para: {prod.bestFor}
                    </p>

                    {/* Strict Hybrid Mode: live EUR pricing ONLY when region === ES && live && price_display */}
                    {st.showLivePrice && (
                      <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                        <span className="font-display text-2xl font-extrabold text-[#12151a]">
                          {st.priceDisplay}
                        </span>
                        {st.listPriceDisplay &&
                          st.listPriceDisplay !== st.priceDisplay && (
                            <span className="font-mono text-sm text-slate-400 line-through">
                              {st.listPriceDisplay}
                            </span>
                          )}
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          Amazon.es
                        </span>
                      </div>
                    )}

                    {/* Out-of-stock amber alert + automatic SearchItems alternatives */}
                    {st.outOfStock && (
                      <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3">
                        <p className="!mb-0 font-mono !text-xs font-bold !text-amber-900">
                          ⚠ Temporalmente sin stock en Amazon.es
                        </p>
                        {alternatives.length > 0 && (
                          <div className="mt-2 space-y-1.5">
                            <p className="!mb-0 font-mono !text-[10px] font-semibold uppercase tracking-wider !text-amber-800">
                              Alternativas en stock ahora mismo:
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                              {alternatives.slice(0, 2).map((alt) => (
                                <a
                                  key={alt.asin}
                                  href={alt.detail_page_url || undefined}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  className="flex items-center gap-2 rounded-lg border border-amber-200 bg-white p-2 text-xs transition-colors hover:border-[#d9913b]"
                                >
                                  {(alt.image_medium_url || alt.image_large_url) && (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img
                                      src={
                                        alt.image_medium_url ||
                                        alt.image_large_url ||
                                        ""
                                      }
                                      alt={alt.title || "Alternativa disponible"}
                                      loading="lazy"
                                      className="h-10 w-10 shrink-0 rounded bg-white object-contain p-0.5"
                                    />
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <p className="!my-0 truncate font-semibold !text-[#12151a]">
                                      {alt.title || alt.asin}
                                    </p>
                                    <p className="!my-0 font-mono !text-[10px] !text-emerald-700">
                                      {alt.price_display
                                        ? `${alt.price_display} · `
                                        : ""}
                                      ✓ En stock
                                    </p>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Interactive GetVariations Selector */}
                    {variations.length > 1 && (
                      <div className="mt-3">
                        <p className="!mb-1.5 font-mono !text-[10px] font-bold uppercase tracking-wider !text-slate-500">
                          Selecciona formato o variante en Amazon.es:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {variations.slice(0, 6).map((v) => {
                            const isActive =
                              st.selectedVar?.asin === v.asin ||
                              (!st.selectedVar && st.liveItem?.asin === v.asin);
                            return (
                              <button
                                key={v.asin}
                                type="button"
                                onClick={() =>
                                  setSelectedVariationByIndex((prev) => ({
                                    ...prev,
                                    [idx]: v,
                                  }))
                                }
                                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                                  isActive
                                    ? "border-[#171a1e] bg-[#171a1e] text-[#f6e4c4]"
                                    : "border-slate-300 bg-white text-slate-700 hover:border-[#d9913b]"
                                }`}
                              >
                                {v.label}
                                {v.price_display ? ` · ${v.price_display}` : ""}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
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
                    asinES={st.liveItem?.asin || prod.asinES}
                    asinUS={prod.asinUS}
                    liveUrlES={st.liveUrlES}
                    region={region}
                    onRegionChange={setRegion}
                    label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Amazon Associates legal timestamp footer ONLY when ES live prices are visible */}
      {anyLivePriceES && (
        <p className="!my-0 rounded-xl border border-[#e4e2da] bg-[#faf9f5] px-4 py-2.5 font-mono !text-[11px] !text-slate-500">
          Precios y disponibilidad en Amazon.es consultados el {latestFetchedAt}. Los precios y el stock pueden variar en cualquier momento en el momento de la compra.
        </p>
      )}
    </section>
  );
}
