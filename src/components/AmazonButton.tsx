"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  liveUrlES?: string | null;
  label?: string;
  compact?: boolean;
  region?: AmazonStoreRegion;
  onRegionChange?: (region: AmazonStoreRegion) => void;
  hideRegionToggle?: boolean;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  liveUrlES,
  label = "Ver precio en Amazon",
  compact = false,
  region: controlledRegion,
  onRegionChange,
  hideRegionToggle = false,
}: AmazonButtonProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    if (!controlledRegion) {
      setInternalRegion(detectUserAmazonRegion());
    }
  }, [controlledRegion]);

  const activeRegion = controlledRegion || internalRegion;
  const altRegion: AmazonStoreRegion = activeRegion === "ES" ? "US" : "ES";

  const href =
    activeRegion === "ES" && liveUrlES
      ? liveUrlES
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, activeRegion);

  const handleToggle = () => {
    if (onRegionChange) {
      onRegionChange(altRegion);
    } else {
      setInternalRegion(altRegion);
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#d9913b] font-display font-extrabold text-[#12151a] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#e5a24d] ${
          compact ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm"
        }`}
      >
        <span>{label}</span>
        <span className="font-mono text-[10px] font-bold uppercase opacity-80">
          {activeRegion === "ES" ? "Amazon.es" : "Amazon.com"} ↗
        </span>
      </a>
      {!hideRegionToggle && (
        <button
          type="button"
          onClick={handleToggle}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-[10px] font-semibold text-slate-600 transition-colors hover:border-[#d9913b] hover:text-[#12151a]"
          title="Cambiar tienda de Amazon"
        >
          Cambiar a {altRegion === "ES" ? "España (ES)" : "USA / Latam"}
        </button>
      )}
    </div>
  );
}
