"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  reason?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean;
  live?: boolean;
  region?: AmazonStoreRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor de pintura de CuantaPinturaCompro.com. Dime cuántos metros mide tu habitación o fachada, qué superficie vas a pintar o qué pistola/pintura buscas, y te calculo los litros exactos y el material ideal.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántos litros necesito para un piso de 80 m²?",
  "¿Qué pistola eléctrica es mejor para paredes y techos?",
  "¿Cómo eliminar humedad y moho antes de pintar?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("cpc-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    try {
      let vid = localStorage.getItem("cpc_visitor_id");
      if (!vid) {
        vid = `cpc-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("cpc_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: prod.asin || prod.id || "chat-product",
          article_title: prod.title,
          category: "chat_recommended_product",
          target_url: prod.url,
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // never interrupt click navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const detectedRegion = detectUserAmazonRegion();
    setRegion(detectedRegion);

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: detectedRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts: ChatRecommendedProduct[] = Array.isArray(
          data.recommended_products
        )
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (
          Array.isArray(data.suggested_options) &&
          data.suggested_options.length > 0
        ) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este momento. Intenta de nuevo en unos segundos o usa la Calculadora Interactiva arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error de conexión temporal. Puedes usar nuestra Calculadora de Pintura para estimar litros y galones al instante.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#14171c] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1c2027] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">
                Asesor de Pintura IA
              </p>
              <p className="font-mono text-[10px] text-[#f6e4c4]">
                CuantaPinturaCompro.com · {region === "ES" ? "Amazon.es" : "Amazon.com"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => {
              const products = m.recommended_products || [];
              const liveTimestamp = products.find(
                (p) => p.region === "ES" && p.live && p.price_display && p.fetched_at
              )?.fetched_at;
              const formattedLiveTs = liveTimestamp
                ? formatAmazonFetchedAt(liveTimestamp)
                : "";

              return (
                <div key={i} className="space-y-2">
                  <div
                    className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      m.role === "user"
                        ? "ml-auto bg-[#d9913b] font-medium text-[#12151a]"
                        : "mr-auto border border-white/10 bg-[#222730] text-slate-100"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="mr-auto max-w-[94%] space-y-2">
                      {products.map((prod, pi) => {
                        const isLivePrice =
                          prod.region === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display);
                        const thumbKey = `${i}-${pi}-${prod.image_url || ""}`;
                        const prodStoreLabel =
                          prod.region === "US" ? "Amazon.com" : "Amazon.es";

                        return (
                          <div
                            key={`${prod.asin || prod.title}-${pi}`}
                            className="rounded-xl border border-[#d9913b]/35 bg-[#1b1f27] p-2.5"
                          >
                            <div className="flex items-start gap-2.5">
                              {prod.image_url && !failedThumbs[thumbKey] && (
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={prod.image_url}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={() =>
                                      setFailedThumbs((prev) => ({
                                        ...prev,
                                        [thumbKey]: true,
                                      }))
                                    }
                                    className="h-full w-full object-contain"
                                  />
                                </a>
                              )}

                              <div className="min-w-0 flex-1">
                                {prod.badge && (
                                  <span className="inline-block rounded bg-[#d9913b]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#f6e4c4]">
                                    {prod.badge}
                                  </span>
                                )}
                                <p className="mt-1 line-clamp-2 font-display text-xs font-extrabold leading-snug text-white">
                                  {prod.title}
                                </p>
                                {prod.reason && (
                                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-300">
                                    {prod.reason}
                                  </p>
                                )}

                                {/* Strict Hybrid Mode: live EUR pricing ONLY when region === ES && live && price_display */}
                                {isLivePrice && (
                                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                    <span className="font-display text-sm font-extrabold text-[#f6e4c4]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !==
                                        prod.price_display && (
                                        <span className="font-mono text-[10px] text-slate-400 line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {typeof prod.savings_percentage === "number" &&
                                      prod.savings_percentage > 0 && (
                                        <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                          -{prod.savings_percentage}%
                                        </span>
                                      )}
                                    {prod.in_stock && (
                                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                                        ✓ En stock
                                      </span>
                                    )}
                                  </div>
                                )}

                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#d9913b] px-2.5 py-1 font-display text-[11px] font-extrabold text-[#12151a] transition-colors hover:bg-[#e5a24d]"
                                >
                                  Ver en {prodStoreLabel} ↗
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {formattedLiveTs && (
                        <p className="font-mono text-[9px] text-slate-400">
                          Precios Amazon.es consultados el {formattedLiveTs}. Sujetos a cambios.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="mr-auto rounded-2xl border border-white/10 bg-[#222730] px-3.5 py-2 text-xs text-slate-400">
                Calculando recomendación...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/5 bg-[#181b21] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-[#d9913b]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-white/10 bg-[#1c2027] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: habitación de 4×3 m con gotelé..."
              className="flex-1 rounded-xl border border-white/15 bg-[#12151a] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#d9913b] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#d9913b] px-3.5 py-2 text-xs font-extrabold text-[#12151a] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#d9913b]/60 bg-[#14171c] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl shadow-black/40 transition-transform hover:-translate-y-0.5 hover:bg-[#1e222a]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          ¿Dudas con litros o pintura? Chat IA
        </button>
      )}
    </div>
  );
}
