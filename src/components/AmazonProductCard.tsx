"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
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

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  compact?: boolean;
  region?: AmazonStoreRegion;
  onRegionChange?: (region: AmazonStoreRegion) => void;
  initialLiveItem?: AmazonLiveItem | null;
  initialAlternatives?: AmazonLiveItem[];
  skipAutoFetch?: boolean;
}

export default function AmazonProductCard({
  product,
  compact = false,
  region: controlledRegion,
  onRegionChange,
  initialLiveItem,
  initialAlternatives,
  skipAutoFetch = false,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");
  const [liveItem, setLiveItem] = useState<AmazonLiveItem | null>(
    initialLiveItem ?? null
  );
  const [alternatives, setAlternatives] = useState<AmazonLiveItem[]>(
    initialAlternatives ?? []
  );
  const [variations, setVariations] = useState<AmazonLiveVariation[]>([]);
  const [selectedVariation, setSelectedVariation] =
    useState<AmazonLiveVariation | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = controlledRegion || internalRegion;

  useEffect(() => {
    if (!controlledRegion) {
      setInternalRegion(detectUserAmazonRegion());
    }
  }, [controlledRegion]);

  useEffect(() => {
    if (initialLiveItem !== undefined) {
      setLiveItem(initialLiveItem);
      setSelectedVariation(null);
      setImgFailed(false);
    }
  }, [initialLiveItem]);

  useEffect(() => {
    if (initialAlternatives !== undefined) {
      setAlternatives(initialAlternatives);
    }
  }, [initialAlternatives]);

  useEffect(() => {
    setImgFailed(false);
    setSelectedVariation(null);
    setVariations([]);

    if (skipAutoFetch || region !== "ES") {
      if (region !== "ES") {
        setLiveItem(null);
        setAlternatives([]);
      }
      return;
    }

    let cancelled = false;
    fetchAmazonCreatorsBundle({
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.queryES ? [product.queryES] : [],
      variationAsin: product.asinES || undefined,
    }).then((res) => {
      if (cancelled) return;
      const directItem = product.asinES ? res.items[product.asinES] : null;
      const searchList = product.queryES ? res.searches[product.queryES] : [];
      const chosen = directItem || pickPrimaryLiveItem(searchList);
      setLiveItem(chosen || null);
      setAlternatives(pickInStockAlternatives(searchList, chosen?.asin));
      if (res.variations.length > 1) {
        setVariations(res.variations);
      } else if (chosen?.asin && !product.asinES) {
        fetchAmazonCreatorsBundle({
          country: "ES",
          partnerTag: AMAZON_TAG_ES,
          variationAsin: chosen.asin,
        }).then((vRes) => {
          if (!cancelled && vRes.variations.length > 1) {
            setVariations(vRes.variations);
          }
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [product.id, product.asinES, product.queryES, region, skipAutoFetch]);

  const isLiveES = region === "ES" && Boolean(liveItem);
  const displayImage =
    isLiveES && !imgFailed
      ? selectedVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;

  const activePriceDisplay = isLiveES
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isLiveES
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isLiveES
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isLiveES
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isLiveES
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeLiveUrlES = isLiveES
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const showLivePrice = isLiveES && Boolean(activePriceDisplay);
  const fetchedAtFormatted = showLivePrice
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : "";

  const handleRegionChange = (next: AmazonStoreRegion) => {
    if (onRegionChange) {
      onRegionChange(next);
    } else {
      setInternalRegion(next);
    }
  };

  return (
    <aside
      className={`rounded-2xl border border-[#d9913b]/40 bg-gradient-to-br from-white via-[#fdfaf3] to-[#f7f2e7] shadow-sm ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {displayImage && (
          <a
            href={activeLiveUrlES || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className={`shrink-0 overflow-hidden rounded-xl border border-[#e4e2da] bg-white p-3 flex items-center justify-center shadow-xs ${
              compact ? "h-32 w-full sm:h-32 sm:w-32" : "h-40 w-full sm:h-40 sm:w-40"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={displayImage}
              alt={liveItem?.title || product.title}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-[#171a1e] px-3 py-1 font-mono text-[11px] font-bold text-[#f6e4c4]">
              {product.badge}
            </span>
            {showLivePrice && activeInStock && (
              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900">
                ✓ En stock
              </span>
            )}
            {showLivePrice &&
              typeof activeSavingsPct === "number" &&
              activeSavingsPct > 0 && (
                <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
          </div>

          <h3 className="mt-2.5 font-display text-lg font-extrabold text-[#12151a] sm:text-xl">
            {product.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600">{product.subtitle}</p>

          {/* Strict Hybrid Mode: live EUR pricing ONLY when region === ES && live && price_display */}
          {showLivePrice && (
            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-2xl font-extrabold text-[#12151a]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay &&
                activeListPriceDisplay !== activePriceDisplay && (
                  <span className="font-mono text-sm text-slate-400 line-through">
                    {activeListPriceDisplay}
                  </span>
                )}
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Amazon.es
              </span>
            </div>
          )}

          {/* Out-of-stock alert + automatic in-stock alternatives */}
          {activeOutOfStock && (
            <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3">
              <p className="font-mono text-xs font-bold text-amber-900">
                ⚠ Temporalmente sin stock en Amazon.es
              </p>
              {alternatives.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                    Alternativas disponibles ahora en stock:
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
                            src={alt.image_medium_url || alt.image_large_url || ""}
                            alt={alt.title || "Alternativa en stock"}
                            loading="lazy"
                            className="h-10 w-10 shrink-0 rounded bg-white object-contain p-0.5"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-[#12151a]">
                            {alt.title || alt.asin}
                          </p>
                          <p className="font-mono text-[10px] text-emerald-700">
                            {alt.price_display ? `${alt.price_display} · ` : ""}✓ En stock
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Variations selector (GetVariations) when > 1 option */}
          {isLiveES && variations.length > 1 && (
            <div className="mt-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Formatos / Variantes en Amazon.es:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isActive =
                    selectedVariation?.asin === v.asin ||
                    (!selectedVariation && liveItem?.asin === v.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => {
                        setSelectedVariation(v);
                        setImgFailed(false);
                      }}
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

      {product.features.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-0.5 font-bold text-[#a5641a]">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e2da] pt-4">
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          liveUrlES={activeLiveUrlES}
          label={product.ctaLabel}
          region={region}
          onRegionChange={handleRegionChange}
          compact={compact}
        />
        <span className="font-mono text-[10px] text-slate-500">
          {fetchedAtFormatted
            ? `Precio y stock Amazon.es consultados el ${fetchedAtFormatted}. Sujetos a cambios.`
            : "Enlace de afiliado Amazon · Sin coste extra"}
        </span>
      </div>
    </aside>
  );
}
