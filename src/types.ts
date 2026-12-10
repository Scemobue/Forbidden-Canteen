export type RankCode = "L" | "H";

export type PieceName = "Testa" | "Busto" | "Braccia" | "Vita" | "Gambe";

export type PageId =
  | "landing"
  | "collection"
  | "armors"
  | "rank-L"
  | "rank-H"
  | "weapons"
  | "set-builder"
  | "forum"
  | "profile";

export type ForumCategory =
  | "Generale"
  | "Build & Armi"
  | "Aiuto Caccia"
  | "Lore & Mostri";

export interface HunterProfile {
  userId: string;
  nickname: string;
  createdAt: number;
  locked: true;
  isBanned?: boolean;
  bio?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  isPrivate?: boolean;
}

export interface PublicHunterProfileResponse {
  canView: boolean;
  isPrivate: boolean;
  isSelf: boolean;
  profile: {
    userId: string;
    nickname: string;
    createdAt?: number;
    bio?: string;
    avatarUrl?: string;
    bannerUrl?: string;
    isPrivate?: boolean;
    isBanned?: boolean;
  };
  posts: ForumPost[];
}

export interface ForumPost {
  id: string;
  authorId: string;
  authorNickname: string;
  authorAvatarUrl?: string;
  category: ForumCategory;
  content: string;
  createdAt: number;
  commentCount: number;
  isAdmin?: boolean;
  pinned?: boolean;
  pinnedAt?: number;
}

export interface ForumComment {
  id: string;
  postId: string;
  authorId: string;
  authorNickname: string;
  authorAvatarUrl?: string;
  content: string;
  createdAt: number;
  isAdmin?: boolean;
}

export interface PrivateChatThread {
  chatId: string;
  participants: [string, string];
  participantNames: Record<string, string>;
  updatedAt: number;
  lastMessagePreview: string;
}

export interface PrivateChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderNickname: string;
  text: string;
  createdAt: number;
}

export interface KnownHunter {
  userId: string;
  nickname: string;
  createdAt: number;
  isBanned?: boolean;
  avatarUrl?: string;
  isPrivate?: boolean;
}

export type CompletionFilter = "all" | "incomplete" | "completed";

export type ThemeId = "sandstone" | "wyveria-dark";

export type SlotLevel = 1 | 2 | 3;

export type ArmorVariant = "α" | "β" | "γ";

export interface ArmorSkillEntry {
  name: string;
  level: number;
  piece?: PieceName;
  isSetSkill?: boolean;
  isGroupSkill?: boolean;
  description?: string;
}

export interface RankSkillData {
  skills: ArmorSkillEntry[];
  summaryNote?: string;
  rarity?: number; // 1..8
  availableVariants?: ArmorVariant[];
  pieceNames?: Partial<Record<PieceName, string>>;
  pieceSlots?: Partial<Record<PieceName, SlotLevel[]>>;
  betaPieceNames?: Partial<Record<PieceName, string>>;
  betaSkills?: ArmorSkillEntry[];
  betaPieceSlots?: Partial<Record<PieceName, SlotLevel[]>>;
}

export interface ElementalResistances {
  fire: number;
  water: number;
  thunder: number;
  ice: number;
  dragon: number;
}

export interface HuntingNotes {
  primaryWeakness: string;
  elementIcon: string;
  effectiveWeapon: "Taglio" | "Contundente" | "A distanza";
  weaponIcon?: string;
  bestHitzone: string;
}

export interface RecommendedWeapons {
  classes: string[];
  element: string;
  elementIcon: string;
}

export type MaterialIconType =
  | "bone-white"
  | "ore-white";

export interface ArmorSet {
  id: number;
  name: string;
  emoji: string;
  ranks: RankCode[];
  monsterIconSlug?: string;
  materialIconType?: MaterialIconType;
  variantSubtitle?: string;
  availablePieces: number[]; // 0: Testa, 1: Busto, 2: Braccia, 3: Vita, 4: Gambe
  defense?: Partial<Record<RankCode, number>>; // Difesa base per singolo pezzo (L / H)
  resistances: ElementalResistances;
  huntingNotes?: HuntingNotes;
  recommendedWeapons?: RecommendedWeapons;
  skillsByRank: Partial<Record<RankCode, RankSkillData>>;
}

export interface CraftingMaterial {
  name: string;
  quantity: number;
}

export interface ArmorPieceCrafting {
  slot: number;
  pieceName: string;
  zennyCost: number;
  materials: CraftingMaterial[];
}

export type ProgressMap = Record<string, boolean>;

export interface SkillProgressionTier {
  pieces: number;
  level: number;
  effect: string;
}

export interface SkillProgressionInfo {
  tiers: SkillProgressionTier[];
  kind: "set" | "group";
}

export interface AggregatedSkillProgress {
  name: string;
  equippedLevel: number;
  totalRankLevel: number;
  maxLevel: number;
  equippedPiecesCount: number;
  totalPiecesGrantingSkill: number;
  isExplicitSetSkill: boolean;
  isGroupSkill: boolean;
  progression: SkillProgressionInfo | null;
  description: string;
}

export interface WeaponSkillGrant {
  name: string;
  level: number;
}

export interface WeaponStage {
  stageIndex: number;
  name: string;
  rarity: number; // 1..8
  attack: number;
  elementValue?: number;
  affinity: number;
  slots: Array<1 | 2 | 3>;
  sharpnessNote?: string;
  zennyCost: number;
  materials: CraftingMaterial[];
  skills?: WeaponSkillGrant[];
}

export interface WeaponTree {
  id: number;
  weaponClassId: string;
  weaponClassName: string;
  treeName: string;
  monsterName: string;
  monsterIconSlug?: string;
  materialIconType?: MaterialIconType;
  element: string;
  damageType: "Taglio" | "Contundente" | "A distanza";
  maxRarity: number;
  starTier: string; // "1★" .. "8★"
  innateSkills: WeaponSkillGrant[];
  summaryNote: string;
  stages: WeaponStage[];
}

export type KinsectAttackType = "Taglio" | "Impatto";

export type KinsectDustType = "Recupero" | "Scoppio" | "Paralisi" | "Veleno";

export interface KinsectStatRange {
  min: number;
  max: number;
}

export interface KinsectLevelEntry {
  level: number;
  power: number;
  speed: number;
  stamina: number;
  powderEffect: number;
}

export interface Kinsect {
  slug: string;
  name: string;
  attackType: KinsectAttackType;
  dustType: KinsectDustType;
  bonuses: [string, string];
  power: KinsectStatRange;
  speed: KinsectStatRange;
  stamina: KinsectStatRange;
  powderEffect: KinsectStatRange;
  levels: KinsectLevelEntry[];
}
