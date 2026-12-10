import type { ArmorSet, ArmorVariant, PieceName, RankCode, SlotLevel } from "../types";

export type { ArmorVariant, SlotLevel };

export type SkillCategory =
  | "attack"
  | "affinity"
  | "element"
  | "guard"
  | "defense"
  | "stamina"
  | "sharpness"
  | "ammo"
  | "support"
  | "set"
  | "group";

export interface DecorationItem {
  id: string;
  name: string;
  skillName: string;
  levelGrant: number;
  slotLevel: SlotLevel;
  kind: "weapon" | "armor";
}

export interface WeaponPresetTier {
  id: string;
  label: string;
  rarityLabel: string;
  slots: SlotLevel[];
  innateSkill?: { name: string; level: number };
}

export interface EquippedWeapon {
  weaponClassName: string;
  customName: string;
  element: string;
  tierId: string;
  slots: SlotLevel[];
  innateSkillName?: string;
  innateSkillLevel?: number;
  jewels: Array<string | null>;
  kinsectSlug?: string;
  weaponTreeId?: number;
  monsterName?: string;
  monsterIconSlug?: string;
}

export interface EquippedArmorPiece {
  armorId: number;
  rank: RankCode;
  variant: ArmorVariant;
  slots: SlotLevel[];
  jewels: Array<string | null>;
}

export interface CustomBuildState {
  name: string;
  weapon: EquippedWeapon | null;
  pieces: Partial<Record<0 | 1 | 2 | 3 | 4, EquippedArmorPiece>>;
}

export interface SavedCustomBuild {
  id: string;
  savedAt: number;
  build: CustomBuildState;
}

export const PIECE_SLOT_NAMES: Record<0 | 1 | 2 | 3 | 4, PieceName> = {
  0: "Testa",
  1: "Busto",
  2: "Braccia",
  3: "Vita",
  4: "Gambe",
};

export const WEAPON_TIER_PRESETS: WeaponPresetTier[] = [
  {
    id: "artian-r8",
    label: "Artian Forgiata (Rarità 8)",
    rarityLabel: "R8 · 3 Slot",
    slots: [3, 3, 3],
    innateSkill: { name: "Critico elementale", level: 1 },
  },
  {
    id: "endgame-r8",
    label: "Apice Terre Proibite (Rarità 8)",
    rarityLabel: "R8 · 3-2-1",
    slots: [3, 2, 1],
    innateSkill: { name: "Bonus critico", level: 2 },
  },
  {
    id: "high-r7",
    label: "Predatore Alfa (Rarità 7)",
    rarityLabel: "R7 · 3-1",
    slots: [3, 1],
    innateSkill: { name: "Bonus attacco", level: 2 },
  },
  {
    id: "high-r6",
    label: "Alto Grado Standard (Rarità 6)",
    rarityLabel: "R6 · 2-1",
    slots: [2, 1],
    innateSkill: { name: "Occhio critico", level: 2 },
  },
  {
    id: "high-r5",
    label: "Alto Grado Iniziale (Rarità 5)",
    rarityLabel: "R5 · 1 Slot",
    slots: [1],
    innateSkill: { name: "Disciplina", level: 1 },
  },
  {
    id: "low-r3",
    label: "Campagna Basso Grado (Rarità 1–3)",
    rarityLabel: "R3 · 0 Slot",
    slots: [],
  },
];

export const WEAPON_INNATE_SKILL_OPTIONS: string[] = [
  "Bonus attacco",
  "Occhio critico",
  "Bonus critico",
  "Sfoderata critica",
  "Sfoderata punitrice",
  "Critico elementale",
  "Stato critico",
  "Disciplina",
  "Estendi potenza",
  "Trasforma rapido",
  "Artigiano",
  "Affilatura veloce",
  "Strato protettivo",
  "Tocco del maestro",
  "Guardia",
  "Guardia offensiva",
  "Ermetico",
  "Artiglieria",
  "Bonus capacità",
  "Maestro del corno",
  "Primo colpo",
  "Balistica",
  "Colpo tetrade",
  "Bonus munizioni speciali",
  "Ricarica in schivata",
  "Battitore",
  "Maestro di carica",
  "Carica stordente",
  "Ruba resistenza",
  "Minaccia aerea",
  "Aumenta veleno",
  "Biancotorrente",
  "Lama sgusciante",
  "Conversione res tuono",
  "Conversione res acqua",
  "Affilatura delle scaglielama",
  "Carica scaglialama",
  "Lato oscuro",
  "Scudo sintetico",
  "Sinergia",
  "Riflesso infranto",
  "Mietitrice tonante",
  "Pietra potente",
  "Maestro della griglia",
  "Gattoscaltro",
];

/**
 * Returns exact official Kiranico jewel slots for a given armor piece, rank, and variant (α / β / γ).
 */
export function getArmorPieceJewelSlots(
  armor: ArmorSet,
  rank: RankCode,
  slot: 0 | 1 | 2 | 3 | 4,
  variant: ArmorVariant
): SlotLevel[] {
  const rankData = armor.skillsByRank[rank];
  if (!rankData) return [];
  const pieceName = PIECE_SLOT_NAMES[slot];
  if (rank === "H" && variant === "β" && rankData.betaPieceSlots) {
    return [...(rankData.betaPieceSlots[pieceName] ?? [])];
  }
  return [...(rankData.pieceSlots?.[pieceName] ?? [])];
}

/**
 * Returns the exact official Kiranico skills granted by an armor piece in the selected rank & variant.
 */
export function getArmorPieceEffectiveSkills(
  armor: ArmorSet,
  rank: RankCode,
  slot: 0 | 1 | 2 | 3 | 4,
  variant: ArmorVariant
): Array<{ name: string; level: number; isSetSkill?: boolean; isGroupSkill?: boolean }> {
  const rankData = armor.skillsByRank[rank];
  if (!rankData) return [];
  const pieceName = PIECE_SLOT_NAMES[slot];
  const sourceSkills =
    rank === "H" && variant === "β" && rankData.betaSkills
      ? rankData.betaSkills
      : rankData.skills;
  return sourceSkills
    .filter((s) => s.piece === pieceName)
    .map((e) => ({
      name: e.name,
      level: e.level,
      isSetSkill: e.isSetSkill,
      isGroupSkill: e.isGroupSkill,
    }));
}

export const WILDS_DECORATIONS: DecorationItem[] = [
  // Weapon Jewels (Lv 1–3)
  { id: "w-attacco-1", name: "Gioiello Attacco [1]", skillName: "Bonus attacco", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-attacco-2", name: "Gioiello Attacco+ [2]", skillName: "Bonus attacco", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-attacco-3", name: "Gioiello Attacco++ [3]", skillName: "Bonus attacco", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-esperto-1", name: "Gioiello Esperto [1]", skillName: "Occhio critico", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-esperto-2", name: "Gioiello Esperto+ [2]", skillName: "Occhio critico", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-esperto-3", name: "Gioiello Esperto++ [3]", skillName: "Occhio critico", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-critico-1", name: "Gioiello Critico [1]", skillName: "Bonus critico", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-critico-2", name: "Gioiello Critico+ [2]", skillName: "Bonus critico", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-critico-3", name: "Gioiello Critico++ [3]", skillName: "Bonus critico", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-crit-elem-2", name: "Gioiello Crit. Elem. [2]", skillName: "Critico elementale", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-crit-elem-3", name: "Gioiello Crit. Elem.+ [3]", skillName: "Critico elementale", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-artigiano-1", name: "Gioiello Artigiano [1]", skillName: "Artigiano", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-artigiano-2", name: "Gioiello Artigiano+ [2]", skillName: "Artigiano", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-artigiano-3", name: "Gioiello Artigiano++ [3]", skillName: "Artigiano", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-concentrazione-1", name: "Gioiello Carica [1]", skillName: "Disciplina", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-concentrazione-3", name: "Gioiello Carica++ [3]", skillName: "Disciplina", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-potenza-2", name: "Gioiello Estensore [2]", skillName: "Estendi potenza", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-trasf-2", name: "Gioiello Morfo [2]", skillName: "Trasforma rapido", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-guardia-1", name: "Gioiello Muro [1]", skillName: "Guardia", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-guardia-3", name: "Gioiello Muro++ [3]", skillName: "Guardia", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-goff-2", name: "Gioiello Guardiano [2]", skillName: "Guardia offensiva", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-goff-3", name: "Gioiello Guardiano+ [3]", skillName: "Guardia offensiva", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-scudo-2", name: "Gioiello Scudo [2]", skillName: "Ermetico", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-artiglieria-1", name: "Gioiello Artiglieria [1]", skillName: "Artiglieria", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-artiglieria-3", name: "Gioiello Artiglieria++ [3]", skillName: "Artiglieria", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-carica-2", name: "Gioiello Caricatore [2]", skillName: "Bonus capacità", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-corno-1", name: "Gioiello Sonoro [1]", skillName: "Maestro del corno", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-bastonatore-2", name: "Gioiello KO [2]", skillName: "Battitore", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-apertura-2", name: "Gioiello Apertura [2]", skillName: "Primo colpo", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-ballistica-2", name: "Gioiello Oculare [2]", skillName: "Balistica", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-fuoco-1", name: "Gioiello Fiamma [1]", skillName: "Attacco fuoco", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-fuoco-3", name: "Gioiello Fiamma++ [3]", skillName: "Attacco fuoco", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-acqua-1", name: "Gioiello Flusso [1]", skillName: "Attacco acqua", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-acqua-3", name: "Gioiello Flusso++ [3]", skillName: "Attacco acqua", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-tuono-1", name: "Gioiello Fulmine [1]", skillName: "Attacco tuono", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-tuono-3", name: "Gioiello Fulmine++ [3]", skillName: "Attacco tuono", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-ghiaccio-1", name: "Gioiello Gelo [1]", skillName: "Attacco ghiaccio", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-ghiaccio-3", name: "Gioiello Gelo++ [3]", skillName: "Attacco ghiaccio", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-drago-1", name: "Gioiello Drago [1]", skillName: "Attacco drago", levelGrant: 1, slotLevel: 1, kind: "weapon" },
  { id: "w-drago-3", name: "Gioiello Drago++ [3]", skillName: "Attacco drago", levelGrant: 3, slotLevel: 3, kind: "weapon" },
  { id: "w-scoppio-2", name: "Gioiello Scoppio+ [2]", skillName: "Attacco scoppio", levelGrant: 2, slotLevel: 2, kind: "weapon" },
  { id: "w-paralisi-2", name: "Gioiello Paralisi+ [2]", skillName: "Attacco paralisi", levelGrant: 2, slotLevel: 2, kind: "weapon" },

  // Armor Jewels (Lv 1–3)
  { id: "a-puntodebole-3", name: "Gioiello Tenerezza [3]", skillName: "Punto debole", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-istigatore-3", name: "Gioiello Sfidante [3]", skillName: "Istigatore", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-scoppiettio-3", name: "Gioiello Catena [3]", skillName: "Catena", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-adrenalina-3", name: "Gioiello Adrenalina [3]", skillName: "Flusso di adrenalina", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-forzalatente-3", name: "Gioiello Acceleratore [3]", skillName: "Forza latente", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-incursione-3", name: "Gioiello Incursore [3]", skillName: "Incursione", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-eroismo-3", name: "Gioiello Potenziale [3]", skillName: "Eroismo", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-maxpotenza-2", name: "Gioiello Vigore [2]", skillName: "Massima potenza", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-risentimento-2", name: "Gioiello Furioso [2]", skillName: "Risentimento", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-contrattacco-2", name: "Gioiello Contrattacco [2]", skillName: "Contrattacco", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-formaperfetta-2", name: "Gioiello Impeccabile [2]", skillName: "Forma perfetta", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-spaccamostri-2", name: "Gioiello Distruttore [2]", skillName: "Spaccamostri", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-coalescenza-2", name: "Gioiello Fenice [2]", skillName: "Coalescenza", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-udito-2", name: "Gioiello Tappo [2]", skillName: "Protezione udito", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-schivata-2", name: "Gioiello Evasione [2]", skillName: "Schivata", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-schivataest-2", name: "Gioiello Salto [2]", skillName: "Schivata estesa", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-antivirus-1", name: "Gioiello Sanità [1]", skillName: "Antivirus", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-angelo-1", name: "Gioiello Protezione [1]", skillName: "Angelo custode", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-difesa-1", name: "Gioiello Difesa [1]", skillName: "Bonus difesa", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-cura-1", name: "Gioiello Medicina [1]", skillName: "Bonus cura", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-recupero-1", name: "Gioiello Guarigione [1]", skillName: "Guarigione", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-rinfodero-1", name: "Gioiello Rinfodero [1]", skillName: "Rinfodero veloce", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-atleta-1", name: "Gioiello Fisica [1]", skillName: "Atleta", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-maratoneta-1", name: "Gioiello Sprinter [1]", skillName: "Maratoneta", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-pasto-1", name: "Gioiello Divoratore [1]", skillName: "Pasto veloce", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-ampiaarea-1", name: "Gioiello Amicizia [1]", skillName: "Ampia area", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-fungomane-2", name: "Gioiello Micologia [2]", skillName: "Fungomante", levelGrant: 1, slotLevel: 2, kind: "armor" },
  { id: "a-bombardiere-1", name: "Gioiello Bombardiere [1]", skillName: "Bombardiere", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-stordimento-1", name: "Gioiello Stabilità [1]", skillName: "Resistenza stordimento", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-antisussulto-1", name: "Gioiello Saldo [1]", skillName: "Antisussulto", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-resfuoco-1", name: "Gioiello Fiammifero [1]", skillName: "Resistenza fuoco", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-resacqua-1", name: "Gioiello Idrorepellente [1]", skillName: "Resistenza acqua", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-restuono-1", name: "Gioiello Isolante [1]", skillName: "Resistenza tuono", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-resghiaccio-1", name: "Gioiello Antigelo [1]", skillName: "Resistenza ghiaccio", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-resdrago-1", name: "Gioiello Antimistico [1]", skillName: "Resistenza drago", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-adattabilita-1", name: "Gioiello Adattamento [1]", skillName: "Adattabilità", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-botanico-1", name: "Gioiello Botanico [1]", skillName: "Botanico", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-geologo-1", name: "Gioiello Geologo [1]", skillName: "Geologo", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-flagello-3", name: "Gioiello Frustata [3]", skillName: "Frustata", levelGrant: 1, slotLevel: 3, kind: "armor" },
  { id: "a-pastogratis-1", name: "Gioiello Sazietà [1]", skillName: "Pasto gratuito", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-malus-1", name: "Gioiello Antimalus [1]", skillName: "Resistenza malus", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-vincolo-1", name: "Gioiello Antivincolo [1]", skillName: "Resistenza vincolo", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-emorragia-1", name: "Gioiello Coagulo [1]", skillName: "Resistenza sanguinamento", levelGrant: 1, slotLevel: 1, kind: "armor" },
  { id: "a-pelleferrea-1", name: "Gioiello Pelle di ferro [1]", skillName: "Pelle di ferro", levelGrant: 1, slotLevel: 1, kind: "armor" },
];

export function getDecorationById(id: string | null | undefined): DecorationItem | undefined {
  if (!id) return undefined;
  return WILDS_DECORATIONS.find((d) => d.id === id);
}

export function getSkillCategory(skillName: string, isSet?: boolean, isGroup?: boolean): SkillCategory {
  if (isSet) return "set";
  if (isGroup) return "group";
  const lower = skillName.toLowerCase();
  if (
    lower.includes("critico") ||
    lower.includes("occhio") ||
    lower.includes("punto debole") ||
    lower.includes("massima potenza") ||
    lower.includes("forza latente") ||
    lower.includes("antivirus")
  ) {
    return "affinity";
  }
  if (
    lower.includes("resistenza") ||
    lower.includes("paravento") ||
    lower.includes("antisism") ||
    lower.includes("udito") ||
    lower.includes("difesa") ||
    lower.includes("angelo") ||
    lower.includes("guarigione") ||
    lower.includes("cura") ||
    lower.includes("pelle di ferro") ||
    lower.includes("sopravvivenza")
  ) {
    return "defense";
  }
  if (
    lower.includes("attacco fuoco") ||
    lower.includes("attacco acqua") ||
    lower.includes("attacco tuono") ||
    lower.includes("attacco ghiaccio") ||
    lower.includes("attacco drago") ||
    lower.includes("scoppio") ||
    lower.includes("veleno") ||
    lower.includes("paralisi") ||
    lower.includes("sonno") ||
    lower.includes("element") ||
    lower.includes("catena") ||
    lower.includes("coalescenza")
  ) {
    return "element";
  }
  if (lower.includes("guardia") || lower.includes("ermetico") || lower.includes("scudo")) {
    return "guard";
  }
  if (
    lower.includes("atleta") ||
    lower.includes("maratoneta") ||
    lower.includes("super resistenza") ||
    lower.includes("schivata") ||
    lower.includes("fame") ||
    lower.includes("mobilità")
  ) {
    return "stamina";
  }
  if (
    lower.includes("artigiano") ||
    lower.includes("disciplina") ||
    lower.includes("estendi potenza") ||
    lower.includes("trasforma rapido") ||
    lower.includes("affilatura") ||
    lower.includes("strato protettivo") ||
    lower.includes("tocco del maestro") ||
    lower.includes("manutenzione") ||
    lower.includes("rinfodero")
  ) {
    return "sharpness";
  }
  if (
    lower.includes("artiglieria") ||
    lower.includes("capacità") ||
    lower.includes("primo colpo") ||
    lower.includes("balistica") ||
    lower.includes("tiro") ||
    lower.includes("munizioni") ||
    lower.includes("tetrade") ||
    lower.includes("ricarica")
  ) {
    return "ammo";
  }
  if (
    lower.includes("pasto") ||
    lower.includes("ampia area") ||
    lower.includes("fungoman") ||
    lower.includes("botanico") ||
    lower.includes("geologo") ||
    lower.includes("bombardiere") ||
    lower.includes("adattabilit") ||
    lower.includes("corno") ||
    lower.includes("entomologo") ||
    lower.includes("intimidatore") ||
    lower.includes("gregario")
  ) {
    return "support";
  }
  return "attack";
}

export const SAMPLE_PRESET_BUILDS: Array<{
  id: string;
  label: string;
  subtitle: string;
  build: CustomBuildState;
}> = [
  {
    id: "preset-ajarakan",
    label: "Furia di Ajarakan",
    subtitle: "Risentimento 5 · Spaccamostri 5 · Pelle ammaliante",
    build: {
      name: "Furia di Ajarakan",
      weapon: {
        weaponClassName: "Martello",
        customName: "Ajarakan Spaccatutto",
        element: "Scoppio",
        tierId: "high-r7",
        slots: [3, 1],
        innateSkillName: "Battitore",
        innateSkillLevel: 2,
        jewels: ["w-attacco-3", "w-artigiano-1"],
      },
      pieces: {
        0: { armorId: 25, rank: "H", variant: "β", slots: [2, 1], jewels: ["a-risentimento-2", "a-bombardiere-1"] },
        1: { armorId: 25, rank: "H", variant: "β", slots: [2], jewels: ["a-spaccamostri-2"] },
        2: { armorId: 25, rank: "H", variant: "β", slots: [2, 1], jewels: ["a-spaccamostri-2", "a-resfuoco-1"] },
        3: { armorId: 25, rank: "H", variant: "β", slots: [2], jewels: ["a-risentimento-2"] },
        4: { armorId: 25, rank: "H", variant: "β", slots: [1, 1], jewels: ["a-resfuoco-1", "a-difesa-1"] },
      },
    },
  },
  {
    id: "preset-arkveld-meta",
    label: "Spettro di Arkveld",
    subtitle: "Punto debole 5 · Fame dell'Arkveld · Tempra",
    build: {
      name: "Spettro di Arkveld",
      weapon: {
        weaponClassName: "Spada Lunga",
        customName: "Lama Eterna Artian",
        element: "Drago",
        tierId: "artian-r8",
        slots: [3, 3, 3],
        innateSkillName: "Critico elementale",
        innateSkillLevel: 1,
        jewels: ["w-critico-3", "w-attacco-3", "w-artigiano-3"],
      },
      pieces: {
        0: { armorId: 32, rank: "H", variant: "β", slots: [2], jewels: ["a-maxpotenza-2"] },
        1: { armorId: 52, rank: "H", variant: "β", slots: [3, 2], jewels: ["a-puntodebole-3", "a-maxpotenza-2"] },
        2: { armorId: 32, rank: "H", variant: "β", slots: [2, 2], jewels: ["a-contrattacco-2", "a-udito-2"] },
        3: { armorId: 52, rank: "H", variant: "β", slots: [1, 1], jewels: ["a-antivirus-1", "a-rinfodero-1"] },
        4: { armorId: 51, rank: "H", variant: "β", slots: [3, 1, 1], jewels: ["a-puntodebole-3", "a-antivirus-1", "a-rinfodero-1"] },
      },
    },
  },
];
