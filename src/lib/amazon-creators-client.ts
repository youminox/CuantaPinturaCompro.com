"use client";

import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  country: AmazonStoreRegion;
  partner_tag: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlightRequests = new Map<string, Promise<AmazonBundleResponse>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + MEMORY_CACHE_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function fetchSingleBundleChunk(payload: {
  country: "ES";
  partner_tag: string;
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResponse> {
  const key = JSON.stringify(payload);
  const existing = inFlightRequests.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: payload.country,
          partner_tag: payload.partner_tag,
          asins: payload.asins,
          search_queries: payload.search_queries,
          variation_asin: payload.variation_asin || "",
        }),
      });
      if (!res.ok) {
        return {
          ok: false,
          live: false,
          country: payload.country,
          partner_tag: payload.partner_tag,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }
      const data = (await res.json()) as Partial<AmazonBundleResponse>;
      return {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: payload.country,
        partner_tag: data?.partner_tag || payload.partner_tag,
        items: (data?.items && typeof data.items === "object" ? data.items : {}) as Record<
          string,
          AmazonLiveItem
        >,
        searches: (data?.searches && typeof data.searches === "object"
          ? data.searches
          : {}) as Record<string, AmazonLiveItem[]>,
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
        reason: data?.reason,
      };
    } catch {
      return {
        ok: false,
        live: false,
        country: payload.country,
        partner_tag: payload.partner_tag,
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      inFlightRequests.delete(key);
    }
  })();

  inFlightRequests.set(key, promise);
  return promise;
}

/**
 * Deduplicated, memory-cached client for the central Amazon Creators API Edge Function.
 * Strict Hybrid Mode: only fetches live data for Spain (ES). For US, immediately returns empty live=false.
 */
export async function fetchAmazonCreatorsBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const country: AmazonStoreRegion = req.country === "US" ? "US" : "ES";
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  if (country !== "ES") {
    return {
      ok: true,
      live: false,
      country,
      partner_tag: partnerTag,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVariationAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, `${partnerTag}:${asin}`);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariationAsin = "";
  if (cleanVariationAsin) {
    const cachedVar = getCached(variationCache, `${partnerTag}:${cleanVariationAsin}`);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariationAsin = cleanVariationAsin;
    }
  }

  if (missingAsins.length > 0 || missingQueries.length > 0 || needVariationAsin) {
    const asinChunks = missingAsins.length > 0 ? chunkArray(missingAsins, MAX_ASINS_PER_CALL) : [[]];
    const queryChunks =
      missingQueries.length > 0 ? chunkArray(missingQueries, MAX_QUERIES_PER_CALL) : [[]];
    const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVariationAsin ? 1 : 0);

    const chunkPromises: Promise<AmazonBundleResponse>[] = [];
    for (let i = 0; i < totalCalls; i++) {
      const aChunk = asinChunks[i] || [];
      const qChunk = queryChunks[i] || [];
      const vAsin = i === 0 ? needVariationAsin : "";
      if (aChunk.length === 0 && qChunk.length === 0 && !vAsin) continue;
      chunkPromises.push(
        fetchSingleBundleChunk({
          country: "ES",
          partner_tag: partnerTag,
          asins: aChunk,
          search_queries: qChunk,
          variation_asin: vAsin || undefined,
        })
      );
    }

    const responses = await Promise.all(chunkPromises);
    for (const res of responses) {
      for (const [asin, item] of Object.entries(res.items || {})) {
        items[asin] = item;
        setCached(itemCache, `${partnerTag}:${asin}`, item);
      }
      for (const [q, list] of Object.entries(res.searches || {})) {
        searches[q] = list;
        setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, list);
        for (const it of list) {
          if (it.asin) {
            setCached(itemCache, `${partnerTag}:${it.asin}`, it);
          }
        }
      }
      if (res.variations.length > 0 || res.dimensions.length > 0) {
        dimensions = res.dimensions;
        variations = res.variations;
      }
    }

    // Cache negative hits briefly to prevent infinite re-fetching loops
    for (const asin of missingAsins) {
      if (!items[asin]) {
        setCached(itemCache, `${partnerTag}:${asin}`, null);
      }
    }
    for (const q of missingQueries) {
      if (!searches[q]) {
        searches[q] = [];
        setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, []);
      }
    }
    if (needVariationAsin) {
      setCached(variationCache, `${partnerTag}:${needVariationAsin}`, {
        dimensions,
        variations,
      });
    }
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasLive,
    country: "ES",
    partner_tag: partnerTag,
    items,
    searches,
    dimensions,
    variations,
  };
}

export function pickPrimaryLiveItem(
  list: AmazonLiveItem[] | undefined
): AmazonLiveItem | null {
  if (!list || list.length === 0) return null;
  const inStockWithPrice = list.find((i) => i.in_stock && Boolean(i.price_display));
  if (inStockWithPrice) return inStockWithPrice;
  const withImage = list.find((i) => Boolean(i.image_large_url || i.image_medium_url));
  return withImage || list[0];
}

export function pickInStockAlternatives(
  list: AmazonLiveItem[] | undefined,
  excludeAsin?: string | null
): AmazonLiveItem[] {
  if (!list || list.length === 0) return [];
  return list
    .filter((i) => i.in_stock && (!excludeAsin || i.asin !== excludeAsin))
    .slice(0, 3);
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(d);
  } catch {
    return "";
  }
}
