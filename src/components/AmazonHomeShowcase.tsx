"use client";

import { useEffect, useMemo, useState } from "react";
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

interface HomeShowcaseItem {
  id: string;
  badge: string;
  category: string;
  title: string;
  summary: string;
  queryES: string;
  queryUS: string;
  ctaLabel: string;
}

const HOME_STAR_PRODUCTS: HomeShowcaseItem[] = [
  {
    id: "bruguer-ultra-resist-home",
    badge: "Pintura Lavable #1",
    category: "Paredes Interior",
    title: "Bruguer Ultra Resist Mate Blanco",
    summary:
      "Pintura plástica hidrofóbica repelente a manchas líquidas, gran cubrición (10–12 m²/L) y acabado mate lavable.",
    queryES: "Bruguer Ultra Resist pintura plastica mate blanco 4L",
    queryUS: "interior washable matte wall paint white gallon",
    ctaLabel: "Ver en Amazon",
  },
  {
    id: "pentrilo-rodillo-microfibra-home",
    badge: "Cero Salpicaduras",
    category: "Rodillo Antigota",
    title: "Rodillo Antigoteo Microfibra Profesional",
    summary:
      "Microfibra densa de alta carga para paredes lisas y pladur con acabado uniforme sin pelusas ni piel de naranja.",
    queryES: "Pentrilo rodillo antigoteo microfibra pared lisa",
    queryUS: "microfiber paint roller cover 9 inch lint free",
    ctaLabel: "Ver en Amazon",
  },
  {
    id: "bosch-pfs-5000-e-home",
    badge: "Turbina 1.200 W",
    category: "Pistola HVLP",
    title: "Bosch PFS 5000 E AllPaint",
    summary:
      "Pulveriza pintura plástica, esmaltes y barnices con 3 boquillas dedicadas y base sobre ruedas de 4 m de manguera.",
    queryES: "Bosch PFS 5000 E pistola de pintar electrica",
    queryUS: "Wagner FLEXiO 590 HVLP paint sprayer",
    ctaLabel: "Ver en Amazon",
  },
  {
    id: "3m-scotchblue-tape-home",
    badge: "Corte Sin Sangrado",
    category: "Cinta de Carrocero",
    title: "3M ScotchBlue Cinta de Pintor",
    summary:
      "Adhesión limpia multisuperficie para perfiles precisos en rodapiés, marcos y techos sin arrancar pintura al retirar.",
    queryES: "3M ScotchBlue cinta de pintor carrocero",
    queryUS: "3M ScotchBlue original multi-surface painters tape",
    ctaLabel: "Ver en Amazon",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveItem | null>>({});
  const [altsMap, setAltsMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [variationsMap, setVariationsMap] = useState<
    Record<string, AmazonLiveVariation[]>
  >({});
  const [selectedVarMap, setSelectedVarMap] = useState<
    Record<string, AmazonLiveVariation | null>
  >({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  useEffect(() => {
    setSelectedVarMap({});
    setVariationsMap({});
    setFailedImages({});

    if (region !== "ES") {
      setLiveMap({});
      setAltsMap({});
      return;
    }

    let cancelled = false;
    fetchAmazonCreatorsBundle({
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
      searchQueries: HOME_STAR_PRODUCTS.map((p) => p.queryES),
    }).then((res) => {
      if (cancelled) return;
      const nextLive: Record<string, AmazonLiveItem | null> = {};
      const nextAlts: Record<string, AmazonLiveItem[]> = {};

      for (const item of HOME_STAR_PRODUCTS) {
        const list = res.searches[item.queryES] || [];
        const chosen = pickPrimaryLiveItem(list);
        nextLive[item.id] = chosen;
        nextAlts[item.id] = pickInStockAlternatives(list, chosen?.asin);

        if (chosen?.asin) {
          fetchAmazonCreatorsBundle({
            country: "ES",
            partnerTag: AMAZON_TAG_ES,
            variationAsin: chosen.asin,
          }).then((vRes) => {
            if (!cancelled && vRes.variations.length > 1) {
              setVariationsMap((prev) => ({ ...prev, [item.id]: vRes.variations }));
            }
          });
        }
      }

      setLiveMap(nextLive);
      setAltsMap(nextAlts);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    for (const item of HOME_STAR_PRODUCTS) {
      const live = liveMap[item.id];
      if (live?.price_display && live.fetched_at) {
        return formatAmazonFetchedAt(live.fetched_at);
      }
    }
    return "";
  }, [region, liveMap]);

  return (
    <div className="rounded-3xl border border-[#d9913b]/35 bg-gradient-to-br from-white via-[#fdfaf3] to-[#f7f2e7] p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex rounded-full bg-[#171a1e] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
            Selección Destacada en Amazon
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
            Básicos estrella para pintar tu casa con acabado profesional
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Pintura plástica lavable, rodillo antigoteo de microfibra, pistola eléctrica HVLP y cinta de precisión verificados por nuestro equipo técnico.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#e4e2da] bg-white p-1 font-mono text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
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
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              region === "US"
                ? "bg-[#171a1e] text-[#f6e4c4]"
                : "text-slate-600 hover:text-[#12151a]"
            }`}
          >
            USA / Latam
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HOME_STAR_PRODUCTS.map((item) => {
          const live = region === "ES" ? liveMap[item.id] || null : null;
          const selectedVar = region === "ES" ? selectedVarMap[item.id] || null : null;
          const variations = region === "ES" ? variationsMap[item.id] || [] : [];
          const alts = region === "ES" ? altsMap[item.id] || [] : [];
          const isLiveES = region === "ES" && Boolean(live);

          const imageUrl = isLiveES
            ? selectedVar?.image_url ||
              live?.image_large_url ||
              live?.image_medium_url ||
              null
            : null;
          const priceDisplay = isLiveES
            ? selectedVar?.price_display ?? live?.price_display ?? null
            : null;
          const listPriceDisplay = isLiveES
            ? selectedVar?.list_price_display ?? live?.list_price_display ?? null
            : null;
          const savingsPct = isLiveES
            ? selectedVar?.savings_percentage ?? live?.savings_percentage ?? null
            : null;
          const inStock = isLiveES
            ? selectedVar
              ? selectedVar.in_stock
              : Boolean(live?.in_stock)
            : false;
          const outOfStock = isLiveES
            ? selectedVar
              ? selectedVar.is_out_of_stock
              : Boolean(live?.is_out_of_stock)
            : false;
          const showLivePrice = isLiveES && Boolean(priceDisplay);
          const href =
            isLiveES && (selectedVar?.detail_page_url || live?.detail_page_url)
              ? (selectedVar?.detail_page_url || live?.detail_page_url)!
              : buildAmazonUrl(
                  {
                    queryES: item.queryES,
                    queryUS: item.queryUS,
                    asinES: live?.asin,
                  },
                  region
                );
          const imgKey = `${item.id}-${imageUrl || ""}`;

          return (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e4e2da] bg-white p-4 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="rounded-full bg-[#171a1e] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#f6e4c4]">
                  {item.badge}
                </span>
                {showLivePrice &&
                  typeof savingsPct === "number" &&
                  savingsPct > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                      -{savingsPct}%
                    </span>
                  )}
              </div>

              {imageUrl && !failedImages[imgKey] && (
                <a
                  href={href}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="mt-3 flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-[#ece9df] bg-white p-2.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt={live?.title || item.title}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                    }
                    className="h-full w-full object-contain"
                  />
                </a>
              )}

              <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#a5641a]">
                {item.category}
              </p>
              <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-[#12151a]">
                {item.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                {item.summary}
              </p>

              {/* Strict Hybrid Mode: live EUR pricing ONLY in ES when live && price_display */}
              {showLivePrice && (
                <div className="mt-3 flex flex-wrap items-baseline gap-2 border-t border-slate-100 pt-2.5">
                  <span className="font-display text-xl font-extrabold text-[#12151a]">
                    {priceDisplay}
                  </span>
                  {listPriceDisplay && listPriceDisplay !== priceDisplay && (
                    <span className="font-mono text-xs text-slate-400 line-through">
                      {listPriceDisplay}
                    </span>
                  )}
                  {inStock && (
                    <span className="ml-auto rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                      ✓ En stock
                    </span>
                  )}
                </div>
              )}

              {outOfStock && (
                <div className="mt-2.5 rounded-lg border border-amber-300 bg-amber-50 p-2 text-[11px] text-amber-950">
                  <p className="font-mono font-bold">⚠ Temporalmente sin stock</p>
                  {alts[0] && (
                    <a
                      href={alts[0].detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-1 block truncate font-semibold text-[#a5641a] underline"
                    >
                      Ver alternativa en stock →
                    </a>
                  )}
                </div>
              )}

              {variations.length > 1 && (
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {variations.slice(0, 3).map((v) => {
                    const active =
                      selectedVar?.asin === v.asin ||
                      (!selectedVar && live?.asin === v.asin);
                    return (
                      <button
                        key={v.asin}
                        type="button"
                        onClick={() =>
                          setSelectedVarMap((prev) => ({ ...prev, [item.id]: v }))
                        }
                        className={`max-w-full truncate rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                          active
                            ? "border-[#171a1e] bg-[#171a1e] text-[#f6e4c4]"
                            : "border-slate-300 bg-white text-slate-700 hover:border-[#d9913b]"
                        }`}
                      >
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <a
                href={href}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#d9913b] px-3.5 py-2.5 font-display text-xs font-extrabold text-[#12151a] transition-all hover:-translate-y-0.5 hover:bg-[#e5a24d]"
              >
                <span>{item.ctaLabel}</span>
                <span className="font-mono text-[10px] uppercase opacity-80">
                  {region === "ES" ? "Amazon.es" : "Amazon.com"} ↗
                </span>
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e2da] pt-3 font-mono text-[10px] text-slate-500">
        <span>Enlaces de afiliado Amazon · Sin coste adicional para ti</span>
        {latestFetchedAt && (
          <span>
            Precios y disponibilidad en Amazon.es consultados el {latestFetchedAt}. Sujetos a cambios.
          </span>
        )}
      </div>
    </div>
  );
}
