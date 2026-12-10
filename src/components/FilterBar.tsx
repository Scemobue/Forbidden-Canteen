import { BookOpen, Eye, EyeOff, Search, Swords, X } from "lucide-react";
import type { CompletionFilter, RankCode } from "../types";
import { STAR_TIERS } from "../data/wildsArmors";
import { WildsChevronDiamond } from "./WildsUiMotifs";

interface FilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  completion: CompletionFilter;
  onCompletionChange: (val: CompletionFilter) => void;
  rankScope: "ALL" | RankCode;
  onRankScopeChange?: (val: "ALL" | RankCode) => void;
  showRankFilter: boolean;
  starTier: string;
  onStarTierChange: (val: string) => void;
  weaponFilter: string | null;
  elementFilter: string | null;
  onClearWeaponElement: () => void;
  onOpenWeapons: () => void;
  onOpenSkills: () => void;
  showMaterials: boolean;
  onToggleMaterials: () => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  resultCount: number;
  totalCount: number;
}

export function FilterBar({
  search,
  onSearchChange,
  completion,
  onCompletionChange,
  rankScope,
  onRankScopeChange,
  showRankFilter,
  starTier,
  onStarTierChange,
  weaponFilter,
  elementFilter,
  onClearWeaponElement,
  onOpenWeapons,
  onOpenSkills,
  showMaterials,
  onToggleMaterials,
  onExpandAll,
  onCollapseAll,
  resultCount,
  totalCount,
}: FilterBarProps) {
  const availableTiers =
    rankScope === "ALL"
      ? STAR_TIERS
      : STAR_TIERS.filter((t) => t.rank === rankScope);

  const hasAnyActiveFilter = Boolean(
    search.trim() ||
      completion !== "all" ||
      starTier !== "ALL" ||
      weaponFilter ||
      elementFilter ||
      (showRankFilter && rankScope !== "ALL")
  );

  const resetAll = () => {
    onSearchChange("");
    onCompletionChange("all");
    if (showRankFilter && onRankScopeChange) onRankScopeChange("ALL");
    onStarTierChange("ALL");
    onClearWeaponElement();
  };

  return (
    <div className="rounded-[4px] bg-[var(--bg-paper)] p-3 sm:p-4 shadow-[var(--paper-shadow)] space-y-3">
      {/* Row 1: Recessed Search + Forum-style Underline Filter Tabs */}
      <div className="flex flex-col xl:flex-row xl:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={2.2}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cerca armatura, abilità o debolezza..."
            className="w-full h-[38px] rounded-[2px] border-0 mh-recessed-well pl-9 pr-8 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 transition-colors"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Svuota ricerca armature"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          )}
        </div>

        {/* Underline Filter Tabs (consistent with ForumView) */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/[0.06] xl:border-b-0">
          <div className="flex items-center gap-4">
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
                  onClick={() => onCompletionChange(tab.id)}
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

          {showRankFilter && onRankScopeChange && (
            <div className="flex items-center gap-4 pl-0 sm:pl-4 sm:border-l sm:border-white/[0.08]">
              {(
                [
                  { id: "ALL", label: "Tutti i gradi" },
                  { id: "L", label: "Basso (L)" },
                  { id: "H", label: "Alto (H)" },
                ] as const
              ).map((opt) => {
                const active = rankScope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onRankScopeChange(opt.id);
                      onStarTierChange("ALL");
                    }}
                    className={`pb-1.5 px-0.5 text-xs transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                      active
                        ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)] font-bold"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] font-semibold"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Secondary Recessed Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-white/[0.06] text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filtra per livello missione"
            value={starTier}
            onChange={(e) => onStarTierChange(e.target.value)}
            className="h-[34px] px-2.5 rounded-[2px] border-0 mh-recessed-well text-xs font-semibold text-[var(--ink-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 cursor-pointer"
          >
            <option value="ALL">Tutte le stelle (1★ – 8★)</option>
            {availableTiers.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenWeapons}
            className={`h-[34px] px-3 rounded-[2px] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              weaponFilter || elementFilter
                ? "bg-[var(--accent-ochre-soft)] text-[var(--accent-ochre)] ring-1 ring-[var(--accent-ochre)]/55"
                : "bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <Swords className="w-3.5 h-3.5 text-[var(--accent-ochre)]" strokeWidth={2.2} />
            <span>
              {weaponFilter || elementFilter
                ? [weaponFilter, elementFilter].filter(Boolean).join(" · ")
                : "Arma & Elemento"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSkills}
            className="h-[34px] px-3 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent-pine-strong)]" strokeWidth={2.2} />
            <span>Dizionario Abilità</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono tabular-nums font-semibold text-[var(--ink-secondary)]">
            {resultCount} / {totalCount} set
          </span>

          {hasAnyActiveFilter && (
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-semibold text-[var(--accent-vermilion)] hover:underline cursor-pointer whitespace-nowrap"
            >
              Azzera filtri
            </button>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleMaterials}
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
              onClick={onExpandAll}
              className="h-[34px] px-2.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
            >
              <WildsChevronDiamond direction="down" className="w-3.5 h-3.5" />
              <span>Espandi</span>
            </button>

            <button
              type="button"
              onClick={onCollapseAll}
              className="h-[34px] px-2.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
            >
              <WildsChevronDiamond direction="up" className="w-3.5 h-3.5" />
              <span>Comprimi</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
