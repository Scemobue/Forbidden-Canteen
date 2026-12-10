import type {
  AggregatedSkillProgress,
  ArmorSet,
  CompletionFilter,
  ProgressMap,
  RankCode,
  WeaponTree,
} from "../types";
import {
  getSkillDescription,
  getSkillMaxLevel,
  getSkillProgression,
} from "../data/wildsSkills";
import { WILDS_ARMORS, getArmorTierBadge } from "../data/wildsArmors";

export const STORAGE_KEY = "mhwilds-armor-v1";
export const THEME_STORAGE_KEY = "mhwilds-theme-v1";
export const INTRO_SEEN_KEY = "mhwilds-canteen-intro-v2";

const ARMOR_PROGRESS_KEY_RE = /^\d{1,4}-(L|H)-[0-4]$/;
const WEAPON_PROGRESS_KEY_RE = /^w-\d{1,5}-\d{1,2}$/;
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export function sanitizeProgressMap(
  raw: unknown,
  keyPattern: RegExp = ARMOR_PROGRESS_KEY_RE
): ProgressMap | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const clean: ProgressMap = {};
  const entries = Object.entries(raw as Record<string, unknown>);
  if (entries.length > 5000) return null;
  for (const [key, val] of entries) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    if (val === true && keyPattern.test(key)) {
      clean[key] = true;
    }
  }
  return clean;
}

export function makePieceKey(armorId: number, rank: RankCode, slot: number): string {
  return `${armorId}-${rank}-${slot}`;
}

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw || raw.length > 512_000) return {};
    const parsed = JSON.parse(raw);
    return sanitizeProgressMap(parsed, ARMOR_PROGRESS_KEY_RE) || {};
  } catch {
    // ignore storage parse failure
  }
  return {};
}

export function saveProgress(progress: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function isRankCompleted(
  armor: ArmorSet,
  rank: RankCode,
  progress: ProgressMap
): boolean {
  if (!armor.ranks.includes(rank)) return false;
  return armor.availablePieces.every((slot) => !!progress[makePieceKey(armor.id, rank, slot)]);
}

export function isSetCompleted(armor: ArmorSet, progress: ProgressMap): boolean {
  return armor.ranks.every((r) => isRankCompleted(armor, r, progress));
}

export function getSetCompletion(
  armor: ArmorSet,
  progress: ProgressMap
): { done: number; total: number; pct: number } {
  let done = 0;
  let total = 0;
  for (const r of armor.ranks) {
    for (const slot of armor.availablePieces) {
      total += 1;
      if (progress[makePieceKey(armor.id, r, slot)]) done += 1;
    }
  }
  return {
    done,
    total,
    pct: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

export function getRankCompletion(
  armors: ArmorSet[],
  rank: RankCode,
  progress: ProgressMap
): {
  donePieces: number;
  totalPieces: number;
  doneSets: number;
  totalSets: number;
  pct: number;
} {
  let donePieces = 0;
  let totalPieces = 0;
  let doneSets = 0;
  let totalSets = 0;
  for (const armor of armors) {
    if (!armor.ranks.includes(rank)) continue;
    totalSets += 1;
    let rankDone = true;
    for (const slot of armor.availablePieces) {
      totalPieces += 1;
      if (progress[makePieceKey(armor.id, rank, slot)]) {
        donePieces += 1;
      } else {
        rankDone = false;
      }
    }
    if (rankDone) doneSets += 1;
  }
  return {
    donePieces,
    totalPieces,
    doneSets,
    totalSets,
    pct: totalPieces === 0 ? 0 : Math.round((donePieces / totalPieces) * 100),
  };
}

export function getGlobalCompletion(
  armors: ArmorSet[],
  progress: ProgressMap
): {
  donePieces: number;
  totalPieces: number;
  doneSets: number;
  totalSets: number;
  pct: number;
} {
  let donePieces = 0;
  let totalPieces = 0;
  let doneSets = 0;
  const totalSets = armors.length;
  for (const armor of armors) {
    const s = getSetCompletion(armor, progress);
    donePieces += s.done;
    totalPieces += s.total;
    if (s.total > 0 && s.done === s.total) doneSets += 1;
  }
  return {
    donePieces,
    totalPieces,
    doneSets,
    totalSets,
    pct: totalPieces === 0 ? 0 : Math.round((donePieces / totalPieces) * 100),
  };
}

const PIECE_INDEX_BY_NAME: Record<string, number> = {
  Testa: 0,
  Busto: 1,
  Braccia: 2,
  Vita: 3,
  Gambe: 4,
};

export function aggregateArmorSkills(
  armor: ArmorSet,
  rank: RankCode,
  progress: ProgressMap
): AggregatedSkillProgress[] {
  const rankData = armor.skillsByRank[rank];
  if (!rankData) return [];

  const map = new Map<
    string,
    {
      name: string;
      equippedLevel: number;
      totalRankLevel: number;
      equippedPiecesCount: number;
      totalPiecesGrantingSkill: number;
      isExplicitSetSkill: boolean;
      isGroupSkill: boolean;
    }
  >();

  for (const entry of rankData.skills) {
    const slot = entry.piece ? PIECE_INDEX_BY_NAME[entry.piece] : undefined;
    const isChecked =
      slot !== undefined ? !!progress[makePieceKey(armor.id, rank, slot)] : false;

    const existing = map.get(entry.name) || {
      name: entry.name,
      equippedLevel: 0,
      totalRankLevel: 0,
      equippedPiecesCount: 0,
      totalPiecesGrantingSkill: 0,
      isExplicitSetSkill: false,
      isGroupSkill: false,
    };

    existing.totalRankLevel += entry.level;
    existing.totalPiecesGrantingSkill += 1;
    if (entry.isSetSkill) existing.isExplicitSetSkill = true;
    if (entry.isGroupSkill) existing.isGroupSkill = true;
    if (isChecked) {
      existing.equippedLevel += entry.level;
      existing.equippedPiecesCount += 1;
    }
    map.set(entry.name, existing);
  }

  return Array.from(map.values())
    .map((item) => {
      const progression = getSkillProgression(item.name);
      const isSetOrGroup = item.isExplicitSetSkill || item.isGroupSkill || !!progression;
      const effectiveEquipped = progression
        ? progression.tiers.reduce(
            (best, t) => (item.equippedPiecesCount >= t.pieces ? t.level : best),
            0
          )
        : item.equippedLevel;
      const maxLevel = isSetOrGroup
        ? progression
          ? progression.tiers[progression.tiers.length - 1]?.level || 2
          : 1
        : getSkillMaxLevel(item.name);

      return {
        ...item,
        equippedLevel: effectiveEquipped,
        maxLevel,
        progression,
        description: getSkillDescription(item.name),
      };
    })
    .sort((a, b) => {
      if (a.isExplicitSetSkill !== b.isExplicitSetSkill) return a.isExplicitSetSkill ? -1 : 1;
      if (a.isGroupSkill !== b.isGroupSkill) return a.isGroupSkill ? -1 : 1;
      if (b.equippedLevel !== a.equippedLevel) return b.equippedLevel - a.equippedLevel;
      return b.totalRankLevel - a.totalRankLevel;
    });
}

export function filterArmors(
  armors: ArmorSet[],
  options: {
    search: string;
    completion: CompletionFilter;
    rankScope: "ALL" | RankCode;
    starTier: string;
    weaponFilter: string | null;
    elementFilter: string | null;
    progress: ProgressMap;
  }
): ArmorSet[] {
  const q = options.search.trim().toLowerCase();

  return armors.filter((armor) => {
    if (options.rankScope !== "ALL" && !armor.ranks.includes(options.rankScope)) {
      return false;
    }

    if (options.starTier !== "ALL") {
      const targetRank: RankCode =
        options.rankScope === "ALL"
          ? armor.ranks.includes("H")
            ? "H"
            : "L"
          : options.rankScope;
      const badge = getArmorTierBadge(armor, targetRank);
      const hasAnyMatchingRank =
        options.rankScope === "ALL"
          ? armor.ranks.some((r) => getArmorTierBadge(armor, r) === options.starTier)
          : badge === options.starTier;
      if (!hasAnyMatchingRank) return false;
    }

    if (options.weaponFilter) {
      const classes = armor.recommendedWeapons?.classes || [];
      if (!classes.some((c) => c.toLowerCase() === options.weaponFilter!.toLowerCase())) {
        return false;
      }
    }

    if (options.elementFilter) {
      const recEl = armor.recommendedWeapons?.element || "";
      const weakEl = armor.huntingNotes?.primaryWeakness || "";
      const f = options.elementFilter.toLowerCase();
      if (!recEl.toLowerCase().includes(f) && !weakEl.toLowerCase().includes(f)) {
        return false;
      }
    }

    if (options.completion !== "all") {
      const done =
        options.rankScope === "ALL"
          ? isSetCompleted(armor, options.progress)
          : isRankCompleted(armor, options.rankScope, options.progress);
      if (options.completion === "completed" && !done) return false;
      if (options.completion === "incomplete" && done) return false;
    }

    if (q) {
      const normalizedQuery = q
        .replace(/^(armatura|set|corazza)\s+/i, "")
        .trim();
      const searchQ = normalizedQuery || q;
      const inName =
        armor.name.toLowerCase().includes(searchQ) ||
        (armor.variantSubtitle || "").toLowerCase().includes(searchQ) ||
        armor.ranks.some((r) => {
          const rData = armor.skillsByRank[r];
          if (!rData) return false;
          return (
            Object.values(rData.pieceNames || {}).some((pn) =>
              pn.toLowerCase().includes(searchQ)
            ) ||
            Object.values(rData.betaPieceNames || {}).some((pn) =>
              pn.toLowerCase().includes(searchQ)
            )
          );
        });
      const inWeakness = armor.huntingNotes?.primaryWeakness.toLowerCase().includes(searchQ);
      const inHitzone = armor.huntingNotes?.bestHitzone.toLowerCase().includes(searchQ);
      const inSkills = armor.ranks.some((r) => {
        const rData = armor.skillsByRank[r];
        if (!rData) return false;
        return (
          rData.skills.some((s) => s.name.toLowerCase().includes(searchQ)) ||
          (rData.betaSkills || []).some((s) => s.name.toLowerCase().includes(searchQ))
        );
      });
      if (!inName && !inWeakness && !inHitzone && !inSkills) return false;
    }

    return true;
  });
}

export function exportProgressJson(progress: ProgressMap): string {
  return JSON.stringify(
    {
      game: "Monster Hunter Wilds",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
      stats: getGlobalCompletion(WILDS_ARMORS, progress),
    },
    null,
    2
  );
}

/* =========================================================
   WEAPONS COLLECTION PROGRESS & FILTERING
   ========================================================= */

export const WEAPONS_STORAGE_KEY = "mhwilds-weapons-v1";

export function makeWeaponStageKey(treeId: number, stageIndex: number): string {
  return `w-${treeId}-${stageIndex}`;
}

export function loadWeaponProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(WEAPONS_STORAGE_KEY);
    if (!raw || raw.length > 512_000) return {};
    const parsed = JSON.parse(raw);
    return sanitizeProgressMap(parsed, WEAPON_PROGRESS_KEY_RE) || {};
  } catch {
    // ignore storage errors
  }
  return {};
}

export function saveWeaponProgress(progress: ProgressMap): void {
  try {
    localStorage.setItem(WEAPONS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function getWeaponTreeCompletion(
  tree: WeaponTree,
  weaponProgress: ProgressMap
): { done: number; total: number; pct: number } {
  const total = tree.stages.length;
  let done = 0;
  for (const st of tree.stages) {
    if (weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)]) done += 1;
  }
  return {
    done,
    total,
    pct: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

export function isWeaponTreeCompleted(
  tree: WeaponTree,
  weaponProgress: ProgressMap
): boolean {
  return tree.stages.every(
    (st) => !!weaponProgress[makeWeaponStageKey(tree.id, st.stageIndex)]
  );
}

export function getGlobalWeaponCompletion(
  trees: WeaponTree[],
  weaponProgress: ProgressMap
): {
  doneStages: number;
  totalStages: number;
  doneTrees: number;
  totalTrees: number;
  pct: number;
} {
  let doneStages = 0;
  let totalStages = 0;
  let doneTrees = 0;
  const totalTrees = trees.length;
  for (const tree of trees) {
    const s = getWeaponTreeCompletion(tree, weaponProgress);
    doneStages += s.done;
    totalStages += s.total;
    if (s.total > 0 && s.done === s.total) doneTrees += 1;
  }
  return {
    doneStages,
    totalStages,
    doneTrees,
    totalTrees,
    pct: totalStages === 0 ? 0 : Math.round((doneStages / totalStages) * 100),
  };
}

export function filterWeaponTrees(
  trees: WeaponTree[],
  options: {
    search: string;
    completion: CompletionFilter;
    categoryFilter: string; // "ALL" | weaponClassId
    rarityFilter: string; // "ALL" | "6" | "7" | "8"
    elementFilter: string | null;
    weaponProgress: ProgressMap;
  }
): WeaponTree[] {
  const q = options.search.trim().toLowerCase();

  return trees.filter((tree) => {
    if (
      options.categoryFilter !== "ALL" &&
      tree.weaponClassId !== options.categoryFilter
    ) {
      return false;
    }

    if (options.rarityFilter !== "ALL") {
      if (!tree.stages.some((st) => String(st.rarity) === options.rarityFilter)) {
        return false;
      }
    }

    if (options.elementFilter) {
      if (
        !tree.element.toLowerCase().includes(options.elementFilter.toLowerCase())
      ) {
        return false;
      }
    }

    if (options.completion !== "all") {
      const done = isWeaponTreeCompleted(tree, options.weaponProgress);
      if (options.completion === "completed" && !done) return false;
      if (options.completion === "incomplete" && done) return false;
    }

    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      const searchableText = [
        tree.treeName,
        tree.weaponClassName,
        tree.monsterName,
        tree.element,
        ...tree.stages.map((st) => st.name),
        ...tree.innateSkills.map((sk) => sk.name),
      ]
        .join(" ")
        .toLowerCase();
      if (!tokens.every((tok) => searchableText.includes(tok))) {
        return false;
      }
    }

    return true;
  });
}

