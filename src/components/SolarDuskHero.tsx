"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";
import { scrollToCalculator } from "@/lib/chat-constants";

type LightingMode = "night" | "morning";

const HERO_LINKS = [
  { href: "/calculadora/", label: "Calculadora" },
  { href: "/pinturas-interior-y-exterior/", label: "Pinturas" },
  { href: "/humedades-imprimaciones-e-impermeabilizantes/", label: "Humedades" },
  { href: "/pistolas-de-pintar-y-equipos-airless/", label: "Pistolas" },
  { href: "/rodillos-brochas-y-extensores/", label: "Herramientas" },
  { href: "/guias/", label: "Guías" },
];

export default function SolarDuskHero({ publishedCount }: { publishedCount: number }) {
  const [mode, setMode] = useState<LightingMode>("night");
  const [mobileMenu, setMobileMenu] = useState(false);

  const isNight = mode === "night";

  return (
    <section
      className="solar-hero-stage relative min-h-[650px] sm:min-h-[720px] lg:min-h-[780px] flex flex-col justify-between transition-colors duration-700"
      style={{
        backgroundColor: isNight ? "#191c20" : "#dfddd4",
      }}
    >
      {/* LAYER 1: Morning Sky (Daylight 5500K) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isNight ? 0 : 1,
          background:
            "linear-gradient(125deg, #ebe5d5 0%, #dcdbd2 36%, #c6ccd0 72%, #b5bcc2 100%)",
        }}
      />

      {/* LAYER 2: Dusk / Night Sky (Warm Architectural 2700K) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isNight ? 1 : 0,
          background:
            "linear-gradient(180deg, #16191d 0%, #20242a 42%, #282c32 72%, #181a1e 100%)",
        }}
      />

      {/* Soft Misty Tree Silhouette Backdrop */}
      <svg
        viewBox="0 0 1440 780"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="duskHorizonGlow" cx="50%" cy="68%" r="45%">
            <stop offset="0%" stopColor="#d9913b" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#a5641a" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#171a1e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="morningSunMist" cx="18%" cy="22%" r="50%">
            <stop offset="0%" stopColor="#fff8e7" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#ece6d6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#c8cfd4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="warmInteriorWindow" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#ffe7b3" />
            <stop offset="55%" stopColor="#f3b457" />
            <stop offset="100%" stopColor="#b5651d" />
          </radialGradient>
          <radialGradient id="porchSoffitGlow" cx="50%" cy="0%" r="85%">
            <stop offset="0%" stopColor="#ffd78a" stopOpacity="0.72" />
            <stop offset="65%" stopColor="#e59a3e" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#191c20" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="metalRoofNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c333d" />
            <stop offset="100%" stopColor="#1b2027" />
          </linearGradient>
          <linearGradient id="metalRoofDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a717a" />
            <stop offset="100%" stopColor="#484f57" />
          </linearGradient>
          <linearGradient id="facadeWallNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#35393f" />
            <stop offset="100%" stopColor="#26292e" />
          </linearGradient>
          <linearGradient id="facadeWallDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e6df" />
            <stop offset="100%" stopColor="#cfcdc5" />
          </linearGradient>
          <filter id="mistBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* Atmospheric sun/dusk lighting wash */}
        <rect
          width="1440"
          height="780"
          fill="url(#morningSunMist)"
          style={{ opacity: isNight ? 0 : 1, transition: "opacity 700ms ease" }}
        />
        <rect
          width="1440"
          height="780"
          fill="url(#duskHorizonGlow)"
          style={{ opacity: isNight ? 1 : 0, transition: "opacity 700ms ease" }}
        />

        {/* Distant Misty Tree Canopy */}
        <g
          filter="url(#mistBlur)"
          style={{
            fill: isNight ? "#121518" : "#9ba39d",
            opacity: isNight ? 0.85 : 0.45,
            transition: "fill 700ms ease, opacity 700ms ease",
          }}
        >
          <ellipse cx="140" cy="430" rx="220" ry="170" />
          <ellipse cx="380" cy="400" rx="210" ry="150" />
          <ellipse cx="1090" cy="390" rx="240" ry="185" />
          <ellipse cx="1340" cy="430" rx="230" ry="170" />
          <rect x="0" y="450" width="1440" height="330" />
        </g>

        {/* === ARCHITECTURAL MODERN RESIDENCE (Reposit-Inspired Composition) === */}
        <g transform="translate(0, 32)">
          {/* Main Wide Standing-Seam Roof */}
          <polygon
            points="160,515 280,382 1155,382 1295,515"
            fill={isNight ? "url(#metalRoofNight)" : "url(#metalRoofDay)"}
            style={{ transition: "fill 700ms ease" }}
          />
          {/* Standing-seam architectural roof ribs */}
          <g
            stroke={isNight ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.18)"}
            strokeWidth="1.5"
          >
            {Array.from({ length: 24 }).map((_, i) => {
              const xTop = 300 + i * 36;
              const xBot = 200 + i * 45;
              return <line key={i} x1={xTop} y1="382" x2={xBot} y2="515" />;
            })}
          </g>

          {/* Subtle Skylight / Freshly Coated Roof Panels Accent */}
          <g style={{ opacity: isNight ? 0.92 : 0.85, transition: "opacity 700ms ease" }}>
            <polygon
              points="318,402 688,402 652,494 252,494"
              fill={isNight ? "#162133" : "#3a4d68"}
              stroke={isNight ? "#2a3952" : "#6b7e99"}
              strokeWidth="1.5"
            />
            <polygon
              points="712,402 924,402 910,494 676,494"
              fill={isNight ? "#162133" : "#3a4d68"}
              stroke={isNight ? "#2a3952" : "#6b7e99"}
              strokeWidth="1.5"
            />
            {/* Grid reflections */}
            {[425, 448, 471].map((y) => (
              <line
                key={y}
                x1="275"
                y1={y}
                x2="915"
                y2={y}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Front Entry Gable Roof */}
          <polygon
            points="795,522 1005,408 1225,522"
            fill={isNight ? "#232830" : "#565d66"}
          />
          <polygon
            points="815,522 1005,422 1205,522"
            fill={isNight ? "#181c22" : "#3f454d"}
          />

          {/* Main Newly Painted Facade Walls */}
          <rect
            x="220"
            y="515"
            width="1010"
            height="235"
            fill={isNight ? "url(#facadeWallNight)" : "url(#facadeWallDay)"}
          />
          {/* Subtle Horizontal Siding / Smooth Plaster Trim */}
          <rect
            x="210"
            y="512"
            width="1030"
            height="10"
            fill={isNight ? "#1c2026" : "#f4f3ee"}
          />

          {/* Warm Tungsten Porch Downlight Cone (Visible in Night 2700K Mode) */}
          <polygon
            points="1005,432 860,670 1150,670"
            fill="url(#porchSoffitGlow)"
            style={{ opacity: isNight ? 0.9 : 0, transition: "opacity 700ms ease" }}
          />
          <circle
            cx="1005"
            cy="434"
            r="5"
            fill="#ffe5a3"
            style={{ opacity: isNight ? 1 : 0.2, transition: "opacity 700ms ease" }}
          />

          {/* Left Architectural Living Room Windows (Warm Amber Interior at Night vs Soft Daylight Reflection) */}
          <g>
            {/* Outer warm window bloom at night */}
            <rect
              x="295"
              y="542"
              width="450"
              height="135"
              rx="10"
              fill="#f3a847"
              filter="url(#softGlow)"
              className={isNight ? "window-glow-pulse" : ""}
              style={{ opacity: isNight ? 0.34 : 0, transition: "opacity 700ms ease" }}
            />
            {[312, 418, 524, 630].map((x) => (
              <g key={x}>
                <rect
                  x={x}
                  y="552"
                  width="92"
                  height="112"
                  rx="2"
                  fill={isNight ? "#1c1f24" : "#f7f6f1"}
                  stroke={isNight ? "#484e57" : "#b8b6ae"}
                  strokeWidth="2"
                />
                <rect
                  x={x + 6}
                  y="558"
                  width="80"
                  height="100"
                  fill={isNight ? "url(#warmInteriorWindow)" : "#8c99a6"}
                  style={{ transition: "fill 700ms ease" }}
                />
                {/* Window mullion */}
                <line
                  x1={x + 6}
                  y1="612"
                  x2={x + 86}
                  y2="612"
                  stroke={isNight ? "#2a241d" : "#e5e3db"}
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </g>

          {/* Right Double Glass Entry Door (Glowing Interior at Night) */}
          <g>
            <rect
              x="928"
              y="548"
              width="154"
              height="168"
              fill={isNight ? "#1b1f24" : "#f4f3ee"}
              stroke={isNight ? "#444a54" : "#b3b0a6"}
              strokeWidth="2.5"
            />
            {[938, 1010].map((x) => (
              <g key={x}>
                <rect
                  x={x}
                  y="558"
                  width="62"
                  height="148"
                  fill={isNight ? "url(#warmInteriorWindow)" : "#7f8d9b"}
                  opacity={isNight ? 0.92 : 0.72}
                />
                <line
                  x1={x}
                  y1="608"
                  x2={x + 62}
                  y2="608"
                  stroke={isNight ? "#2a231c" : "#f4f3ee"}
                  strokeWidth="2.5"
                />
                <line
                  x1={x}
                  y1="658"
                  x2={x + 62}
                  y2="658"
                  stroke={isNight ? "#2a231c" : "#f4f3ee"}
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </g>

          {/* Far Right Studio Window */}
          <g>
            <rect
              x="1118"
              y="556"
              width="78"
              height="104"
              fill={isNight ? "#1c1f24" : "#f7f6f1"}
              stroke={isNight ? "#484e57" : "#b8b6ae"}
              strokeWidth="2"
            />
            <rect
              x="1124"
              y="562"
              width="66"
              height="92"
              fill={isNight ? "url(#warmInteriorWindow)" : "#8c99a6"}
            />
          </g>

          {/* Foreground Lawn / Ambient Reflection Band */}
          <rect
            x="0"
            y="710"
            width="1440"
            height="80"
            fill={isNight ? "#15181c" : "#c7cac4"}
          />
        </g>
      </svg>

      {/* Atmospheric Top & Bottom Mist Vignettes (Legibility in both Morning & Night states) */}
      <div
        aria-hidden="true"
        className="solar-mist-top"
        style={{
          background: isNight
            ? "linear-gradient(180deg, rgba(16,19,23,0.72) 0%, rgba(16,19,23,0.28) 55%, rgba(16,19,23,0) 100%)"
            : "linear-gradient(180deg, rgba(235,231,220,0.68) 0%, rgba(235,231,220,0.22) 55%, rgba(235,231,220,0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="solar-mist-bottom"
        style={{
          background: isNight
            ? "linear-gradient(0deg, rgba(16,19,23,0.92) 0%, rgba(16,19,23,0.52) 55%, rgba(16,19,23,0) 100%)"
            : "linear-gradient(0deg, rgba(226,224,217,0.95) 0%, rgba(226,224,217,0.65) 52%, rgba(226,224,217,0) 100%)",
        }}
      />

      {/* === 1. INTEGRATED TOP NAVBAR (Reposit Single-Row Clean Architecture) === */}
      <header className="relative z-20 w-full">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-black transition-colors duration-500 ${
                isNight ? "bg-[#f4f3eb] text-[#14171c]" : "bg-[#14171c] text-[#f4f3eb]"
              }`}
            >
              CP
            </span>
            <span
              className={`font-display text-base font-extrabold tracking-tight transition-colors duration-500 ${
                isNight ? "text-[#f4f3eb]" : "text-[#171a1e]"
              }`}
            >
              {SITE_DOMAIN}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {HERO_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-500 ${
                  isNight
                    ? "text-[#e5e3db]/85 hover:text-white"
                    : "text-[#1e2228]/85 hover:text-black"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToCalculator()}
              className={`rounded-lg px-4 py-2.5 font-display text-xs font-extrabold tracking-tight shadow-sm transition-all duration-500 hover:-translate-y-0.5 ${
                isNight
                  ? "bg-[#f4f3eb] text-[#14171c] hover:bg-white"
                  : "bg-[#12151a] text-[#f4f3eb] hover:bg-black"
              }`}
            >
              Calcular Litros Exactos
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className={`inline-flex rounded-lg border px-3 py-2 text-xs font-bold lg:hidden ${
                isNight
                  ? "border-white/20 text-white"
                  : "border-black/20 text-[#14171c]"
              }`}
              aria-expanded={mobileMenu}
              aria-label="Abrir menú"
            >
              {mobileMenu ? "✕" : "Menú"}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div
            className={`mx-4 rounded-2xl border p-4 backdrop-blur-md lg:hidden ${
              isNight
                ? "border-white/15 bg-[#171a1e]/95 text-white"
                : "border-black/10 bg-[#f4f3eb]/95 text-[#14171c]"
            }`}
          >
            <nav className="flex flex-col gap-3">
              {HERO_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className="text-sm font-bold"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* === 2. UPPER-SKY CENTERED TWO-TONE DISPLAY HEADLINE === */}
      <div className="relative z-20 mx-auto max-w-4xl px-5 pt-6 text-center sm:pt-10">
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wide transition-colors duration-500 ${
            isNight
              ? "border-white/15 bg-white/5 text-[#f6e4c4]"
              : "border-black/10 bg-white/60 text-[#3c3a32]"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#d9913b]" />
          España y Latinoamérica · {publishedCount} guías activas + Calculadora de Litros y Galones
        </div>

        <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
          <span
            className={`block transition-colors duration-500 ${
              isNight ? "text-[#f4f3eb]" : "text-[#1d2024]"
            }`}
          >
            Cero Litros de Más
          </span>
          <span className="block">
            <span
              className={`transition-colors duration-500 ${
                isNight ? "text-[#d9913b]" : "text-white drop-shadow-[0_2px_10px_rgba(20,23,28,0.22)]"
              }`}
            >
              al renovar{" "}
            </span>
            <span
              className={`transition-colors duration-500 ${
                isNight ? "text-[#f4f3eb]" : "text-[#1d2024]"
              }`}
            >
              toda tu casa
            </span>
          </span>
        </h1>
      </div>

      {/* === 3. INTERACTIVE MORNING / NIGHT SPLIT TOGGLE & SUBHEADLINE === */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center px-5 pb-10 pt-36 sm:pb-12 sm:pt-44">
        <div
          role="group"
          aria-label="Cambiar iluminación del acabado: Día 5500K o Noche 2700K"
          className={`solar-toggle-shell w-full max-w-[380px] border ${
            isNight
              ? "border-white/15 bg-[#12151a]/55 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)]"
              : "border-black/15 bg-[#23262b]/35 shadow-[0_18px_40px_-16px_rgba(20,23,28,0.35)]"
          }`}
        >
          <button
            type="button"
            onClick={() => setMode("morning")}
            aria-pressed={!isNight}
            className={`rounded-[10px] px-4 py-3 text-center transition-all duration-300 ${
              !isNight
                ? "bg-[#f4f3eb] text-[#14171c] shadow-sm"
                : "bg-transparent text-white/85 hover:text-white"
            }`}
          >
            <span className="block font-display text-base font-bold leading-tight">
              Luz de Día
            </span>
            <span
              className={`mt-0.5 block font-mono text-[11px] ${
                !isNight ? "text-[#57544a]" : "text-white/65"
              }`}
            >
              5500K · Litros exactos
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMode("night")}
            aria-pressed={isNight}
            className={`rounded-[10px] px-4 py-3 text-center transition-all duration-300 ${
              isNight
                ? "bg-[#f4f3eb] text-[#14171c] shadow-sm"
                : "bg-transparent text-white/90 hover:text-white"
            }`}
          >
            <span className="block font-display text-base font-bold leading-tight">
              Noche Cálida
            </span>
            <span
              className={`mt-0.5 block font-mono text-[11px] ${
                isNight ? "text-[#57544a]" : "text-white/75"
              }`}
            >
              2700K · 0% desperdicio
            </span>
          </button>
        </div>

        <p
          className={`mt-5 max-w-xl text-center text-sm leading-relaxed sm:text-[15px] transition-colors duration-500 ${
            isNight ? "text-[#e5e3db]/90" : "text-[#1e2126]"
          }`}
        >
          Comprueba cómo cambia tu fachada e interior entre luz natural y luz cálida, calcula los litros o galones exactos según porosidad y manos, y compara las mejores pinturas y pistolas en Amazon.
        </p>
      </div>
    </section>
  );
}
