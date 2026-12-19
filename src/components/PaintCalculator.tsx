"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { openChat, PREFILL_CALC_EVENT } from "@/lib/chat-constants";

type UnitMode = "metric" | "imperial";
type InputMode = "room" | "direct";

interface SurfaceOption {
  id: string;
  label: string;
  porosityFactor: number;
  defaultYield: number; // m²/L per coat
  needsPrimer: boolean;
  recommendedCluster: string;
  note: string;
}

const SURFACES: SurfaceOption[] = [
  {
    id: "pared-lisa-pintada",
    label: "Pared lisa ya pintada (interior)",
    porosityFactor: 1.0,
    defaultYield: 11,
    needsPrimer: false,
    recommendedCluster: "pinturas-interior-y-exterior",
    note: "Superficie sellada de baja absorción: rinde 10–12 m²/L por mano.",
  },
  {
    id: "pladur-yeso-nuevo",
    label: "Pladur / Drywall / Yeso nuevo sin pintar",
    porosityFactor: 1.25,
    defaultYield: 8.5,
    needsPrimer: true,
    recommendedCluster: "humedades-imprimaciones-e-impermeabilizantes",
    note: "Absorción alta y desigual entre cartón y pasta de juntas: requiere imprimación selladora.",
  },
  {
    id: "gotele-estuco-rugoso",
    label: "Gotelé, estuco o pared rugosa (+35%)",
    porosityFactor: 1.38,
    defaultYield: 7.5,
    needsPrimer: false,
    recommendedCluster: "rodillos-brochas-y-extensores",
    note: "El relieve multiplica el área real de contacto; conviene rodillo de pelo largo (18–22 mm).",
  },
  {
    id: "fachada-exterior",
    label: "Fachada exterior / cemento / ladrillo",
    porosityFactor: 1.32,
    defaultYield: 8,
    needsPrimer: true,
    recommendedCluster: "pinturas-interior-y-exterior",
    note: "Los muros exteriores absorben más en la primera mano; usa pintura acrílica impermeable.",
  },
  {
    id: "bano-humedad",
    label: "Baño, cocina o pared con moho/condensación",
    porosityFactor: 1.12,
    defaultYield: 9.5,
    needsPrimer: true,
    recommendedCluster: "humedades-imprimaciones-e-impermeabilizantes",
    note: "Desinfecta el moho antes y aplica imprimación bloqueadora + pintura antimoho transpirable.",
  },
  {
    id: "madera-muebles",
    label: "Madera, puertas o muebles (esmalte / chalk paint)",
    porosityFactor: 1.05,
    defaultYield: 12.5,
    needsPrimer: true,
    recommendedCluster: "esmaltes-madera-metal-y-muebles",
    note: "Los esmaltes al agua y la pintura a la tiza ofrecen gran rendimiento en manos finas.",
  },
  {
    id: "azulejos-ceramica",
    label: "Azulejos de baño o cocina sin obras",
    porosityFactor: 0.95,
    defaultYield: 12,
    needsPrimer: false,
    recommendedCluster: "pinturas-interior-y-exterior",
    note: "Desengrasa a fondo y usa esmalte específico para azulejos resistente al agua.",
  },
  {
    id: "metal-hierro",
    label: "Hierro, rejas o metal exterior (antioxidante)",
    porosityFactor: 1.0,
    defaultYield: 11,
    needsPrimer: false,
    recommendedCluster: "esmaltes-madera-metal-y-muebles",
    note: "Retira óxido suelto con cepillo metálico y aplica esmalte antioxidante directo.",
  },
];

const TOOLS = [
  { id: "rodillo", label: "Rodillo antigoteo (+5% merma)", waste: 1.05, cluster: "rodillos-brochas-y-extensores" },
  { id: "brocha", label: "Brocha / Paletina (+6% merma)", waste: 1.06, cluster: "rodillos-brochas-y-extensores" },
  { id: "hvlp", label: "Pistola eléctrica HVLP (+18% neblina)", waste: 1.18, cluster: "pistolas-de-pintar-y-equipos-airless" },
  { id: "airless", label: "Máquina Airless (+25% purga/abanico)", waste: 1.25, cluster: "pistolas-de-pintar-y-equipos-airless" },
];

const LITERS_PER_GALLON = 3.785;

function suggestCanCombination(liters: number, unitMode: UnitMode): string {
  if (liters <= 0) return "—";
  if (unitMode === "imperial") {
    const gal = liters / LITERS_PER_GALLON;
    if (gal >= 4.5) {
      const buckets5 = Math.floor(gal / 5);
      const rem = Math.ceil(gal - buckets5 * 5);
      return rem > 0
        ? `${buckets5} cubeta(s) de 5 gal (19 L) + ${rem} galón(es)`
        : `${buckets5} cubeta(s) de 5 gal (19 L)`;
    }
    const wholeGal = Math.floor(gal);
    const frac = gal - wholeGal;
    if (frac === 0) return `${Math.max(1, wholeGal)} galón(es) de 3.785 L`;
    if (frac <= 0.28 && wholeGal >= 1) return `${wholeGal} galón(es) + 1 cuarto (0.95 L)`;
    return `${Math.ceil(gal)} galón(es) de 3.785 L`;
  }

  // Spain / Metric cans: 15 L, 4 L, 2.5 L, 0.75 L
  if (liters <= 0.75) return "1 bote de 750 ml";
  if (liters <= 2.5) return "1 bote de 2,5 L";
  if (liters <= 4) return "1 bote de 4 L";
  const big15 = Math.floor(liters / 15);
  const rem = liters - big15 * 15;
  if (big15 === 0) {
    if (rem <= 8) return `${Math.ceil(rem / 4)} botes de 4 L`;
    if (rem <= 10) return "1 bote de 10 L (o 3 × 4 L)";
    return "1 bote de 15 L";
  }
  if (rem <= 0.5) return `${big15} bote(s) de 15 L`;
  if (rem <= 4) return `${big15} bote(s) de 15 L + 1 bote de 4 L`;
  if (rem <= 8) return `${big15} bote(s) de 15 L + 2 botes de 4 L`;
  return `${big15 + 1} botes de 15 L`;
}

export default function PaintCalculator() {
  const [unitMode, setUnitMode] = useState<UnitMode>("metric");
  const [inputMode, setInputMode] = useState<InputMode>("room");
  const [length, setLength] = useState<number>(5);
  const [width, setWidth] = useState<number>(4);
  const [height, setHeight] = useState<number>(2.6);
  const [directArea, setDirectArea] = useState<number>(48);
  const [includeCeiling, setIncludeCeiling] = useState<boolean>(true);
  const [doors, setDoors] = useState<number>(1);
  const [windows, setWindows] = useState<number>(2);
  const [surfaceId, setSurfaceId] = useState<string>("pared-lisa-pintada");
  const [coats, setCoats] = useState<number>(2);
  const [darkToLight, setDarkToLight] = useState<boolean>(false);
  const [toolId, setToolId] = useState<string>("rodillo");
  const [customYield, setCustomYield] = useState<number>(11);
  const [pricePerLiter, setPricePerLiter] = useState<number>(8.5);
  const [includeSupplies, setIncludeSupplies] = useState<boolean>(true);

  const surface = useMemo(
    () => SURFACES.find((s) => s.id === surfaceId) || SURFACES[0],
    [surfaceId]
  );
  const tool = useMemo(
    () => TOOLS.find((t) => t.id === toolId) || TOOLS[0],
    [toolId]
  );

  useEffect(() => {
    setCustomYield(surface.defaultYield);
  }, [surface]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const custom = ev as CustomEvent<{ surface?: string; tool?: string }>;
      if (custom?.detail?.surface && SURFACES.some((s) => s.id === custom.detail.surface)) {
        setSurfaceId(custom.detail.surface);
      }
      if (custom?.detail?.tool && TOOLS.some((t) => t.id === custom.detail.tool)) {
        setToolId(custom.detail.tool);
      }
    };
    window.addEventListener(PREFILL_CALC_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_CALC_EVENT, onPrefill);
  }, []);

  const calc = useMemo(() => {
    const toMeters = unitMode === "imperial" ? 0.3048 : 1;
    const toSqMeters = unitMode === "imperial" ? 0.092903 : 1;

    let grossWallsM2 = 0;
    let ceilingM2 = 0;
    let perimeterM = 0;

    if (inputMode === "room") {
      const lM = Math.max(0.5, length) * toMeters;
      const wM = Math.max(0.5, width) * toMeters;
      const hM = Math.max(0.5, height) * toMeters;
      perimeterM = 2 * (lM + wM);
      grossWallsM2 = perimeterM * hM;
      ceilingM2 = includeCeiling ? lM * wM : 0;
    } else {
      grossWallsM2 = Math.max(1, directArea) * toSqMeters;
      ceilingM2 = 0;
      perimeterM = Math.sqrt(grossWallsM2) * 3.5;
    }

    const openingsM2 = Math.max(0, doors) * 1.85 + Math.max(0, windows) * 1.5;
    const netWallM2 = Math.max(1, grossWallsM2 - openingsM2);
    const totalNetM2 = netWallM2 + ceilingM2;

    const effectiveYield = Math.max(3, customYield);
    const effectiveCoats = darkToLight && coats < 3 ? coats + 1 : coats;

    // First coat absorbs porosity factor; subsequent coats seal better
    const firstCoatLiters = (totalNetM2 / effectiveYield) * surface.porosityFactor;
    const extraCoatsLiters = Math.max(0, effectiveCoats - 1) * (totalNetM2 / effectiveYield);
    const rawPaintLiters = (firstCoatLiters + extraCoatsLiters) * tool.waste;
    const totalPaintLiters = Math.ceil(rawPaintLiters * 10) / 10;
    const totalGallons = Math.ceil((totalPaintLiters / LITERS_PER_GALLON) * 10) / 10;

    const needsPrimer = surface.needsPrimer || darkToLight;
    const primerLiters = needsPrimer ? Math.ceil((totalNetM2 / 10) * 10) / 10 : 0;
    const primerGallons = Math.ceil((primerLiters / LITERS_PER_GALLON) * 10) / 10;

    const tapeMeters = Math.ceil(perimeterM * 1.6 + doors * 5 + windows * 4.5);
    const tapeRolls = Math.max(1, Math.ceil(tapeMeters / 45));
    const dropClothM2 = Math.ceil(Math.max(12, ceilingM2 > 0 ? ceilingM2 * 1.2 : totalNetM2 * 0.45));

    const currency = unitMode === "imperial" ? "$" : "€";
    const paintUnitCost =
      unitMode === "imperial" ? totalGallons * pricePerLiter : totalPaintLiters * pricePerLiter;
    const primerUnitCost = needsPrimer
      ? unitMode === "imperial"
        ? primerGallons * (pricePerLiter * 0.85)
        : primerLiters * (pricePerLiter * 0.85)
      : 0;
    const suppliesCost = includeSupplies ? (unitMode === "imperial" ? 38 : 34) + tapeRolls * 5.5 : 0;
    const totalBudget = paintUnitCost + primerUnitCost + suppliesCost;

    return {
      totalNetM2: Math.round(totalNetM2 * 10) / 10,
      totalNetFt2: Math.round(totalNetM2 * 10.7639),
      totalPaintLiters,
      totalGallons,
      canPlan: suggestCanCombination(totalPaintLiters, unitMode),
      needsPrimer,
      primerLiters,
      primerGallons,
      tapeRolls,
      tapeMeters,
      dropClothM2,
      effectiveCoats,
      currency,
      paintUnitCost: Math.round(paintUnitCost),
      primerUnitCost: Math.round(primerUnitCost),
      suppliesCost: Math.round(suppliesCost),
      totalBudget: Math.round(totalBudget),
    };
  }, [
    unitMode,
    inputMode,
    length,
    width,
    height,
    directArea,
    includeCeiling,
    doors,
    windows,
    surface,
    coats,
    darkToLight,
    tool,
    customYield,
    pricePerLiter,
    includeSupplies,
  ]);

  const activeAmazonRec =
    toolId === "hvlp" || toolId === "airless"
      ? FEATURED_AMAZON_CATALOG["pistolas-de-pintar-y-equipos-airless"]
      : FEATURED_AMAZON_CATALOG[surface.recommendedCluster] ||
        FEATURED_AMAZON_CATALOG["pinturas-interior-y-exterior"];

  const switchUnitMode = (next: UnitMode) => {
    if (next === unitMode) return;
    setUnitMode(next);
    if (next === "imperial") {
      setLength(16);
      setWidth(13);
      setHeight(8.5);
      setDirectArea(520);
      setPricePerLiter(34); // $/gallon
    } else {
      setLength(5);
      setWidth(4);
      setHeight(2.6);
      setDirectArea(48);
      setPricePerLiter(8.5); // €/liter
    }
  };

  return (
    <div id="calculadora" className="scroll-mt-24">
      <div className="overflow-hidden rounded-3xl border border-[#dcd8cc] bg-white shadow-[0_24px_60px_-32px_rgba(18,21,26,0.28)]">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ece9df] bg-[#171a1e] px-6 py-5 text-white sm:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#d9913b]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
              Calculadora Interactiva de Pintura y Presupuesto
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              ¿Cuánta pintura compro para mi proyecto?
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => switchUnitMode("metric")}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                unitMode === "metric"
                  ? "bg-[#f4f3eb] text-[#14171c]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              España / Litros (m² · €)
            </button>
            <button
              type="button"
              onClick={() => switchUnitMode("imperial")}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                unitMode === "imperial"
                  ? "bg-[#f4f3eb] text-[#14171c]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              Latam / USA (Galones · $)
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* LEFT: INPUT CONTROLS */}
          <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
            {/* Mode Switch */}
            <div className="flex gap-2 rounded-2xl bg-[#f5f3ec] p-1.5">
              <button
                type="button"
                onClick={() => setInputMode("room")}
                className={`flex-1 rounded-xl py-2.5 font-display text-xs font-extrabold transition-all sm:text-sm ${
                  inputMode === "room"
                    ? "bg-white text-[#12151a] shadow-sm"
                    : "text-slate-600 hover:text-[#12151a]"
                }`}
              >
                Por dimensiones de habitación
              </button>
              <button
                type="button"
                onClick={() => setInputMode("direct")}
                className={`flex-1 rounded-xl py-2.5 font-display text-xs font-extrabold transition-all sm:text-sm ${
                  inputMode === "direct"
                    ? "bg-white text-[#12151a] shadow-sm"
                    : "text-slate-600 hover:text-[#12151a]"
                }`}
              >
                Por superficie total ({unitMode === "metric" ? "m²" : "ft²"})
              </button>
            </div>

            {inputMode === "room" ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                    Largo ({unitMode === "metric" ? "m" : "ft"})
                  </span>
                  <input
                    type="number"
                    min={0.5}
                    step={0.1}
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a] focus:border-[#d9913b] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                    Ancho ({unitMode === "metric" ? "m" : "ft"})
                  </span>
                  <input
                    type="number"
                    min={0.5}
                    step={0.1}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a] focus:border-[#d9913b] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                    Alto ({unitMode === "metric" ? "m" : "ft"})
                  </span>
                  <input
                    type="number"
                    min={0.5}
                    step={0.1}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a] focus:border-[#d9913b] focus:outline-none"
                  />
                </label>
              </div>
            ) : (
              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Superficie total a pintar ({unitMode === "metric" ? "m²" : "pies²"})
                </span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={directArea}
                  onChange={(e) => setDirectArea(Number(e.target.value) || 1)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a] focus:border-[#d9913b] focus:outline-none"
                />
              </label>
            )}

            {/* Openings & Ceiling */}
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Puertas a descontar
                </span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={doors}
                  onChange={(e) => setDoors(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Ventanas a descontar
                </span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={windows}
                  onChange={(e) => setWindows(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a]"
                />
              </label>
              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={includeCeiling}
                    disabled={inputMode === "direct"}
                    onChange={(e) => setIncludeCeiling(e.target.checked)}
                    className="h-4 w-4 accent-[#d9913b]"
                  />
                  Incluir techo
                </label>
              </div>
            </div>

            {/* Surface & Tool */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Tipo de superficie y material
                </span>
                <select
                  value={surfaceId}
                  onChange={(e) => setSurfaceId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 text-sm font-semibold text-[#12151a]"
                >
                  {SURFACES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">{surface.note}</p>
              </label>

              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Herramienta de aplicación
                </span>
                <select
                  value={toolId}
                  onChange={(e) => setToolId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 text-sm font-semibold text-[#12151a]"
                >
                  {TOOLS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">
                  Las pistolas HVLP y Airless pulverizan rápido pero añaden merma de abanico.
                </p>
              </label>
            </div>

            {/* Coats, Yield, Price */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Número de capas
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setCoats(n)}
                      className={`rounded-xl py-2.5 font-mono text-sm font-extrabold transition-colors ${
                        coats === n
                          ? "bg-[#171a1e] text-[#f6e4c4]"
                          : "border border-slate-300 bg-[#fbfaf7] text-slate-700 hover:border-[#d9913b]"
                      }`}
                    >
                      {n} {n === 1 ? "mano" : "manos"}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Rendimiento (m²/L)
                </span>
                <input
                  type="number"
                  min={3}
                  max={20}
                  step={0.5}
                  value={customYield}
                  onChange={(e) => setCustomYield(Math.max(3, Number(e.target.value) || 10))}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                  Precio ({unitMode === "metric" ? "€ / Litro" : "$ / Galón"})
                </span>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={pricePerLiter}
                  onChange={(e) => setPricePerLiter(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#fbfaf7] px-3.5 py-2.5 font-mono text-sm font-bold text-[#12151a]"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={darkToLight}
                  onChange={(e) => setDarkToLight(e.target.checked)}
                  className="h-4 w-4 accent-[#d9913b]"
                />
                Cambio fuerte de color (ej. oscuro a blanco: añade sellador + mano extra)
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={includeSupplies}
                  onChange={(e) => setIncludeSupplies(e.target.checked)}
                  className="h-4 w-4 accent-[#d9913b]"
                />
                Sumar kit de cinta, cubretodo y rodillos al presupuesto
              </label>
            </div>
          </div>

          {/* RIGHT: REAL-TIME RESULT PANEL */}
          <div className="flex flex-col justify-between border-t border-[#ece9df] bg-[#171a1e] p-6 text-white sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                Resultado Exacto de Cubicación
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="font-mono text-[10px] uppercase text-slate-400">Pintura en Litros</span>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#f6e4c4]">
                    {calc.totalPaintLiters} L
                  </p>
                  <span className="text-[11px] text-slate-400">{calc.effectiveCoats} manos reales</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="font-mono text-[10px] uppercase text-slate-400">Equivalente Galones</span>
                  <p className="mt-1 font-display text-3xl font-extrabold text-white">
                    {calc.totalGallons} gal
                  </p>
                  <span className="text-[11px] text-slate-400">1 gal = 3,785 L</span>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#d9913b]/40 bg-[#d9913b]/12 p-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f6e4c4]">
                  Formato Óptimo a Comprar
                </span>
                <p className="mt-1 font-display text-lg font-extrabold text-white">{calc.canPlan}</p>
                <p className="mt-1 text-xs text-slate-300">
                  Superficie neta a pintar: <strong>{calc.totalNetM2} m²</strong> ({calc.totalNetFt2} ft²)
                </p>
              </div>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <dt className="text-slate-400">Imprimación / Sellador</dt>
                  <dd className="font-mono font-bold text-white">
                    {calc.needsPrimer
                      ? `${calc.primerLiters} L (${calc.primerGallons} gal)`
                      : "Opcional (pared sana)"}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <dt className="text-slate-400">Cinta de carrocero / pintor</dt>
                  <dd className="font-mono font-bold text-white">
                    {calc.tapeRolls} rollo(s) (~{calc.tapeMeters} m)
                  </dd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <dt className="text-slate-400">Protector suelo / fieltro</dt>
                  <dd className="font-mono font-bold text-white">{calc.dropClothM2} m²</dd>
                </div>
                <div className="flex justify-between pt-1">
                  <dt className="font-semibold text-[#f6e4c4]">Presupuesto total estimado</dt>
                  <dd className="font-display text-2xl font-extrabold text-[#f6e4c4]">
                    {calc.currency} {calc.totalBudget}
                  </dd>
                </div>
              </dl>
              <p className="mt-2 font-mono text-[10px] text-slate-400">
                Pintura: {calc.currency} {calc.paintUnitCost} · Imprimación: {calc.currency} {calc.primerUnitCost} · Protecciones: {calc.currency} {calc.suppliesCost}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `Voy a pintar ${calc.totalNetM2} m² de "${surface.label}" a ${calc.effectiveCoats} manos con ${tool.label}. La calculadora me da ${calc.totalPaintLiters} L (${calc.totalGallons} gal). ¿Qué marca y modelo de pintura/herramienta me recomiendas?`
                  )
                }
                className="w-full rounded-xl bg-[#f4f3eb] px-4 py-3 font-display text-xs font-extrabold text-[#14171c] transition-colors hover:bg-white"
              >
                Preguntar al Asesor IA sobre este cálculo →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Amazon Recommendation tied directly to calculator choice */}
      <div className="mt-6">
        <AmazonProductCard product={activeAmazonRec} compact />
      </div>
    </div>
  );
}
