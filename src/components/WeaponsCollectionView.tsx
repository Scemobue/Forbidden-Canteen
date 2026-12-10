import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  Search,
  Shield,
  Sparkles,
  Swords,
  Target,
  X,
} from "lucide-react";
import {
  WildsChevronDiamond,
  WildsCornerFiligree,
  WildsGuildLaurelWatermark,
  WildsScoutflyCrest,
} from "./WildsUiMotifs";
import { WeaponCategoryPopover, WeaponElementPopover } from "./WeaponFilterPopovers";
import type { CompletionFilter, ProgressMap, WeaponTree } from "../types";
import { ELEMENT_TYPES, WEAPON_CLASSES, getWeaponClass } from "../data/wildsWeaponsAndElements";
import {
  WEAPON_RARITY_TIERS,
  WILDS_WEAPON_TREES,
} from "../data/wildsWeaponsCollection";
import { getSkillDescription } from "../data/wildsSkills";
import {
  filterWeaponTrees,
  getGlobalWeaponCompletion,
  getWeaponTreeCompletion,
  makeWeaponStageKey,
} from "../utils/progress";
import {
  DamageTypeIcon,
  ElementIcon,
  MaterialIcon,
} from "./Icons";
import { KinsectCrestIcon, KinsectsModal } from "./KinsectModal";
import { isInsectGlaiveClass } from "../data/wildsKinsects";

interface WeaponsCollectionViewProps {
  weaponProgress: ProgressMap;
  onToggleStage: (treeId: number, stageIndex: number) => void;
  onToggleTree: (tree: WeaponTree) => void;
  onToggleCategory: (treesInCategory: WeaponTree[]) => void;
  onBackToCollection: () => void;
  onGoToArmors: () => void;
  onOpenSkills: () => void;
}

function getStageTierLabel(idx: number, total: number): string {
  if (total <= 1) return "Stadio Unico";
  if (idx === 0) return "Stadio 1 · Base";
  if (idx === total - 1) return `Stadio ${idx + 1} · Apice`;
  return `Stadio ${idx + 1} / ${total}`;
}

interface RarityStyle {
  badgeClass: string;
  topAccent: string;
  tierName: string;
}

function getRarityStyle(rarity: number): RarityStyle {
  if (rarity >= 8) {
    return {
      badgeClass: "bg-[#3d2a0c] text-[#fde68a] border-[#fbbf24]/70",
      topAccent: "#fbbf24",
      tierName: "Apice",
    };
  }
  if (rarity === 7) {
    return {
      badgeClass: "bg-[#3b1330] text-[#f9a8d4] border-[#f472b6]/65",
      topAccent: "#f472b6",
      tierName: "Alfa",
    };
  }
  if (rarity === 6) {
    return {
      badgeClass: "bg-[#241b4b] text-[#c4b5fd] border-[#a78bfa]/65",
      topAccent: "#a78bfa",
      tierName: "Alto Grado",
    };
  }
  if (rarity === 5) {
    return {
      badgeClass: "bg-[#14294a] text-[#93c5fd] border-[#60a5fa]/60",
      topAccent: "#60a5fa",
      tierName: "Alto Grado",
    };
  }
  if (rarity === 4) {
    return {
      badgeClass: "bg-[#123832] text-[#5eead4] border-[#2dd4bf]/60",
      topAccent: "#2dd4bf",
      tierName: "Rara",
    };
  }
  if (rarity === 3) {
    return {
      badgeClass: "bg-[#143322] text-[#86efac] border-[#4ade80]/55",
      topAccent: "#4ade80",
      tierName: "Non Comune",
    };
  }
  return {
    badgeClass: "bg-[#22262e] text-[#e2e8f0] border-[#94a3b8]/55",
    topAccent: "#94a3b8",
    tierName: "Base",
  };
}

function RarityBadge({
  rarity,
  compact = false,
}: {
  rarity: number;
  compact?: boolean;
}) {
  const style = getRarityStyle(rarity);
  return (
    <span
      className={`inline-flex items-center font-mono font-bold tabular-nums border rounded-[2px] whitespace-nowrap ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${style.badgeClass}`}
      title={`Rarità ${rarity} · ${style.tierName}`}
    >
      {compact ? `R${rarity}` : `Rarità ${rarity}`}
    </span>
  );
}

function WeaponArtwork({
  tree,
  size = "md",
  flush = false,
}: {
  tree: WeaponTree;
  size?: "sm" | "md" | "lg";
  flush?: boolean;
}) {
  const dimClass = flush
    ? "w-[72px] sm:w-24 self-stretch min-h-[82px] sm:min-h-[90px] rounded-none border-0 border-r border-white/[0.06]"
    : size === "lg"
    ? "w-24 h-24 rounded-[4px] border border-white/[0.08]"
    : size === "sm"
    ? "w-14 h-14 rounded-[4px] border border-white/[0.08]"
    : "w-[72px] h-[72px] rounded-[4px] border border-white/[0.08]";

  const innerPadClass = flush ? "p-2.5 sm:p-3" : size === "lg" ? "p-2.5" : "p-2";
  const weaponClass = getWeaponClass(tree.weaponClassName);

  const src =
    tree.materialIconType === "bone-white"
      ? "/assets/aistudio/09_Bone_White_b4e6627d.webp"
      : tree.materialIconType === "ore-white"
      ? "/assets/aistudio/Ore-White_04db65e2.webp"
      : tree.monsterIconSlug
      ? `/assets/monsters/${tree.monsterIconSlug}.webp`
      : weaponClass?.icon || "";

  return (
    <div
      className={`relative ${dimClass} ${innerPadClass} bg-[radial-gradient(circle_at_50%_38%,rgba(182,138,58,0.28),rgba(20,16,8,0.95))] flex items-center justify-center shrink-0 overflow-hidden shadow-inner`}
    >
      {src ? (
        <img
          src={src}
          alt={tree.monsterName}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain drop-shadow"
        />
      ) : (
        <Swords className="w-8 h-8 text-[var(--accent-ochre)]" />
      )}
      {weaponClass?.icon && (
        <img
          src={weaponClass.icon}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute bottom-1 right-1 w-5 h-5 object-contain weapon-ink-icon bg-[var(--bg-ink-well)]/90 rounded-[2px] p-0.5 border border-white/10"
        />
      )}
    </div>
  );
}

function WeaponBanner({
  stats,
  onBackToCollection,
  onGoToArmors,
}: {
  stats: ReturnType<typeof getGlobalWeaponCompletion>;
  onBackToCollection: () => void;
  onGoToArmors: () => void;
}) {
  return (
    <section className="relative rounded-[4px] bg-[var(--bg-paper)] border-b border-[var(--accent-ochre)]/50 p-3.5 sm:p-4 shadow-[var(--paper-shadow)] overflow-hidden">
      <WildsCornerFiligree size="sm" />
      <WildsGuildLaurelWatermark className="hidden sm:block absolute right-6 -bottom-4 w-28 h-36 opacity-[0.06]" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[4px] bg-[var(--bg-ink-well)] shadow-[var(--inset-well-shadow)] flex items-center justify-center shrink-0">
            <WildsScoutflyCrest className="w-8 h-8" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em]">
              <button
                type="button"
                onClick={onBackToCollection}
                className="inline-flex items-center gap-1 text-[var(--accent-ochre)] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" strokeWidth={2.2} />
                <span>Cassa Oggetti</span>
              </button>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--ink-secondary)]">
                14 Categorie Ufficiali · Forgiatura
              </span>
            </div>
            <h1 className="font-tall-display uppercase text-3xl sm:text-5xl font-extrabold text-[var(--ink-primary)] leading-[1.02] break-words">
              Armi &amp; Alberi di Forgiatura
            </h1>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
              Cerca per nome proprio, filtra per classe ed elemento e confronta stadi, rarità, slot gioielli e materiali richiesti.
            </p>
          </div>
        </div>

        {/* Ledger Riepilogo + Passaggio ad Armature */}
        <div className="flex flex-wrap items-center gap-3 rounded-[4px] mh-recessed-well px-3.5 py-2.5 shrink-0">
          <div className="flex items-center gap-2.5">
            <Swords className="w-4 h-4 text-[var(--accent-ochre)] shrink-0" strokeWidth={2.2} />
            <div className="text-xs tabular-nums">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Stadi Forgiati ({stats.doneTrees}/{stats.totalTrees} alberi)
              </div>
              <div className="font-bold text-[var(--ink-primary)]">
                {stats.doneStages}/{stats.totalStages}{" "}
                <span className="font-mono text-[var(--accent-pine-strong)]">
                  ({stats.pct}%)
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onGoToArmors}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer transition whitespace-nowrap"
          >
            <Shield className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>Collezione Armature</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function WeaponCard({
  tree,
  weaponProgress,
  expanded,
  showMaterials,
  isSelected,
  onToggleExpand,
  onSelect,
  onToggleStage,
  onToggleTree,
  onOpenModal,
}: {
  tree: WeaponTree;
  weaponProgress: ProgressMap;
  expanded: boolean;
  showMaterials: boolean;
  isSelected: boolean;
  onToggleExpand: () => void;
  onSelect: () => void;
  onToggleStage: (treeId: number, stageIndex: number) => void;
  onToggleTree: (tree: WeaponTree) => void;
  onOpenModal: (tree: WeaponTree) => void;
}) {
  const completion = getWeaponTreeCompletion(tree, weaponProgress);
  const allDone = completion.total > 0 && completion.done === completion.total;
  const firstStage = tree.stages[0];
  const finalStage = tree.stages[tree.stages.length - 1];
  const rarityRangeLabel =
    firstStage && firstStage.rarity !== finalStage.rarity
      ? `Rarità ${firstStage.rarity} → ${finalStage.rarity}`
      : `Rarità ${finalStage.rarity}`;

  return (
    <article
      className={`armor-card-perf rounded-[4px] bg-[var(--bg-paper)] shadow-[var(--paper-shadow)] overflow-hidden transition-colors ${
        allDone
          ? "ring-1 ring-[var(--accent-pine)]/65"
          : isSelected
          ? "ring-1 ring-[var(--accent-ochre)]/80"
          : "border border-white/[0.06]"
      }`}
    >
      {/* Header Row (Clean, scannable, matching ArmorCard) */}
      <div className="flex items-stretch justify-between">
        <button
          type="button"
          onClick={onSelect}
          onDoubleClick={() => onToggleTree(tree)}
          title="Clic: seleziona scheda · Doppio clic: completa/svuota albero"
          className="shrink-0 flex items-stretch cursor-pointer focus:outline-none group"
        >
          <WeaponArtwork tree={tree} flush />
        </button>

        <div className="flex-1 min-w-0 px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1.5">
            {/* Title + Concise Unboxed Metadata */}
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h3
                onClick={onSelect}
                className="font-editorial text-base sm:text-[17px] font-bold text-[var(--ink-primary)] truncate cursor-pointer hover:text-[var(--accent-ochre)] transition-colors"
              >
                {tree.treeName}
              </h3>
              <span className="font-mono text-xs font-semibold text-[var(--accent-ochre)] tabular-nums">
                {rarityRangeLabel}
              </span>
              <span aria-hidden="true" className="text-xs text-[var(--ink-muted)]">·</span>
              <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                {tree.starTier}
              </span>
              <span aria-hidden="true" className="text-xs text-[var(--ink-muted)]">·</span>
              <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-secondary)]">
                <ElementIcon element={tree.element} sizeClass="w-3.5 h-3.5" />
                <span>{tree.element}</span>
              </span>
            </div>

            {/* Legible Tabular Weapon Stats Strip */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums text-[var(--ink-secondary)]">
              <span className="font-bold text-[var(--ink-primary)]">
                Att. {finalStage.attack}
              </span>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
              <span
                className={
                  finalStage.affinity > 0
                    ? "text-[var(--accent-pine-strong)] font-semibold"
                    : finalStage.affinity < 0
                    ? "text-[var(--accent-vermilion)] font-semibold"
                    : ""
                }
              >
                Aff. {finalStage.affinity > 0 ? `+${finalStage.affinity}%` : `${finalStage.affinity}%`}
              </span>
              {finalStage.elementValue && (
                <>
                  <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                  <span className="text-[var(--accent-ochre)] font-semibold">
                    Elem. {finalStage.elementValue}
                  </span>
                </>
              )}
              <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--accent-ochre)]">
                {finalStage.slots.length > 0
                  ? `Slot ${finalStage.slots.map((s) => `[${s}]`).join("")}`
                  : "0 slot"}
              </span>
            </div>
          </div>

          {/* Right Summary Controls */}
          <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={() => onToggleTree(tree)}
              title="Segna o rimuovi tutto l'albero"
              className={`px-2.5 py-1.5 rounded-[2px] text-xs font-mono font-bold tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                allDone
                  ? "bg-[#14241a] text-[var(--accent-pine-strong)] ring-1 ring-[var(--accent-pine)]/60"
                  : "bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)]"
              }`}
            >
              {completion.done}/{completion.total}
            </button>

            <button
              type="button"
              onClick={onSelect}
              title="Scheda tecnica arma"
              className="p-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-secondary)] hover:text-[var(--accent-ochre)] cursor-pointer inline-flex transition-colors"
            >
              <Info className="w-4 h-4" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={expanded}
              aria-label={expanded ? "Comprimi dettagli arma" : "Espandi dettagli arma"}
              className="p-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] cursor-pointer transition-colors"
            >
              {expanded ? (
                <ChevronDown className="w-4 h-4" strokeWidth={2.2} />
              ) : (
                <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content (Flat Guild Ledger Layout — no card-within-card boxes) */}
      {expanded && (
        <div className="border-t border-white/[0.06] bg-[var(--bg-counter)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded-[2px] font-mono font-bold uppercase tracking-wider text-[11px] bg-[var(--bg-ink-well)] text-[var(--accent-ochre)]">
                {tree.weaponClassName}
              </span>
              <span className="inline-flex items-center gap-1">
                {tree.stages.map((st, idx) => (
                  <React.Fragment key={st.stageIndex}>
                    {idx > 0 && (
                      <span className="text-[10px] text-[var(--ink-muted)]">→</span>
                    )}
                    <RarityBadge rarity={st.rarity} compact />
                  </React.Fragment>
                ))}
              </span>
              <span className="font-mono text-[var(--ink-secondary)] tabular-nums">
                {completion.done}/{completion.total} stadi
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenModal(tree)}
                className="px-3 py-1.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-primary)] transition-colors whitespace-nowrap cursor-pointer"
              >
                Scheda &amp; Materiali
              </button>
              <button
                type="button"
                onClick={() => onToggleTree(tree)}
                className={`px-3 py-1.5 rounded-[2px] text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  allDone
                    ? "bg-[#14241a] text-[var(--accent-pine-strong)] ring-1 ring-[var(--accent-pine)]/60 hover:bg-[#192f21]"
                    : "mh-tactile-cta"
                }`}
              >
                {allDone ? "Rimuovi tutti" : "Completa albero"}
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
            {tree.summaryNote}
          </p>

          {/* Connected Tree Progression (Supports 2–6 Official Stages) */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              tree.stages.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            } gap-2.5 items-stretch`}
          >
            {tree.stages.map((st, idx) => {
              const checked = !!weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)];
              const prevStage = idx > 0 ? tree.stages[idx - 1] : null;
              const attackDelta = prevStage ? st.attack - prevStage.attack : 0;
              const elemDelta =
                prevStage && st.elementValue && prevStage.elementValue
                  ? st.elementValue - prevStage.elementValue
                  : 0;
              const rarityStyle = getRarityStyle(st.rarity);

              return (
                <button
                  key={st.stageIndex}
                  type="button"
                  onClick={() => onToggleStage(tree.id, st.stageIndex)}
                  style={{
                    borderTopColor: rarityStyle.topAccent,
                    borderTopWidth: "2px",
                  }}
                  className={`flex flex-col justify-between gap-2.5 p-3 rounded-[2px] text-left transition-colors cursor-pointer ${
                    checked
                      ? "bg-[#14241a] ring-1 ring-[var(--accent-pine)]/65 text-[var(--ink-primary)]"
                      : "mh-recessed-well text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 w-full">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] truncate inline-flex items-center gap-1">
                      <span>{getStageTierLabel(idx, tree.stages.length)}</span>
                      {idx < tree.stages.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-[var(--accent-ochre)]/75 shrink-0" />
                      )}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <RarityBadge rarity={st.rarity} />
                      <span
                        className={`w-4 h-4 rounded-[2px] flex items-center justify-center shrink-0 ${
                          checked
                            ? "bg-[var(--accent-pine)] text-[#091a0f]"
                            : "border border-white/25"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                    </div>
                  </div>

                  <div className="font-editorial text-sm font-bold text-[var(--ink-primary)] leading-snug">
                    {st.name}
                  </div>

                  <div className="space-y-1 pt-2 border-t border-white/[0.06] text-xs font-mono tabular-nums w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[var(--ink-muted)]">Attacco</span>
                      <span className="font-bold text-[var(--ink-primary)]">
                        {st.attack}
                        {attackDelta > 0 && (
                          <span className="ml-1 text-[11px] text-[var(--accent-pine-strong)]">
                            (+{attackDelta})
                          </span>
                        )}
                      </span>
                    </div>

                    {st.elementValue ? (
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-[var(--ink-muted)]">{tree.element}</span>
                        <span className="font-semibold text-[var(--accent-ochre)]">
                          {st.elementValue}
                          {elemDelta > 0 && (
                            <span className="ml-1 text-[11px] text-[var(--accent-pine-strong)]">
                              (+{elemDelta})
                            </span>
                          )}
                        </span>
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[var(--ink-muted)]">Affinità · Slot</span>
                      <span className="text-[var(--ink-secondary)]">
                        <span
                          className={
                            st.affinity > 0
                              ? "text-[var(--accent-pine-strong)]"
                              : st.affinity < 0
                              ? "text-[var(--accent-vermilion)]"
                              : ""
                          }
                        >
                          {st.affinity > 0 ? `+${st.affinity}%` : `${st.affinity}%`}
                        </span>{" "}
                        ·{" "}
                        <span className="text-[var(--accent-ochre)]">
                          {st.slots.length > 0
                            ? st.slots.map((x) => `[${x}]`).join("")
                            : "—"}
                        </span>
                      </span>
                    </div>

                    {st.skills && st.skills.length > 0 && (
                      <div className="pt-1 font-sans text-[11px] text-[var(--ink-secondary)] truncate">
                        {st.skills.map((s) => `${s.name} Lv ${s.level}`).join(" · ")}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Innate Weapon Skills */}
          {tree.innateSkills.length > 0 && (
            <div className="pt-3 border-t border-white/[0.06] space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Abilità Innate dell&apos;Arma
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tree.innateSkills.map((sk) => (
                  <div
                    key={sk.name}
                    title={getSkillDescription(sk.name)}
                    className="px-3 py-2 rounded-[2px] mh-recessed-well flex items-center justify-between gap-2 text-xs sm:text-[13px]"
                  >
                    <span className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5 min-w-0 truncate">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--accent-ochre)] shrink-0" />
                      <span className="truncate">{sk.name}</span>
                    </span>
                    <span className="font-mono tabular-nums font-bold text-xs text-[var(--accent-ochre)] shrink-0">
                      Lv {sk.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inline Materials Preview */}
          {showMaterials && (
            <div className="pt-3 border-t border-white/[0.06] space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Materiali richiesti per stadio
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {tree.stages.map((st) => {
                  const checked =
                    !!weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)];
                  return (
                    <div
                      key={st.stageIndex}
                      className={`p-3 rounded-[2px] mh-recessed-well text-xs space-y-1.5 ${
                        checked ? "opacity-60" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-[var(--ink-primary)] gap-2">
                        <span className="flex items-center gap-1.5 min-w-0">
                          <RarityBadge rarity={st.rarity} compact />
                          <span className="truncate">{st.name}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[11px] text-[var(--accent-ochre)] shrink-0">
                          {st.zennyCost.toLocaleString("it-IT")} z
                        </span>
                      </div>
                      {st.materials.length > 0 ? (
                        <ul className="space-y-1 text-xs text-[var(--ink-secondary)]">
                          {st.materials.map((mat) => (
                            <li
                              key={mat.name}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="flex items-center gap-1.5 min-w-0 truncate">
                                <MaterialIcon name={mat.name} sizeClass="w-3.5 h-3.5" />
                                <span className="truncate">{mat.name}</span>
                              </span>
                              <span className="font-mono tabular-nums font-semibold text-[var(--ink-primary)] shrink-0">
                                x{mat.quantity}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="text-xs italic text-[var(--ink-muted)]">
                          {st.rarity === 1
                            ? "Equipaggiamento iniziale Spedizione"
                            : "Forgia tramite Frammenti / Parti Artian"}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
            <div className="flex items-center gap-2">
              <DamageTypeIcon damageType={tree.damageType} sizeClass="w-4 h-4" />
              <span>
                Tipo Danno: <strong className="text-[var(--ink-primary)]">{tree.damageType}</strong> ·{" "}
                <strong className="text-[var(--ink-primary)]">{finalStage.sharpnessNote}</strong>
              </span>
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              Mostro: {tree.monsterName}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function WeaponDetailAside({
  tree,
  weaponProgress,
  onOpenModal,
  onSelectElementFilter,
  onOpenKinsects,
}: {
  tree: WeaponTree | null;
  weaponProgress: ProgressMap;
  onOpenModal: (tree: WeaponTree) => void;
  onSelectElementFilter: (el: string) => void;
  onOpenKinsects: () => void;
}) {
  if (!tree) {
    return (
      <aside className="rounded-[4px] bg-[var(--bg-paper)] p-6 shadow-[var(--paper-shadow)] text-center space-y-2">
        <Swords className="w-8 h-8 text-[var(--ink-muted)] mx-auto opacity-60" />
        <h3 className="font-editorial text-sm font-bold text-[var(--ink-primary)]">
          Nessuna arma selezionata
        </h3>
        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
          Fai clic su qualsiasi arma per consultare statistiche finali, slot gioielli e materiali di forgiatura.
        </p>
      </aside>
    );
  }

  const completion = getWeaponTreeCompletion(tree, weaponProgress);
  const finalStage = tree.stages[tree.stages.length - 1];
  const elementInfo = ELEMENT_TYPES.find(
    (e) => e.name.toLowerCase() === tree.element.toLowerCase()
  );

  return (
    <aside className="rounded-[4px] bg-[var(--bg-paper)] shadow-[var(--paper-shadow)] overflow-hidden sticky top-24">
      {/* Top Strip (Matches ForumView aside header) */}
      <div className="px-4 py-3 bg-[var(--bg-counter)] border-b border-white/[0.06] flex items-center gap-3">
        <WeaponArtwork tree={tree} size="md" />
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--accent-ochre)]">
            <span>{tree.weaponClassName}</span>
            <RarityBadge rarity={tree.maxRarity} compact />
          </div>
          <h3 className="font-editorial text-lg font-bold text-[var(--ink-primary)] truncate">
            {tree.treeName}
          </h3>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Completion Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">
              Avanzamento Albero
            </span>
            <span className="font-mono tabular-nums font-bold text-[var(--accent-pine-strong)]">
              {completion.done}/{completion.total} stadi ({completion.pct}%)
            </span>
          </div>
          <div className="w-full h-1.5 rounded-[2px] bg-[var(--bg-ink-well)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent-pine)] transition-all duration-300"
              style={{ width: `${completion.pct}%` }}
            />
          </div>
        </div>

        {/* Tree Progression Mini Ladder */}
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Progressione Stadi nell&apos;Albero
          </div>
          <div className="space-y-1.5">
            {tree.stages.map((st, idx) => {
              const forged = !!weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)];
              return (
                <div
                  key={st.stageIndex}
                  className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[2px] text-xs ${
                    forged
                      ? "bg-[#14241a] ring-1 ring-[var(--accent-pine)]/55 text-[var(--ink-primary)]"
                      : "mh-recessed-well text-[var(--ink-secondary)]"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0 truncate">
                    <span className="text-[10px] font-mono text-[var(--ink-muted)] shrink-0">
                      {idx + 1}.
                    </span>
                    <RarityBadge rarity={st.rarity} compact />
                    <span className="truncate font-semibold">{st.name}</span>
                  </span>
                  <span className="font-mono tabular-nums font-bold text-xs text-[var(--ink-primary)] shrink-0">
                    {st.attack}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weapon Stats Grid */}
        <div className="rounded-[2px] mh-recessed-well p-3 space-y-2 text-xs">
          <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Statistiche Stadio Finale
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--ink-secondary)]">Attacco Fisico</span>
            <span className="font-mono font-bold tabular-nums text-[var(--ink-primary)]">
              {finalStage.attack}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--ink-secondary)]">Affinità</span>
            <span className="font-mono font-bold tabular-nums text-[var(--ink-primary)]">
              {finalStage.affinity > 0
                ? `+${finalStage.affinity}%`
                : `${finalStage.affinity}%`}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--ink-secondary)]">Elemento / Status</span>
            <button
              type="button"
              onClick={() => onSelectElementFilter(tree.element)}
              className="inline-flex items-center gap-1.5 font-bold text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] cursor-pointer"
            >
              <ElementIcon element={tree.element} sizeClass="w-3.5 h-3.5" />
              <span>
                {tree.element}
                {finalStage.elementValue ? ` (${finalStage.elementValue})` : ""}
              </span>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--ink-secondary)]">Slot Gioielli</span>
            <span className="font-mono font-bold text-[var(--accent-ochre)] tabular-nums">
              {finalStage.slots.length > 0
                ? finalStage.slots.map((s) => `[${s}]`).join(" ")
                : "Nessuno"}
            </span>
          </div>
          <div className="flex items-center justify-between pt-1.5 border-t border-white/[0.06]">
            <span className="text-[var(--ink-secondary)]">Tipo Danno</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ink-primary)]">
              <DamageTypeIcon damageType={tree.damageType} sizeClass="w-3.5 h-3.5" />
              <span>{tree.damageType}</span>
            </span>
          </div>
        </div>

        {/* Weak Monsters Matchup */}
        {elementInfo && elementInfo.weakMonsters.length > 0 && (
          <div className="rounded-[2px] mh-recessed-well p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-[0.14em] text-[11px] text-[var(--ink-muted)]">
              <Target className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" strokeWidth={2.2} />
              <span>Efficace contro</span>
            </div>
            <div className="text-[var(--ink-secondary)] leading-relaxed">
              {elementInfo.weakMonsters.join(" · ")}
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-white/[0.06] space-y-2">
          {isInsectGlaiveClass(tree.weaponClassName) && (
            <button
              type="button"
              onClick={onOpenKinsects}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-[2px] bg-[var(--accent-ochre-soft)] ring-1 ring-[var(--accent-ochre)]/50 text-[var(--accent-ochre)] hover:bg-[var(--accent-ochre)] hover:text-[#12100d] text-xs font-bold transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <KinsectCrestIcon className="w-4 h-4" />
                <span>Kinsetto</span>
              </span>
              <span className="text-[11px] font-mono">21 Kinsetti</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenModal(tree)}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Apri Scheda &amp; Materiali</span>
            <span className="font-mono tabular-nums text-[var(--accent-ochre)]">
              {tree.starTier}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}

function WeaponInfoModal({
  tree,
  weaponProgress,
  onToggleStage,
  onToggleTree,
  onClose,
}: {
  tree: WeaponTree;
  weaponProgress: ProgressMap;
  onToggleStage: (treeId: number, stageIndex: number) => void;
  onToggleTree: (tree: WeaponTree) => void;
  onClose: () => void;
}) {
  const missingTotals = useMemo(() => {
    const matMap = new Map<string, number>();
    let zennyTotal = 0;
    for (const st of tree.stages) {
      if (weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)]) continue;
      zennyTotal += st.zennyCost;
      for (const m of st.materials) {
        matMap.set(m.name, (matMap.get(m.name) || 0) + m.quantity);
      }
    }
    return {
      zennyTotal,
      materials: Array.from(matMap.entries()).map(([name, quantity]) => ({
        name,
        quantity,
      })),
    };
  }, [tree, weaponProgress]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[4px] border border-white/[0.1] bg-[var(--bg-paper)] text-[var(--ink-primary)] shadow-[var(--modal-shadow)] overflow-hidden">
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-white/[0.06] bg-[var(--bg-counter)] flex items-center justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent-ochre)]">
              <span>{tree.weaponClassName}</span>
              <span className="inline-flex items-center gap-1">
                {tree.stages.map((st, idx) => (
                  <React.Fragment key={st.stageIndex}>
                    {idx > 0 && <span className="text-white/40">→</span>}
                    <RarityBadge rarity={st.rarity} compact />
                  </React.Fragment>
                ))}
              </span>
            </div>
            <h2 className="font-editorial text-base sm:text-xl font-bold truncate">
              {tree.treeName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra arma"
            className="p-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <WeaponArtwork tree={tree} size="md" />
              <div className="text-xs sm:text-[13px] text-[var(--ink-secondary)] space-y-1 max-w-xl leading-relaxed">
                <div>{tree.summaryNote}</div>
                <div className="font-semibold text-[var(--ink-primary)]">
                  Abilità innate:{" "}
                  {tree.innateSkills.length > 0
                    ? tree.innateSkills.map((s) => `${s.name} Lv ${s.level}`).join(" · ")
                    : "Nessuna (slot gioielli liberi)"}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleTree(tree)}
              className="px-3.5 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Alterna tutto l&apos;albero
            </button>
          </div>

          <div className="rounded-[2px] mh-recessed-well p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Materiali ancora mancanti per completare l&apos;albero
              </h3>
              <span className="text-xs font-mono font-bold tabular-nums text-[var(--accent-ochre)]">
                Totale Zenny: {missingTotals.zennyTotal.toLocaleString("it-IT")} z
              </span>
            </div>

            {missingTotals.materials.length === 0 ? (
              <div className="text-xs font-semibold text-[var(--accent-pine-strong)] flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>Tutti gli stadi di quest&apos;arma risultano forgiati.</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {missingTotals.materials.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[2px] bg-[var(--bg-paper)] text-xs"
                  >
                    <span className="flex items-center gap-1.5 min-w-0 truncate">
                      <MaterialIcon name={m.name} sizeClass="w-4 h-4" />
                      <span className="truncate">{m.name}</span>
                    </span>
                    <span className="font-mono tabular-nums font-bold shrink-0">
                      x{m.quantity}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {tree.stages.map((st, idx) => {
              const checked =
                !!weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)];
              const prev = idx > 0 ? tree.stages[idx - 1] : null;
              const attDelta = prev ? st.attack - prev.attack : 0;
              const rarityStyle = getRarityStyle(st.rarity);
              return (
                <div
                  key={st.stageIndex}
                  style={{
                    borderTopColor: rarityStyle.topAccent,
                    borderTopWidth: "2px",
                  }}
                  className={`rounded-[2px] p-3.5 space-y-2.5 ${
                    checked
                      ? "bg-[#14241a] ring-1 ring-[var(--accent-pine)]/65"
                      : "mh-recessed-well"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                      {getStageTierLabel(idx, tree.stages.length)}
                    </span>
                    <RarityBadge rarity={st.rarity} />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleStage(tree.id, st.stageIndex)}
                      className="flex items-center gap-2 font-bold text-sm text-[var(--ink-primary)] cursor-pointer text-left min-w-0"
                    >
                      <span
                        className={`w-4 h-4 rounded-[2px] inline-flex items-center justify-center shrink-0 ${
                          checked
                            ? "bg-[var(--accent-pine)] text-[#091a0f]"
                            : "border border-white/25"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className="truncate">{st.name}</span>
                    </button>
                    <span className="text-xs font-mono font-bold tabular-nums text-[var(--accent-ochre)] shrink-0">
                      {st.zennyCost.toLocaleString("it-IT")} z
                    </span>
                  </div>

                  <div className="text-xs text-[var(--ink-secondary)] font-mono tabular-nums space-y-0.5">
                    <div>
                      Attacco <strong className="text-[var(--ink-primary)]">{st.attack}</strong>
                      {attDelta > 0 && (
                        <span className="ml-1 text-[11px] font-bold text-[var(--accent-pine-strong)]">
                          (+{attDelta})
                        </span>
                      )}{" "}
                      · Affinità{" "}
                      {st.affinity > 0 ? `+${st.affinity}%` : `${st.affinity}%`}
                    </div>
                    {st.elementValue ? (
                      <div>
                        {tree.element}: <strong className="text-[var(--accent-ochre)]">{st.elementValue}</strong>
                      </div>
                    ) : null}
                    <div>
                      Slot:{" "}
                      <span className="text-[var(--accent-ochre)]">
                        {st.slots.length > 0
                          ? st.slots.map((s) => `[${s}]`).join(" ")
                          : "Nessuno"}
                      </span>
                    </div>
                    {st.skills && st.skills.length > 0 && (
                      <div className="font-sans text-[11px] text-[var(--ink-muted)]">
                        Abilità: {st.skills.map((s) => `${s.name} Lv ${s.level}`).join(" · ")}
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] space-y-1 text-xs">
                    {st.materials.length > 0 ? (
                      st.materials.map((mat) => (
                        <div
                          key={mat.name}
                          className="flex items-center justify-between text-[var(--ink-secondary)]"
                        >
                          <span className="flex items-center gap-1.5 min-w-0 truncate">
                            <MaterialIcon name={mat.name} sizeClass="w-3.5 h-3.5" />
                            <span className="truncate">{mat.name}</span>
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-[var(--ink-primary)] shrink-0">
                            x{mat.quantity}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="italic text-[var(--ink-muted)]">
                        {st.rarity === 1
                          ? "Equipaggiamento iniziale Spedizione"
                          : "Forgia tramite Frammenti / Parti Artian"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WeaponsCollectionView({
  weaponProgress,
  onToggleStage,
  onToggleTree,
  onToggleCategory,
  onBackToCollection,
  onGoToArmors,
  onOpenSkills,
}: WeaponsCollectionViewProps) {
  const [search, setSearch] = useState("");
  const [completion, setCompletion] = useState<CompletionFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [rarityFilter, setRarityFilter] = useState<string>("ALL");
  const [elementFilter, setElementFilter] = useState<string | null>(null);
  const [showMaterials, setShowMaterials] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({});
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});
  const [selectedTreeId, setSelectedTreeId] = useState<number>(
    WILDS_WEAPON_TREES[0]?.id || 1
  );
  const [mobileDetailTree, setMobileDetailTree] = useState<WeaponTree | null>(
    null
  );
  const [modalTree, setModalTree] = useState<WeaponTree | null>(null);
  const [kinsectsModalOpen, setKinsectsModalOpen] = useState(false);

  const globalWeaponStats = useMemo(
    () => getGlobalWeaponCompletion(WILDS_WEAPON_TREES, weaponProgress),
    [weaponProgress]
  );

  const filteredTrees = useMemo(
    () =>
      filterWeaponTrees(WILDS_WEAPON_TREES, {
        search,
        completion,
        categoryFilter,
        rarityFilter,
        elementFilter,
        weaponProgress,
      }),
    [search, completion, categoryFilter, rarityFilter, elementFilter, weaponProgress]
  );

  const categorySections = useMemo(() => {
    const map = new Map<string, WeaponTree[]>();
    for (const t of filteredTrees) {
      const arr = map.get(t.weaponClassId) || [];
      arr.push(t);
      map.set(t.weaponClassId, arr);
    }
    return WEAPON_CLASSES.filter((wc) => map.has(wc.id)).map((wc) => ({
      weaponClass: wc,
      trees: map.get(wc.id)!,
    }));
  }, [filteredTrees]);

  const categoryCompletionMap = useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    for (const wc of WEAPON_CLASSES) {
      map[wc.id] = { done: 0, total: 0 };
    }
    for (const tree of WILDS_WEAPON_TREES) {
      const c = getWeaponTreeCompletion(tree, weaponProgress);
      const bucket = map[tree.weaponClassId];
      if (bucket) {
        bucket.done += c.done;
        bucket.total += c.total;
      }
    }
    return map;
  }, [weaponProgress]);

  const selectedTree = useMemo(
    () =>
      filteredTrees.find((t) => t.id === selectedTreeId) ||
      filteredTrees[0] ||
      WILDS_WEAPON_TREES.find((t) => t.id === selectedTreeId) ||
      null,
    [filteredTrees, selectedTreeId]
  );

  const hasActiveFilter =
    search.trim() !== "" ||
    completion !== "all" ||
    categoryFilter !== "ALL" ||
    rarityFilter !== "ALL" ||
    elementFilter !== null;

  const handleExpandAll = () => {
    const nextCats: Record<string, boolean> = {};
    for (const s of categorySections) nextCats[s.weaponClass.id] = true;
    setExpandedCategories(nextCats);
    const nextTrees: Record<number, boolean> = {};
    for (const t of filteredTrees) nextTrees[t.id] = true;
    setExpandedIds(nextTrees);
  };

  const handleCollapseAll = () => {
    setExpandedIds({});
    setExpandedCategories({});
  };

  const resetAllFilters = () => {
    setSearch("");
    setCompletion("all");
    setCategoryFilter("ALL");
    setRarityFilter("ALL");
    setElementFilter(null);
  };

  return (
    <div className="space-y-5">
      <WeaponBanner
        stats={globalWeaponStats}
        onBackToCollection={onBackToCollection}
        onGoToArmors={onGoToArmors}
      />

      {/* Search & Filter Panel (Coherent with ForumView & Armor FilterBar) */}
      <div className="rounded-[4px] bg-[var(--bg-paper)] p-3 sm:p-4 shadow-[var(--paper-shadow)] space-y-3">
        {/* Row 1: Recessed Search Input + Category/Element Popovers + Rarity + Underline Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2.2}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cerca arma per nome proprio, mostro o abilità..."
              className="w-full h-[38px] rounded-[2px] border-0 mh-recessed-well pl-9 pr-8 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Svuota ricerca armi"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={2.2} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <WeaponCategoryPopover
              value={categoryFilter}
              counts={categoryCompletionMap}
              onChange={(nextCat) => {
                setCategoryFilter(nextCat);
                if (nextCat !== "ALL") {
                  setExpandedCategories((prev) => ({
                    ...prev,
                    [nextCat]: true,
                  }));
                }
              }}
            />

            <WeaponElementPopover
              value={elementFilter}
              onChange={setElementFilter}
            />

            <select
              aria-label="Filtra per rarità arma"
              value={rarityFilter}
              onChange={(e) => setRarityFilter(e.target.value)}
              className="h-[38px] px-3 rounded-[2px] border-0 mh-recessed-well text-xs font-semibold text-[var(--ink-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 cursor-pointer"
            >
              {WEAPON_RARITY_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.label}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-4 pl-1 sm:pl-3 sm:border-l sm:border-white/[0.08]">
              {(
                [
                  { id: "all", label: "Tutte" },
                  { id: "incomplete", label: "Mancanti" },
                  { id: "completed", label: "Complete" },
                ] as const
              ).map((tab) => {
                const active = completion === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCompletion(tab.id)}
                    className={`pb-1.5 px-0.5 text-xs transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                      active
                        ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)] font-bold"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] font-semibold"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Row 2: Slim Secondary Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-white/[0.06] text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono tabular-nums font-semibold text-[var(--ink-secondary)]">
              {filteredTrees.length} / {WILDS_WEAPON_TREES.length} alberi
            </span>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="font-semibold text-[var(--accent-vermilion)] hover:underline cursor-pointer"
              >
                Azzera filtri
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenSkills}
              className="h-[34px] px-3 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-pine-strong)]" strokeWidth={2.2} />
              <span>Dizionario Abilità</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMaterials((prev) => !prev)}
              className={`h-[34px] px-3 rounded-[2px] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                showMaterials
                  ? "bg-[var(--accent-ochre-soft)] text-[var(--accent-ochre)] ring-1 ring-[var(--accent-ochre)]/55"
                  : "bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {showMaterials ? (
                <EyeOff className="w-3.5 h-3.5" strokeWidth={2.2} />
              ) : (
                <Eye className="w-3.5 h-3.5" strokeWidth={2.2} />
              )}
              <span>{showMaterials ? "Nascondi materiali" : "Materiali"}</span>
            </button>

            <button
              type="button"
              onClick={handleExpandAll}
              className="h-[34px] px-2.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
            >
              <WildsChevronDiamond direction="down" className="w-3.5 h-3.5" />
              <span>Espandi</span>
            </button>

            <button
              type="button"
              onClick={handleCollapseAll}
              className="h-[34px] px-2.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
            >
              <WildsChevronDiamond direction="up" className="w-3.5 h-3.5" />
              <span>Comprimi</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 12-Col Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {categorySections.length === 0 ? (
            <div className="rounded-[4px] bg-[var(--bg-paper)] p-10 text-center space-y-2.5 shadow-[var(--paper-shadow)]">
              <p className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
                Nessuna arma trovata
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                Modifica la ricerca o rimuovi alcuni filtri attivi per visualizzare le 14 categorie di armi.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-2 px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Ripristina tutti i filtri
              </button>
            </div>
          ) : (
            categorySections.map(({ weaponClass, trees }) => {
              const catDoneStages = trees.reduce(
                (acc, t) => acc + getWeaponTreeCompletion(t, weaponProgress).done,
                0
              );
              const catTotalStages = trees.reduce(
                (acc, t) => acc + getWeaponTreeCompletion(t, weaponProgress).total,
                0
              );
              const catAllDone =
                catTotalStages > 0 && catDoneStages === catTotalStages;
              const isSectionExpanded =
                hasActiveFilter || !!expandedCategories[weaponClass.id];
              const minRarity = Math.min(
                ...trees.map((t) => t.stages[0]?.rarity ?? t.maxRarity)
              );
              const maxRarity = Math.max(...trees.map((t) => t.maxRarity));

              return (
                <div key={weaponClass.id} className="space-y-3">
                  {/* Collapsible Category Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-[4px] border border-white/[0.07] bg-[var(--bg-counter)] shadow-[var(--paper-shadow)]">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <button
                        type="button"
                        aria-expanded={isSectionExpanded}
                        onClick={() =>
                          setExpandedCategories((prev) => ({
                            ...prev,
                            [weaponClass.id]: !isSectionExpanded,
                          }))
                        }
                        className="flex items-center gap-3 min-w-0 text-left cursor-pointer group focus:outline-none"
                      >
                        <span className="p-1.5 rounded-[2px] bg-[var(--bg-ink-well)] group-hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] transition-colors shrink-0">
                          {isSectionExpanded ? (
                            <ChevronDown className="w-4 h-4" strokeWidth={2.2} />
                          ) : (
                            <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
                          )}
                        </span>
                        {weaponClass.icon && (
                          <img
                            src={weaponClass.icon}
                            alt={weaponClass.name}
                            className="w-7 h-7 object-contain weapon-ink-icon shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <h2 className="font-editorial text-base sm:text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ochre)] transition-colors truncate">
                            {weaponClass.name}
                          </h2>
                          <div className="text-xs text-[var(--ink-secondary)] truncate">
                            {trees[0]?.damageType || ""} · {trees.length} alberi · Rarità {minRarity}–{maxRarity}
                          </div>
                        </div>
                      </button>

                      {weaponClass.id === "insect_glaive" && (
                        <button
                          type="button"
                          onClick={() => setKinsectsModalOpen(true)}
                          className="min-h-[34px] px-2.5 py-1 rounded-[2px] bg-[var(--accent-ochre-soft)] ring-1 ring-[var(--accent-ochre)]/50 hover:bg-[var(--accent-ochre)] text-[var(--accent-ochre)] hover:text-[#12100d] text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <KinsectCrestIcon className="w-3.5 h-3.5" />
                          <span>Kinsetto</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-mono font-bold text-[var(--accent-ochre)] tabular-nums">
                        {catDoneStages}/{catTotalStages}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleCategory(trees)}
                        className={`px-2.5 py-1 rounded-[2px] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          catAllDone
                            ? "bg-[#14241a] text-[var(--accent-pine-strong)] ring-1 ring-[var(--accent-pine)]/60"
                            : "bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)]"
                        }`}
                      >
                        {catAllDone ? "Svuota cat." : "Completa cat."}
                      </button>
                    </div>
                  </div>

                  {isSectionExpanded && (
                    <div className="space-y-3">
                      {trees.map((tree) => (
                        <WeaponCard
                          key={tree.id}
                          tree={tree}
                          weaponProgress={weaponProgress}
                          expanded={!!expandedIds[tree.id]}
                          showMaterials={showMaterials}
                          isSelected={selectedTree?.id === tree.id}
                          onToggleExpand={() =>
                            setExpandedIds((prev) => ({
                              ...prev,
                              [tree.id]: !prev[tree.id],
                            }))
                          }
                          onSelect={() => {
                            setSelectedTreeId(tree.id);
                            if (
                              typeof window !== "undefined" &&
                              window.innerWidth < 1024
                            ) {
                              setMobileDetailTree(tree);
                            }
                          }}
                          onToggleStage={onToggleStage}
                          onToggleTree={onToggleTree}
                          onOpenModal={(t) => setModalTree(t)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <WeaponDetailAside
            tree={selectedTree}
            weaponProgress={weaponProgress}
            onOpenModal={(t) => setModalTree(t)}
            onSelectElementFilter={(el) => setElementFilter(el)}
            onOpenKinsects={() => setKinsectsModalOpen(true)}
          />
        </div>
      </div>

      {/* Mobile Detail Modal */}
      {mobileDetailTree && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 lg:hidden flex items-center justify-center p-3 bg-black/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileDetailTree(null);
          }}
        >
          <div className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-[4px] border border-white/[0.1] bg-[var(--bg-counter)] p-2.5 shadow-[var(--modal-shadow)] space-y-2">
            <div className="flex items-center justify-between px-2 pt-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--accent-ochre)]">
                Scheda Tecnica Arma
              </span>
              <button
                type="button"
                onClick={() => setMobileDetailTree(null)}
                className="px-2.5 py-1 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
              >
                Chiudi
              </button>
            </div>
            <WeaponDetailAside
              tree={mobileDetailTree}
              weaponProgress={weaponProgress}
              onOpenModal={(t) => {
                setMobileDetailTree(null);
                setModalTree(t);
              }}
              onSelectElementFilter={(el) => {
                setElementFilter(el);
                setMobileDetailTree(null);
              }}
              onOpenKinsects={() => {
                setMobileDetailTree(null);
                setKinsectsModalOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Full Weapon Info & Materials Modal */}
      {modalTree && (
        <WeaponInfoModal
          tree={modalTree}
          weaponProgress={weaponProgress}
          onToggleStage={onToggleStage}
          onToggleTree={onToggleTree}
          onClose={() => setModalTree(null)}
        />
      )}

      {/* Official Kinsects Catalog Modal */}
      {kinsectsModalOpen && (
        <KinsectsModal
          mode="catalog"
          onClose={() => setKinsectsModalOpen(false)}
        />
      )}
    </div>
  );
}
