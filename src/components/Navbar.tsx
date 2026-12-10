import { MessageSquare, ShieldAlert, SlidersHorizontal, User } from "lucide-react";
import type { HunterProfile, PageId } from "../types";
import { sanitizeSafeImageSrc } from "../services/forumService";
import { WildsEmblem } from "./Icons";
import { NavbarPWAInstallButton } from "./PWAInstallControl";

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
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
  sessionProfile: HunterProfile | null;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  isAdminActive?: boolean;
  onExitAdmin?: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  globalStats,
  weaponStats,
  sessionProfile,
  onOpenProfile,
  onOpenSettings,
  isAdminActive = false,
  onExitAdmin,
}: NavbarProps) {
  const isArmoryActive =
    currentPage === "collection" ||
    currentPage === "armors" ||
    currentPage === "rank-L" ||
    currentPage === "rank-H" ||
    currentPage === "weapons" ||
    currentPage === "set-builder";

  const activeStats =
    currentPage === "weapons"
      ? {
          label: "Armi forgiate",
          done: weaponStats.doneStages,
          total: weaponStats.totalStages,
          pct: weaponStats.pct,
        }
      : {
          label: "Pezzi armatura",
          done: globalStats.donePieces,
          total: globalStats.totalPieces,
          pct: globalStats.pct,
        };

  const safeSessionAvatar = sanitizeSafeImageSrc(sessionProfile?.avatarUrl);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--accent-ochre)]/45 bg-[var(--bg-counter)]/95 text-[var(--ink-on-dark)] backdrop-blur-md">
      <div className="w-full px-3 sm:px-6 lg:px-10 xl:px-12 py-2 flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate("landing")}
          className="flex items-center gap-2 text-left min-w-0 group cursor-pointer"
        >
          <WildsEmblem
            size="sm"
            className="w-8 h-8 sm:w-9 sm:h-9 group-hover:scale-105 transition-transform duration-200"
          />
          <div className="min-w-0">
            <div className="font-editorial text-sm sm:text-base font-bold tracking-wide text-[var(--ink-on-dark)] truncate">
              The Forbidden Canteen
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent-ochre)] hidden sm:block">
              Monster Hunter Wilds · Gilda
            </div>
          </div>
        </button>

        {/* Primary Tabs */}
        <nav
          aria-label="Navigazione principale"
          className="flex items-center gap-3 sm:gap-5 overflow-x-auto max-w-full"
        >
          {(
            [
              { id: "landing", label: "Panoramica" },
              { id: "forum", label: "Forum & Chat", icon: true },
              { id: "collection", label: "Cassa Oggetti" },
            ] as Array<{ id: PageId; label: string; icon?: boolean }>
          ).map((item) => {
            const active =
              item.id === "collection"
                ? isArmoryActive
                : currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 px-0.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 border-b-2 ${
                  active
                    ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)] font-bold"
                    : "border-transparent text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                }`}
              >
                {item.icon && <MessageSquare className="w-3.5 h-3.5" strokeWidth={2.2} />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Progress + Account Utilities */}
        <div className="flex items-center gap-2 ml-auto lg:ml-0">
          {isAdminActive && onExitAdmin && (
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-red-950/80 hover:bg-red-800 text-xs font-bold text-red-100 transition-colors cursor-pointer whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-red-300" strokeWidth={2.2} />
              <span>Esci da Admin</span>
            </button>
          )}

          {isArmoryActive && (
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-[2px] mh-recessed-well text-xs">
              <span className="text-[var(--ink-muted)]">{activeStats.label}:</span>
              <span className="font-bold tabular-nums text-[var(--ink-primary)]">
                {activeStats.done}/{activeStats.total}
              </span>
              <span className="font-mono font-bold tabular-nums text-[var(--accent-pine-strong)]">
                {activeStats.pct}%
              </span>
            </div>
          )}

          <NavbarPWAInstallButton />

          {sessionProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              title={`Apri il tuo profilo (${sessionProfile.nickname})`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap max-w-[160px] ${
                currentPage === "profile"
                  ? "bg-[var(--accent-ochre)] text-[#12100d] font-bold"
                  : "bg-[var(--bg-paper-elevated)] hover:bg-[var(--bg-paper-alt)] text-[var(--ink-on-dark)]"
              }`}
            >
              {safeSessionAvatar ? (
                <img
                  src={safeSessionAvatar}
                  alt={sessionProfile.nickname}
                  className="w-4 h-4 rounded-[2px] object-cover shrink-0"
                />
              ) : (
                <User
                  className={`w-3.5 h-3.5 shrink-0 ${
                    currentPage === "profile"
                      ? "text-[#12100d]"
                      : "text-[var(--accent-ochre)]"
                  }`}
                  strokeWidth={2.2}
                />
              )}
              <span className="truncate">{sessionProfile.nickname}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--bg-paper-elevated)] hover:bg-[var(--bg-paper-alt)] text-xs font-semibold text-[var(--ink-on-dark)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-ochre)]" strokeWidth={2.2} />
            <span>Opzioni</span>
          </button>
        </div>
      </div>
    </header>
  );
}
