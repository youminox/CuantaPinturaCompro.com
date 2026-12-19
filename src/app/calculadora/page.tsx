import type { Metadata } from "next";
import Link from "next/link";
import PaintCalculator from "@/components/PaintCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Pintura en Litros, Galones y Presupuesto Total`,
  description:
    "Calcula exactamente cuántos litros o galones de pintura e imprimación necesitas según m² o pies², puertas, ventanas, porosidad de pared, manos y presupuesto total.",
  alternates: {
    canonical: `${SITE_URL}/calculadora/`,
  },
  robots: { index: true, follow: true },
};

const YIELD_REF = [
  ["Pintura plástica mate interior (pared lisa)", "10 – 12 m²/L", "38 – 45 m²/gal", "2 manos"],
  ["Pladur / Drywall o yeso nuevo sin sellar", "7 – 9 m²/L", "26 – 34 m²/gal", "1 imprimación + 2 manos"],
  ["Pared con gotelé o estuco rugoso", "6 – 8 m²/L", "23 – 30 m²/gal", "2 manos (+35% consumo)"],
  ["Fachada exterior acrílica / revestimiento", "6 – 9 m²/L", "23 – 34 m²/gal", "1 fijador + 2 manos"],
  ["Esmalte al agua o Chalk Paint en muebles", "12 – 14 m²/L", "45 – 53 m²/gal", "2 manos finas"],
  ["Impermeabilizante caucho líquido terraza", "0,7 – 1,5 kg/m²", "1,5 – 2 L/m² total", "2–3 manos cruzadas + malla"],
];

export default function CalculadoraPage() {
  return (
    <div className="pb-16">
      <header className="dusk-stage py-10 sm:py-14">
        <div className="dusk-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#f6e4c4]">Calculadora de Pintura</span>
          </nav>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-5xl">
            Calculadora interactiva de pintura y presupuesto total
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Obtén al instante los litros (España) o galones (Latinoamérica/USA), la combinación de botes más barata y los rollos de cinta necesarios sin desperdiciar dinero.
          </p>
        </div>
      </header>

      <div className="wrap mt-8 space-y-10">
        <PaintCalculator />

        <section className="rounded-3xl border border-[#e4e2da] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#12151a]">
            Tabla de referencia de rendimiento por tipo de pintura y superficie
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Valores medios verificados en fichas técnicas oficiales para ajustar tu cálculo en {SITE_DOMAIN}.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#171a1e] font-mono text-xs uppercase text-[#f6e4c4]">
                <tr>
                  <th className="rounded-tl-xl px-4 py-3">Superficie / Pintura</th>
                  <th className="px-4 py-3">Rendimiento (m²/L)</th>
                  <th className="px-4 py-3">Rendimiento (m²/galón)</th>
                  <th className="rounded-tr-xl px-4 py-3">Capas recomendadas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {YIELD_REF.map((r) => (
                  <tr key={r[0]}>
                    <td className="px-4 py-3 font-semibold text-[#12151a]">{r[0]}</td>
                    <td className="px-4 py-3 font-mono text-slate-700">{r[1]}</td>
                    <td className="px-4 py-3 font-mono text-slate-700">{r[2]}</td>
                    <td className="px-4 py-3 text-slate-600">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["medidores-escaleras-y-calculo"]} />
      </div>
    </div>
  );
}
