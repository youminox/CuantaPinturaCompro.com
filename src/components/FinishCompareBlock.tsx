"use client";

import { useState } from "react";

const FINISHES = [
  {
    id: "mate",
    name: "Mate / Extramate",
    gloss: "0–5% brillo",
    bestFor: "Techos, salones con mucha luz rasante y paredes con pequeñas imperfecciones",
    hidesFlaws: "Excelente (disimula empalmes, masilla y juntas de pladur)",
    washability: "Media–Alta en fórmulas hidrofóbicas modernas (ej. Bruguer Ultra Resist)",
    yield: "10–12 m²/L",
    tip: "Es el acabado más agradecido si pintas tú mismo por primera vez y quieres evitar marcas de rodillo a contraluz.",
  },
  {
    id: "satinado",
    name: "Satinado / Cáscara de huevo",
    gloss: "15–35% brillo",
    bestFor: "Pasillos de alto tránsito, habitaciones infantiles, cocinas y baños bien ventilados",
    hidesFlaws: "Media (marca ligeramente desperfectos si la pared no está bien lijada)",
    washability: "Muy alta (soporta limpieza frecuente con esponja y jabón neutro)",
    yield: "11–13 m²/L",
    tip: "Exige alisar y lijar a grano P180–P220 antes de aplicar para que la luz lateral no delate parches de masilla.",
  },
  {
    id: "semibrillo",
    name: "Semibrillo / Esmalte al Agua",
    gloss: "40–65% brillo",
    bestFor: "Puertas de madera, rodapiés/zócalos, marcos, muebles de cocina y radiadores",
    hidesFlaws: "Baja (resalta golpes y rayas; requiere lijado fino e imprimación)",
    washability: "Máxima resistencia al roce, grasa, humedad y golpes cotidianos",
    yield: "12–14 m²/L",
    tip: "Aplícalo con rodillo flocado 'porocero' o pistola HVLP en 2 manos finas dejando secar 6–12 horas entre capas.",
  },
];

export default function FinishCompareBlock() {
  const [activeId, setActiveId] = useState("mate");
  const current = FINISHES.find((f) => f.id === activeId) || FINISHES[0];

  return (
    <div className="rounded-3xl border border-[#e4e2da] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a5641a]">
            Selector Interactivo de Acabados
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#12151a] sm:text-3xl">
            ¿Mate, satinado o semibrillo? Compara antes de comprar
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FINISHES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveId(f.id)}
              className={`rounded-xl px-4 py-2 font-display text-xs font-extrabold transition-all ${
                f.id === current.id
                  ? "bg-[#171a1e] text-[#f6e4c4] shadow-sm"
                  : "border border-slate-200 bg-[#f7f6f2] text-slate-700 hover:border-[#d9913b]"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-[#f7f6f2] p-4">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Nivel de brillo</span>
          <p className="mt-1 font-display text-lg font-extrabold text-[#12151a]">{current.gloss}</p>
        </div>
        <div className="rounded-2xl bg-[#f7f6f2] p-4">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Rendimiento medio</span>
          <p className="mt-1 font-display text-lg font-extrabold text-[#12151a]">{current.yield}</p>
        </div>
        <div className="rounded-2xl bg-[#f7f6f2] p-4">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Disimula fallos</span>
          <p className="mt-1 text-sm font-semibold text-slate-800">{current.hidesFlaws}</p>
        </div>
        <div className="rounded-2xl bg-[#f7f6f2] p-4">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Lavabilidad</span>
          <p className="mt-1 text-sm font-semibold text-slate-800">{current.washability}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d9913b]/30 bg-[#fdf8ee] p-4 text-sm text-slate-800">
        <p>
          <strong className="text-[#12151a]">Dónde brilla mejor:</strong> {current.bestFor}.{" "}
          <span className="text-slate-600">{current.tip}</span>
        </p>
      </div>
    </div>
  );
}
