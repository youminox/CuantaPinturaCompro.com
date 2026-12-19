import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <aside
      className={`rounded-2xl border border-[#d9913b]/40 bg-gradient-to-br from-white via-[#fdfaf3] to-[#f7f2e7] shadow-sm ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex rounded-full bg-[#171a1e] px-3 py-1 font-mono text-[11px] font-bold text-[#f6e4c4]">
            {product.badge}
          </span>
          <h3 className="mt-2.5 font-display text-lg font-extrabold text-[#12151a] sm:text-xl">
            {product.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600">{product.subtitle}</p>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-0.5 font-bold text-[#a5641a]">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e2da] pt-4">
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label={product.ctaLabel}
        />
        <span className="font-mono text-[10px] text-slate-500">
          Enlace de afiliado Amazon · Sin coste extra
        </span>
      </div>
    </aside>
  );
}
