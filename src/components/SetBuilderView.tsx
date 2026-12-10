import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Flame,
  Gem,
  Heart,
  Layers,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Swords,
  Trash2,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import type { ArmorSet, RankCode, WeaponTree } from "../types";
import { WeaponCategoryPopover, WeaponElementPopover } from "./WeaponFilterPopovers";
import {
  FitDisplayTitle,
  WildsCornerFiligree,
  WildsGuildLaurelWatermark,
  WildsTitleOrnament,
} from "./WildsUiMotifs";
import { WILDS_ARMORS, getArmorAvailableVariants, getArmorTierBadge } from "../data/wildsArmors";
import { WILDS_WEAPON_TREES } from "../data/wildsWeaponsCollection";
import {
  getSkillDescription,
  getSkillMaxLevel,
  getSkillProgression,
} from "../data/wildsSkills";
import {
  ELEMENT_TYPES,
  WEAPON_CLASSES,
  getWeaponClass,
} from "../data/wildsWeaponsAndElements";
import {
  type ArmorVariant,
  type CustomBuildState,
  type DecorationItem,
  type EquippedArmorPiece,
  type EquippedWeapon,
  PIECE_SLOT_NAMES,
  SAMPLE_PRESET_BUILDS,
  type SavedCustomBuild,
  type SkillCategory,
  type SlotLevel,
  WEAPON_INNATE_SKILL_OPTIONS,
  WEAPON_TIER_PRESETS,
  WILDS_DECORATIONS,
  getArmorPieceEffectiveSkills,
  getArmorPieceJewelSlots,
  getDecorationById,
  getSkillCategory,
} from "../data/wildsBuilderData";
import { ArmorArtwork, ArmorSlotIcon, ElementIcon } from "./Icons";
import { KinsectCrestIcon, KinsectsModal, getDustStyle } from "./KinsectModal";
import {
  getKinsectBonusDescription,
  getKinsectBySlug,
  isInsectGlaiveClass,
} from "../data/wildsKinsects";

const BUILDER_ACTIVE_STORAGE_KEY = "mhwilds-custom-build-active-v1";
const BUILDER_SAVED_STORAGE_KEY = "mhwilds-custom-builds-saved-v1";

type BuilderGridSlot = "weapon" | 0 | 1 | 2 | 3 | 4;

// Exact 2-column × 3-row visual layout matching the sketch:
// Row 1: Arma | Braccia
// Row 2: Testa | Vita
// Row 3: Busto | Gambe
const MEDALLION_GRID_ORDER: BuilderGridSlot[] = ["weapon", 2, 0, 3, 1, 4];
const ARMOR_SLOTS_ORDER: Array<0 | 1 | 2 | 3 | 4> = [0, 1, 2, 3, 4];

const EMPTY_BUILD: CustomBuildState = {
  name: "Nuovo Set Cacciatore",
  weapon: null,
  pieces: {},
};

function loadActiveBuild(): CustomBuildState {
  try {
    const raw = localStorage.getItem(BUILDER_ACTIVE_STORAGE_KEY);
    if (!raw || raw.length > 200_000) return EMPTY_BUILD;
    const parsed = JSON.parse(raw) as Partial<CustomBuildState>;
    if (
      parsed &&
      typeof parsed === "object" &&
      !Array.isArray(parsed) &&
      parsed.pieces &&
      typeof parsed.pieces === "object" &&
      !Array.isArray(parsed.pieces)
    ) {
      const cleanPieces: CustomBuildState["pieces"] = {};
      for (const slot of ARMOR_SLOTS_ORDER) {
        const p = (parsed.pieces as Record<string, unknown>)[String(slot)] as
          | Partial<EquippedArmorPiece>
          | undefined;
        if (
          p &&
          typeof p === "object" &&
          typeof p.armorId === "number" &&
          (p.rank === "L" || p.rank === "H") &&
          (p.variant === "α" || p.variant === "β" || p.variant === "γ") &&
          Array.isArray(p.slots) &&
          Array.isArray(p.jewels)
        ) {
          cleanPieces[slot] = {
            armorId: p.armorId,
            rank: p.rank,
            variant: p.variant,
            slots: p.slots.filter((x): x is SlotLevel => x === 1 || x === 2 || x === 3),
            jewels: p.jewels.map((j) => (typeof j === "string" ? j : null)),
          };
        }
      }
      const w = parsed.weapon as Partial<EquippedWeapon> | null | undefined;
      const cleanWeapon: EquippedWeapon | null =
        w &&
        typeof w === "object" &&
        typeof w.weaponClassName === "string" &&
        typeof w.element === "string" &&
        Array.isArray(w.slots) &&
        Array.isArray(w.jewels)
          ? {
              weaponClassName: w.weaponClassName,
              customName: typeof w.customName === "string" ? w.customName.slice(0, 60) : "",
              element: w.element,
              tierId: typeof w.tierId === "string" ? w.tierId : "high-r7",
              slots: w.slots.filter((x): x is SlotLevel => x === 1 || x === 2 || x === 3),
              innateSkillName: typeof w.innateSkillName === "string" ? w.innateSkillName : undefined,
              innateSkillLevel: typeof w.innateSkillLevel === "number" ? w.innateSkillLevel : undefined,
              jewels: w.jewels.map((j) => (typeof j === "string" ? j : null)),
              weaponTreeId: typeof w.weaponTreeId === "number" ? w.weaponTreeId : undefined,
              monsterName: typeof w.monsterName === "string" ? w.monsterName : undefined,
              monsterIconSlug: typeof w.monsterIconSlug === "string" ? w.monsterIconSlug : undefined,
              kinsectSlug:
                isInsectGlaiveClass(w.weaponClassName) &&
                typeof w.kinsectSlug === "string" &&
                getKinsectBySlug(w.kinsectSlug)
                  ? w.kinsectSlug
                  : undefined,
            }
          : null;
      return {
        name:
          typeof parsed.name === "string" && parsed.name.trim()
            ? parsed.name.slice(0, 60)
            : "Nuovo Set Cacciatore",
        weapon: cleanWeapon,
        pieces: cleanPieces,
      };
    }
  } catch {
    // ignore storage errors
  }
  return EMPTY_BUILD;
}

function loadSavedBuilds(): SavedCustomBuild[] {
  try {
    const raw = localStorage.getItem(BUILDER_SAVED_STORAGE_KEY);
    if (!raw || raw.length > 400_000) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is SavedCustomBuild =>
          Boolean(
            item &&
              typeof item === "object" &&
              typeof (item as SavedCustomBuild).id === "string" &&
              (item as SavedCustomBuild).build &&
              typeof (item as SavedCustomBuild).build.name === "string" &&
              typeof (item as SavedCustomBuild).build.pieces === "object"
          )
      )
      .slice(0, 12);
  } catch {
    return [];
  }
}

function SkillCategoryBadge({ category }: { category: SkillCategory }) {
  const iconClass = "w-4 h-4";
  const glyph = (() => {
    switch (category) {
      case "attack":
        return <Swords className={`${iconClass} text-[#e7bd58]`} />;
      case "affinity":
        return <Crosshair className={`${iconClass} text-[#f0aa5b]`} />;
      case "element":
        return <Flame className={`${iconClass} text-[#d97c52]`} />;
      case "guard":
        return <ShieldCheck className={`${iconClass} text-[#c89d3c]`} />;
      case "defense":
        return <Shield className={`${iconClass} text-[#b9ab7a]`} />;
      case "stamina":
        return <Zap className={`${iconClass} text-[#d8c474]`} />;
      case "sharpness":
        return <Wrench className={`${iconClass} text-[#d4bc84]`} />;
      case "ammo":
        return <Sparkles className={`${iconClass} text-[#c9a86a]`} />;
      case "support":
        return <Heart className={`${iconClass} text-[#d9846b]`} />;
      case "set":
      case "group":
        return <Layers className={`${iconClass} text-[#f3e6c4]`} />;
    }
  })();

  return (
    <span
      className="w-8 h-8 shrink-0 flex items-center justify-center rounded-[5px] border border-[var(--border-strong)]/80 bg-[radial-gradient(circle_at_35%_30%,rgba(90,71,36,0.9),rgba(24,19,10,0.98))] shadow-[inset_0_1px_0_rgba(243,230,196,0.2)]"
      aria-hidden="true"
    >
      {glyph}
    </span>
  );
}

interface JewelArcProps {
  slots: SlotLevel[];
  jewels: Array<string | null>;
  slotLabel: string;
  onSelectSlot: (slotIndex: number) => void;
}

function JewelArcButtons({ slots, jewels, slotLabel, onSelectSlot }: JewelArcProps) {
  // CRITICAL: "SE MENO DI 3 NON COMPAIONO SLOT" -> render strictly slots.length circles
  if (slots.length === 0) return null;

  return (
    <div
      className="flex flex-col justify-center gap-1.5 -ml-3 sm:-ml-3.5 z-20 shrink-0"
      aria-label={`Slot gioielli per ${slotLabel}`}
    >
      {slots.map((slotLevel, idx) => {
        const deco = getDecorationById(jewels[idx]);
        // Slight outward arc curvature when 3 slots are present
        const arcOffsetClass =
          slots.length === 3 && idx === 1
            ? "translate-x-2"
            : slots.length === 2
            ? "translate-x-1"
            : "";

        return (
          <button
            key={`${slotLabel}-jewel-${idx}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectSlot(idx);
            }}
            title={
              deco
                ? `${deco.name} (${deco.skillName} +${deco.levelGrant}) — Clicca per cambiare`
                : `Slot Gioiello Livello ${slotLevel} vuoto — Clicca per inserire`
            }
            className={`group/jewel relative w-10 h-10 rounded-full border flex flex-col items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ochre)] ${arcOffsetClass} ${
              deco
                ? "border-[var(--accent-ochre)] bg-[radial-gradient(circle_at_35%_30%,rgba(218,173,74,0.38),rgba(25,20,10,0.98))] text-[var(--ink-primary)] shadow-[0_6px_14px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(243,230,196,0.3)] hover:scale-105"
                : "border-[var(--border-strong)]/80 bg-[radial-gradient(circle_at_40%_35%,rgba(52,42,23,0.92),rgba(17,14,7,0.98))] text-[var(--ink-muted)] shadow-[0_6px_14px_rgba(0,0,0,0.6)] hover:border-[var(--accent-ochre)] hover:text-[var(--ink-primary)] hover:scale-105"
            }`}
          >
            {deco ? (
              <>
                <Gem className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
                <span className="text-[9px] font-mono font-bold leading-none mt-0.5 tabular-nums text-[var(--ink-primary)]">
                  +{deco.levelGrant}
                </span>
              </>
            ) : (
              <>
                <span className="text-[11px] font-mono font-bold leading-none tabular-nums">
                  {slotLevel}
                </span>
                <span className="text-[7px] uppercase tracking-wider opacity-75 leading-none mt-0.5">
                  slot
                </span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface MedallionCardProps {
  slot: BuilderGridSlot;
  weapon: EquippedWeapon | null;
  piece: EquippedArmorPiece | undefined;
  armor: ArmorSet | undefined;
  onOpenPicker: () => void;
  onOpenElementPicker?: () => void;
  onOpenKinsectPicker?: () => void;
  onOpenJewelPicker: (slotIndex: number) => void;
}

function EquipmentMedallion({
  slot,
  weapon,
  piece,
  armor,
  onOpenPicker,
  onOpenElementPicker,
  onOpenKinsectPicker,
  onOpenJewelPicker,
}: MedallionCardProps) {
  const isWeapon = slot === "weapon";
  const slotTitle = isWeapon ? "Arma" : PIECE_SLOT_NAMES[slot];
  const isEquipped = isWeapon ? !!weapon : !!piece && !!armor;

  const jewelSlots: SlotLevel[] = isWeapon
    ? weapon?.slots || []
    : piece?.slots || [];
  const jewelIds: Array<string | null> = isWeapon
    ? weapon?.jewels || []
    : piece?.jewels || [];

  const weaponClassInfo = weapon ? getWeaponClass(weapon.weaponClassName) : undefined;
  const showKinsectSlot =
    isWeapon && !!weapon && isInsectGlaiveClass(weapon.weaponClassName);
  const equippedKinsect = showKinsectSlot
    ? getKinsectBySlug(weapon?.kinsectSlug)
    : undefined;

  return (
    <div className="relative inline-flex items-center justify-center">
      <div className="relative">
        {/* Top-left Element Mini-Circle ("ELEMENTO") on Arma */}
        {isWeapon && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenElementPicker?.();
            }}
            title={
              weapon
                ? `Elemento: ${weapon.element} — Clicca per cambiare arma o elemento`
                : "Seleziona Arma ed Elemento"
            }
            className={`absolute -top-1 -left-1 sm:top-0 sm:left-0 z-30 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ochre)] ${
              weapon
                ? "border-[var(--accent-ochre)] bg-[radial-gradient(circle_at_35%_30%,rgba(68,54,28,0.98),rgba(19,15,8,0.98))] shadow-[0_6px_16px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(243,230,196,0.28)] hover:scale-105"
                : "border-[var(--border-strong)]/65 bg-[var(--bg-counter)]/95 opacity-75 hover:opacity-100 hover:border-[var(--accent-ochre)]"
            }`}
          >
            <ElementIcon
              element={weapon?.element || "Attacco Fisico"}
              sizeClass="w-5 h-5"
            />
          </button>
        )}

        {/* Bottom-left Extra Kinsetto Slot — shown ONLY for Falcione Insetto */}
        {showKinsectSlot && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenKinsectPicker?.();
            }}
            aria-label={
              equippedKinsect
                ? `Kinsetto: ${equippedKinsect.name} — Clicca per cambiare`
                : "Slot Kinsetto vuoto — Clicca per scegliere un kinsetto"
            }
            title={
              equippedKinsect
                ? `Kinsetto: ${equippedKinsect.name} (${equippedKinsect.attackType} · Polvere ${equippedKinsect.dustType}) — Clicca per cambiare`
                : "Slot Kinsetto (solo Kinsetti) — Clicca per selezionare"
            }
            className={`absolute -bottom-1 -left-1 sm:bottom-0 sm:left-0 z-30 w-10 h-10 rounded-full border flex flex-col items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ochre)] ${
              equippedKinsect
                ? "border-[var(--accent-ochre)] bg-[radial-gradient(circle_at_35%_30%,rgba(218,173,74,0.38),rgba(25,20,10,0.98))] text-[var(--ink-primary)] shadow-[0_6px_14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(243,230,196,0.3)] hover:scale-105"
                : "border-[var(--border-strong)]/80 bg-[radial-gradient(circle_at_40%_35%,rgba(52,42,23,0.94),rgba(17,14,7,0.98))] text-[var(--ink-muted)] shadow-[0_6px_14px_rgba(0,0,0,0.68)] hover:border-[var(--accent-ochre)] hover:text-[var(--ink-primary)] hover:scale-105"
            }`}
          >
            <KinsectCrestIcon
              className={`w-4 h-4 ${
                equippedKinsect ? "text-[var(--accent-ochre)]" : "opacity-85"
              }`}
            />
            <span className="text-[7px] uppercase tracking-wider font-mono font-bold leading-none mt-0.5">
              {equippedKinsect ? "Lv10" : "Kins"}
            </span>
          </button>
        )}

        {/* Main Medallion Circle ("CERCHIO COME SET SALVATI") */}
        <button
          type="button"
          onClick={onOpenPicker}
          aria-label={`Configura ${slotTitle}`}
          className={`group relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border flex flex-col items-center justify-center p-4 sm:p-5 text-center transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ochre)] ${
            isEquipped
              ? "border-[var(--accent-ochre)]/85 bg-[radial-gradient(circle_at_50%_40%,rgba(66,54,30,0.94)_0%,rgba(23,19,10,0.98)_76%)] shadow-[inset_0_1px_0_rgba(243,230,196,0.22),0_18px_36px_-10px_rgba(0,0,0,0.78)] hover:border-[var(--ink-primary)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(243,230,196,0.3),0_22px_42px_-8px_rgba(200,157,60,0.28)]"
              : "border-[var(--border-strong)]/65 bg-[radial-gradient(circle_at_50%_40%,rgba(44,36,20,0.72)_0%,rgba(19,15,8,0.92)_78%)] shadow-[inset_0_1px_0_rgba(243,230,196,0.12),0_14px_28px_-10px_rgba(0,0,0,0.7)] hover:border-[var(--accent-ochre)]/80 hover:-translate-y-0.5"
          }`}
        >
          {/* Concentric Inner Dotted Ring (spins on hover like Set Salvati) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-full border border-dashed border-[var(--border-hairline)] group-hover:border-[var(--accent-ochre)]/80 group-hover:rotate-45 transition-all duration-500"
          />

          {/* Cardinal Diamond Ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]/80"
          />

          {/* Center Artwork */}
          {isWeapon ? (
            weapon && weaponClassInfo?.icon ? (
              <div className="relative z-10 flex items-center justify-center">
                {weapon.monsterIconSlug ? (
                  <>
                    <img
                      src={`/assets/monsters/${weapon.monsterIconSlug}.webp`}
                      alt={weapon.monsterName || weapon.customName}
                      width={52}
                      height={52}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
                    />
                    <img
                      src={weaponClassInfo.icon}
                      alt=""
                      aria-hidden="true"
                      className="absolute -bottom-1 -right-2 w-5 h-5 object-contain weapon-ink-icon bg-[#141008]/90 rounded p-0.5 border border-[var(--border-strong)]/80"
                    />
                  </>
                ) : (
                  <img
                    src={weaponClassInfo.icon}
                    alt={weapon.weaponClassName}
                    width={52}
                    height={52}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain weapon-ink-icon drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
                  />
                )}
              </div>
            ) : (
              <Swords className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 text-[var(--accent-ochre)]/70 group-hover:text-[var(--accent-ochre)] transition-colors" />
            )
          ) : isEquipped && armor ? (
            armor.materialIconType === "bone-white" ? (
              <img
                src="/assets/aistudio/09_Bone_White_b4e6627d.webp"
                alt={armor.name}
                className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
              />
            ) : armor.materialIconType === "ore-white" ? (
              <img
                src="/assets/aistudio/Ore-White_04db65e2.webp"
                alt={armor.name}
                className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
              />
            ) : armor.monsterIconSlug ? (
              <img
                src={`/assets/monsters/${armor.monsterIconSlug}.webp`}
                alt={armor.name}
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <ArmorSlotIcon
                slot={slot}
                sizeClass="w-10 h-10 sm:w-11 sm:h-11 opacity-90"
                className="relative z-10"
              />
            )
          ) : (
            <ArmorSlotIcon
              slot={slot}
              sizeClass="w-9 h-9 sm:w-10 sm:h-10 opacity-55 group-hover:opacity-90 transition-opacity"
              className="relative z-10"
            />
          )}

          {/* Primary Name Label */}
          <span className="relative z-10 mt-1.5 px-2 font-editorial text-[11px] sm:text-xs font-bold uppercase tracking-wide text-[var(--ink-primary)] group-hover:text-[var(--accent-ochre)] transition-colors line-clamp-1">
            {isWeapon
              ? weapon
                ? weapon.customName || weapon.weaponClassName
                : "Scegli Arma"
              : isEquipped && armor && piece
              ? `${armor.name}${piece.rank === "H" ? ` ${piece.variant}` : ""}`
              : `Scegli ${slotTitle}`}
          </span>

          <span
            aria-hidden="true"
            className="relative z-10 w-12 h-px bg-[var(--border-strong)]/70 my-1"
          />

          {/* Secondary Subtitle */}
          <span className="relative z-10 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)] line-clamp-1 px-1">
            {isWeapon
              ? weapon
                ? weapon.weaponClassName
                : "Arma"
              : piece && armor
              ? `${slotTitle} · ${piece.rank === "H" ? "Alto" : "Basso"}`
              : slotTitle}
          </span>
        </button>
      </div>

      {/* Right-Side Perimeter Jewel Slots (strictly 0..slots.length) */}
      <JewelArcButtons
        slots={jewelSlots}
        jewels={jewelIds}
        slotLabel={slotTitle}
        onSelectSlot={onOpenJewelPicker}
      />
    </div>
  );
}

interface WeaponPickerModalProps {
  currentWeapon: EquippedWeapon | null;
  focusElementOnly?: boolean;
  onSave: (weapon: EquippedWeapon | null) => void;
  onClose: () => void;
}

function WeaponPickerModal({
  currentWeapon,
  focusElementOnly,
  onSave,
  onClose,
}: WeaponPickerModalProps) {
  const [mode, setMode] = useState<"catalog" | "custom">("catalog");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (focusElementOnly && currentWeapon?.weaponClassName) {
      return (
        WEAPON_CLASSES.find(
          (w) => w.name.toLowerCase() === currentWeapon.weaponClassName.toLowerCase()
        )?.id || "ALL"
      );
    }
    return "ALL";
  });
  const [selectedElement, setSelectedElement] = useState<string>(() =>
    focusElementOnly && currentWeapon?.element ? currentWeapon.element : "ALL"
  );
  const [weaponClassName, setWeaponClassName] = useState(
    currentWeapon?.weaponClassName || WEAPON_CLASSES[0].name
  );
  const [element, setElement] = useState(
    currentWeapon?.element || ELEMENT_TYPES[0].name
  );
  const [tierId, setTierId] = useState(
    currentWeapon?.tierId || WEAPON_TIER_PRESETS[0].id
  );
  const [customName, setCustomName] = useState(currentWeapon?.customName || "");
  const [innateSkillName, setInnateSkillName] = useState(
    currentWeapon?.innateSkillName ??
      WEAPON_TIER_PRESETS[0].innateSkill?.name ??
      ""
  );
  const [innateSkillLevel, setInnateSkillLevel] = useState<number>(
    currentWeapon?.innateSkillLevel ??
      WEAPON_TIER_PRESETS[0].innateSkill?.level ??
      0
  );

  const selectedTier = useMemo(
    () => WEAPON_TIER_PRESETS.find((t) => t.id === tierId) || WEAPON_TIER_PRESETS[0],
    [tierId]
  );

  const hasSearchCriteria =
    searchQuery.trim() !== "" ||
    selectedCategory !== "ALL" ||
    selectedElement !== "ALL";

  const matchingTrees = useMemo(() => {
    if (!hasSearchCriteria) return [];
    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    return WILDS_WEAPON_TREES.filter((tree) => {
      if (selectedCategory !== "ALL" && tree.weaponClassId !== selectedCategory) {
        return false;
      }
      if (
        selectedElement !== "ALL" &&
        tree.element.toLowerCase() !== selectedElement.toLowerCase()
      ) {
        return false;
      }
      if (tokens.length === 0) return true;
      const searchableText = [
        tree.treeName,
        tree.monsterName,
        tree.weaponClassName,
        tree.element,
        ...tree.stages.map((st) => st.name),
        ...tree.innateSkills.map((sk) => sk.name),
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((tok) => searchableText.includes(tok));
    });
  }, [hasSearchCriteria, searchQuery, selectedCategory, selectedElement]);

  const handleSelectTree = (tree: WeaponTree) => {
    const stage = tree.stages[tree.stages.length - 1];
    const nextSlots = stage.slots;
    const preservedJewels = nextSlots.map((slotSize, i) => {
      const oldId = currentWeapon?.jewels[i];
      const oldDeco = getDecorationById(oldId);
      if (oldDeco && oldDeco.kind === "weapon" && oldDeco.slotLevel <= slotSize) {
        return oldId ?? null;
      }
      return null;
    });
    const primarySkill = tree.innateSkills[0];
    const mappedTierId =
      stage.rarity >= 8
        ? "endgame-r8"
        : stage.rarity === 7
        ? "high-r7"
        : stage.rarity === 6
        ? "high-r6"
        : stage.rarity === 5
        ? "high-r5"
        : "low-r3";

    const preservedKinsect =
      isInsectGlaiveClass(tree.weaponClassName) &&
      currentWeapon &&
      isInsectGlaiveClass(currentWeapon.weaponClassName)
        ? currentWeapon.kinsectSlug
        : undefined;

    onSave({
      weaponClassName: tree.weaponClassName,
      customName: stage.name,
      element: tree.element,
      tierId: mappedTierId,
      slots: nextSlots,
      innateSkillName: primarySkill?.name,
      innateSkillLevel: primarySkill?.level,
      jewels: preservedJewels,
      weaponTreeId: tree.id,
      monsterName: tree.monsterName,
      monsterIconSlug: tree.monsterIconSlug,
      kinsectSlug: preservedKinsect,
    });
  };

  const handleTierChange = (nextId: string) => {
    setTierId(nextId);
    const tier = WEAPON_TIER_PRESETS.find((t) => t.id === nextId);
    if (tier?.innateSkill) {
      setInnateSkillName(tier.innateSkill.name);
      setInnateSkillLevel(tier.innateSkill.level);
    } else if (!tier?.innateSkill) {
      setInnateSkillName("");
      setInnateSkillLevel(0);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextSlots = selectedTier.slots;
    const preservedJewels = nextSlots.map((slotSize, i) => {
      const oldId = currentWeapon?.jewels[i];
      const oldDeco = getDecorationById(oldId);
      if (oldDeco && oldDeco.kind === "weapon" && oldDeco.slotLevel <= slotSize) {
        return oldId ?? null;
      }
      return null;
    });

    const preservedKinsect =
      isInsectGlaiveClass(weaponClassName) &&
      currentWeapon &&
      isInsectGlaiveClass(currentWeapon.weaponClassName)
        ? currentWeapon.kinsectSlug
        : undefined;

    onSave({
      weaponClassName,
      customName: customName.trim() || `${weaponClassName} Forgiata`,
      element,
      tierId,
      slots: nextSlots,
      innateSkillName: innateSkillLevel > 0 ? innateSkillName : undefined,
      innateSkillLevel: innateSkillLevel > 0 ? innateSkillLevel : undefined,
      jewels: preservedJewels,
      kinsectSlug: preservedKinsect,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cerca e Seleziona Arma"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[var(--modal-shadow)] overflow-visible">
        {/* Modal Header */}
        <div className="px-4 sm:px-5 py-3.5 rounded-t-2xl border-b border-[var(--border-hairline)] bg-[var(--bg-counter)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-ochre)]">
              Officina · Ricerca &amp; Selezione Arma
            </div>
            <h2 className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
              {focusElementOnly ? "Scegli Arma per Elemento & Categoria" : "Equipaggia Arma"}
            </h2>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] p-0.5">
              <button
                type="button"
                onClick={() => setMode("catalog")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === "catalog"
                    ? "bg-[var(--accent-ochre)] text-[#14110a] font-bold"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                Catalogo Armi
              </button>
              <button
                type="button"
                onClick={() => setMode("custom")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === "custom"
                    ? "bg-[var(--accent-ochre)] text-[#14110a] font-bold"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                Artian / Custom
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi finestra arma"
              className="w-9 h-9 rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-ochre)] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mode === "catalog" ? (
          <>
            {/* Clean Search Bar + Classe & Elemento Filters Only */}
            <div className="px-4 sm:px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] space-y-2.5 shrink-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-[var(--accent-ochre)]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cerca arma per nome, mostro o abilità..."
                    className="w-full h-[40px] pl-10 pr-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--accent-ochre)] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Svuota ricerca arma"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <WeaponCategoryPopover
                    value={selectedCategory}
                    onChange={setSelectedCategory}
                    align="right"
                  />
                  <WeaponElementPopover
                    value={selectedElement === "ALL" ? null : selectedElement}
                    onChange={(el) => setSelectedElement(el ?? "ALL")}
                    align="right"
                  />
                </div>
              </div>

              {hasSearchCriteria && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="tabular-nums font-semibold">
                    {matchingTrees.length}{" "}
                    {matchingTrees.length === 1 ? "arma trovata" : "armi trovate"}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("ALL");
                      setSelectedElement("ALL");
                    }}
                    className="font-semibold text-[var(--accent-vermilion)] hover:underline cursor-pointer"
                  >
                    Azzera filtri
                  </button>
                </div>
              )}
            </div>

            {/* Matching Weapons List (Hidden Until User Searches or Selects Classe / Elemento) */}
            {hasSearchCriteria && (
              <div className="p-4 sm:p-5 overflow-y-auto flex-1">
                {matchingTrees.length === 0 ? (
                  <div className="py-10 text-center space-y-2 text-xs text-[var(--ink-muted)]">
                    <p className="font-editorial text-base font-bold text-[var(--ink-primary)]">
                      Nessuna arma trovata con questi criteri
                    </p>
                    <p>
                      Prova a cambiare nome, classe o elemento selezionato.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {matchingTrees.map((tree) => {
                      const stage = tree.stages[tree.stages.length - 1];
                      const weaponClass = getWeaponClass(tree.weaponClassName);
                      const isEquipped =
                        currentWeapon?.weaponTreeId === tree.id ||
                        (currentWeapon?.customName === stage.name &&
                          currentWeapon?.weaponClassName === tree.weaponClassName);

                      const artworkSrc =
                        tree.materialIconType === "bone-white"
                          ? "/assets/aistudio/09_Bone_White_b4e6627d.webp"
                          : tree.materialIconType === "ore-white"
                          ? "/assets/aistudio/Ore-White_04db65e2.webp"
                          : tree.monsterIconSlug
                          ? `/assets/monsters/${tree.monsterIconSlug}.webp`
                          : weaponClass?.icon || "";

                      return (
                        <button
                          key={tree.id}
                          type="button"
                          onClick={() => handleSelectTree(tree)}
                          className={`w-full text-left rounded-xl border p-3.5 flex items-center gap-3.5 transition-colors cursor-pointer ${
                            isEquipped
                              ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)]"
                              : "border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--accent-ochre)]/75 hover:bg-[var(--bg-paper-elevated)]"
                          }`}
                        >
                          <div className="relative w-12 h-12 rounded-xl bg-[var(--bg-ink-well)] flex items-center justify-center shrink-0 p-1.5">
                            {artworkSrc ? (
                              <img
                                src={artworkSrc}
                                alt={tree.monsterName}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain drop-shadow"
                              />
                            ) : (
                              <Swords className="w-6 h-6 text-[var(--accent-ochre)]" />
                            )}
                            {weaponClass?.icon && (
                              <img
                                src={weaponClass.icon}
                                alt=""
                                aria-hidden="true"
                                className="absolute -bottom-1 -right-1 w-4.5 h-4.5 object-contain weapon-ink-icon bg-[#141008]/95 rounded p-0.5"
                              />
                            )}
                          </div>

                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-editorial text-sm font-bold text-[var(--ink-primary)] truncate">
                                {stage.name}
                              </span>
                              <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--accent-ochre)] tabular-nums">
                                R{stage.rarity}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--ink-secondary)]">
                              <span>{tree.weaponClassName}</span>
                              <span className="text-[var(--ink-muted)]">·</span>
                              <span>{tree.monsterName}</span>
                              <span className="text-[var(--ink-muted)]">·</span>
                              <span className="inline-flex items-center gap-1">
                                <ElementIcon element={tree.element} sizeClass="w-3.5 h-3.5" />
                                <span>
                                  {tree.element}
                                  {stage.elementValue ? ` ${stage.elementValue}` : ""}
                                </span>
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-[var(--ink-muted)] pt-0.5">
                              <span className="truncate">
                                Att. <strong className="text-[var(--ink-primary)]">{stage.attack}</strong> · Aff.{" "}
                                {stage.affinity > 0 ? `+${stage.affinity}%` : `${stage.affinity}%`}
                                {tree.innateSkills[0]
                                  ? ` · ${tree.innateSkills[0].name} Lv${tree.innateSkills[0].level}`
                                  : ""}
                              </span>
                              <span className="text-[var(--accent-ochre)] font-bold shrink-0">
                                {stage.slots.length > 0
                                  ? stage.slots.map((s) => `[${s}]`).join("")
                                  : "—"}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Footer */}
            <div className="px-4 sm:px-5 py-3 rounded-b-2xl border-t border-[var(--border-hairline)] bg-[var(--bg-counter)] flex flex-wrap items-center justify-between gap-2 shrink-0">
              {currentWeapon ? (
                <button
                  type="button"
                  onClick={() => onSave(null)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-vermilion)]/60 text-xs font-semibold text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-soft)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Rimuovi Arma</span>
                </button>
              ) : (
                <span className="text-[11px] text-[var(--ink-muted)]">
                  Cerca per nome oppure scegli Classe ed Elemento.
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
          </>
        ) : (
          <form onSubmit={handleCustomSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden rounded-b-2xl">
            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              {/* Element Selector */}
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
                  Elemento / Status
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {ELEMENT_TYPES.map((el) => {
                    const active = element === el.name;
                    return (
                      <button
                        key={el.id}
                        type="button"
                        onClick={() => setElement(el.name)}
                        className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                          active
                            ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <ElementIcon element={el.name} sizeClass="w-4 h-4" />
                        <span className="text-xs font-semibold truncate">
                          {el.id === "raw" ? "Attacco Fisico" : el.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weapon Class Selector */}
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
                  Classe Arma (14 tipologie)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {WEAPON_CLASSES.map((wc) => {
                    const active = weaponClassName === wc.name;
                    return (
                      <button
                        key={wc.id}
                        type="button"
                        onClick={() => setWeaponClassName(wc.name)}
                        className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                          active
                            ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {wc.icon && (
                          <img
                            src={wc.icon}
                            alt=""
                            className="w-5 h-5 object-contain weapon-ink-icon shrink-0"
                          />
                        )}
                        <span className="text-xs font-semibold leading-tight line-clamp-1">
                          {wc.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rarity / Jewel Slots Tier */}
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
                  Grado & Slot Gioielli Arma
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {WEAPON_TIER_PRESETS.map((tier) => {
                    const active = tierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => handleTierChange(tier.id)}
                        className={`min-h-[46px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{tier.label}</div>
                          <div className="text-[10px] text-[var(--ink-muted)] font-mono">
                            {tier.innateSkill
                              ? `${tier.innateSkill.name} +${tier.innateSkill.level}`
                              : "Nessuna abilità innata"}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--accent-ochre)] tabular-nums">
                          {tier.slots.length > 0
                            ? tier.slots.map((s) => `[${s}]`).join(" ")
                            : "0 slot"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Name & Optional Built-in Skill */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <label
                    htmlFor="builder-weapon-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Nome Arma (opzionale)
                  </label>
                  <input
                    id="builder-weapon-name"
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={`${weaponClassName} Artian`}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-ochre)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="builder-weapon-skill"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                  >
                    Abilità Innata Arma
                  </label>
                  <div className="flex gap-2">
                    <select
                      id="builder-weapon-skill"
                      value={innateSkillName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInnateSkillName(val);
                        if (val && innateSkillLevel === 0) setInnateSkillLevel(1);
                        if (!val) setInnateSkillLevel(0);
                      }}
                      className="flex-1 min-h-[42px] px-2.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-ochre)]"
                    >
                      <option value="">Nessuna</option>
                      {WEAPON_INNATE_SKILL_OPTIONS.map((sk) => (
                        <option key={sk} value={sk}>
                          {sk}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Livello abilità innata"
                      value={innateSkillLevel}
                      disabled={!innateSkillName}
                      onChange={(e) => setInnateSkillLevel(Number(e.target.value))}
                      className="w-16 min-h-[42px] px-2 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs font-mono text-[var(--ink-primary)] disabled:opacity-45"
                    >
                      <option value={0}>0</option>
                      <option value={1}>Lv1</option>
                      <option value={2}>Lv2</option>
                      <option value={3}>Lv3</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-counter)] flex flex-wrap items-center justify-between gap-2 shrink-0">
              {currentWeapon ? (
                <button
                  type="button"
                  onClick={() => onSave(null)}
                  className="min-h-[40px] px-3 py-2 rounded-xl border border-[var(--accent-vermilion)]/60 text-xs font-semibold text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-soft)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Rimuovi Arma</span>
                </button>
              ) : (
                <span className="text-[11px] text-[var(--ink-muted)]">
                  Gli slot gioielli si aggiornano in base alla rarità.
                </span>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-5 py-2 rounded-xl bg-[var(--accent-ochre)] text-[#17130a] text-xs font-bold uppercase tracking-wider hover:brightness-110 cursor-pointer whitespace-nowrap"
                >
                  Equipaggia Arma
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface ArmorPickerModalProps {
  slot: 0 | 1 | 2 | 3 | 4;
  currentPiece: EquippedArmorPiece | undefined;
  onSelect: (piece: EquippedArmorPiece | null) => void;
  onClose: () => void;
}

function ArmorPickerModal({
  slot,
  currentPiece,
  onSelect,
  onClose,
}: ArmorPickerModalProps) {
  const [search, setSearch] = useState("");
  const [rankFilter, setRankFilter] = useState<"H" | "L">(
    currentPiece?.rank || "H"
  );
  const [variantFilter, setVariantFilter] = useState<"ALL" | ArmorVariant>(
    "ALL"
  );

  const slotTitle = PIECE_SLOT_NAMES[slot];

  const matchingEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    const rows: Array<{ armor: ArmorSet; variant: ArmorVariant }> = [];
    for (const armor of WILDS_ARMORS) {
      if (!armor.ranks.includes(rankFilter)) continue;
      if (!armor.availablePieces.includes(slot)) continue;
      const variants = getArmorAvailableVariants(armor, rankFilter);
      const filteredVariants =
        rankFilter === "L" || variantFilter === "ALL"
          ? variants
          : variants.filter((v) => v === variantFilter);

      for (const v of filteredVariants) {
        if (q) {
          const rData = armor.skillsByRank[rankFilter];
          const officialName =
            rankFilter === "H" && v === "β" && rData?.betaPieceNames
              ? rData.betaPieceNames[slotTitle]
              : rData?.pieceNames?.[slotTitle];
          const inName =
            armor.name.toLowerCase().includes(q) ||
            (officialName || "").toLowerCase().includes(q);
          const skills = getArmorPieceEffectiveSkills(armor, rankFilter, slot, v);
          const inSkills = skills.some((s) => s.name.toLowerCase().includes(q));
          if (!inName && !inSkills) continue;
        }
        rows.push({ armor, variant: v });
      }
    }
    return rows;
  }, [rankFilter, slot, slotTitle, search, variantFilter]);

  const handlePickArmor = (armor: ArmorSet, chosenVariant: ArmorVariant) => {
    const nextSlots = getArmorPieceJewelSlots(armor, rankFilter, slot, chosenVariant);
    const sameArmor =
      currentPiece &&
      currentPiece.armorId === armor.id &&
      currentPiece.rank === rankFilter;

    const jewels = nextSlots.map((slotSize, idx) => {
      if (!sameArmor) return null;
      const oldId = currentPiece.jewels[idx];
      const deco = getDecorationById(oldId);
      if (deco && deco.kind === "armor" && deco.slotLevel <= slotSize) {
        return oldId ?? null;
      }
      return null;
    });

    onSelect({
      armorId: armor.id,
      rank: rankFilter,
      variant: chosenVariant,
      slots: nextSlots,
      jewels,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Seleziona ${slotTitle}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[var(--modal-shadow)] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-counter)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ArmorSlotIcon slot={slot} sizeClass="w-7 h-7" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-ochre)]">
                Armeria · Pezzo {slotTitle}
              </div>
              <h2 className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
                Seleziona {slotTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi selettore armatura"
            className="w-10 h-10 rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-ochre)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Rank/Variant Filters */}
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Cerca set o abilità su ${slotTitle}...`}
                className="w-full min-h-[40px] pl-10 pr-9 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:outline-none focus:border-[var(--accent-ochre)] focus:ring-1 focus:ring-[var(--accent-ochre)]/35 transition-all"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Svuota ricerca armatura"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-white/10 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] p-0.5">
              {(["H", "L"] as RankCode[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRankFilter(r)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    rankFilter === r
                      ? "bg-[var(--accent-ochre)] text-[#17130a] font-bold"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {r === "H" ? "Alto Grado" : "Basso Grado"}
                </button>
              ))}
            </div>

            {rankFilter === "H" && (
              <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] p-0.5">
                {(["ALL", "β", "α", "γ"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariantFilter(v)}
                    title={
                      v === "ALL"
                        ? "Tutte le serie disponibili (α, β, γ)"
                        : v === "β"
                        ? "Beta (β): Più slot gioielli"
                        : v === "γ"
                        ? "Gamma (γ): Serie Arcitemprata"
                        : "Alfa (α): Più punti abilità innati"
                    }
                    className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap ${
                      variantFilter === v
                        ? "bg-[var(--bg-paper-alt)] border border-[var(--accent-ochre)]/70 text-[var(--accent-ochre)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {v === "ALL" ? "Tutte" : `Serie ${v}`}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold">
              {matchingEntries.length}{" "}
              {matchingEntries.length === 1 ? "pezzo trovato" : "pezzi trovati"}
            </span>
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-[var(--accent-vermilion)] font-semibold hover:underline cursor-pointer"
              >
                Ripristina ricerca
              </button>
            )}
          </div>
        </div>

        {/* Armor List */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1">
          {matchingEntries.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--ink-muted)]">
              Nessun pezzo trovato con questi filtri.
            </div>
          ) : (
            matchingEntries.map(({ armor, variant: effectiveVariant }) => {
              const pieceSkills = getArmorPieceEffectiveSkills(
                armor,
                rankFilter,
                slot,
                effectiveVariant
              );
              const jewelSlots = getArmorPieceJewelSlots(
                armor,
                rankFilter,
                slot,
                effectiveVariant
              );
              const rData = armor.skillsByRank[rankFilter];
              const officialPieceName =
                rankFilter === "H" && effectiveVariant === "β" && rData?.betaPieceNames
                  ? rData.betaPieceNames[slotTitle]
                  : rData?.pieceNames?.[slotTitle];
              const isEquippedHere =
                currentPiece?.armorId === armor.id &&
                currentPiece?.rank === rankFilter &&
                currentPiece?.variant === effectiveVariant;
              const tierBadge = getArmorTierBadge(armor, rankFilter);
              const pieceDef = armor.defense?.[rankFilter];
              const displayLabel =
                rankFilter === "H" && !armor.name.endsWith(effectiveVariant)
                  ? `${armor.name} ${effectiveVariant}`
                  : armor.name;

              return (
                <button
                  key={`${armor.id}-${rankFilter}-${effectiveVariant}`}
                  type="button"
                  onClick={() => handlePickArmor(armor, effectiveVariant)}
                  className={`w-full text-left rounded-xl border p-3 flex items-center gap-3.5 transition-colors cursor-pointer ${
                    isEquippedHere
                      ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-paper-elevated)]"
                  }`}
                >
                  <ArmorArtwork armor={armor} size="sm" />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-editorial text-sm font-bold text-[var(--ink-primary)]">
                        {displayLabel}
                      </span>
                      {officialPieceName && (
                        <span className="text-[11px] text-[var(--ink-muted)] truncate">
                          ({officialPieceName})
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-[var(--accent-ochre)] tabular-nums">
                        {tierBadge}
                        {pieceDef ? ` · Dif. ${pieceDef}` : ""}
                      </span>
                      {isEquippedHere && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent-pine-strong)] inline-flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          In uso
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--ink-secondary)]">
                      {pieceSkills.map((sk) => (
                        <span
                          key={`${armor.id}-${effectiveVariant}-${sk.name}`}
                          className={
                            sk.isSetSkill || sk.isGroupSkill
                              ? "text-[var(--accent-ochre)] font-semibold"
                              : ""
                          }
                        >
                          {sk.name}
                          {!sk.isSetSkill && !sk.isGroupSkill
                            ? ` +${sk.level}`
                            : sk.isSetSkill
                            ? " (Set)"
                            : " (Gruppo)"}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 text-right space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                      Gioielli
                    </div>
                    <div className="font-mono text-xs font-bold text-[var(--accent-ochre)] tabular-nums">
                      {jewelSlots.length > 0
                        ? jewelSlots.map((s) => `[${s}]`).join(" ")
                        : "—"}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-counter)] flex items-center justify-between gap-2">
          {currentPiece ? (
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="min-h-[40px] px-3 py-2 rounded-xl border border-[var(--accent-vermilion)]/60 text-xs font-semibold text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-soft)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Rimuovi {slotTitle}</span>
            </button>
          ) : (
            <span className="text-[11px] text-[var(--ink-muted)]">
              Seleziona un pezzo per aggiungerlo alla build.
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap ml-auto"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}

interface JewelPickerModalProps {
  kind: "weapon" | "armor";
  slotSize: SlotLevel;
  slotLabel: string;
  currentJewelId: string | null;
  activeSkillTotals: Record<string, number>;
  onSelect: (decoId: string | null) => void;
  onClose: () => void;
}

function JewelPickerModal({
  kind,
  slotSize,
  slotLabel,
  currentJewelId,
  activeSkillTotals,
  onSelect,
  onClose,
}: JewelPickerModalProps) {
  const [search, setSearch] = useState("");

  const availableDecos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WILDS_DECORATIONS.filter((d) => {
      if (d.kind !== kind) return false;
      if (d.slotLevel > slotSize) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.skillName.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      if (b.slotLevel !== a.slotLevel) return b.slotLevel - a.slotLevel;
      return a.skillName.localeCompare(b.skillName);
    });
  }, [kind, slotSize, search]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Seleziona Gioiello per ${slotLabel}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[var(--modal-shadow)] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-counter)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Gem className="w-5 h-5 text-[var(--accent-ochre)]" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-ochre)]">
                Gioielli {kind === "weapon" ? "Arma" : "Armatura"} · Slot [{slotSize}]
              </div>
              <h2 className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
                Incastona su {slotLabel}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi selettore gioielli"
            className="w-10 h-10 rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-ochre)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cerca gioiello o abilità..."
              className="w-full min-h-[40px] pl-10 pr-9 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:outline-none focus:border-[var(--accent-ochre)] focus:ring-1 focus:ring-[var(--accent-ochre)]/35 transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Svuota ricerca gioielli"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold">
              {availableDecos.length}{" "}
              {availableDecos.length === 1 ? "gioiello compatibile" : "gioielli compatibili"}
            </span>
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-[var(--accent-vermilion)] font-semibold hover:underline cursor-pointer"
              >
                Ripristina ricerca
              </button>
            )}
          </div>
        </div>

        <div className="p-4 overflow-y-auto space-y-2 flex-1">
          {availableDecos.map((deco: DecorationItem) => {
            const isSelected = currentJewelId === deco.id;
            const currentLvl = activeSkillTotals[deco.skillName] || 0;
            const maxLvl = getSkillMaxLevel(deco.skillName);

            return (
              <button
                key={deco.id}
                type="button"
                onClick={() => onSelect(deco.id)}
                className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-paper-elevated)]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SkillCategoryBadge
                    category={getSkillCategory(deco.skillName)}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                      {deco.name}
                    </div>
                    <div className="text-[11px] text-[var(--ink-secondary)]">
                      {deco.skillName}{" "}
                      <span className="font-mono font-semibold text-[var(--accent-ochre)]">
                        +{deco.levelGrant}
                      </span>
                      <span className="text-[var(--ink-muted)] ml-2 tabular-nums">
                        (Attuale: {currentLvl}/{maxLvl})
                      </span>
                    </div>
                  </div>
                </div>

                <span className="shrink-0 font-mono text-xs font-bold text-[var(--accent-ochre)] tabular-nums">
                  [{deco.slotLevel}]
                </span>
              </button>
            );
          })}
        </div>

        <div className="px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-counter)] flex items-center justify-between gap-2">
          {currentJewelId ? (
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="min-h-[40px] px-3 py-2 rounded-xl border border-[var(--accent-vermilion)]/60 text-xs font-semibold text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-soft)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Rimuovi Gioiello</span>
            </button>
          ) : (
            <span className="text-[11px] text-[var(--ink-muted)]">
              Compatibile fino a slot [{slotSize}].
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap ml-auto"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}

export function SetBuilderView({ onBack }: { onBack: () => void }) {
  const [build, setBuild] = useState<CustomBuildState>(loadActiveBuild);
  const [savedBuilds, setSavedBuilds] = useState<SavedCustomBuild[]>(loadSavedBuilds);
  const [savedMenuOpen, setSavedMenuOpen] = useState(false);

  const [weaponModalState, setWeaponModalState] = useState<{
    open: boolean;
    focusElementOnly?: boolean;
  }>({ open: false });
  const [armorModalSlot, setArmorModalSlot] = useState<0 | 1 | 2 | 3 | 4 | null>(
    null
  );
  const [jewelModalTarget, setJewelModalTarget] = useState<{
    target: BuilderGridSlot;
    slotIndex: number;
  } | null>(null);
  const [kinsectModalOpen, setKinsectModalOpen] = useState(false);
  const [expandedSkillDesc, setExpandedSkillDesc] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BUILDER_ACTIVE_STORAGE_KEY, JSON.stringify(build));
    } catch {
      // ignore
    }
  }, [build]);

  useEffect(() => {
    try {
      localStorage.setItem(BUILDER_SAVED_STORAGE_KEY, JSON.stringify(savedBuilds));
    } catch {
      // ignore
    }
  }, [savedBuilds]);

  const armorById = useMemo(() => {
    const map = new Map<number, ArmorSet>();
    for (const a of WILDS_ARMORS) map.set(a.id, a);
    return map;
  }, []);

  // Aggregate Equipment Skills + Set & Group Skills + Base Defense & Resistances
  const {
    equipmentSkills,
    setAndGroupSkills,
    totalSkillMap,
    equippedCount,
    totalDefense,
    resistances,
  } =
    useMemo(() => {
      const equipMap = new Map<string, number>();
      const setGroupMap = new Map<
        string,
        {
          name: string;
          kind: "set" | "group";
          equippedSlots: Set<0 | 1 | 2 | 3 | 4>;
        }
      >();

      let count = 0;
      let defSum = 0;
      const resSum = { fire: 0, water: 0, thunder: 0, ice: 0, dragon: 0 };

      // Weapon innate skill & weapon jewels
      if (build.weapon) {
        count += 1;
        if (build.weapon.innateSkillName && build.weapon.innateSkillLevel) {
          equipMap.set(
            build.weapon.innateSkillName,
            (equipMap.get(build.weapon.innateSkillName) || 0) +
              build.weapon.innateSkillLevel
          );
        }
        for (const jewelId of build.weapon.jewels) {
          const deco = getDecorationById(jewelId);
          if (deco) {
            equipMap.set(
              deco.skillName,
              (equipMap.get(deco.skillName) || 0) + deco.levelGrant
            );
          }
        }
      }

      // 5 Armor Pieces & their jewels
      for (const s of ARMOR_SLOTS_ORDER) {
        const piece = build.pieces[s];
        if (!piece) continue;
        const armor = armorById.get(piece.armorId);
        if (!armor) continue;
        count += 1;
        defSum += armor.defense?.[piece.rank] ?? (piece.rank === "H" ? 48 : 16);
        resSum.fire += armor.resistances.fire;
        resSum.water += armor.resistances.water;
        resSum.thunder += armor.resistances.thunder;
        resSum.ice += armor.resistances.ice;
        resSum.dragon += armor.resistances.dragon;

        const pieceSkills = getArmorPieceEffectiveSkills(
          armor,
          piece.rank,
          s,
          piece.variant
        );

        for (const sk of pieceSkills) {
          const progression = getSkillProgression(sk.name);
          if (sk.isSetSkill || sk.isGroupSkill || progression) {
            const kind: "set" | "group" =
              sk.isSetSkill || progression?.kind === "set" ? "set" : "group";
            const entry = setGroupMap.get(sk.name) || {
              name: sk.name,
              kind,
              equippedSlots: new Set<0 | 1 | 2 | 3 | 4>(),
            };
            entry.equippedSlots.add(s);
            setGroupMap.set(sk.name, entry);
          } else {
            equipMap.set(sk.name, (equipMap.get(sk.name) || 0) + sk.level);
          }
        }

        for (const jewelId of piece.jewels) {
          const deco = getDecorationById(jewelId);
          if (deco) {
            equipMap.set(
              deco.skillName,
              (equipMap.get(deco.skillName) || 0) + deco.levelGrant
            );
          }
        }
      }

      const eqList = Array.from(equipMap.entries())
        .map(([name, rawLevel]) => {
          const maxLevel = getSkillMaxLevel(name);
          return {
            name,
            rawLevel,
            effectiveLevel: Math.min(rawLevel, maxLevel),
            maxLevel,
            overflow: Math.max(0, rawLevel - maxLevel),
            category: getSkillCategory(name),
            description: getSkillDescription(name),
          };
        })
        .sort((a, b) => {
          if (b.effectiveLevel !== a.effectiveLevel) {
            return b.effectiveLevel - a.effectiveLevel;
          }
          return a.name.localeCompare(b.name);
        });

      const sgList = Array.from(setGroupMap.values())
        .map((entry) => {
          const progression = getSkillProgression(entry.name);
          const countPieces = entry.equippedSlots.size;
          const activeTier = progression
            ? progression.tiers.reduce<number>(
                (best, t) => (countPieces >= t.pieces ? t.level : best),
                0
              )
            : 0;
          return {
            name: entry.name,
            kind: entry.kind,
            equippedSlots: entry.equippedSlots,
            pieceCount: countPieces,
            activeTier,
            progression,
            description: getSkillDescription(entry.name),
          };
        })
        .sort((a, b) => {
          if ((b.activeTier > 0 ? 1 : 0) !== (a.activeTier > 0 ? 1 : 0)) {
            return b.activeTier > 0 ? 1 : -1;
          }
          if (b.pieceCount !== a.pieceCount) return b.pieceCount - a.pieceCount;
          if (a.kind !== b.kind) return a.kind === "set" ? -1 : 1;
          return a.name.localeCompare(b.name);
        });

      const rawMap: Record<string, number> = {};
      for (const [k, v] of equipMap.entries()) rawMap[k] = v;

      return {
        equipmentSkills: eqList,
        setAndGroupSkills: sgList,
        totalSkillMap: rawMap,
        equippedCount: count,
        totalDefense: defSum,
        resistances: resSum,
      };
    }, [build, armorById]);

  const handleSaveCurrentBuild = () => {
    const cleanName = build.name.trim() || "Set Personalizzato";
    const entry: SavedCustomBuild = {
      id: `custom-${Date.now()}`,
      savedAt: Date.now(),
      build: { ...build, name: cleanName },
    };
    setSavedBuilds((prev) => [entry, ...prev].slice(0, 12));
    setSavedMenuOpen(true);
  };

  const handleLoadBuild = (next: CustomBuildState) => {
    setBuild(next);
    setSavedMenuOpen(false);
    setExpandedSkillDesc(null);
  };

  const handleSocketJewel = (decoId: string | null) => {
    if (!jewelModalTarget) return;
    const { target, slotIndex } = jewelModalTarget;

    if (target === "weapon") {
      setBuild((prev) => {
        if (!prev.weapon) return prev;
        const nextJewels = [...prev.weapon.jewels];
        nextJewels[slotIndex] = decoId;
        return {
          ...prev,
          weapon: { ...prev.weapon, jewels: nextJewels },
        };
      });
    } else {
      setBuild((prev) => {
        const piece = prev.pieces[target];
        if (!piece) return prev;
        const nextJewels = [...piece.jewels];
        nextJewels[slotIndex] = decoId;
        return {
          ...prev,
          pieces: {
            ...prev.pieces,
            [target]: { ...piece, jewels: nextJewels },
          },
        };
      });
    }
    setJewelModalTarget(null);
  };

  const jewelModalContext = useMemo(() => {
    if (!jewelModalTarget) return null;
    const { target, slotIndex } = jewelModalTarget;
    if (target === "weapon") {
      const slotSize = build.weapon?.slots[slotIndex];
      if (!slotSize || !build.weapon) return null;
      return {
        kind: "weapon" as const,
        slotSize,
        slotLabel: build.weapon.customName || build.weapon.weaponClassName,
        currentJewelId: build.weapon.jewels[slotIndex] || null,
      };
    }
    const piece = build.pieces[target];
    const armor = piece ? armorById.get(piece.armorId) : undefined;
    const slotSize = piece?.slots[slotIndex];
    if (!piece || !armor || !slotSize) return null;
    return {
      kind: "armor" as const,
      slotSize,
      slotLabel: `${PIECE_SLOT_NAMES[target]} · ${armor.name}${
        piece.rank === "H" ? ` ${piece.variant}` : ""
      }`,
      currentJewelId: piece.jewels[slotIndex] || null,
    };
  }, [jewelModalTarget, build, armorById]);

  const setBonusesOnly = useMemo(
    () => setAndGroupSkills.filter((s) => s.kind === "set"),
    [setAndGroupSkills]
  );
  const groupSkillsOnly = useMemo(
    () => setAndGroupSkills.filter((s) => s.kind === "group"),
    [setAndGroupSkills]
  );

  return (
    <section aria-label="Creazione Set" className="w-full space-y-6 pb-8">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-ochre)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Torna a Cassa Oggetti</span>
        </button>

        <div className="relative flex flex-wrap items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSavedMenuOpen((prev) => !prev)}
              aria-expanded={savedMenuOpen}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--accent-ochre)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Bookmark className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
              <span>Set &amp; Esempi</span>
              {savedMenuOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {savedMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-counter)] p-3 shadow-[var(--modal-shadow)] z-40 space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent-ochre)]">
                    Build di Esempio
                  </div>
                  {SAMPLE_PRESET_BUILDS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleLoadBuild(preset.build)}
                      className="w-full text-left px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] hover:border-[var(--accent-ochre)] transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[var(--ink-primary)]">
                        {preset.label}
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {preset.subtitle}
                      </div>
                    </button>
                  ))}
                </div>

                {savedBuilds.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-[var(--border-hairline)]/60">
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
                      I tuoi Set Salvati ({savedBuilds.length})
                    </div>
                    <div className="max-h-44 overflow-y-auto space-y-1.5">
                      {savedBuilds.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-well)] px-2.5 py-1.5"
                        >
                          <button
                            type="button"
                            onClick={() => handleLoadBuild(item.build)}
                            className="flex-1 text-left min-w-0 cursor-pointer"
                          >
                            <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                              {item.build.name}
                            </div>
                            <div className="text-[10px] text-[var(--ink-muted)]">
                              {item.build.weapon?.weaponClassName || "Senza arma"}
                            </div>
                          </button>
                          <button
                            type="button"
                            aria-label={`Elimina ${item.build.name}`}
                            onClick={() =>
                              setSavedBuilds((prev) =>
                                prev.filter((s) => s.id !== item.id)
                              )
                            }
                            className="w-8 h-8 rounded-lg text-[var(--ink-muted)] hover:text-[var(--accent-vermilion)] flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleSaveCurrentBuild}
            disabled={equippedCount === 0}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-paper-elevated)] hover:border-[var(--accent-ochre)] text-xs font-semibold text-[var(--ink-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            Salva Set
          </button>

          <button
            type="button"
            onClick={() => {
              setBuild(EMPTY_BUILD);
              setExpandedSkillDesc(null);
            }}
            disabled={equippedCount === 0}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--accent-vermilion)]/70 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Svuota</span>
          </button>
        </div>
      </div>

      {/* Archival Header Matching Hero Titles */}
      <header className="w-full flex flex-col items-center text-center space-y-2 pt-1">
        <WildsTitleOrnament eyebrow="MHWilds · Officina" className="mb-1 sm:mb-2" />

        <FitDisplayTitle
          as="h1"
          fontSize="clamp(3.4rem, 15vw, 14rem)"
          className="tracking-[0.01em] text-[var(--ink-primary)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.72)]"
        >
          Creazione Set
        </FitDisplayTitle>

        {/* Clean Editable Set Name Line */}
        <div className="pt-1 flex items-center justify-center gap-2">
          <input
            type="text"
            aria-label="Nome del set personalizzato"
            value={build.name}
            onChange={(e) =>
              setBuild((prev) => ({ ...prev, name: e.target.value }))
            }
            placeholder="Nome Set Personalizzato"
            className="bg-transparent border-b border-[var(--border-hairline)] focus:border-[var(--accent-ochre)] px-2 py-1 text-center font-editorial text-sm sm:text-base font-semibold text-[var(--ink-secondary)] focus:text-[var(--ink-primary)] focus:outline-none w-64 sm:w-80 transition-colors"
          />
        </div>
      </header>

      {/* Main 2-Column Builder Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start pt-2">
        {/* LEFT: 6 Circular Equipment Medallions (2 cols × 3 rows matching sketch) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-x-14 sm:gap-y-8 justify-items-center w-full max-w-2xl pr-3 sm:pr-4">
            {MEDALLION_GRID_ORDER.map((slot) => {
              const piece = slot === "weapon" ? undefined : build.pieces[slot];
              const armor = piece ? armorById.get(piece.armorId) : undefined;

              return (
                <EquipmentMedallion
                  key={String(slot)}
                  slot={slot}
                  weapon={build.weapon}
                  piece={piece}
                  armor={armor}
                  onOpenPicker={() => {
                    if (slot === "weapon") {
                      setWeaponModalState({ open: true, focusElementOnly: false });
                    } else {
                      setArmorModalSlot(slot);
                    }
                  }}
                  onOpenElementPicker={
                    slot === "weapon"
                      ? () =>
                          setWeaponModalState({
                            open: true,
                            focusElementOnly: true,
                          })
                      : undefined
                  }
                  onOpenKinsectPicker={
                    slot === "weapon"
                      ? () => setKinsectModalOpen(true)
                      : undefined
                  }
                  onOpenJewelPicker={(slotIndex) =>
                    setJewelModalTarget({ target: slot, slotIndex })
                  }
                />
              );
            })}
          </div>
        </div>

        {/* RIGHT: Framed Archival "Skill List" Panel */}
        <aside className="lg:col-span-5 w-full pt-3 lg:pt-0">
          <div className="relative rounded-2xl border border-[var(--border-strong)]/85 bg-[var(--bg-counter)]/92 backdrop-blur-md shadow-[var(--paper-shadow)] px-4 sm:px-5 pt-7 pb-5">
            <WildsCornerFiligree size="sm" />
            <WildsGuildLaurelWatermark className="hidden sm:block absolute -right-4 bottom-2 w-36 h-44 opacity-[0.07]" />

            {/* Double Inner Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[5px] rounded-[13px] border border-[var(--border-hairline)]/45"
            />

            {/* Floating "Skill List" Archival Plaque */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[0_6px_16px_rgba(0,0,0,0.6)] flex items-center gap-2 whitespace-nowrap">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]"
              />
              <h2 className="font-editorial text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                Skill List
              </h2>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-ochre)]"
              />
            </div>

            {/* 6-Dot Equipment Readiness Divider */}
            <div className="relative z-10 flex items-center justify-center gap-2 pb-4 mb-4 border-b border-[var(--border-hairline)]/65">
              {MEDALLION_GRID_ORDER.map((s) => {
                const active =
                  s === "weapon" ? !!build.weapon : !!build.pieces[s];
                return (
                  <span
                    key={`dot-${String(s)}`}
                    className={`w-2.5 h-2.5 rounded-full border transition-colors ${
                      active
                        ? "border-[#f5e3af] bg-[var(--accent-ochre)] shadow-[0_0_8px_rgba(200,157,60,0.65)]"
                        : "border-[var(--border-strong)]/60 bg-transparent"
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--ink-muted)] tabular-nums">
                {equippedCount}/6
              </span>
            </div>

            {equippedCount === 0 ? (
              <div className="relative z-10 py-8 px-2 text-center space-y-4">
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Nessun pezzo equipaggiato. Tocca i medaglioni a sinistra per
                  scegliere arma, pezzi d&apos;armatura e gioielli.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {SAMPLE_PRESET_BUILDS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleLoadBuild(preset.build)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-paper)] hover:border-[var(--accent-ochre)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
                    >
                      Carica {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative z-10 space-y-5">
                {/* Compact Base Defense & Elemental Resistances Bar */}
                <div className="rounded-xl border border-[var(--border-hairline)]/80 bg-[var(--bg-ink-well)]/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums">
                  <div className="flex items-center gap-1.5 font-semibold text-[var(--accent-ochre)]">
                    <Shield className="w-3.5 h-3.5 shrink-0" />
                    <span>Dif. Base: {totalDefense}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {[
                      { key: "Fuoco", val: resistances.fire },
                      { key: "Acqua", val: resistances.water },
                      { key: "Tuono", val: resistances.thunder },
                      { key: "Ghiaccio", val: resistances.ice },
                      { key: "Drago", val: resistances.dragon },
                    ].map((r) => (
                      <span
                        key={r.key}
                        className="inline-flex items-center gap-1 font-semibold"
                        title={`Resistenza ${r.key}`}
                      >
                        <ElementIcon element={r.key} sizeClass="w-3 h-3" />
                        <span
                          className={
                            r.val > 0
                              ? "text-[var(--accent-pine)]"
                              : r.val < 0
                              ? "text-[var(--accent-vermilion)]"
                              : "text-[var(--ink-secondary)]"
                          }
                        >
                          {r.val > 0 ? `+${r.val}` : r.val}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Equipped Kinsect Summary (Only when Falcione Insetto is equipped) */}
                {build.weapon &&
                  isInsectGlaiveClass(build.weapon.weaponClassName) &&
                  (() => {
                    const activeKinsect = getKinsectBySlug(
                      build.weapon?.kinsectSlug
                    );
                    const dustStyle = activeKinsect
                      ? getDustStyle(activeKinsect.dustType)
                      : null;
                    return (
                      <div className="rounded-xl border border-[var(--accent-ochre)]/55 bg-[var(--bg-ink-well)]/85 px-3.5 py-2.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <KinsectCrestIcon className="w-4 h-4 text-[var(--accent-ochre)] shrink-0" />
                            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-ochre)] font-bold truncate">
                              Kinsetto Abbinato
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setKinsectModalOpen(true)}
                            className="px-2.5 py-1 rounded-lg border border-[var(--accent-ochre)]/60 bg-[var(--accent-ochre-soft)] hover:bg-[var(--accent-ochre)] text-[var(--accent-ochre)] hover:text-[#14110a] text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {activeKinsect ? "Cambia" : "Scegli Kinsetto"}
                          </button>
                        </div>

                        {activeKinsect && dustStyle ? (
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                              <span className="font-editorial font-bold text-[var(--ink-primary)]">
                                {activeKinsect.name}
                              </span>
                              <span className="font-semibold text-[var(--accent-ochre)]">
                                {activeKinsect.attackType}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${dustStyle.text}`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${dustStyle.dot}`}
                                  aria-hidden="true"
                                />
                                Polvere {activeKinsect.dustType}
                              </span>
                            </div>

                            <div className="text-[11px] text-[var(--ink-secondary)] space-y-0.5">
                              {activeKinsect.bonuses.map((bonus) => (
                                <div
                                  key={bonus}
                                  title={getKinsectBonusDescription(bonus)}
                                  className="truncate"
                                >
                                  • {bonus}
                                </div>
                              ))}
                            </div>

                            <div className="grid grid-cols-4 gap-1.5 pt-1 border-t border-[var(--border-hairline)]/45 text-[10px] font-mono tabular-nums text-[var(--ink-muted)]">
                              <span>
                                Pot{" "}
                                <strong className="text-[var(--ink-primary)]">
                                  {activeKinsect.power.max}
                                </strong>
                              </span>
                              <span>
                                Vel{" "}
                                <strong className="text-[var(--ink-primary)]">
                                  {activeKinsect.speed.max}
                                </strong>
                              </span>
                              <span>
                                Res{" "}
                                <strong className="text-[var(--ink-primary)]">
                                  {activeKinsect.stamina.max}
                                </strong>
                              </span>
                              <span>
                                Polv{" "}
                                <strong className="text-[var(--ink-primary)]">
                                  {activeKinsect.powderEffect.max}
                                </strong>
                              </span>
                            </div>
                          </div>
                        ) : (
                          <p className="text-[11px] text-[var(--ink-muted)]">
                            Nessun kinsetto equipaggiato. Tocca lo slot Kinsetto
                            in basso a sinistra sul cerchio arma per selezionarne
                            uno.
                          </p>
                        )}
                      </div>
                    );
                  })()}

                {/* SECTION 1: Abilità Equipaggiamento (matching Equipment Skills) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 pb-1 border-b border-[var(--border-hairline)]/75">
                    <div className="flex items-center gap-2 text-xs font-editorial font-bold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rotate-45 border border-[var(--accent-ochre)] bg-[var(--accent-ochre)]/30"
                      />
                      <span>Abilità Equipaggiamento</span>
                    </div>
                    <span className="text-[11px] font-mono text-[var(--ink-muted)] tabular-nums">
                      {equipmentSkills.length}
                    </span>
                  </div>

                  {equipmentSkills.length === 0 ? (
                    <p className="text-xs text-[var(--ink-muted)] py-2">
                      Nessuna abilità standard attiva sui pezzi correnti.
                    </p>
                  ) : (
                    <div className="divide-y divide-[var(--border-hairline)]/40">
                      {equipmentSkills.map((sk) => {
                        const isExpanded = expandedSkillDesc === sk.name;
                        const isMaxed = sk.effectiveLevel >= sk.maxLevel;
                        return (
                          <div key={sk.name} className="py-2 first:pt-1 last:pb-1">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSkillDesc((prev) =>
                                  prev === sk.name ? null : sk.name
                                )
                              }
                              aria-expanded={isExpanded}
                              className="w-full text-left flex items-center justify-between gap-3 rounded-lg px-1.5 py-1 hover:bg-[var(--bg-paper)]/65 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <SkillCategoryBadge category={sk.category} />

                                <div className="min-w-0 space-y-1">
                                  <div className="text-[13px] font-semibold text-[var(--ink-primary)] truncate">
                                    {sk.name}
                                  </div>

                                  {/* Segmented Level Pips (Lit Gold vs Dim Recessed) */}
                                  <div
                                    className="flex items-center gap-1"
                                    aria-hidden="true"
                                  >
                                    {Array.from({ length: sk.maxLevel }).map(
                                      (_, pipIdx) => {
                                        const lit = pipIdx < sk.effectiveLevel;
                                        return (
                                          <span
                                            key={`${sk.name}-pip-${pipIdx}`}
                                            className={`w-3 h-2.5 rounded-[2px] border transition-colors ${
                                              lit
                                                ? "border-[#f3d485]/75 bg-gradient-to-b from-[#e7bd58] to-[#b58424] shadow-[0_0_5px_rgba(200,157,60,0.42)]"
                                                : "border-[var(--border-hairline)]/65 bg-[#151109]"
                                            }`}
                                          />
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="shrink-0 text-right">
                                <span
                                  className={`font-sans text-xs sm:text-[13px] font-bold tabular-nums whitespace-nowrap ${
                                    isMaxed
                                      ? "text-[var(--accent-ochre)]"
                                      : "text-[var(--ink-primary)]"
                                  }`}
                                >
                                  Lv {sk.effectiveLevel}
                                </span>
                                {sk.overflow > 0 && (
                                  <div className="text-[9.5px] font-mono text-[var(--accent-vermilion)] tabular-nums">
                                    +{sk.overflow} extra
                                  </div>
                                )}
                              </div>
                            </button>

                            {isExpanded && (
                              <p className="mt-1.5 ml-11 mr-2 text-[11px] leading-relaxed text-[var(--ink-secondary)] bg-[var(--bg-ink-well)]/80 border border-[var(--border-hairline)]/60 rounded-lg px-2.5 py-2">
                                {sk.description}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* SECTION 2: Abilità Set & Gruppo (matching Group Skills + 5 armor slots) */}
                {(setBonusesOnly.length > 0 || groupSkillsOnly.length > 0) && (
                  <div className="space-y-4 pt-1">
                    {setBonusesOnly.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 pb-1 border-b border-[var(--border-hairline)]/75 text-xs font-editorial font-bold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rotate-45 border border-[var(--accent-ochre)] bg-[var(--accent-ochre)]/30"
                          />
                          <span>Abilità Set</span>
                        </div>

                        <div className="space-y-2.5">
                          {setBonusesOnly.map((sg) => (
                            <div
                              key={sg.name}
                              className="rounded-xl border border-[var(--border-hairline)]/70 bg-[var(--bg-paper)]/70 p-3 space-y-2.5"
                            >
                              <div className="flex items-center justify-between gap-2.5">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <SkillCategoryBadge category="set" />
                                  <span className="text-[13px] font-bold text-[var(--ink-primary)] truncate">
                                    {sg.name}
                                  </span>
                                </div>
                                <span className="text-[11px] font-mono text-[var(--accent-ochre)] tabular-nums shrink-0">
                                  {sg.pieceCount} pz
                                </span>
                              </div>

                              {/* 5 Armor Slot Icons Row */}
                              <div className="flex items-center gap-1.5 pl-10">
                                {ARMOR_SLOTS_ORDER.map((s) => {
                                  const lit = sg.equippedSlots.has(s);
                                  return (
                                    <div
                                      key={`${sg.name}-slot-${s}`}
                                      title={`${PIECE_SLOT_NAMES[s]}: ${
                                        lit ? "Attivo" : "Assente"
                                      }`}
                                      className={`w-8 h-8 rounded border flex items-center justify-center transition-colors ${
                                        lit
                                          ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre)]/20 shadow-[inset_0_1px_0_rgba(243,230,196,0.22)]"
                                          : "border-[var(--border-hairline)]/45 bg-[#141008] opacity-30 grayscale"
                                      }`}
                                    >
                                      <ArmorSlotIcon
                                        slot={s}
                                        sizeClass="w-5 h-5"
                                      />
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Tier Activation Lines ("2 ▸ ... / 4 ▸ ...") */}
                              {sg.progression && (
                                <div className="space-y-1 pt-1 border-t border-[var(--border-hairline)]/45">
                                  {sg.progression.tiers.map((tier) => {
                                    const unlocked = sg.pieceCount >= tier.pieces;
                                    return (
                                      <div
                                        key={`${sg.name}-tier-${tier.pieces}`}
                                        className={`flex items-start gap-2 text-xs leading-snug ${
                                          unlocked
                                            ? "text-[var(--ink-primary)]"
                                            : "text-[var(--ink-muted)] opacity-60"
                                        }`}
                                      >
                                        <span
                                          className={`inline-flex items-center justify-center w-5 h-5 rounded border font-mono text-[11px] font-bold shrink-0 tabular-nums ${
                                            unlocked
                                              ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)] text-[var(--accent-ochre)]"
                                              : "border-[var(--border-hairline)] bg-[#141008] text-[var(--ink-muted)]"
                                          }`}
                                        >
                                          {tier.pieces}
                                        </span>
                                        <span
                                          aria-hidden="true"
                                          className={
                                            unlocked
                                              ? "text-[var(--accent-ochre)] mt-0.5"
                                              : "text-[var(--ink-muted)] mt-0.5"
                                          }
                                        >
                                          ▸
                                        </span>
                                        <span className="flex-1">
                                          {tier.effect.replace(/^\d+\s*pz\s*·\s*/i, "")}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {groupSkillsOnly.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 pb-1 border-b border-[var(--border-hairline)]/75 text-xs font-editorial font-bold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rotate-45 border border-[var(--accent-ochre)] bg-[var(--accent-ochre)]/30"
                          />
                          <span>Abilità Gruppo</span>
                        </div>

                        <div className="space-y-2.5">
                          {groupSkillsOnly.map((sg) => (
                            <div
                              key={sg.name}
                              className="rounded-xl border border-[var(--border-hairline)]/70 bg-[var(--bg-paper)]/70 p-3 space-y-2.5"
                            >
                              <div className="flex items-center justify-between gap-2.5">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <SkillCategoryBadge category="group" />
                                  <span className="text-[13px] font-bold text-[var(--ink-primary)] truncate">
                                    {sg.name}
                                  </span>
                                </div>
                                <span className="text-[11px] font-mono text-[var(--accent-ochre)] tabular-nums shrink-0">
                                  {sg.pieceCount} pz
                                </span>
                              </div>

                              {/* 5 Armor Slot Icons Row (exact match to Fortifying Pelt in screenshot) */}
                              <div className="flex items-center gap-1.5 pl-10">
                                {ARMOR_SLOTS_ORDER.map((s) => {
                                  const lit = sg.equippedSlots.has(s);
                                  return (
                                    <div
                                      key={`${sg.name}-slot-${s}`}
                                      title={`${PIECE_SLOT_NAMES[s]}: ${
                                        lit ? "Attivo" : "Assente"
                                      }`}
                                      className={`w-8 h-8 rounded border flex items-center justify-center transition-colors ${
                                        lit
                                          ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre)]/20 shadow-[inset_0_1px_0_rgba(243,230,196,0.22)]"
                                          : "border-[var(--border-hairline)]/45 bg-[#141008] opacity-30 grayscale"
                                      }`}
                                    >
                                      <ArmorSlotIcon
                                        slot={s}
                                        sizeClass="w-5 h-5"
                                      />
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Tier Activation Line ("3 ▸ ...") */}
                              {sg.progression ? (
                                <div className="space-y-1 pt-1 border-t border-[var(--border-hairline)]/45">
                                  {sg.progression.tiers.map((tier) => {
                                    const unlocked = sg.pieceCount >= tier.pieces;
                                    return (
                                      <div
                                        key={`${sg.name}-tier-${tier.pieces}`}
                                        className={`flex items-start gap-2 text-xs leading-snug ${
                                          unlocked
                                            ? "text-[var(--ink-primary)]"
                                            : "text-[var(--ink-muted)] opacity-60"
                                        }`}
                                      >
                                        <span
                                          className={`inline-flex items-center justify-center w-5 h-5 rounded border font-mono text-[11px] font-bold shrink-0 tabular-nums ${
                                            unlocked
                                              ? "border-[var(--accent-ochre)] bg-[var(--accent-ochre-soft)] text-[var(--accent-ochre)]"
                                              : "border-[var(--border-hairline)] bg-[#141008] text-[var(--ink-muted)]"
                                          }`}
                                        >
                                          {tier.pieces}
                                        </span>
                                        <span
                                          aria-hidden="true"
                                          className={
                                            unlocked
                                              ? "text-[var(--accent-ochre)] mt-0.5"
                                              : "text-[var(--ink-muted)] mt-0.5"
                                          }
                                        >
                                          ▸
                                        </span>
                                        <span className="flex-1">
                                          {tier.effect.replace(/^\d+\s*pz\s*·\s*/i, "")}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              ) : (
                                <p className="text-xs text-[var(--ink-muted)] pl-10">
                                  {sg.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Picker Modals */}
      {weaponModalState.open && (
        <WeaponPickerModal
          currentWeapon={build.weapon}
          focusElementOnly={weaponModalState.focusElementOnly}
          onSave={(nextWeapon) => {
            setBuild((prev) => ({ ...prev, weapon: nextWeapon }));
            setWeaponModalState({ open: false });
          }}
          onClose={() => setWeaponModalState({ open: false })}
        />
      )}

      {armorModalSlot !== null && (
        <ArmorPickerModal
          slot={armorModalSlot}
          currentPiece={build.pieces[armorModalSlot]}
          onSelect={(nextPiece) => {
            setBuild((prev) => {
              const nextPieces = { ...prev.pieces };
              if (nextPiece) {
                nextPieces[armorModalSlot] = nextPiece;
              } else {
                delete nextPieces[armorModalSlot];
              }
              return { ...prev, pieces: nextPieces };
            });
            setArmorModalSlot(null);
          }}
          onClose={() => setArmorModalSlot(null)}
        />
      )}

      {jewelModalContext && (
        <JewelPickerModal
          kind={jewelModalContext.kind}
          slotSize={jewelModalContext.slotSize}
          slotLabel={jewelModalContext.slotLabel}
          currentJewelId={jewelModalContext.currentJewelId}
          activeSkillTotals={totalSkillMap}
          onSelect={handleSocketJewel}
          onClose={() => setJewelModalTarget(null)}
        />
      )}

      {kinsectModalOpen &&
        build.weapon &&
        isInsectGlaiveClass(build.weapon.weaponClassName) && (
          <KinsectsModal
            mode="picker"
            selectedSlug={build.weapon.kinsectSlug || null}
            onSelect={(nextSlug) => {
              setBuild((prev) =>
                prev.weapon
                  ? {
                      ...prev,
                      weapon: {
                        ...prev.weapon,
                        kinsectSlug: nextSlug ?? undefined,
                      },
                    }
                  : prev
              );
              setKinsectModalOpen(false);
            }}
            onClose={() => setKinsectModalOpen(false)}
          />
        )}
    </section>
  );
}
