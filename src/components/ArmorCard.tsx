import { Check, ChevronDown, ChevronRight, Info, Sparkles } from "lucide-react";
import type { ArmorSet, ProgressMap, RankCode } from "../types";
import { getArmorTierBadge, RANK_META } from "../data/wildsArmors";
import { getPieceCrafting } from "../data/wildsMaterials";
import {
  aggregateArmorSkills,
  getSetCompletion,
  isRankCompleted,
  makePieceKey,
} from "../utils/progress";
import {
  ArmorArtwork,
  ArmorSlotIcon,
  DamageTypeIcon,
  ElementIcon,
  MaterialIcon,
} from "./Icons";

interface ArmorCardProps {
  armor: ArmorSet;
  activeRankScope: "ALL" | RankCode;
  progress: ProgressMap;
  expanded: boolean;
  showMaterials: boolean;
  isSelected: boolean;
  onToggleExpand: () => void;
  onSelect: () => void;
  onTogglePiece: (armorId: number, rank: RankCode, slot: number) => void;
  onToggleRank: (armor: ArmorSet, rank: RankCode) => void;
  onToggleFullSet: (armor: ArmorSet) => void;
  onOpenRankModal: (armor: ArmorSet, rank: RankCode) => void;
  onSkillClick: (skillName: string) => void;
}

const PIECE_LABELS = ["Testa", "Busto", "Braccia", "Vita", "Gambe"];

export function ArmorCard({
  armor,
  activeRankScope,
  progress,
  expanded,
  showMaterials,
  isSelected,
  onToggleExpand,
  onSelect,
  onTogglePiece,
  onToggleRank,
  onToggleFullSet,
  onOpenRankModal,
  onSkillClick,
}: ArmorCardProps) {
  const visibleRanks: RankCode[] =
    activeRankScope === "ALL"
      ? armor.ranks
      : armor.ranks.filter((r) => r === activeRankScope);

  const completion = getSetCompletion(armor, progress);
  const allDone = completion.total > 0 && completion.done === completion.total;
  const primaryRank = visibleRanks[visibleRanks.length - 1] || armor.ranks[0];
  const tierLabel = getArmorTierBadge(armor, primaryRank);
  const pieceDefense = armor.defense?.[primaryRank];
  const setDefense = pieceDefense ? pieceDefense * armor.availablePieces.length : null;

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
      {/* Header Row */}
      <div className="flex items-stretch justify-between">
        <button
          type="button"
          onClick={onSelect}
          onDoubleClick={() => onToggleFullSet(armor)}
          title="Clic: seleziona scheda · Doppio clic: completa/svuota set"
          className="shrink-0 flex items-stretch cursor-pointer focus:outline-none group"
        >
          <ArmorArtwork armor={armor} flush />
        </button>

        <div className="flex-1 min-w-0 px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1.5">
            {/* Title + Clean Unboxed Metadata */}
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h3
                onClick={onSelect}
                className="font-editorial text-base sm:text-[17px] font-bold text-[var(--ink-primary)] truncate cursor-pointer hover:text-[var(--accent-ochre)] transition-colors"
              >
                {armor.name}
              </h3>
              <span className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
                {tierLabel}
              </span>
              {armor.huntingNotes && (
                <>
                  <span aria-hidden="true" className="text-xs text-[var(--ink-muted)]">·</span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-secondary)]">
                    <ElementIcon
                      element={armor.huntingNotes.primaryWeakness.split("/")[0].trim()}
                      sizeClass="w-3.5 h-3.5"
                    />
                    <span>Deb. {armor.huntingNotes.primaryWeakness}</span>
                  </span>
                </>
              )}
            </div>

            {/* Legible Defense & Elemental Resistances Strip */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums">
              {pieceDefense !== undefined && setDefense !== null && (
                <>
                  <span
                    className="font-semibold text-[var(--accent-ochre)]"
                    title={`Difesa base (${primaryRank}): ${pieceDefense} per pezzo / ${setDefense} set completo`}
                  >
                    Dif. {pieceDefense}/pz{" "}
                    <span className="text-[var(--ink-muted)] font-normal">
                      ({setDefense} set)
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-white/15">|</span>
                </>
              )}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {[
                  { key: "Fuoco", val: armor.resistances.fire },
                  { key: "Acqua", val: armor.resistances.water },
                  { key: "Tuono", val: armor.resistances.thunder },
                  { key: "Ghiaccio", val: armor.resistances.ice },
                  { key: "Drago", val: armor.resistances.dragon },
                ].map((res) => (
                  <span
                    key={res.key}
                    className="inline-flex items-center gap-1 font-medium text-[var(--ink-secondary)]"
                    title={`Resistenza ${res.key}`}
                  >
                    <ElementIcon element={res.key} sizeClass="w-3.5 h-3.5" />
                    <span
                      className={
                        res.val > 0
                          ? "text-[var(--accent-pine-strong)] font-semibold"
                          : res.val < 0
                          ? "text-[var(--accent-vermilion)] font-semibold"
                          : "text-[var(--ink-secondary)]"
                      }
                    >
                      {res.val > 0 ? `+${res.val}` : res.val}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Summary Controls */}
          <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={() => onToggleFullSet(armor)}
              title="Segna o rimuovi tutto il set"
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
              title="Dettagli caccia e scheda tecnica"
              className="p-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-secondary)] hover:text-[var(--accent-ochre)] cursor-pointer inline-flex transition-colors"
            >
              <Info className="w-4 h-4" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={expanded}
              aria-label={expanded ? "Comprimi dettagli armatura" : "Espandi dettagli armatura"}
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
        <div className="border-t border-white/[0.06] bg-[var(--bg-counter)] p-4 sm:p-5 space-y-5">
          {visibleRanks.map((rank, rankIdx) => {
            const rankDone = isRankCompleted(armor, rank, progress);
            const rankMeta = RANK_META[rank];
            const aggregatedSkills = aggregateArmorSkills(armor, rank, progress);
            const rankNote = armor.skillsByRank[rank]?.summaryNote;

            const rankPieceDoneCount = armor.availablePieces.filter(
              (s) => !!progress[makePieceKey(armor.id, rank, s)]
            ).length;

            return (
              <div
                key={rank}
                className={`space-y-3.5 ${
                  rankIdx > 0 ? "pt-4 border-t border-white/[0.06]" : ""
                }`}
              >
                {/* Rank Header */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="px-2 py-0.5 rounded-[2px] text-[11px] font-bold tracking-wide"
                      style={{
                        backgroundColor:
                          rank === "L" ? "var(--rank-l-bg)" : "var(--rank-h-bg)",
                        color:
                          rank === "L" ? "var(--rank-l-ink)" : "var(--rank-h-ink)",
                      }}
                    >
                      {rankMeta.label} ({rank})
                    </span>
                    <span className="text-xs font-mono font-semibold text-[var(--ink-secondary)] tabular-nums">
                      {rankPieceDoneCount}/{armor.availablePieces.length} pezzi · {getArmorTierBadge(armor, rank)}
                      {armor.defense?.[rank] ? ` · Dif. ${armor.defense[rank]}/pz` : ""}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRankModal(armor, rank)}
                      className="px-3 py-1.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-primary)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Scheda {rank} &amp; Materiali
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleRank(armor, rank)}
                      className={`px-3 py-1.5 rounded-[2px] text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                        rankDone
                          ? "bg-[#14241a] text-[var(--accent-pine-strong)] ring-1 ring-[var(--accent-pine)]/60 hover:bg-[#192f21]"
                          : "mh-tactile-cta"
                      }`}
                    >
                      {rankDone ? "Rimuovi tutti" : "Completa grado"}
                    </button>
                  </div>
                </div>

                {rankNote && (
                  <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                    {rankNote}
                  </p>
                )}

                {/* Piece Checkboxes */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {armor.availablePieces.map((slot) => {
                    const checked = !!progress[makePieceKey(armor.id, rank, slot)];
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => onTogglePiece(armor.id, rank, slot)}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer ${
                          checked
                            ? "bg-[#14241a] ring-1 ring-[var(--accent-pine)]/65 text-[var(--ink-primary)]"
                            : "mh-recessed-well text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <ArmorSlotIcon slot={slot} sizeClass="w-4 h-4" />
                          <span className="truncate">{PIECE_LABELS[slot]}</span>
                        </span>
                        <span
                          className={`w-4 h-4 rounded-[2px] flex items-center justify-center shrink-0 ${
                            checked
                              ? "bg-[var(--accent-pine)] text-[#091a0f]"
                              : "border border-white/25"
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Aggregated Skills */}
                {aggregatedSkills.length > 0 && (
                  <div className="pt-3 border-t border-white/[0.06] space-y-2">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Abilità del Grado ({rank})
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {aggregatedSkills.map((sk) => {
                        const isSpecial = sk.isExplicitSetSkill || sk.isGroupSkill;
                        const activeTier = sk.progression?.tiers
                          .slice()
                          .reverse()
                          .find((t) => sk.equippedPiecesCount >= t.pieces);

                        return (
                          <button
                            key={sk.name}
                            type="button"
                            onClick={() => onSkillClick(sk.name)}
                            title={sk.description}
                            className={`text-left px-3 py-2 rounded-[2px] transition-colors cursor-pointer ${
                              sk.equippedLevel > 0
                                ? "bg-[#14241a] ring-1 ring-[var(--accent-pine)]/50"
                                : "mh-recessed-well hover:bg-[var(--bg-paper-elevated)]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                              <span className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5 min-w-0 truncate">
                                {isSpecial && (
                                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-ochre)] shrink-0" />
                                )}
                                <span className="truncate">{sk.name}</span>
                              </span>
                              <span className="font-mono tabular-nums font-bold text-xs text-[var(--accent-ochre)] shrink-0">
                                {isSpecial
                                  ? `${sk.equippedPiecesCount}/${sk.totalPiecesGrantingSkill} pz`
                                  : `Lv ${sk.equippedLevel}/${sk.totalRankLevel}`}
                              </span>
                            </div>
                            {activeTier && (
                              <div className="mt-1 text-[11px] font-semibold text-[var(--accent-pine-strong)]">
                                Attivo: {activeTier.effect}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Inline Materials Preview */}
                {showMaterials && (
                  <div className="pt-3 border-t border-white/[0.06] space-y-2">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Materiali richiesti per pezzo
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {armor.availablePieces.map((slot) => {
                        const craft = getPieceCrafting(armor.name, rank, slot);
                        const checked = !!progress[makePieceKey(armor.id, rank, slot)];
                        return (
                          <div
                            key={slot}
                            className={`p-3 rounded-[2px] mh-recessed-well text-xs space-y-1.5 ${
                              checked ? "opacity-60" : ""
                            }`}
                          >
                            <div className="flex items-center justify-between font-semibold text-[var(--ink-primary)] gap-2">
                              <span className="flex items-center gap-1.5 min-w-0 truncate">
                                <ArmorSlotIcon slot={slot} sizeClass="w-3.5 h-3.5" />
                                <span className="truncate">{craft.pieceName}</span>
                              </span>
                              <span className="font-mono tabular-nums text-[11px] text-[var(--accent-ochre)] shrink-0">
                                {craft.zennyCost.toLocaleString("it-IT")} z
                              </span>
                            </div>
                            <ul className="space-y-1 text-xs text-[var(--ink-secondary)]">
                              {craft.materials.map((mat) => (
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
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Hunting Note Footer on Card */}
          {armor.huntingNotes && (
            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
              <div className="flex items-center gap-2">
                <DamageTypeIcon damageType={armor.huntingNotes.effectiveWeapon} sizeClass="w-4 h-4" />
                <span>
                  Efficace: <strong className="text-[var(--ink-primary)]">{armor.huntingNotes.effectiveWeapon}</strong> su{" "}
                  <strong className="text-[var(--ink-primary)]">{armor.huntingNotes.bestHitzone}</strong>
                </span>
              </div>
              {armor.recommendedWeapons && (
                <div className="text-xs text-[var(--ink-muted)]">
                  Armi: {armor.recommendedWeapons.classes.join(" · ")}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
