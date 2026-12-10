import React, { useMemo, useState } from "react";
import { Check, ChevronDown, ChevronRight, Search, Trash2, X } from "lucide-react";
import type { Kinsect, KinsectAttackType, KinsectDustType } from "../types";
import { WILDS_KINSECTS, getKinsectBonusDescription } from "../data/wildsKinsects";

export function KinsectCrestIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 5L7 2.5M15 5l2-2.5" />
      <ellipse cx="12" cy="13" rx="3.4" ry="5.5" />
      <path d="M12 7.5c-1.8 0-3-1.1-3-2.3 0-1 .9-1.7 3-1.7s3 .7 3 1.7c0 1.2-1.2 2.3-3 2.3Z" />
      <path d="M8.7 10.5C5.2 9.4 3 10.4 2.5 12.6c2.2 1.2 4.6 1.4 6.2.8" />
      <path d="M15.3 10.5c3.5-1.1 5.7-.1 6.2 2.1-2.2 1.2-4.6 1.4-6.2.8" />
      <path d="M8.8 14.2c-2.6.8-4.3 2.5-4.4 4.3 2.1-.1 3.7-.9 4.8-2.1" />
      <path d="M15.2 14.2c2.6.8 4.3 2.5 4.4 4.3-2.1-.1-3.7-.9-4.8-2.1" />
      <path d="M12 9.5v8.5" />
    </svg>
  );
}

export function getDustStyle(dust: KinsectDustType): { text: string; dot: string } {
  switch (dust) {
    case "Recupero":
      return { text: "text-[#6ee7b7]", dot: "bg-[#34d399]" };
    case "Scoppio":
      return { text: "text-[#fb923c]", dot: "bg-[#f97316]" };
    case "Paralisi":
      return { text: "text-[#fde047]", dot: "bg-[#eab308]" };
    case "Veleno":
      return { text: "text-[#c084fc]", dot: "bg-[#a855f7]" };
  }
}

interface KinsectsModalProps {
  mode: "catalog" | "picker";
  selectedSlug?: string | null;
  onSelect?: (kinsectSlug: string | null) => void;
  onClose: () => void;
}

export function KinsectsModal({
  mode,
  selectedSlug,
  onSelect,
  onClose,
}: KinsectsModalProps) {
  const [search, setSearch] = useState("");
  const [attackFilter, setAttackFilter] = useState<"ALL" | KinsectAttackType>("ALL");
  const [dustFilter, setDustFilter] = useState<"ALL" | KinsectDustType>("ALL");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    selectedSlug || null
  );

  const filteredKinsects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WILDS_KINSECTS.filter((k) => {
      if (attackFilter !== "ALL" && k.attackType !== attackFilter) return false;
      if (dustFilter !== "ALL" && k.dustType !== dustFilter) return false;
      if (!q) return true;
      const haystack = [
        k.name,
        k.attackType,
        k.dustType,
        ...k.bonuses,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [search, attackFilter, dustFilter]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === "picker" ? "Seleziona Kinsetto" : "Archivio Kinsetti"}
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[var(--modal-shadow)] overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-counter)] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl border border-[var(--accent-ochre)]/60 bg-[radial-gradient(circle_at_35%_30%,rgba(200,157,60,0.28),rgba(20,16,8,0.96))] flex items-center justify-center shrink-0 text-[var(--accent-ochre)]">
              <KinsectCrestIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-ochre)]">
                Falcione Insetto · {WILDS_KINSECTS.length} Kinsetti Ufficiali
              </div>
              <h2 className="font-editorial text-lg font-bold text-[var(--ink-primary)] truncate">
                {mode === "picker" ? "Scegli Kinsetto" : "Compendio Kinsetti"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra kinsetti"
            className="w-10 h-10 rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-ochre)] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] space-y-2.5 shrink-0">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cerca kinsetto, polvere o bonus..."
                className="w-full h-[40px] pl-10 pr-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:outline-none focus:border-[var(--accent-ochre)] transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Svuota ricerca kinsetti"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] p-0.5">
                {(["ALL", "Taglio", "Impatto"] as const).map((att) => (
                  <button
                    key={att}
                    type="button"
                    onClick={() => setAttackFilter(att)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      attackFilter === att
                        ? "bg-[var(--accent-ochre)] text-[#14110a] font-bold"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {att === "ALL" ? "Tutti" : att}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filtra per polvere di kinsetto"
                value={dustFilter}
                onChange={(e) =>
                  setDustFilter(e.target.value as "ALL" | KinsectDustType)
                }
                className="h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs font-semibold text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-ochre)] cursor-pointer"
              >
                <option value="ALL">Polvere: Tutte</option>
                <option value="Recupero">Polvere: Recupero</option>
                <option value="Scoppio">Polvere: Scoppio</option>
                <option value="Paralisi">Polvere: Paralisi</option>
                <option value="Veleno">Polvere: Veleno</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold">
              {filteredKinsects.length} / {WILDS_KINSECTS.length} kinsetti
            </span>
            {(search || attackFilter !== "ALL" || dustFilter !== "ALL") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setAttackFilter("ALL");
                  setDustFilter("ALL");
                }}
                className="text-[var(--accent-vermilion)] font-semibold hover:underline cursor-pointer"
              >
                Azzera filtri
              </button>
            )}
          </div>
        </div>

        {/* List */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          {filteredKinsects.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--ink-muted)]">
              Nessun kinsetto trovato con i filtri selezionati.
            </div>
          ) : (
            filteredKinsects.map((kinsect: Kinsect) => {
              const isSelected = mode === "picker" && selectedSlug === kinsect.slug;
              const isExpanded = expandedSlug === kinsect.slug;
              const dustStyle = getDustStyle(kinsect.dustType);

              return (
                <div
                  key={kinsect.slug}
                  className={`rounded-xl border transition-colors overflow-hidden ${
                    isSelected
                      ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-editorial text-base font-bold text-[var(--ink-primary)]">
                          {kinsect.name}
                        </span>
                        <span className="text-xs font-semibold text-[var(--accent-ochre)]">
                          {kinsect.attackType}
                        </span>
                        <span className="text-[var(--ink-muted)]" aria-hidden="true">
                          ·
                        </span>
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${dustStyle.text}`}>
                          <span className={`w-2 h-2 rounded-full ${dustStyle.dot}`} aria-hidden="true" />
                          <span>Polvere {kinsect.dustType}</span>
                        </span>
                        {isSelected && (
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-pine-strong)] inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            In uso
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--ink-secondary)]">
                        {kinsect.bonuses.map((b, idx) => (
                          <span
                            key={`${kinsect.slug}-b-${idx}`}
                            title={getKinsectBonusDescription(b)}
                            className="inline-flex items-center gap-1"
                          >
                            {idx > 0 && (
                              <span className="text-[var(--ink-muted)] mr-1" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span>{b}</span>
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px] font-mono tabular-nums text-[var(--ink-muted)]">
                        <div>
                          Potenza{" "}
                          <strong className="text-[var(--ink-primary)]">
                            {kinsect.power.min} → {kinsect.power.max}
                          </strong>
                        </div>
                        <div>
                          Velocità{" "}
                          <strong className="text-[var(--ink-primary)]">
                            {kinsect.speed.min} → {kinsect.speed.max}
                          </strong>
                        </div>
                        <div>
                          Resistenza{" "}
                          <strong className="text-[var(--ink-primary)]">
                            {kinsect.stamina.min} → {kinsect.stamina.max}
                          </strong>
                        </div>
                        <div>
                          Eff. polvere{" "}
                          <strong className="text-[var(--ink-primary)]">
                            {kinsect.powderEffect.min} → {kinsect.powderEffect.max}
                          </strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSlug((prev) =>
                            prev === kinsect.slug ? null : kinsect.slug
                          )
                        }
                        aria-expanded={isExpanded}
                        className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] hover:border-[var(--accent-ochre)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                        <span>Lv 1–10</span>
                      </button>

                      {mode === "picker" && onSelect && (
                        <button
                          type="button"
                          onClick={() => onSelect(kinsect.slug)}
                          className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-[var(--accent-pine)] text-white"
                              : "bg-[var(--accent-ochre)] text-[#14110a] hover:brightness-110"
                          }`}
                        >
                          {isSelected ? "Selezionato" : "Scegli"}
                        </button>
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-[var(--border-hairline)]/70 bg-[var(--bg-ink-well)]/75 px-3.5 py-3 space-y-2.5">
                      <div className="space-y-1 text-xs text-[var(--ink-secondary)]">
                        {kinsect.bonuses.map((b) => (
                          <div key={`${kinsect.slug}-desc-${b}`}>
                            <strong className="text-[var(--accent-ochre)]">{b}:</strong>{" "}
                            <span>{getKinsectBonusDescription(b)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-mono tabular-nums text-left border-collapse">
                          <thead>
                            <tr className="border-b border-[var(--border-hairline)] text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                              <th className="py-1.5 pr-3">Livello</th>
                              <th className="py-1.5 px-3 text-right">Potenza</th>
                              <th className="py-1.5 px-3 text-right">Velocità</th>
                              <th className="py-1.5 px-3 text-right">Resistenza</th>
                              <th className="py-1.5 pl-3 text-right">Eff. polvere</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border-hairline)]/40">
                            {kinsect.levels.map((lv) => (
                              <tr
                                key={`${kinsect.slug}-lv-${lv.level}`}
                                className={
                                  lv.level === 10
                                    ? "text-[var(--accent-ochre)] font-bold bg-[var(--accent-ochre-soft)]/30"
                                    : "text-[var(--ink-secondary)]"
                                }
                              >
                                <td className="py-1 pr-3">Lv {lv.level}</td>
                                <td className="py-1 px-3 text-right">{lv.power}</td>
                                <td className="py-1 px-3 text-right">{lv.speed}</td>
                                <td className="py-1 px-3 text-right">{lv.stamina}</td>
                                <td className="py-1 pl-3 text-right">{lv.powderEffect}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-counter)] flex items-center justify-between gap-2 shrink-0">
          {mode === "picker" && selectedSlug && onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-vermilion)]/60 text-xs font-semibold text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-soft)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Rimuovi Kinsetto</span>
            </button>
          ) : (
            <span className="text-[11px] text-[var(--ink-muted)]">
              Dati ufficiali Kinsetti Monster Hunter Wilds.
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-4 py-1.5 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap ml-auto"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}
