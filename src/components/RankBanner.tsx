import type { RankCode } from "../types";
import { RANK_META } from "../data/wildsArmors";
import { AvisEmblem, HighRankCrestBadge } from "./Icons";
import { WildsChevronDiamond, WildsCornerFiligree } from "./WildsUiMotifs";

interface RankBannerProps {
  rank: RankCode;
  stats: {
    donePieces: number;
    totalPieces: number;
    doneSets: number;
    totalSets: number;
    pct: number;
  };
  expanded?: boolean;
  filteredCount?: number;
  onToggleExpand?: () => void;
  onBackToCollection?: () => void;
  onSwitchRank?: (nextRank: RankCode) => void;
}

export function RankBanner({
  rank,
  stats,
  expanded,
  filteredCount,
  onToggleExpand,
  onBackToCollection,
  onSwitchRank,
}: RankBannerProps) {
  const meta = RANK_META[rank];
  const otherRank: RankCode = rank === "L" ? "H" : "L";
  const countLabel = typeof filteredCount === "number" ? filteredCount : stats.totalSets;

  const headerContent = (
    <div className="flex items-start gap-3.5">
      {rank === "L" ? (
        <AvisEmblem size="md" />
      ) : (
        <HighRankCrestBadge size="md" />
      )}

      <div className="space-y-1 min-w-0">
        <div className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[var(--accent-ochre)]">
          Registro {meta.label} · {meta.starsLabel}
        </div>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ochre)] transition-colors">
          {meta.label}: {meta.subtitle}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          {meta.description}
        </p>
      </div>
    </div>
  );

  return (
    <section className="relative rounded-[4px] border border-white/[0.08] bg-[var(--bg-paper)] text-[var(--ink-primary)] overflow-hidden shadow-[var(--paper-shadow)]">
      <WildsCornerFiligree size="sm" />
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-8 p-4 sm:p-5 flex flex-col justify-between gap-3.5">
          {(onBackToCollection || onSwitchRank) && (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
              {onBackToCollection && (
                <button
                  type="button"
                  onClick={onBackToCollection}
                  className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent-ochre)] hover:underline cursor-pointer"
                >
                  ← Cassa Oggetti
                </button>
              )}
              {onSwitchRank && (
                <button
                  type="button"
                  onClick={() => onSwitchRank(otherRank)}
                  className="px-2.5 py-1 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[11px] font-semibold text-[var(--ink-primary)] cursor-pointer transition-colors"
                >
                  Passa a {otherRank === "L" ? "Basso Grado" : "Alto Grado"} →
                </button>
              )}
            </div>
          )}

          {onToggleExpand ? (
            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={!!expanded}
              className="w-full text-left group cursor-pointer focus:outline-none"
            >
              {headerContent}
            </button>
          ) : (
            headerContent
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-2.5 border-t border-white/[0.06]">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 font-mono tabular-nums">
              <span className="font-semibold text-[var(--ink-primary)]">
                Pezzi: {stats.donePieces}/{stats.totalPieces}
              </span>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
              <span className="font-semibold text-[var(--ink-secondary)]">
                Set: {stats.doneSets}/{stats.totalSets}
              </span>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
              <span className="font-bold text-[var(--accent-pine-strong)]">
                {stats.pct}% completato
              </span>
            </div>

            {onToggleExpand && (
              <button
                type="button"
                onClick={onToggleExpand}
                aria-expanded={!!expanded}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  expanded
                    ? "bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--accent-ochre)]"
                    : "mh-tactile-cta"
                }`}
              >
                <WildsChevronDiamond
                  direction={expanded ? "up" : "down"}
                  className="w-3.5 h-3.5"
                />
                <span className="tabular-nums">
                  {expanded
                    ? `Comprimi (${countLabel} set)`
                    : `Esplora ${countLabel} set`}
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="md:col-span-4 relative min-h-[150px] md:min-h-full">
          <img
            src={meta.bannerImg}
            alt={
              rank === "H"
                ? "Alto Grado — Gogmazios"
                : "Basso Grado — Doshaguma"
            }
            width={rank === "L" ? 1200 : 1920}
            height={rank === "L" ? 801 : 1080}
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[var(--bg-paper)] via-[var(--bg-paper)]/25 md:via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
