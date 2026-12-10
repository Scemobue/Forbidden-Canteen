import { Shield, Swords, Target } from "lucide-react";
import type { ArmorSet, ProgressMap, RankCode } from "../types";
import { getArmorTierBadge, RANK_META } from "../data/wildsArmors";
import { getSetCompletion } from "../utils/progress";
import { ArmorArtwork, DamageTypeIcon, ElementIcon } from "./Icons";

interface ArmorDetailAsideProps {
  armor: ArmorSet | null;
  progress: ProgressMap;
  onOpenRankModal: (armor: ArmorSet, rank: RankCode) => void;
  onSelectWeaponFilter: (weapon: string) => void;
  onSelectElementFilter: (element: string) => void;
}

export function ArmorDetailAside({
  armor,
  progress,
  onOpenRankModal,
  onSelectWeaponFilter,
  onSelectElementFilter,
}: ArmorDetailAsideProps) {
  if (!armor) {
    return (
      <aside className="rounded-[4px] bg-[var(--bg-paper)] p-6 shadow-[var(--paper-shadow)] text-center space-y-2">
        <Shield className="w-8 h-8 text-[var(--ink-muted)] mx-auto opacity-60" />
        <h3 className="font-editorial text-sm font-bold text-[var(--ink-primary)]">
          Nessun set selezionato
        </h3>
        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
          Fai clic su qualsiasi armatura per consultare resistenze, zone deboli e consigli di forgiatura.
        </p>
      </aside>
    );
  }

  const completion = getSetCompletion(armor, progress);

  return (
    <aside className="rounded-[4px] bg-[var(--bg-paper)] shadow-[var(--paper-shadow)] overflow-hidden sticky top-24">
      {/* Top Strip (Matches ForumView Chat Header) */}
      <div className="px-4 py-3 bg-[var(--bg-counter)] border-b border-white/[0.06] flex items-center gap-3">
        <ArmorArtwork armor={armor} size="md" />
        <div className="min-w-0 space-y-0.5">
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[var(--accent-ochre)]">
            Scheda Tecnica · {armor.ranks.map((r) => RANK_META[r].label).join(" / ")}
          </div>
          <h3 className="font-editorial text-lg font-bold text-[var(--ink-primary)] truncate">
            {armor.name}
          </h3>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Completion Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Avanzamento Set</span>
            <span className="font-mono tabular-nums font-bold text-[var(--accent-pine-strong)]">
              {completion.done}/{completion.total} pezzi ({completion.pct}%)
            </span>
          </div>
          <div className="w-full h-1.5 rounded-[2px] bg-[var(--bg-ink-well)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent-pine)] transition-all duration-300"
              style={{ width: `${completion.pct}%` }}
            />
          </div>
        </div>

        {/* Base Defense by Rank */}
        {armor.ranks.some((r) => armor.defense?.[r] !== undefined) && (
          <div className="space-y-2 pt-3 border-t border-white/[0.06]">
            <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Difesa Base
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {armor.ranks.map((r) => {
                const def = armor.defense?.[r];
                if (def === undefined) return null;
                return (
                  <div
                    key={r}
                    className="px-3 py-2 rounded-[2px] mh-recessed-well flex items-center justify-between text-xs font-mono tabular-nums"
                  >
                    <span className="font-semibold text-[var(--ink-secondary)] font-sans">
                      {RANK_META[r].shortLabel} ({getArmorTierBadge(armor, r)})
                    </span>
                    <span className="font-bold text-[var(--accent-ochre)]">
                      {def}/pz{" "}
                      <span className="font-normal text-[var(--ink-muted)]">
                        ({def * armor.availablePieces.length} set)
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Elemental Resistances */}
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Resistenze Elementali (per pezzo)
          </div>
          <div className="grid grid-cols-5 gap-1.5 text-center">
            {[
              { label: "Fuoco", val: armor.resistances.fire },
              { label: "Acqua", val: armor.resistances.water },
              { label: "Tuono", val: armor.resistances.thunder },
              { label: "Ghiaccio", val: armor.resistances.ice },
              { label: "Drago", val: armor.resistances.dragon },
            ].map((r) => (
              <div
                key={r.label}
                className="p-2 rounded-[2px] mh-recessed-well flex flex-col items-center gap-1"
              >
                <ElementIcon element={r.label} sizeClass="w-4 h-4" />
                <span
                  className={`text-xs font-mono font-bold tabular-nums ${
                    r.val > 0
                      ? "text-[var(--accent-pine-strong)]"
                      : r.val < 0
                      ? "text-[var(--accent-vermilion)]"
                      : "text-[var(--ink-secondary)]"
                  }`}
                >
                  {r.val > 0 ? `+${r.val}` : r.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hunting Notes */}
        {armor.huntingNotes && (
          <div className="rounded-[2px] mh-recessed-well p-3 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-[0.14em] text-[11px] text-[var(--ink-muted)]">
              <Target className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" strokeWidth={2.2} />
              <span>Note di Caccia</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--ink-secondary)]">Debolezza</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ink-primary)]">
                <ElementIcon
                  element={armor.huntingNotes.primaryWeakness.split("/")[0].trim()}
                  sizeClass="w-3.5 h-3.5"
                />
                <span>{armor.huntingNotes.primaryWeakness}</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--ink-secondary)]">Tipo Danno</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ink-primary)]">
                <DamageTypeIcon damageType={armor.huntingNotes.effectiveWeapon} sizeClass="w-3.5 h-3.5" />
                <span>{armor.huntingNotes.effectiveWeapon}</span>
              </span>
            </div>
            <div className="pt-1.5 border-t border-white/[0.06]">
              <span className="text-[var(--ink-muted)]">Punti deboli: </span>
              <span className="font-semibold text-[var(--ink-primary)]">
                {armor.huntingNotes.bestHitzone}
              </span>
            </div>
          </div>
        )}

        {/* Recommended Weapons */}
        {armor.recommendedWeapons && (
          <div className="space-y-2 pt-3 border-t border-white/[0.06]">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              <Swords className="w-3.5 h-3.5 text-[var(--accent-ochre)]" strokeWidth={2.2} />
              <span>Armi ed Elementi in Sinergia</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {armor.recommendedWeapons.classes.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => onSelectWeaponFilter(cls)}
                  className="px-2.5 py-1 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] transition-colors cursor-pointer"
                >
                  {cls}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onSelectElementFilter(armor.recommendedWeapons!.element)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] transition-colors cursor-pointer"
              >
                <ElementIcon element={armor.recommendedWeapons.element} sizeClass="w-3.5 h-3.5" />
                <span>{armor.recommendedWeapons.element}</span>
              </button>
            </div>
          </div>
        )}

        {/* Rank Quick Buttons */}
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          {armor.ranks.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onOpenRankModal(armor, r)}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Apri Scheda {RANK_META[r].label}</span>
              <span className="font-mono tabular-nums text-[var(--accent-ochre)]">
                {getArmorTierBadge(armor, r)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
