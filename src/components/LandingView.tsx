import { useState } from "react";
import { ArrowRight, BookOpen, Check, ChevronUp, MessageSquare, Swords } from "lucide-react";
import type { PageId, ProgressMap, RankCode } from "../types";
import { WILDS_META_SETS, type MetaSetBuild } from "../data/wildsMetaSets";
import { getWeaponClass } from "../data/wildsWeaponsAndElements";
import { makePieceKey } from "../utils/progress";
import {
  ArmorSlotIcon,
  AvisEmblem,
  HighRankCrestBadge,
  WildsEmblem,
} from "./Icons";
import {
  FitDisplayTitle,
  WildsAsymmetricBoxFiligree,
  WildsCartiglioFiligree,
  WildsCornerFiligree,
  WildsScoutflyCrest,
  WildsTitleOrnament,
} from "./WildsUiMotifs";

interface LandingViewProps {
  progress: ProgressMap;
  globalStats: {
    donePieces: number;
    totalPieces: number;
    doneSets: number;
    totalSets: number;
    pct: number;
  };
  weaponStats: {
    doneStages: number;
    totalStages: number;
    doneTrees: number;
    totalTrees: number;
    pct: number;
  };
  onNavigate: (page: PageId) => void;
  onOpenSkills: () => void;
  onOpenWeapons: () => void;
  onTogglePiece: (armorId: number, rank: RankCode, slot: number) => void;
  onInspectWeaponRank: (weaponName: string) => void;
}

function ArchivalCornerOrnaments() {
  return <WildsCornerFiligree />;
}

function CollapsibleMetaSetItem({
  build,
  isExpanded,
  progress,
  onToggleExpand,
  onTogglePiece,
  onSelectWeapon,
}: {
  build: MetaSetBuild;
  isExpanded: boolean;
  progress: ProgressMap;
  onToggleExpand: () => void;
  onTogglePiece: (armorId: number, rank: RankCode, slot: number) => void;
  onSelectWeapon: (weaponName: string) => void;
}) {
  const weapon = getWeaponClass(build.weaponName);
  const ownedCount = build.pieces.filter(
    (p) => !!progress[makePieceKey(p.armorId, p.rank, p.slot)]
  ).length;

  if (!isExpanded) {
    return (
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={false}
        title={`Apri ${build.title} (${build.weaponName})`}
        className="group relative w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-[var(--border-strong)]/80 bg-[radial-gradient(circle_at_50%_40%,rgba(66,54,30,0.94)_0%,rgba(23,19,10,0.98)_76%)] shadow-[inset_0_1px_0_rgba(243,230,196,0.18),0_18px_36px_-10px_rgba(0,0,0,0.75)] flex flex-col items-center justify-center p-4 sm:p-5 text-center transition-all duration-300 hover:border-[var(--accent-ochre)] hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgba(243,230,196,0.3),0_22px_42px_-8px_rgba(200,157,60,0.28)] cursor-pointer"
      >
        {/* Concentric Inner Dotted Ring (Spins on hover) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-full border border-dashed border-[var(--border-hairline)] group-hover:border-[var(--accent-ochre)]/80 group-hover:rotate-45 transition-all duration-500"
        />

        {/* Cardinal Diamond Ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
        />

        {weapon?.icon ? (
          <img
            src={weapon.icon}
            alt={build.weaponName}
            width={56}
            height={56}
            loading="lazy"
            decoding="async"
            className="relative z-10 w-11 h-11 sm:w-14 sm:h-14 object-contain weapon-ink-icon drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <Swords className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 text-[var(--accent-ochre)]" />
        )}

        <span className="relative z-10 mt-1.5 px-2 font-editorial text-[11px] sm:text-xs font-bold uppercase tracking-wide text-[var(--ink-primary)] group-hover:text-[var(--accent-ochre)] transition-colors line-clamp-1">
          {build.title}
        </span>

        <span
          aria-hidden="true"
          className="relative z-10 w-14 h-px bg-[var(--border-strong)]/70 my-1"
        />

        <span className="relative z-10 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)] inline-flex items-center gap-1">
          <span>Vedi set</span>
          <span className="text-[var(--accent-ochre)] tabular-nums">
            {ownedCount}/5
          </span>
        </span>
      </button>
    );
  }

  return (
    <div className="w-full flex flex-col sm:flex-row items-center sm:items-stretch">
      {/* Attached Rotating Circle Medallion */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={true}
        title={`Comprimi ${build.title}`}
        className="animate-meta-wheel group relative z-20 shrink-0 -mb-10 sm:mb-0 sm:-mr-12 self-center w-40 h-40 sm:w-48 sm:h-48 rounded-full border-2 border-[var(--accent-ochre)]/85 bg-[radial-gradient(circle_at_50%_40%,rgba(54,44,24,0.98)_0%,rgba(19,15,8,1)_78%)] shadow-[inset_0_1px_0_rgba(243,230,196,0.28),0_20px_42px_-10px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center p-4 sm:p-5 text-center transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
      >
        {/* Rotating Filigree Inner Ring */}
        <span
          aria-hidden="true"
          className="animate-meta-ring pointer-events-none absolute inset-2 sm:inset-2.5 rounded-full border border-dashed border-[var(--accent-ochre)]/75"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]"
        />

        {weapon?.icon ? (
          <img
            src={weapon.icon}
            alt={build.weaponName}
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 object-contain weapon-ink-icon drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <Swords className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 text-[var(--accent-ochre)]" />
        )}

        <span className="relative z-10 mt-1.5 font-editorial text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
          {build.weaponName}
        </span>

        <span className="relative z-10 mt-0.5 text-[9.5px] font-mono uppercase tracking-[0.12em] text-[var(--ink-muted)] inline-flex items-center gap-1 group-hover:text-[var(--accent-ochre)]">
          <ChevronUp className="w-3 h-3" />
          <span>Comprimi</span>
        </span>
      </button>

      {/* Attached Rectangular Armor Pieces Card */}
      <div className="animate-meta-panel origin-left relative z-10 flex-1 w-full rounded-2xl border border-[var(--border-strong)]/75 bg-[var(--bg-paper)] backdrop-blur-md pt-13 px-4 pb-5 sm:py-6 sm:pr-6 sm:pl-16 shadow-[var(--paper-shadow)] space-y-4">
        <ArchivalCornerOrnaments />

        {/* Header with Horizontal Rule Under NOME SET */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]/85">
          <div className="space-y-1 min-w-0">
            <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-ochre)]">
              {build.buildType} · Alto Grado · {build.weaponTag}
            </div>
            <h3 className="font-editorial text-lg sm:text-xl font-bold uppercase text-[var(--ink-primary)] tracking-wide leading-tight">
              {build.title}
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`font-mono text-xs tabular-nums font-semibold ${
                ownedCount === 5
                  ? "text-[var(--accent-pine-strong)]"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              {ownedCount}/5 pezzi
            </span>

            <button
              type="button"
              onClick={() => onSelectWeapon(build.weaponName)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] transition-colors cursor-pointer"
            >
              <span>Armature</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-label={`Comprimi ${build.title}`}
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[var(--border-hairline)] text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] hover:border-[var(--accent-ochre)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              <ChevronUp className="w-3 h-3" />
              <span className="hidden sm:inline">Chiudi</span>
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
          {build.summary}
        </p>

        {/* 5 Armor Pieces Grid (Identical Piece Layout) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
          {build.pieces.map((piece, pieceIdx) => {
            const isOwned = !!progress[makePieceKey(piece.armorId, piece.rank, piece.slot)];
            return (
              <button
                key={`${build.id}-${piece.slot}`}
                type="button"
                onClick={() => onTogglePiece(piece.armorId, piece.rank, piece.slot)}
                aria-pressed={isOwned}
                title={`Segna o rimuovi ${piece.armorName} (${piece.slotLabel})`}
                className={`group text-left rounded-xl border p-2.5 flex flex-col justify-between gap-2 transition-all duration-150 cursor-pointer ${
                  pieceIdx === 4 ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isOwned
                    ? "border-[var(--accent-pine)]/80 bg-[var(--accent-pine-soft)] shadow-[inset_0_1px_0_rgba(117,207,152,0.2)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-ink-well)]/85 hover:border-[var(--border-strong)] hover:bg-[var(--bg-paper-elevated)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <ArmorSlotIcon slot={piece.slot} sizeClass="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] truncate">
                      {piece.slotLabel}
                    </span>
                  </span>

                  <span
                    className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                      isOwned
                        ? "bg-[var(--accent-pine)] border-[var(--accent-pine-strong)] text-[#0c1a11]"
                        : "border-[var(--border-strong)]/70 bg-transparent text-transparent group-hover:border-[var(--accent-ochre)]"
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>

                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={`/assets/monsters/${piece.monsterIconSlug}.webp`}
                    alt={piece.armorName}
                    width={28}
                    height={28}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="w-7 h-7 object-contain shrink-0 drop-shadow"
                  />
                  <span className="text-xs font-bold text-[var(--ink-primary)] leading-tight line-clamp-2">
                    {piece.armorName}{" "}
                    <span className="font-mono text-[10px] text-[var(--accent-ochre)]">
                      {piece.variantBadge}
                    </span>
                  </span>
                </div>

                <div className="pt-1.5 border-t border-[var(--border-hairline)]/50 text-[10px] leading-snug text-[var(--ink-secondary)]">
                  {piece.highlightSkill}
                </div>
              </button>
            );
          })}
        </div>

        {/* Activated Bonuses Summary Strip */}
        <div className="pt-2.5 border-t border-[var(--border-hairline)]/65 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--ink-muted)]">
          <span className="font-semibold uppercase tracking-[0.16em] text-[var(--ink-primary)]">
            Sinergie:
          </span>
          {build.activatedBonuses.map((bonus, i) => (
            <span key={bonus} className="inline-flex items-center gap-2 text-[var(--ink-secondary)]">
              {i > 0 && (
                <span aria-hidden="true" className="text-[var(--accent-ochre)]">
                  ◆
                </span>
              )}
              <span>{bonus}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArchivalHeroStage({
  eyebrow,
  title,
  titleFontSize,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  imageClassName,
  stageMarginClass = "-mt-5 sm:-mt-20 lg:-mt-28",
  actionMarginClass = "-mt-6 sm:-mt-16 lg:-mt-20",
  flushTextbox = false,
  textboxClassName = "",
  actions,
  textbox,
}: {
  eyebrow: string;
  title: string;
  titleFontSize: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageClassName: string;
  stageMarginClass?: string;
  actionMarginClass?: string;
  flushTextbox?: boolean;
  textboxClassName?: string;
  actions?: React.ReactNode;
  textbox?: React.ReactNode;
}) {
  return (
    <section className="relative w-full pt-1 sm:pt-3 flex flex-col items-center">
      {/* Decorative Editorial Top Eyebrow */}
      <WildsTitleOrnament eyebrow={eyebrow} className="mb-1.5 sm:mb-3" />

      {/* Hero Single-Line Display Title */}
      <FitDisplayTitle
        as="h1"
        fontSize={titleFontSize}
        className="relative z-10 tracking-[0.01em] text-[var(--ink-primary)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.72)]"
      >
        {title}
      </FitDisplayTitle>

      {/* Centered Large Cutout Showcase */}
      <div
        className={`relative z-20 w-full flex justify-center items-center ${stageMarginClass} pointer-events-none select-none`}
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-[820px] aspect-square rounded-full blur-3xl opacity-35 z-0"
          style={{
            background:
              "radial-gradient(circle, rgba(200, 157, 60, 0.34) 0%, rgba(45, 95, 76, 0.12) 54%, transparent 74%)",
          }}
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          fill="none"
          className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-0 w-[340px] sm:w-[620px] lg:w-[760px] h-auto opacity-45"
        >
          <circle cx="300" cy="300" r="258" stroke="var(--border-hairline)" strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="238"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M300 26V66M300 534V574M26 300H66M534 300H574"
            stroke="var(--accent-ochre)"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </svg>

        <img
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          decoding="async"
          fetchPriority="high"
          className={`relative z-20 h-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)] ${imageClassName}`}
        />
      </div>

      {actions && (
        <div
          className={`relative z-40 ${actionMarginClass} w-full space-y-3`}
        >
          {actions}
        </div>
      )}

      {textbox && (
        <div
          className={`relative z-30 w-full ${
            actions
              ? flushTextbox
                ? "-mt-6 sm:-mt-8"
                : "-mt-6 sm:-mt-8 pt-10 sm:pt-12"
              : "-mt-4 sm:-mt-10"
          } rounded-2xl border border-[var(--border-strong)]/70 bg-[var(--bg-paper)] backdrop-blur-md shadow-[var(--paper-shadow)] overflow-hidden ${
            flushTextbox
              ? "p-0"
              : "px-5 pb-6 sm:px-8 lg:px-10 sm:pb-8 flex flex-col justify-between gap-4 sm:gap-5"
          } ${textboxClassName}`}
        >
          <ArchivalCornerOrnaments />
          {textbox}
        </div>
      )}
    </section>
  );
}

export function LandingView({
  onNavigate,
}: Pick<LandingViewProps, "onNavigate">) {
  return (
    <div className="relative pb-10 lg:pb-16">
      <ArchivalHeroStage
        eyebrow="Monster Hunter Wilds · Terre Proibite"
        title="The Forbidden Canteen"
        titleFontSize="clamp(3.2rem, 16vw, 18.5rem)"
        imageSrc="/assets/aistudio/MHWilds-Arkveld_Render_001_33437e89.webp"
        imageAlt="Arkveld — Spettro Bianco delle Terre Proibite"
        imageWidth={1600}
        imageHeight={1006}
        imageClassName="w-[108%] sm:w-full max-w-[1460px]"
        stageMarginClass="-mt-4 sm:-mt-16 lg:-mt-28"
        actionMarginClass="-mt-8 sm:-mt-20 lg:-mt-28"
        flushTextbox
        actions={
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto px-2 sm:px-0">
            {/* Forum & Chat — Stile Cartiglio (#BAB497 / #453F32) */}
            <button
              type="button"
              onClick={() => onNavigate("forum")}
              className="group relative overflow-hidden rounded-2xl border border-[#615843] bg-[#BAB497] bg-[radial-gradient(circle_at_24%_20%,rgba(255,252,238,0.28),transparent_68%)] px-6 py-5 sm:px-7 sm:py-5 text-left shadow-[0_20px_38px_-10px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,252,240,0.45)] hover:bg-[#c3bd9f] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4 cursor-pointer"
            >
              <WildsCartiglioFiligree />
              <div className="relative z-10 w-12 h-12 rounded-xl border border-[#453F32]/50 bg-[#453F32] flex items-center justify-center shrink-0 shadow-inner">
                <MessageSquare className="w-5 h-5 text-[#DDDC4A]" />
              </div>
              <div className="relative z-10 min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-lg sm:text-xl font-bold uppercase text-[#453F32] tracking-wide leading-none">
                    Forum &amp; Chat
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#453F32] group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>

                {/* Divider cartiglio con doppio nodo aureo */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rotate-45 border border-[#453F32]/70 bg-[#DDDC4A]/85 shrink-0" />
                  <span className="h-px flex-1 bg-[#453F32]/40" />
                  <span className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#453F32] font-bold">
                    Taverna · Live
                  </span>
                  <span className="h-px flex-1 bg-[#453F32]/40" />
                  <span className="w-1.5 h-1.5 rotate-45 border border-[#453F32]/70 bg-[#DDDC4A]/85 shrink-0" />
                </div>

                <p className="text-xs font-medium text-[#453F32]/90 truncate">
                  Bacheca pubblica e chat private 1-a-1
                </p>
              </div>
            </button>

            {/* Cassa Oggetti — Stile Box Scuro Affianco (#342701 -> #0A0800 / #FCF5DE) */}
            <button
              type="button"
              onClick={() => onNavigate("collection")}
              className="group relative overflow-hidden rounded-2xl border border-[#8F8774]/75 bg-[linear-gradient(180deg,rgba(52,39,1,0.90)_0%,rgba(10,8,0,0.95)_100%)] px-6 py-5 sm:px-7 sm:py-5 text-left shadow-[0_20px_38px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(252,245,222,0.12)] hover:border-[#DDDC4A]/70 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4 cursor-pointer"
            >
              <WildsAsymmetricBoxFiligree />
              <div className="relative z-10 shrink-0">
                <AvisEmblem className="rounded-xl" />
              </div>
              <div className="relative z-10 min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-lg sm:text-xl font-bold uppercase text-[#FCF5DE] tracking-wide leading-none">
                    Cassa Oggetti
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#DDDC4A] group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#DDDC4A] font-semibold">
                    Registro &amp; Officina
                  </span>
                  <span className="h-px flex-1 bg-[#8F8774]/40" aria-hidden="true" />
                </div>
                <p className="text-xs text-[#FCF5DE]/80 truncate">
                  Armature, 14 categorie armi, Crea Set &amp; Meta
                </p>
              </div>
            </button>
          </div>
        }
        textbox={
          <div className="relative flex flex-col md:block">
            <div className="relative z-10 md:w-[54%] px-5 pt-11 pb-8 sm:px-8 sm:pt-14 sm:pb-10 lg:px-10 md:min-h-[210px] flex flex-col justify-center gap-4">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 min-w-0">
                <WildsEmblem size="md" className="shrink-0" />
                <div className="space-y-2.5 flex-1 min-w-0">
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold uppercase text-[var(--ink-primary)] leading-snug">
                    La taverna e l&apos;archivio della Gilda nelle Terre Proibite
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                    Confrontati con altri cacciatori nel forum e nelle chat private 1-a-1, consulta il catalogo di armature e armi oppure componi la tua prossima build nell&apos;officina.
                  </p>
                </div>
              </div>
            </div>

            <div className="pointer-events-none relative h-52 sm:h-64 md:h-auto md:absolute md:inset-y-0 md:right-0 md:w-[54%] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.72)_18%,#000_36%)] [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.72)_18%,#000_36%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.58)_22%,#000_44%)] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.58)_22%,#000_44%)]">
              <img
                src="/assets/aistudio/monster-hunter-wilds-title-update-1-dinner-table-waypoint_69af87d0.webp"
                alt="Banchetto della Taverna della Gilda nelle Terre Proibite"
                width={1280}
                height={658}
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </div>
          </div>
        }
      />
    </div>
  );
}

export function CollectionView({
  progress,
  globalStats,
  weaponStats,
  onNavigate,
  onOpenSkills,
  onOpenWeapons,
  onTogglePiece,
  onInspectWeaponRank,
}: LandingViewProps) {
  const [expandedMetaIds, setExpandedMetaIds] = useState<Record<string, boolean>>({});

  const toggleMetaSet = (id: string) => {
    setExpandedMetaIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative pb-10 lg:pb-16 space-y-12">
      <ArchivalHeroStage
        eyebrow="Cassa Oggetti · Officina della Gilda"
        title="Cassa Oggetti"
        titleFontSize="clamp(4rem, 21vw, 22rem)"
        imageSrc="/assets/aistudio/newhope_2b3ad7ec.webp"
        imageAlt="Due Cacciatori — Cassa Oggetti Monster Hunter Wilds"
        imageWidth={1024}
        imageHeight={1160}
        imageClassName="w-full sm:w-[86%] lg:w-[82%] max-w-[840px] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_86%,transparent_98%)] [mask-image:linear-gradient(to_bottom,#000_0%,#000_86%,transparent_98%)]"
        stageMarginClass="-mt-4 sm:-mt-20 lg:-mt-32"
        actionMarginClass="-mt-28 sm:-mt-44 md:-mt-52 lg:-mt-64"
        textboxClassName="md:min-h-[228px]"
        actions={
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto px-2 sm:px-0">
            <button
              type="button"
              onClick={() => onNavigate("armors")}
              style={{
                background:
                  "linear-gradient(135deg, rgba(218, 180, 98, 0.94) 0%, rgba(182, 138, 52, 0.96) 100%)",
                borderColor: "rgba(237, 208, 138, 0.85)",
              }}
              className="group relative overflow-hidden rounded-2xl border p-4 text-left shadow-[0_18px_36px_-10px_rgba(0,0,0,0.8)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3.5 cursor-pointer"
            >
              <AvisEmblem className="rounded-xl shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-base font-bold uppercase text-[#1a1306] truncate">
                    Armature
                  </span>
                  <span className="tabular-nums text-xs font-extrabold text-[#1a1306]">
                    {globalStats.pct}%
                  </span>
                </div>
                <p className="text-xs text-[#2b200a]/85 truncate">
                  {globalStats.doneSets}/{globalStats.totalSets} set · Basso &amp; Alto Grado
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("weapons")}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-counter)]/95 p-4 text-left shadow-[0_18px_36px_-10px_rgba(0,0,0,0.8)] hover:border-[var(--accent-ochre)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl border border-[var(--accent-ochre)]/60 bg-[var(--bg-ink-well)] flex items-center justify-center shrink-0">
                <WildsScoutflyCrest className="w-8 h-7" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-base font-bold uppercase text-[var(--ink-primary)] truncate">
                    Armi
                  </span>
                  <span className="tabular-nums text-xs font-extrabold text-[var(--accent-ochre)]">
                    {weaponStats.pct}%
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-muted)] truncate">
                  {weaponStats.doneTrees}/{weaponStats.totalTrees} alberi · 14 categorie
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("set-builder")}
              style={{
                background:
                  "linear-gradient(135deg, rgba(244, 249, 253, 0.96) 0%, rgba(218, 234, 247, 0.94) 100%)",
                borderColor: "rgba(197, 220, 237, 0.9)",
              }}
              className="group relative overflow-hidden rounded-2xl border p-4 text-left shadow-[0_18px_36px_-10px_rgba(0,0,0,0.8)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3.5 cursor-pointer"
            >
              <HighRankCrestBadge className="rounded-xl shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-base font-bold uppercase text-[#0f2235] truncate">
                    Crea Set
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#0f2235] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-[#1e3a57]/85 truncate">
                  6 slot equipaggiamento e gioielli
                </p>
              </div>
            </button>
          </div>
        }
        textbox={
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pt-2 md:my-auto">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent-ochre)]">
                Spiegazione · Registro Equipaggiamento
              </div>
              <h2 className="font-editorial text-lg sm:text-xl font-bold uppercase text-[var(--ink-primary)]">
                Traccia set completi, armi e materiali delle Terre Proibite
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                Segna ogni singolo pezzo forgiato in Basso e Alto Grado (α / β / γ), filtra per abilità, arma o elemento e consulta in basso i <strong>Set Salvati</strong> pronti per l&apos;endgame.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenWeapons}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-ink-well)] hover:border-[var(--accent-ochre)] text-xs font-semibold text-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                <Swords className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
                <span>Guida Armi &amp; Elementi</span>
              </button>
              <button
                type="button"
                onClick={onOpenSkills}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-ink-well)] hover:border-[var(--accent-ochre)] text-xs font-semibold text-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent-pine)]" />
                <span>Dizionario Abilità</span>
              </button>
            </div>
          </div>
        }
      />

      {/* SET SALVATI SECTION */}
      <section className="w-full space-y-7 pt-2">
        <div className="text-center space-y-2 pt-2">
          <WildsTitleOrnament eyebrow="Build & Combinazioni Consigliate" />
          <FitDisplayTitle
            as="h2"
            fontSize="clamp(3.4rem, 13vw, 12rem)"
            className="text-[var(--ink-primary)] tracking-[0.01em]"
          >
            Set Salvati
          </FitDisplayTitle>
          <p className="text-sm text-[var(--ink-secondary)] max-w-xl mx-auto">
            Seleziona un emblema per aprire i 5 pezzi del set e segnarli nel taccuino.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-start gap-6 sm:gap-8">
          {WILDS_META_SETS.map((build) => (
            <CollapsibleMetaSetItem
              key={build.id}
              build={build}
              isExpanded={!!expandedMetaIds[build.id]}
              progress={progress}
              onToggleExpand={() => toggleMetaSet(build.id)}
              onTogglePiece={onTogglePiece}
              onSelectWeapon={onInspectWeaponRank}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

