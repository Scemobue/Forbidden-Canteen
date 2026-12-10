import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  ArmorSet,
  CompletionFilter,
  HunterProfile,
  PageId,
  ProgressMap,
  RankCode,
  WeaponTree,
} from "./types";
import { WILDS_ARMORS } from "./data/wildsArmors";
import { WILDS_WEAPON_TREES } from "./data/wildsWeaponsCollection";
import {
  INTRO_SEEN_KEY,
  filterArmors,
  getGlobalCompletion,
  getGlobalWeaponCompletion,
  getRankCompletion,
  isRankCompleted,
  isSetCompleted,
  isWeaponTreeCompleted,
  loadProgress,
  loadWeaponProgress,
  makePieceKey,
  makeWeaponStageKey,
  saveProgress,
  saveWeaponProgress,
} from "./utils/progress";
import { BackgroundParallax } from "./components/BackgroundParallax";
import { Navbar } from "./components/Navbar";
import { CollectionView, LandingView } from "./components/LandingView";
import { ForumView } from "./components/ForumView";
import { ProfileView } from "./components/ProfileView";
import { SetBuilderView } from "./components/SetBuilderView";
import { WeaponsCollectionView } from "./components/WeaponsCollectionView";
import { RankBanner } from "./components/RankBanner";
import { FilterBar } from "./components/FilterBar";
import { ArmorCard } from "./components/ArmorCard";
import { ArmorDetailAside } from "./components/ArmorDetailAside";
import { ArrowLeft, Shield, Swords } from "lucide-react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { OfflineIndicator } from "./components/PWAInstallControl";
import {
  WildsCornerFiligree,
  WildsGuildLaurelWatermark,
  WildsScoutflyCrest,
} from "./components/WildsUiMotifs";
import {
  AccountOptionsModal,
  BootIntroModal,
  RankInfoModal,
  SkillsDirectoryModal,
  WeaponElementModal,
} from "./components/Modals";
import {
  fetchCurrentSession,
  getStoredAdminCode,
  logoutHunterAccount,
  setStoredAdminCode,
  subscribeToSessionSync,
  verifyAdminCode,
} from "./services/forumService";
import { signOutFirebaseAdmin } from "./firebaseConfig";

function isSecretAdminPath(pathname: string): boolean {
  return /^\/barrothxxx\/?$/i.test(pathname.trim());
}

const HASH_TO_PAGE: Record<string, PageId> = {
  "#panoramica": "landing",
  "#collezione-armature": "collection",
  "#vedi-collezione": "armors",
  "#basso-grado": "rank-L",
  "#alto-grado": "rank-H",
  "#collezione-armi": "weapons",
  "#crea-set": "set-builder",
  "#forum": "forum",
};

const PAGE_TO_HASH: Record<PageId, string> = {
  landing: "#panoramica",
  collection: "#collezione-armature",
  armors: "#vedi-collezione",
  "rank-L": "#basso-grado",
  "rank-H": "#alto-grado",
  weapons: "#collezione-armi",
  "set-builder": "#crea-set",
  forum: "#forum",
  profile: "#profilo",
};

function parseRouteFromHash(): { page: PageId; profileUserId: string | null } {
  const rawHash = window.location.hash || "";
  const lower = rawHash.toLowerCase();
  if (lower === "#profilo" || lower === "#profilo/") {
    return { page: "profile", profileUserId: null };
  }
  if (lower.startsWith("#profilo/")) {
    const rawId = rawHash.slice("#profilo/".length).trim();
    try {
      return {
        page: "profile",
        profileUserId: rawId ? decodeURIComponent(rawId) : null,
      };
    } catch {
      return { page: "profile", profileUserId: rawId || null };
    }
  }
  return {
    page: HASH_TO_PAGE[lower] || "landing",
    profileUserId: null,
  };
}

function getInitialPage(): PageId {
  return parseRouteFromHash().page;
}

function getRankFilterForPage(page: PageId): "ALL" | RankCode {
  if (page === "rank-L") return "L";
  if (page === "rank-H") return "H";
  return "ALL";
}

function getInitialExpandedRanks(page: PageId): Record<RankCode, boolean> {
  if (page === "rank-L") return { L: true, H: false };
  if (page === "rank-H") return { L: false, H: true };
  return { L: false, H: false };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [progress, setProgress] = useState<ProgressMap>(loadProgress);
  const [weaponProgress, setWeaponProgress] = useState<ProgressMap>(loadWeaponProgress);

  const [search, setSearch] = useState("");
  const [completion, setCompletion] = useState<CompletionFilter>("all");
  const [armorRankFilter, setArmorRankFilter] = useState<"ALL" | RankCode>(() =>
    getRankFilterForPage(getInitialPage())
  );
  const [expandedRanks, setExpandedRanks] = useState<Record<RankCode, boolean>>(() =>
    getInitialExpandedRanks(getInitialPage())
  );
  const [starTier, setStarTier] = useState("ALL");
  const [weaponFilter, setWeaponFilter] = useState<string | null>(null);
  const [elementFilter, setElementFilter] = useState<string | null>(null);
  const [showMaterials, setShowMaterials] = useState(false);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => ({
    "L-1": true,
    "H-19": true,
    "H-52": true,
  }));
  const [selectedArmorId, setSelectedArmorId] = useState<number>(1);
  const [mobileDetailArmor, setMobileDetailArmor] = useState<ArmorSet | null>(null);

  const [rankModalTarget, setRankModalTarget] = useState<{
    armor: ArmorSet;
    rank: RankCode;
  } | null>(null);
  const [skillsModalOpen, setSkillsModalOpen] = useState(false);
  const [weaponsModalOpen, setWeaponsModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [introModalOpen, setIntroModalOpen] = useState(() => {
    try {
      return !localStorage.getItem(INTRO_SEEN_KEY);
    } catch {
      return false;
    }
  });

  const [sessionProfile, setSessionProfile] = useState<HunterProfile | null>(null);
  const [profileTargetUserId, setProfileTargetUserId] = useState<string | null>(
    () => parseRouteFromHash().profileUserId
  );
  const [pendingChatPeer, setPendingChatPeer] = useState<{
    userId: string;
    nickname: string;
  } | null>(null);

  const [isAdminActive, setIsAdminActive] = useState<boolean>(() =>
    Boolean(getStoredAdminCode())
  );
  const [adminPromptOpen, setAdminPromptOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? isSecretAdminPath(window.location.pathname) : false
  );
  const [adminCodeDraft, setAdminCodeDraft] = useState("");
  const [adminPromptError, setAdminPromptError] = useState<string | null>(null);
  const [adminVerifying, setAdminVerifying] = useState(false);

  // Sync hunter session profile on mount & across components
  useEffect(() => {
    let active = true;
    void fetchCurrentSession()
      .then((profile) => {
        if (active) setSessionProfile(profile);
      })
      .catch(() => undefined);
    const unsub = subscribeToSessionSync((next) => {
      if (active) setSessionProfile(next);
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  // Persist progress
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveWeaponProgress(weaponProgress);
  }, [weaponProgress]);

  // Listen to browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseRouteFromHash();
      setCurrentPage(parsed.page);
      setProfileTargetUserId(parsed.profileUserId);
      if (
        parsed.page === "armors" ||
        parsed.page === "rank-L" ||
        parsed.page === "rank-H"
      ) {
        setArmorRankFilter(getRankFilterForPage(parsed.page));
        setExpandedRanks(getInitialExpandedRanks(parsed.page));
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Validate any pre-existing sessionStorage admin code & listen for /BarrothXXX route
  useEffect(() => {
    const existing = getStoredAdminCode();
    if (existing) {
      void verifyAdminCode(existing)
        .then(() => setIsAdminActive(true))
        .catch(() => {
          setStoredAdminCode(null);
          setIsAdminActive(false);
        });
    }

    const onPopState = () => {
      if (isSecretAdminPath(window.location.pathname)) {
        setAdminPromptOpen(true);
        setAdminPromptError(null);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (page !== "profile") {
      setProfileTargetUserId(null);
    }
    setStarTier("ALL");
    if (page === "armors" || page === "rank-L" || page === "rank-H") {
      setArmorRankFilter(getRankFilterForPage(page));
      setExpandedRanks(getInitialExpandedRanks(page));
    }
    const targetHash = PAGE_TO_HASH[page];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openProfile = useCallback(
    (userId?: string | null) => {
      const isSelf =
        !userId || (sessionProfile && userId === sessionProfile.userId);
      const nextTargetId = isSelf ? null : userId;
      const targetHash = nextTargetId
        ? `#profilo/${encodeURIComponent(nextTargetId)}`
        : "#profilo";
      setProfileTargetUserId(nextTargetId);
      setCurrentPage("profile");
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, "", targetHash);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [sessionProfile]
  );

  const openChatWithHunter = useCallback(
    (userId: string, nickname: string) => {
      setPendingChatPeer({ userId, nickname });
      navigate("forum");
    },
    [navigate]
  );

  const handleConsumePendingChatPeer = useCallback(() => {
    setPendingChatPeer(null);
  }, []);

  const handleLogoutAccount = useCallback(async () => {
    await logoutHunterAccount();
    setSessionProfile(null);
  }, []);

  const handleCloseAdminPrompt = useCallback(() => {
    setAdminPromptOpen(false);
    setAdminCodeDraft("");
    setAdminPromptError(null);
    if (isSecretAdminPath(window.location.pathname)) {
      window.history.replaceState(null, "", `/${window.location.hash || ""}`);
    }
  }, []);

  const handleSubmitAdminCode = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (adminVerifying) return;
      const trimmed = adminCodeDraft.trim();
      if (!trimmed) {
        setAdminPromptError("Inserisci il Codice Admin.");
        return;
      }
      setAdminVerifying(true);
      setAdminPromptError(null);
      try {
        await verifyAdminCode(trimmed);
        setIsAdminActive(true);
        setAdminPromptOpen(false);
        setAdminCodeDraft("");
        window.history.replaceState(null, "", "/#forum");
        setCurrentPage("forum");
      } catch (err) {
        setAdminPromptError(
          err instanceof Error ? err.message : "Codice Admin non valido."
        );
      } finally {
        setAdminVerifying(false);
      }
    },
    [adminCodeDraft, adminVerifying]
  );

  const handleExitAdmin = useCallback(() => {
    setStoredAdminCode(null);
    setIsAdminActive(false);
    void signOutFirebaseAdmin().catch(() => undefined);
  }, []);

  const lowArmors = useMemo(() => {
    return filterArmors(WILDS_ARMORS, {
      search,
      completion,
      rankScope: "L",
      starTier,
      weaponFilter,
      elementFilter,
      progress,
    });
  }, [search, completion, starTier, weaponFilter, elementFilter, progress]);

  const highArmors = useMemo(() => {
    return filterArmors(WILDS_ARMORS, {
      search,
      completion,
      rankScope: "H",
      starTier,
      weaponFilter,
      elementFilter,
      progress,
    });
  }, [search, completion, starTier, weaponFilter, elementFilter, progress]);

  const filteredArmors = useMemo(() => {
    if (armorRankFilter === "L") return lowArmors;
    if (armorRankFilter === "H") return highArmors;
    const seen = new Set<number>();
    const combined: ArmorSet[] = [];
    for (const a of [...lowArmors, ...highArmors]) {
      if (!seen.has(a.id)) {
        seen.add(a.id);
        combined.push(a);
      }
    }
    return combined;
  }, [armorRankFilter, lowArmors, highArmors]);

  const totalInScopeCount = useMemo(() => {
    if (armorRankFilter === "ALL") return WILDS_ARMORS.length;
    return WILDS_ARMORS.filter((a) => a.ranks.includes(armorRankFilter)).length;
  }, [armorRankFilter]);

  const hasActiveArmorFilter = Boolean(
    search.trim() ||
      completion !== "all" ||
      starTier !== "ALL" ||
      weaponFilter ||
      elementFilter
  );

  const globalStats = useMemo(
    () => getGlobalCompletion(WILDS_ARMORS, progress),
    [progress]
  );

  const lowRankStats = useMemo(
    () => getRankCompletion(WILDS_ARMORS, "L", progress),
    [progress]
  );

  const highRankStats = useMemo(
    () => getRankCompletion(WILDS_ARMORS, "H", progress),
    [progress]
  );

  const weaponStats = useMemo(
    () => getGlobalWeaponCompletion(WILDS_WEAPON_TREES, weaponProgress),
    [weaponProgress]
  );

  const selectedArmor = useMemo(() => {
    return (
      filteredArmors.find((a) => a.id === selectedArmorId) ||
      filteredArmors[0] ||
      WILDS_ARMORS.find((a) => a.id === selectedArmorId) ||
      null
    );
  }, [filteredArmors, selectedArmorId]);

  const togglePiece = useCallback(
    (armorId: number, rank: RankCode, slot: number) => {
      const key = makePieceKey(armorId, rank, slot);
      setProgress((prev) => {
        const next = { ...prev };
        if (next[key]) {
          delete next[key];
        } else {
          next[key] = true;
        }
        return next;
      });
    },
    []
  );

  const toggleRank = useCallback(
    (armor: ArmorSet, rank: RankCode) => {
      setProgress((prev) => {
        const alreadyDone = isRankCompleted(armor, rank, prev);
        const next = { ...prev };
        for (const slot of armor.availablePieces) {
          const key = makePieceKey(armor.id, rank, slot);
          if (alreadyDone) {
            delete next[key];
          } else {
            next[key] = true;
          }
        }
        return next;
      });
    },
    []
  );

  const toggleFullSet = useCallback((armor: ArmorSet) => {
    setProgress((prev) => {
      const alreadyDone = isSetCompleted(armor, prev);
      const next = { ...prev };
      for (const r of armor.ranks) {
        for (const slot of armor.availablePieces) {
          const key = makePieceKey(armor.id, r, slot);
          if (alreadyDone) {
            delete next[key];
          } else {
            next[key] = true;
          }
        }
      }
      return next;
    });
  }, []);

  const toggleWeaponStage = useCallback((treeId: number, stageIndex: number) => {
    const key = makeWeaponStageKey(treeId, stageIndex);
    setWeaponProgress((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      return next;
    });
  }, []);

  const toggleWeaponTree = useCallback((tree: WeaponTree) => {
    setWeaponProgress((prev) => {
      const alreadyDone = isWeaponTreeCompleted(tree, prev);
      const next = { ...prev };
      for (const st of tree.stages) {
        const key = makeWeaponStageKey(tree.id, st.stageIndex);
        if (alreadyDone) delete next[key];
        else next[key] = true;
      }
      return next;
    });
  }, []);

  const toggleWeaponCategory = useCallback((treesInCat: WeaponTree[]) => {
    setWeaponProgress((prev) => {
      const allDone = treesInCat.every((t) => isWeaponTreeCompleted(t, prev));
      const next = { ...prev };
      for (const t of treesInCat) {
        for (const st of t.stages) {
          const key = makeWeaponStageKey(t.id, st.stageIndex);
          if (allDone) delete next[key];
          else next[key] = true;
        }
      }
      return next;
    });
  }, []);

  const handleCloseIntro = useCallback(() => {
    setIntroModalOpen(false);
    try {
      localStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const handleExpandAll = useCallback(() => {
    const next: Record<string, boolean> = {};
    if (armorRankFilter !== "H") {
      for (const a of lowArmors) next[`L-${a.id}`] = true;
    }
    if (armorRankFilter !== "L") {
      for (const a of highArmors) next[`H-${a.id}`] = true;
    }
    setExpandedRanks({
      L: armorRankFilter !== "H",
      H: armorRankFilter !== "L",
    });
    setExpandedIds(next);
  }, [armorRankFilter, lowArmors, highArmors]);

  const handleCollapseAll = useCallback(() => {
    if (Object.keys(expandedIds).length > 0) {
      setExpandedIds({});
    } else if (armorRankFilter === "ALL") {
      setExpandedRanks({ L: false, H: false });
    }
  }, [expandedIds, armorRankFilter]);

  const handleSkillClick = useCallback(
    (skillName: string) => {
      setSearch(skillName);
      if (currentPage === "landing" || currentPage === "collection") {
        navigate("armors");
      }
    },
    [currentPage, navigate]
  );

  const resetArmorFilters = useCallback(() => {
    setSearch("");
    setCompletion("all");
    setStarTier("ALL");
    setWeaponFilter(null);
    setElementFilter(null);
  }, []);

  const showLowSection =
    armorRankFilter !== "H" &&
    (!hasActiveArmorFilter || armorRankFilter === "L" || lowArmors.length > 0);
  const showHighSection =
    armorRankFilter !== "L" &&
    (!hasActiveArmorFilter || armorRankFilter === "H" || highArmors.length > 0);

  const isLowExpanded = hasActiveArmorFilter ? lowArmors.length > 0 : expandedRanks.L;
  const isHighExpanded = hasActiveArmorFilter ? highArmors.length > 0 : expandedRanks.H;

  const renderRankSection = (
    rank: RankCode,
    rankArmors: ArmorSet[],
    stats: ReturnType<typeof getRankCompletion>,
    isExpanded: boolean
  ) => (
    <section key={rank} className="space-y-3">
      <RankBanner
        rank={rank}
        stats={stats}
        expanded={isExpanded}
        filteredCount={rankArmors.length}
        onToggleExpand={() =>
          setExpandedRanks((prev) => ({
            ...prev,
            [rank]: !prev[rank],
          }))
        }
      />

      {isExpanded && (
        <div className="space-y-3">
          {rankArmors.length === 0 ? (
            <div className="rounded-[4px] bg-[var(--bg-paper)] p-8 text-center space-y-2.5 shadow-[var(--paper-shadow)]">
              <p className="font-editorial text-base font-bold text-[var(--ink-primary)]">
                Nessuna armatura trovata in {rank === "L" ? "Basso Grado" : "Alto Grado"}
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                Modifica la ricerca o rimuovi alcuni filtri attivi per visualizzare i set.
              </p>
              <button
                type="button"
                onClick={resetArmorFilters}
                className="mt-2 px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Ripristina tutti i filtri
              </button>
            </div>
          ) : (
            rankArmors.map((armor) => {
              const cardKey = `${rank}-${armor.id}`;
              return (
                <ArmorCard
                  key={cardKey}
                  armor={armor}
                  activeRankScope={rank}
                  progress={progress}
                  expanded={!!expandedIds[cardKey]}
                  showMaterials={showMaterials}
                  isSelected={selectedArmor?.id === armor.id}
                  onToggleExpand={() =>
                    setExpandedIds((prev) => ({
                      ...prev,
                      [cardKey]: !prev[cardKey],
                    }))
                  }
                  onSelect={() => {
                    setSelectedArmorId(armor.id);
                    if (typeof window !== "undefined" && window.innerWidth < 1024) {
                      setMobileDetailArmor(armor);
                    }
                  }}
                  onTogglePiece={togglePiece}
                  onToggleRank={toggleRank}
                  onToggleFullSet={toggleFullSet}
                  onOpenRankModal={(a, r) => setRankModalTarget({ armor: a, rank: r })}
                  onSkillClick={handleSkillClick}
                />
              );
            })
          )}
        </div>
      )}
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <BackgroundParallax />

      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        globalStats={globalStats}
        weaponStats={weaponStats}
        sessionProfile={sessionProfile}
        onOpenProfile={() => openProfile(null)}
        onOpenSettings={() => setSettingsModalOpen(true)}
        isAdminActive={isAdminActive}
        onExitAdmin={handleExitAdmin}
      />

      <OfflineIndicator />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-6">
        <ErrorBoundary onResetHome={() => navigate("landing")}>
        {currentPage === "landing" ? (
          <LandingView onNavigate={navigate} />
        ) : currentPage === "collection" ? (
          <CollectionView
            progress={progress}
            globalStats={globalStats}
            weaponStats={weaponStats}
            onNavigate={navigate}
            onOpenSkills={() => setSkillsModalOpen(true)}
            onOpenWeapons={() => setWeaponsModalOpen(true)}
            onTogglePiece={togglePiece}
            onInspectWeaponRank={(weaponName) => {
              setSearch("");
              setElementFilter(null);
              setWeaponFilter(weaponName);
              navigate("armors");
            }}
          />
        ) : currentPage === "weapons" ? (
          <WeaponsCollectionView
            weaponProgress={weaponProgress}
            onToggleStage={toggleWeaponStage}
            onToggleTree={toggleWeaponTree}
            onToggleCategory={toggleWeaponCategory}
            onBackToCollection={() => navigate("collection")}
            onGoToArmors={() => navigate("armors")}
            onOpenSkills={() => setSkillsModalOpen(true)}
          />
        ) : currentPage === "set-builder" ? (
          <SetBuilderView onBack={() => navigate("collection")} />
        ) : currentPage === "forum" ? (
          <ForumView
            isAdminActive={isAdminActive}
            onOpenProfile={(userId) => openProfile(userId)}
            pendingChatPeer={pendingChatPeer}
            onConsumePendingChatPeer={handleConsumePendingChatPeer}
          />
        ) : currentPage === "profile" ? (
          <ProfileView
            targetUserId={profileTargetUserId}
            currentSession={sessionProfile}
            onBackToForum={() => navigate("forum")}
            onOpenAccountOptions={() => setSettingsModalOpen(true)}
            onOpenChatWithUser={openChatWithHunter}
            onGoToLogin={() => navigate("forum")}
          />
        ) : (
          <>
            {/* Header Principale della Gilda (coerente con ForumView) */}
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
                        onClick={() => navigate("collection")}
                        className="inline-flex items-center gap-1 text-[var(--accent-ochre)] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="w-3 h-3" strokeWidth={2.2} />
                        <span>Cassa Oggetti</span>
                      </button>
                      <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                      <span className="text-[var(--ink-secondary)]">
                        Registro Armature · 1★–8★
                      </span>
                    </div>
                    <h1 className="font-tall-display uppercase text-3xl sm:text-5xl font-extrabold text-[var(--ink-primary)] leading-[1.02] break-words">
                      Armature Basso &amp; Alto Grado
                    </h1>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                      Traccia i pezzi forgiati, confronta difese e resistenze elementali e consulta abilità di set o materiali richiesti.
                    </p>
                  </div>
                </div>

                {/* Ledger Riepilogo + Passaggio a Armi */}
                <div className="flex flex-wrap items-center gap-3 rounded-[4px] mh-recessed-well px-3.5 py-2.5 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-[var(--accent-ochre)] shrink-0" strokeWidth={2.2} />
                    <div className="text-xs tabular-nums">
                      <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                        Pezzi Forgiati
                      </div>
                      <div className="font-bold text-[var(--ink-primary)]">
                        {globalStats.donePieces}/{globalStats.totalPieces}{" "}
                        <span className="font-mono text-[var(--accent-pine-strong)]">
                          ({globalStats.pct}%)
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("weapons")}
                    className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer transition whitespace-nowrap"
                  >
                    <Swords className="w-3.5 h-3.5" strokeWidth={2.2} />
                    <span>Collezione Armi</span>
                  </button>
                </div>
              </div>
            </section>

            <FilterBar
              search={search}
              onSearchChange={setSearch}
              completion={completion}
              onCompletionChange={setCompletion}
              rankScope={armorRankFilter}
              onRankScopeChange={(val) => {
                setArmorRankFilter(val);
                if (val === "L") setExpandedRanks({ L: true, H: false });
                else if (val === "H") setExpandedRanks({ L: false, H: true });
              }}
              showRankFilter
              starTier={starTier}
              onStarTierChange={setStarTier}
              weaponFilter={weaponFilter}
              elementFilter={elementFilter}
              onClearWeaponElement={() => {
                setWeaponFilter(null);
                setElementFilter(null);
              }}
              onOpenWeapons={() => setWeaponsModalOpen(true)}
              onOpenSkills={() => setSkillsModalOpen(true)}
              showMaterials={showMaterials}
              onToggleMaterials={() => setShowMaterials((prev) => !prev)}
              onExpandAll={handleExpandAll}
              onCollapseAll={handleCollapseAll}
              resultCount={filteredArmors.length}
              totalCount={totalInScopeCount}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-6">
                {!showLowSection && !showHighSection ? (
                  <div className="rounded-[4px] bg-[var(--bg-paper)] p-10 text-center space-y-2.5 shadow-[var(--paper-shadow)]">
                    <p className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
                      Nessuna armatura trovata
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                      Modifica la ricerca o rimuovi alcuni filtri attivi per visualizzare i set di Monster Hunter Wilds.
                    </p>
                    <button
                      type="button"
                      onClick={resetArmorFilters}
                      className="mt-2 px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Ripristina tutti i filtri
                    </button>
                  </div>
                ) : (
                  <>
                    {showLowSection &&
                      renderRankSection("L", lowArmors, lowRankStats, isLowExpanded)}
                    {showHighSection &&
                      renderRankSection("H", highArmors, highRankStats, isHighExpanded)}
                  </>
                )}
              </div>

              <div className="lg:col-span-4 hidden lg:block">
                <ArmorDetailAside
                  armor={selectedArmor}
                  progress={progress}
                  onOpenRankModal={(a, r) => setRankModalTarget({ armor: a, rank: r })}
                  onSelectWeaponFilter={(cls) => setWeaponFilter(cls)}
                  onSelectElementFilter={(el) => setElementFilter(el)}
                />
              </div>
            </div>
          </>
        )}
        </ErrorBoundary>
      </main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-paper)]/80 py-4 text-center text-xs text-[var(--ink-muted)]">
        The Forbidden Canteen · Monster Hunter Wilds — Forum, Chat &amp; Registro Armature
      </footer>

      {/* Modals */}
      {mobileDetailArmor && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 lg:hidden flex items-center justify-center p-3 bg-black/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileDetailArmor(null);
          }}
        >
          <div className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-[4px] border border-white/[0.1] bg-[var(--bg-counter)] p-2.5 shadow-[var(--modal-shadow)] space-y-2">
            <div className="flex items-center justify-between px-2 pt-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--accent-ochre)]">
                Scheda Tecnica Armatura
              </span>
              <button
                type="button"
                onClick={() => setMobileDetailArmor(null)}
                className="px-2.5 py-1 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
              >
                Chiudi
              </button>
            </div>
            <ArmorDetailAside
              armor={mobileDetailArmor}
              progress={progress}
              onOpenRankModal={(a, r) => {
                setMobileDetailArmor(null);
                setRankModalTarget({ armor: a, rank: r });
              }}
              onSelectWeaponFilter={(cls) => {
                setWeaponFilter(cls);
                setMobileDetailArmor(null);
              }}
              onSelectElementFilter={(el) => {
                setElementFilter(el);
                setMobileDetailArmor(null);
              }}
            />
          </div>
        </div>
      )}

      {rankModalTarget && (
        <RankInfoModal
          armor={rankModalTarget.armor}
          rank={rankModalTarget.rank}
          progress={progress}
          onTogglePiece={togglePiece}
          onToggleRank={toggleRank}
          onClose={() => setRankModalTarget(null)}
        />
      )}

      {skillsModalOpen && (
        <SkillsDirectoryModal
          onSelectSkill={handleSkillClick}
          onClose={() => setSkillsModalOpen(false)}
        />
      )}

      {weaponsModalOpen && (
        <WeaponElementModal
          activeWeapon={weaponFilter}
          activeElement={elementFilter}
          onSelectWeapon={(w) => {
            setWeaponFilter(w);
            if (currentPage === "landing" || currentPage === "collection") navigate("armors");
          }}
          onSelectElement={(el) => {
            setElementFilter(el);
            if (currentPage === "landing" || currentPage === "collection") navigate("armors");
          }}
          onClose={() => setWeaponsModalOpen(false)}
        />
      )}

      {settingsModalOpen && (
        <AccountOptionsModal
          sessionProfile={sessionProfile}
          onProfileUpdated={(next) => setSessionProfile(next)}
          onLogout={handleLogoutAccount}
          onOpenOwnProfile={() => openProfile(null)}
          onGoToForumAuth={() => navigate("forum")}
          onClose={() => setSettingsModalOpen(false)}
        />
      )}

      {introModalOpen && <BootIntroModal onClose={handleCloseIntro} />}

      {adminPromptOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Accesso Admin Supremo"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseAdminPrompt();
          }}
        >
          <form
            onSubmit={(e) => void handleSubmitAdminCode(e)}
            className="w-full max-w-sm rounded-2xl border border-red-500/60 bg-[var(--bg-paper)] p-5 sm:p-6 shadow-[var(--modal-shadow)] space-y-4"
          >
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-400 font-bold">
                Accesso Riservato
              </div>
              <h2 className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
                Modalità Admin Supremo
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Inserisci il Codice Admin per attivare i controlli di moderazione nel forum.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-supreme-code-input"
                className="block text-[11px] font-mono uppercase tracking-wider text-[var(--ink-secondary)] font-semibold"
              >
                Codice Admin
              </label>
              <input
                id="admin-supreme-code-input"
                type="password"
                autoFocus
                value={adminCodeDraft}
                onChange={(e) => {
                  setAdminCodeDraft(e.target.value);
                  if (adminPromptError) setAdminPromptError(null);
                }}
                placeholder="Inserisci Codice Admin..."
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-ink-well)] px-3.5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:border-red-400"
              />
              {adminPromptError && (
                <p className="text-xs font-semibold text-red-400">
                  {adminPromptError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleCloseAdminPrompt}
                className="px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                Annulla
              </button>
              <button
                type="submit"
                disabled={adminVerifying || adminCodeDraft.trim().length === 0}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
              >
                {adminVerifying ? "Verifica..." : "Attiva Admin"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
