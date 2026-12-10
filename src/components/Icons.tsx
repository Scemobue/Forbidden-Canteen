import React, { useEffect, useState } from "react";
import type { ArmorSet } from "../types";
import { ARMOR_SLOT_ICONS, DAMAGE_TYPE_ICONS } from "../data/riseIcons";
import { getElementIcon } from "../data/wildsWeaponsAndElements";
import { getMaterialIconUrl } from "../data/wildsMaterials";

export function ElementIcon({
  element,
  sizeClass = "w-4 h-4",
  className = "",
}: {
  element: string;
  sizeClass?: string;
  className?: string;
}) {
  const icon = getElementIcon(element);
  if (icon.startsWith("data:")) {
    return (
      <img
        src={icon}
        alt={element}
        className={`${sizeClass} object-contain shrink-0 inline-block ${className}`}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return <span className={`inline-flex items-center justify-center ${className}`}>{icon}</span>;
}

export function DamageTypeIcon({
  damageType,
  sizeClass = "w-4 h-4",
  className = "",
}: {
  damageType: string;
  sizeClass?: string;
  className?: string;
}) {
  const src = DAMAGE_TYPE_ICONS[damageType];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={damageType}
      className={`${sizeClass} object-contain shrink-0 inline-block weapon-ink-icon ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}

export function ArmorSlotIcon({
  slot,
  sizeClass = "w-4 h-4",
  className = "",
}: {
  slot: number;
  sizeClass?: string;
  className?: string;
}) {
  const meta = ARMOR_SLOT_ICONS[slot];
  if (!meta) return null;
  return (
    <img
      src={meta.src}
      alt={meta.alt}
      className={`${sizeClass} object-contain shrink-0 inline-block ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}

export function MaterialIcon({
  name,
  sizeClass = "w-4 h-4",
  className = "",
}: {
  name: string;
  sizeClass?: string;
  className?: string;
}) {
  const src = getMaterialIconUrl(name);
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`${sizeClass} object-contain shrink-0 inline-block ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}

function getMonsterIconCandidates(slug?: string): string[] {
  if (!slug) return [];
  return [
    `/assets/monsters/${slug}.webp`,
    `https://monsterhunterfanpedia.fandom.com/wiki/Special:FilePath/MHWilds-${slug}_Icon.png`,
    `https://monsterhunterfanpedia.fandom.com/wiki/Special:FilePath/MHWilds-${slug}_Icon.webp`,
    `https://monsterhunterfanpedia.fandom.com/wiki/Special:FilePath/${slug}_Icon.png`,
  ];
}

export function ArmorArtwork({
  armor,
  size = "md",
  flush = false,
  className = "",
}: {
  armor: ArmorSet;
  size?: "sm" | "md" | "lg";
  flush?: boolean;
  className?: string;
}) {
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [failedAll, setFailedAll] = useState(false);

  const candidates = React.useMemo(
    () => getMonsterIconCandidates(armor.monsterIconSlug),
    [armor.monsterIconSlug]
  );

  useEffect(() => {
    setCandidateIdx(0);
    setFailedAll(false);
  }, [armor.id, armor.monsterIconSlug, armor.materialIconType]);

  const dimClass = flush
    ? "w-[72px] sm:w-24 self-stretch min-h-[82px] sm:min-h-[90px] rounded-none border-0 border-r border-white/[0.06]"
    : size === "lg"
    ? "w-24 h-24 rounded-[4px] border border-white/[0.08]"
    : size === "sm"
    ? "w-14 h-14 rounded-[4px] border border-white/[0.08]"
    : "w-[72px] h-[72px] rounded-[4px] border border-white/[0.08]";

  const innerPadClass = flush
    ? "p-2.5 sm:p-3"
    : size === "lg"
    ? "p-2.5"
    : size === "sm"
    ? "p-1.5"
    : "p-2";

  if (armor.materialIconType === "bone-white") {
    return (
      <div
        className={`${dimClass} ${innerPadClass} border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_38%,rgba(186,144,68,0.34),rgba(52,39,20,0.92))] flex items-center justify-center shrink-0 overflow-hidden shadow-inner ${className}`}
      >
        <img
          src="/assets/aistudio/09_Bone_White_b4e6627d.webp"
          alt={`Icona osso per ${armor.name}`}
          className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow"
          decoding="async"
        />
      </div>
    );
  }

  if (armor.materialIconType === "ore-white") {
    return (
      <div
        className={`${dimClass} ${innerPadClass} border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_38%,rgba(116,162,196,0.32),rgba(34,42,48,0.92))] flex items-center justify-center shrink-0 overflow-hidden shadow-inner ${className}`}
      >
        <img
          src="/assets/aistudio/Ore-White_04db65e2.webp"
          alt={`Icona minerale per ${armor.name}`}
          className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow"
          decoding="async"
        />
      </div>
    );
  }

  const currentUrl = !failedAll && candidates[candidateIdx];

  if (currentUrl) {
    return (
      <div
        className={`${dimClass} ${innerPadClass} border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_38%,rgba(182,138,58,0.28),rgba(44,34,18,0.9))] flex items-center justify-center shrink-0 overflow-hidden shadow-inner ${className}`}
      >
        <img
          src={currentUrl}
          alt={`Icona ${armor.name}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain drop-shadow"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          onError={() => {
            if (candidateIdx + 1 < candidates.length) {
              setCandidateIdx((prev) => prev + 1);
            } else {
              setFailedAll(true);
            }
          }}
        />
      </div>
    );
  }

  // Fallback Guild Emblem when remote icon is unavailable
  const initials = armor.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`${dimClass} ${innerPadClass} border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_38%,rgba(176,134,54,0.34),rgba(42,33,18,0.95))] text-[var(--ink-on-dark)] flex flex-col items-center justify-center shrink-0 select-none ${className}`}
      title={armor.name}
    >
      <span className="font-editorial text-sm font-bold tracking-wider text-[var(--accent-ochre)]">
        {initials}
      </span>
    </div>
  );
}

export function HighRankCrest({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Emblema Alto Grado della Gilda"
    >
      <defs>
        <linearGradient id="hrIceStroke" x1="16" y1="10" x2="104" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#7dd3fc" />
        </linearGradient>
        <linearGradient id="hrWingFill" x1="20" y1="16" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="hrShieldFill" x1="44" y1="28" x2="76" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.54" />
          <stop offset="55%" stopColor="#0369a1" stopOpacity="0.64" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.74" />
        </linearGradient>
        <radialGradient id="hrCoreGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="65%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>

      {/* Subtle Outer Halo Ring */}
      <circle
        cx="60"
        cy="56"
        r="45"
        stroke="rgba(224, 242, 254, 0.32)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />

      {/* Outer Guild Wings */}
      <path
        d="M60 12L73 27L98 20L89 45L106 54L83 71L89 96L60 85L31 96L37 71L14 54L31 45L22 20L47 27L60 12Z"
        stroke="url(#hrIceStroke)"
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="url(#hrWingFill)"
      />

      {/* Inner Crystalline Shield */}
      <path
        d="M60 26L78 43L71 73L60 82L49 73L42 43L60 26Z"
        stroke="url(#hrIceStroke)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="url(#hrShieldFill)"
      />

      {/* Shield Facet Highlight */}
      <path
        d="M60 26V82M42 43H78"
        stroke="rgba(224, 242, 254, 0.38)"
        strokeWidth="1.2"
      />

      {/* 8-Pointed Frost Guild Star */}
      <path
        d="M60 34L64.5 51.5L82 56L64.5 60.5L60 78L55.5 60.5L38 56L55.5 51.5L60 34Z"
        fill="#f0f9ff"
        stroke="#bae6fd"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Diagonal Spark Rays */}
      <path
        d="M48 44L55.5 51.5M72 44L64.5 51.5M48 68L55.5 60.5M72 68L64.5 60.5"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Luminous Guild Gold Core Jewel */}
      <circle cx="60" cy="56" r="4.2" fill="url(#hrCoreGold)" stroke="#ffffff" strokeWidth="1" />

      {/* Crown Diamond Accent */}
      <path d="M60 16L64 21L60 26L56 21L60 16Z" fill="#fef08a" stroke="#ffffff" strokeWidth="0.9" />
    </svg>
  );
}

export function WildsEmblem({
  size = "lg",
  className = "",
}: {
  size?: "sm" | "md" | "hero" | "lg";
  className?: string;
}) {
  const frameClass =
    size === "sm"
      ? "w-10 h-10 rounded-xl p-1 border border-[#f5dc93]/85"
      : size === "md"
      ? "w-14 h-14 rounded-xl p-1.5 border border-[#f5dc93]/90"
      : size === "hero"
      ? "w-16 h-[72px] sm:w-20 sm:h-[88px] rounded-2xl p-1.5 border-2 border-[#f7e2a4]"
      : "w-32 h-36 sm:w-36 sm:h-40 rounded-2xl p-2 border-2 border-[#f7e2a4]";

  return (
    <div
      className={`relative overflow-hidden shrink-0 select-none ${frameClass} shadow-[0_0_0_2px_rgba(18,13,6,0.78),0_14px_34px_-6px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,250,230,0.5)] ${className}`}
      style={{
        background:
          "linear-gradient(160deg, #134a3a 0%, #1d5742 32%, #4a431b 68%, #753b0e 100%)",
      }}
    >
      {/* Subtle Emerald & Amber Aura Matching Logo Colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 28% 22%, rgba(52, 211, 153, 0.22) 0%, transparent 52%), radial-gradient(circle at 74% 80%, rgba(245, 158, 11, 0.24) 0%, transparent 54%), radial-gradient(circle at 50% 50%, rgba(10, 18, 13, 0.28) 0%, transparent 78%)",
        }}
      />
      {/* Inner Gold Hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-20 ${
          size === "sm" ? "inset-[2px] rounded-[9px]" : "inset-1 rounded-xl"
        } border border-[#f7e2a4]/45`}
      />
      <img
        src="/assets/wilds_emblem_transparent.webp"
        alt="Emblema Monster Hunter Wilds"
        width={192}
        height={284}
        loading={size === "sm" ? "eager" : "lazy"}
        decoding="async"
        className="relative z-10 w-full h-full object-contain brightness-120 contrast-115 saturate-120 drop-shadow-[0_2px_5px_rgba(8,10,6,0.94)] drop-shadow-[0_0_2px_rgba(8,10,6,0.96)]"
      />
    </div>
  );
}

export function AvisEmblem({
  size = "md",
  flush = false,
  mobileBanner = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  flush?: boolean;
  mobileBanner?: boolean;
  className?: string;
}) {
  const frameClass = mobileBanner
    ? "w-full h-11 border-0 border-b border-[#ffe4a0]/65 p-1.5 sm:w-[92px] sm:h-auto sm:self-stretch sm:border-b-0 sm:border-r sm:p-2.5"
    : flush
    ? "w-[82px] sm:w-[92px] self-stretch rounded-none border-0 border-r border-[#ffe4a0]/65 p-2 sm:p-2.5"
    : size === "sm"
    ? "w-[66px] h-[66px] sm:w-[72px] sm:h-[72px] rounded-xl border border-[#ffe4a0]/80 p-2"
    : size === "lg"
    ? "w-24 h-24 rounded-xl border border-[#ffe4a0]/80 p-2.5"
    : "w-[84px] h-[84px] rounded-xl border border-[#ffe4a0]/80 p-2";

  return (
    <div
      className={`relative overflow-hidden shrink-0 select-none flex items-center justify-center ${frameClass} shadow-[inset_0_1px_0_rgba(255,248,220,0.45),0_4px_12px_rgba(68,32,6,0.38)] ${className}`}
      style={{
        background:
          "linear-gradient(145deg, #c2410c 0%, #b45309 42%, #92400e 78%, #78350f 100%)",
      }}
    >
      {/* Sunlit Desert Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 52% 45%, rgba(254, 240, 138, 0.45) 0%, rgba(245, 158, 11, 0.22) 52%, rgba(154, 52, 18, 0.22) 100%)",
        }}
      />
      <img
        src="/assets/aistudio/is-there-an-image-of-this-tattoo-like-a-png-that-i-can-show-v0-xp3zlmtiu1xf1_4082c872.webp"
        alt="Emblema Unità Avis - Basso Grado"
        width={680}
        height={688}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className="relative z-10 w-full h-full object-contain mix-blend-screen contrast-125 brightness-115 drop-shadow-[0_0_6px_rgba(253,224,71,0.45)]"
      />
    </div>
  );
}

export function HighRankCrestBadge({
  size = "md",
  flush = false,
  mobileBanner = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  flush?: boolean;
  mobileBanner?: boolean;
  className?: string;
}) {
  const frameClass = mobileBanner
    ? "w-full h-11 border-0 border-b border-[#bae6fd]/75 p-1.5 sm:w-[92px] sm:h-auto sm:self-stretch sm:border-b-0 sm:border-r sm:p-2.5"
    : flush
    ? "w-[82px] sm:w-[92px] self-stretch rounded-none border-0 border-r border-[#bae6fd]/75 p-2 sm:p-2.5"
    : size === "sm"
    ? "w-[66px] h-[66px] sm:w-[72px] sm:h-[72px] rounded-xl border border-[#bae6fd]/80 p-2"
    : size === "lg"
    ? "w-24 h-24 rounded-xl border border-[#bae6fd]/80 p-2.5"
    : "w-[84px] h-[84px] rounded-xl border border-[#bae6fd]/80 p-2";

  return (
    <div
      className={`relative overflow-hidden shrink-0 select-none flex items-center justify-center ${frameClass} shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_4px_12px_rgba(12,74,110,0.35)] ${className}`}
      style={{
        background:
          "linear-gradient(145deg, #0ea5e9 0%, #0284c7 42%, #1d4ed8 78%, #312e81 100%)",
      }}
    >
      {/* Glacial Aurora & Frost Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(224, 242, 254, 0.55) 0%, rgba(56, 189, 248, 0.25) 55%, rgba(99, 102, 241, 0.22) 100%)",
        }}
      />
      <HighRankCrest className="relative z-10 w-full h-full drop-shadow-[0_0_8px_rgba(186,230,253,0.6)]" />
    </div>
  );
}
