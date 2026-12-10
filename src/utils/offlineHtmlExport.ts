import {
  WILDS_ARMORS,
  RANK_META,
  STAR_TIERS,
  getArmorTierBadge,
} from "../data/wildsArmors";
import { WILDS_META_SETS } from "../data/wildsMetaSets";
import { getPieceCrafting, getMaterialIconUrl } from "../data/wildsMaterials";
import {
  WILDS_SET_AND_GROUP_PROGRESSIONS,
  WILDS_SKILLS_DICTIONARY,
} from "../data/wildsSkills";
import {
  ELEMENT_ICON_MAP,
  ELEMENT_TYPES,
  WEAPON_CLASSES,
} from "../data/wildsWeaponsAndElements";
import {
  WEAPON_RARITY_TIERS,
  WILDS_WEAPON_TREES,
} from "../data/wildsWeaponsCollection";
import {
  SAMPLE_PRESET_BUILDS,
  WEAPON_INNATE_SKILL_OPTIONS,
  WEAPON_TIER_PRESETS,
  WILDS_DECORATIONS,
} from "../data/wildsBuilderData";
import { ARMOR_SLOT_ICONS, DAMAGE_TYPE_ICONS } from "../data/riseIcons";
import {
  KINSECT_BONUS_DESCRIPTIONS,
  WILDS_KINSECTS,
} from "../data/wildsKinsects";
import type { ProgressMap } from "../types";

const assetDataUrlCache = new Map<string, string>();

const STATIC_ASSET_PATHS = [
  "/assets/aistudio/2cwax7p65xne1_58369b00.jpg",
  "/assets/aistudio/wilds_background_dbf3db3d.jpg",
  "/assets/wilds_emblem_transparent.webp",
  "/assets/aistudio/MHWilds-Arkveld_Render_001_33437e89.webp",
  "/assets/aistudio/newhope_2b3ad7ec.webp",
  "/assets/aistudio/is-there-an-image-of-this-tattoo-like-a-png-that-i-can-show-v0-xp3zlmtiu1xf1_4082c872.webp",
  "/assets/aistudio/wilds_low_rank_a6632325.jpeg",
  "/assets/aistudio/wilds_high_rank_04222627.webp",
  "/assets/aistudio/MHWilds-Gogmazios_Key_Art_001_bf5437aa.webp",
  "/assets/aistudio/7htonsrosc5d1_aa3efb6c.png",
  "/assets/aistudio/09_Bone_White_b4e6627d.webp",
  "/assets/aistudio/Ore-White_04db65e2.webp",
  "/assets/aistudio/monster-hunter-wilds-title-update-1-dinner-table-waypoint_69af87d0.webp",
];

function collectAllImagePaths(): string[] {
  const set = new Set<string>(STATIC_ASSET_PATHS);
  for (const armor of WILDS_ARMORS) {
    if (armor.monsterIconSlug) {
      set.add(`/assets/monsters/${armor.monsterIconSlug}.webp`);
    }
  }
  for (const meta of WILDS_META_SETS) {
    for (const p of meta.pieces) {
      set.add(`/assets/monsters/${p.monsterIconSlug}.webp`);
    }
  }
  for (const tree of WILDS_WEAPON_TREES) {
    if (tree.monsterIconSlug) {
      set.add(`/assets/monsters/${tree.monsterIconSlug}.webp`);
    }
  }
  return Array.from(set);
}

async function fetchAsDataUrl(url: string): Promise<string> {
  const cached = assetDataUrlCache.get(url);
  if (cached) return cached;
  try {
    const res = await fetch(url);
    if (!res.ok) return url;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || url));
      reader.onerror = () => reject(new Error("read failed"));
      reader.readAsDataURL(blob);
    });
    assetDataUrlCache.set(url, dataUrl);
    return dataUrl;
  } catch {
    return url;
  }
}

async function buildInlinedAssetMap(): Promise<Record<string, string>> {
  const paths = collectAllImagePaths();
  const entries = await Promise.all(
    paths.map(async (p) => [p, await fetchAsDataUrl(p)] as const)
  );
  return Object.fromEntries(entries);
}

function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/<\//g, "<\\/");
}

function buildMaterialIconPack() {
  const palette: string[] = [];
  const paletteIndex = new Map<string, number>();
  const nameToIdx: Record<string, number> = {};

  const register = (name: string) => {
    if (nameToIdx[name] !== undefined) return;
    const url = getMaterialIconUrl(name);
    let idx = paletteIndex.get(url);
    if (idx === undefined) {
      idx = palette.length;
      palette.push(url);
      paletteIndex.set(url, idx);
    }
    nameToIdx[name] = idx;
  };

  for (const armor of WILDS_ARMORS) {
    for (const rank of armor.ranks) {
      for (const slot of armor.availablePieces) {
        const craft = getPieceCrafting(armor.name, rank, slot);
        for (const m of craft.materials) register(m.name);
      }
    }
  }
  for (const tree of WILDS_WEAPON_TREES) {
    for (const st of tree.stages) {
      for (const m of st.materials) register(m.name);
    }
  }
  return { palette, nameToIdx };
}

function buildCraftMap() {
  const craftMap: Record<
    string,
    {
      pieceName: string;
      zennyCost: number;
      materials: Array<{ name: string; quantity: number }>;
    }
  > = {};
  for (const armor of WILDS_ARMORS) {
    for (const rank of armor.ranks) {
      for (const slot of armor.availablePieces) {
        const craft = getPieceCrafting(armor.name, rank, slot);
        craftMap[`${armor.id}-${rank}-${slot}`] = {
          pieceName: craft.pieceName,
          zennyCost: craft.zennyCost,
          materials: craft.materials.map((m) => ({
            name: m.name,
            quantity: m.quantity,
          })),
        };
      }
    }
  }
  return craftMap;
}

function buildArmorsPayload() {
  return WILDS_ARMORS.map((a) => ({
    ...a,
    tierBadges: Object.fromEntries(
      a.ranks.map((r) => [r, getArmorTierBadge(a, r)])
    ),
  }));
}

function buildWeaponsPayload() {
  return WILDS_WEAPON_TREES.map((t) => ({
    ...t,
    stages: t.stages.map((st) => ({
      ...st,
      materials: st.materials.map((m) => ({
        name: m.name,
        quantity: m.quantity,
      })),
    })),
  }));
}

export function generateOfflineHtml(
  progress: ProgressMap,
  assetMap: Record<string, string> = {},
  weaponProgress: ProgressMap = {}
): string {
  const exportedAt = new Date().toISOString();
  const matPack = buildMaterialIconPack();
  const payload = {
    exportedAt,
    armors: buildArmorsPayload(),
    weaponTrees: buildWeaponsPayload(),
    weaponRarityTiers: WEAPON_RARITY_TIERS,
    metaSets: WILDS_META_SETS,
    rankMeta: RANK_META,
    starTiers: STAR_TIERS,
    weaponClasses: WEAPON_CLASSES,
    elementTypes: ELEMENT_TYPES,
    elementIconMap: ELEMENT_ICON_MAP,
    skillsDict: WILDS_SKILLS_DICTIONARY,
    skillProgressions: WILDS_SET_AND_GROUP_PROGRESSIONS,
    slotIcons: ARMOR_SLOT_ICONS,
    damageIcons: DAMAGE_TYPE_ICONS,
    materialIconPalette: matPack.palette,
    materialIconIndex: matPack.nameToIdx,
    craftMap: buildCraftMap(),
    decorations: WILDS_DECORATIONS,
    weaponTierPresets: WEAPON_TIER_PRESETS,
    weaponInnateOptions: WEAPON_INNATE_SKILL_OPTIONS,
    samplePresetBuilds: SAMPLE_PRESET_BUILDS,
    kinsects: WILDS_KINSECTS,
    kinsectBonusDescriptions: KINSECT_BONUS_DESCRIPTIONS,
    assets: assetMap,
    initialProgress: progress,
    initialWeaponProgress: weaponProgress,
  };

  const favicon =
    assetMap["/assets/aistudio/2cwax7p65xne1_58369b00.jpg"] ||
    "/assets/aistudio/2cwax7p65xne1_58369b00.jpg";

  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>The Forbidden Canteen — Monster Hunter Wilds Forum &amp; Registro Armature</title>
  <link rel="icon" type="image/jpeg" href="${favicon}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=IBM+Plex+Mono:wght@400;500;600&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,500;0,8..60,600;0,8..60,700;1,8..60,500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --font-sans: "Source Sans 3", system-ui, -apple-system, sans-serif;
      --font-serif: "Source Serif 4", Georgia, serif;
      --font-display-tall: "Cinzel", "Source Serif 4", Georgia, serif;
      --font-mono: "IBM Plex Mono", ui-monospace, monospace;

      --bg-canvas: #2a231a;
      --bg-paper: #282119;
      --bg-paper-elevated: #32291f;
      --bg-paper-alt: #3b3125;
      --bg-counter: #221c15;
      --bg-counter-deep: #1b1610;
      --bg-ink-well: #1b1610;

      --ink-primary: #f7eed6;
      --ink-secondary: #dfd0a3;
      --ink-muted: #b8a26f;
      --ink-on-dark: #f7ebd0;
      --ink-on-dark-muted: #d1bc86;

      --border-hairline: #765e30;
      --border-strong: #a88846;

      --accent-vermilion: #d96b52;
      --accent-vermilion-soft: #d96b5229;
      --accent-pine: #57b57c;
      --accent-pine-strong: #75cf98;
      --accent-pine-soft: #57b57c26;
      --accent-ochre: #c89d3c;
      --accent-ochre-soft: #c89d3c24;
      --accent-sky: #84b4d9;
      --accent-sky-soft: #84b4d926;

      --paper-shadow: 0 2px 10px rgba(0, 0, 0, 0.45), 0 12px 26px -12px rgba(0, 0, 0, 0.72);
      --modal-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.85);

      --rank-l-bg: #c69a45;
      --rank-l-border: #e3be70;
      --rank-l-ink: #1e1607;
      --rank-h-bg: #eef5fa;
      --rank-h-border: #bfd6e8;
      --rank-h-ink: #0f2235;
    }

    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
    body {
      margin: 0;
      font-family: var(--font-sans);
      background-color: var(--bg-canvas);
      color: var(--ink-primary);
      background-image:
        radial-gradient(ellipse at 25% 0%, rgba(200, 157, 60, 0.06), transparent 60%),
        radial-gradient(ellipse at 85% 100%, rgba(156, 126, 59, 0.05), transparent 55%);
      min-height: 100vh;
      overflow-x: hidden;
    }
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: 60;
      pointer-events: none;
      opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-repeat: repeat;
    }
    button, input, select { font: inherit; color: inherit; }
    button { cursor: pointer; background: none; border: 0; padding: 0; }
    a { color: inherit; text-decoration: none; }
    ::selection { background-color: var(--accent-ochre-soft); color: var(--ink-primary); }

    .font-editorial { font-family: var(--font-serif); letter-spacing: 0.01em; }
    .font-tall-display { font-family: var(--font-display-tall); font-weight: 800; letter-spacing: 0.015em; font-kerning: normal; line-height: 0.94; text-shadow: 0 2px 14px rgba(16, 12, 6, 0.72), 0 1px 2px rgba(0, 0, 0, 0.85); }
    .fit-title-wrap { width: 100%; max-width: 100%; overflow-x: clip; display: flex; justify-content: center; padding: 4px 0; }
    .font-tall-display-condensed { display: inline-block; transform: scaleX(0.84); transform-origin: center bottom; white-space: nowrap; text-transform: uppercase; text-align: center; user-select: none; }
    .font-mono { font-family: var(--font-mono); }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    .weapon-ink-icon { filter: sepia(0.35) saturate(1.2) brightness(1.05); }

    /* Parallax BG */
    .bg-parallax { position: fixed; inset: 0; z-index: -10; pointer-events: none; overflow: hidden; }
    .bg-parallax img {
      width: 100%; height: 115%; object-fit: cover;
      transform: translate3d(0, 0, 0) scale(1.04);
      opacity: 0.52;
      filter: saturate(1.18) brightness(0.98) contrast(1.05);
      will-change: transform;
    }
    .bg-parallax-veil {
      position: absolute; inset: 0;
      background:
        radial-gradient(circle at 20% 18%, rgba(217, 119, 6, 0.18), transparent 52%),
        radial-gradient(circle at 82% 24%, rgba(13, 148, 136, 0.16), transparent 54%),
        linear-gradient(180deg, rgba(28, 22, 12, 0.34) 0%, rgba(34, 26, 14, 0.50) 55%, rgba(24, 18, 9, 0.68) 100%);
    }

    .app-shell { min-height: 100vh; display: flex; flex-direction: column; overflow-x: clip; }

    /* Navbar */
    .site-header {
      position: sticky; top: 0; z-index: 40;
      border-bottom: 1px solid var(--border-hairline);
      background: rgba(23, 19, 10, 0.95);
      color: var(--ink-on-dark);
      backdrop-filter: blur(12px);
    }
    .nav-inner {
      width: 100%; padding: 10px 12px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
    }
    @media (min-width: 640px) { .nav-inner { padding: 12px 24px; } }
    @media (min-width: 1024px) { .nav-inner { padding: 12px 40px; } }
    @media (min-width: 1280px) { .nav-inner { padding: 12px 48px; } }

    .brand-btn { display: flex; align-items: center; gap: 10px; text-align: left; min-width: 0; }
    .brand-title { font-size: 14px; font-weight: 700; letter-spacing: 0.025em; color: var(--ink-on-dark); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    @media (min-width: 640px) { .brand-title { font-size: 16px; } }
    .brand-sub { font-size: 10px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.18em; color: var(--accent-ochre); display: none; }
    @media (min-width: 640px) { .brand-sub { display: block; } }

    .wilds-emblem {
      position: relative; overflow: hidden; flex-shrink: 0;
      background: linear-gradient(160deg, #134a3a 0%, #1d5742 32%, #4a431b 68%, #753b0e 100%);
      box-shadow: 0 0 0 2px rgba(18,13,6,0.78), 0 14px 34px -6px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,250,230,0.5);
    }
    .wilds-emblem.sm { width: 36px; height: 36px; border-radius: 10px; padding: 3px; border: 1px solid rgba(245,220,147,0.85); }
    @media (min-width: 640px) { .wilds-emblem.sm { width: 40px; height: 40px; border-radius: 12px; padding: 4px; } }
    .wilds-emblem.md { width: 56px; height: 56px; border-radius: 12px; padding: 6px; border: 1px solid rgba(245,220,147,0.9); }
    .wilds-emblem img {
      position: relative; z-index: 2; width: 100%; height: 100%; object-fit: contain;
      filter: brightness(1.2) contrast(1.15) saturate(1.2) drop-shadow(0 2px 5px rgba(8,10,6,0.94));
    }

    .nav-tabs {
      display: flex; align-items: center; gap: 4px; border-radius: 12px;
      border: 1px solid var(--border-hairline); background: var(--bg-ink-well);
      padding: 4px; overflow-x: auto; max-width: 100%;
    }
    .nav-tab {
      padding: 6px 10px; border-radius: 8px; font-size: 12px; font-weight: 600;
      color: var(--ink-on-dark-muted); transition: all 0.15s; white-space: nowrap;
      display: inline-flex; align-items: center; gap: 6px;
    }
    @media (min-width: 640px) { .nav-tab { padding: 6px 12px; } }
    .nav-tab:hover { color: var(--ink-on-dark); background: rgba(255,255,255,0.05); }
    .nav-tab.active {
      background: linear-gradient(to bottom, #dfb85d, #b58b32);
      color: #14110a; font-weight: 700;
      box-shadow: 0 1px 3px rgba(0,0,0,0.35);
    }

    .nav-right { display: flex; align-items: center; gap: 8px; margin-left: auto; }
    @media (min-width: 1024px) { .nav-right { margin-left: 0; } }
    .nav-stats-pill {
      display: none; align-items: center; gap: 10px; padding: 6px 12px;
      border-radius: 12px; border: 1px solid var(--border-hairline); background: var(--bg-ink-well); font-size: 12px;
    }
    @media (min-width: 1280px) { .nav-stats-pill { display: flex; } }
    .btn-nav-opt {
      display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 12px;
      border: 1px solid rgba(156,126,59,0.75); background: var(--bg-ink-well);
      font-size: 12px; font-weight: 600; color: var(--ink-on-dark); white-space: nowrap;
    }
    .btn-nav-opt:hover { border-color: var(--accent-ochre); }

    /* Main Container */
    main.page-main { flex: 1; width: 100%; padding: 24px 12px; }
    @media (min-width: 640px) { main.page-main { padding: 24px 24px; } }
    @media (min-width: 1024px) { main.page-main { padding: 24px 40px; } }
    @media (min-width: 1280px) { main.page-main { padding: 24px 48px; } }

    footer.site-footer {
      border-top: 1px solid var(--border-hairline);
      background: rgba(38, 31, 17, 0.8);
      padding: 16px; text-align: center; font-size: 12px; color: var(--ink-muted);
    }

    /* Wilds Ornamental Title & Divider */
    .title-ornament {
      position: relative; z-index: 10; display: flex; flex-direction: column; align-items: center; gap: 6px;
      width: 100%; max-width: 56rem; margin: 0 auto 8px;
    }
    .eyebrow-row { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; }
    .eyebrow-line-l { height: 1px; flex: 1; background: linear-gradient(to right, transparent, rgba(156,126,59,0.7), rgba(200,157,60,0.8)); }
    .eyebrow-line-r { height: 1px; flex: 1; background: linear-gradient(to left, transparent, rgba(156,126,59,0.7), rgba(200,157,60,0.8)); }
    .eyebrow-node { width: 8px; height: 8px; transform: rotate(45deg); border: 1px solid var(--accent-ochre); background: var(--bg-canvas); flex-shrink: 0; }
    .eyebrow-text { font-size: 9.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: var(--ink-secondary); text-align: center; }
    @media (min-width: 640px) { .eyebrow-text { font-size: 12px; letter-spacing: 0.28em; white-space: nowrap; } }
    .ornamental-divider {
      width: 100%; max-width: 380px; margin: 0 auto; opacity: 0.85;
      background-repeat: no-repeat; mix-blend-mode: screen;
      filter: contrast(1.85) brightness(0.84) saturate(1.1);
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
    }

    /* Hero Landing & Collection */
    .hero-section { position: relative; width: 100%; padding-top: 4px; display: flex; flex-direction: column; align-items: center; }
    .hero-title {
      position: relative; z-index: 10; margin: 0; text-align: center;
      font-weight: 800; text-transform: uppercase; white-space: nowrap; letter-spacing: -0.025em;
      color: var(--ink-primary); text-shadow: 0 4px 20px rgba(0,0,0,0.72); user-select: none;
    }
    .arkveld-stage {
      position: relative; z-index: 20; width: 100%; display: flex; justify-content: center; align-items: center;
      pointer-events: none; user-select: none; margin-top: -12px;
    }
    @media (min-width: 640px) { .arkveld-stage { margin-top: -56px; } }
    @media (min-width: 1024px) { .arkveld-stage { margin-top: -88px; } }
    .arkveld-stage.hope { margin-top: -16px; }
    @media (min-width: 640px) { .arkveld-stage.hope { margin-top: -72px; } }
    @media (min-width: 1024px) { .arkveld-stage.hope { margin-top: -104px; } }

    .arkveld-glow {
      position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
      width: 80%; max-width: 820px; aspect-ratio: 1; border-radius: 999px; filter: blur(48px); opacity: 0.35; z-index: 0;
      background: radial-gradient(circle, rgba(200,157,60,0.34) 0%, rgba(45,95,76,0.12) 54%, transparent 74%);
    }
    .arkveld-reticle {
      position: absolute; left: 50%; top: 48%; transform: translate(-50%, -50%);
      z-index: 0; width: 340px; height: auto; opacity: 0.45;
    }
    @media (min-width: 640px) { .arkveld-reticle { width: 620px; } }
    @media (min-width: 1024px) { .arkveld-reticle { width: 760px; } }
    .arkveld-img {
      position: relative; z-index: 20; width: 108%; max-width: 1460px; height: auto;
      object-fit: contain; filter: drop-shadow(0 24px 48px rgba(0,0,0,0.85));
    }
    @media (min-width: 640px) { .arkveld-img { width: 100%; } }
    .hope-img { width: 100%; max-width: 840px; -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 86%, transparent 98%); mask-image: linear-gradient(to bottom, #000 0%, #000 86%, transparent 98%); }
    @media (min-width: 640px) { .hope-img { width: 86%; } }
    @media (min-width: 1024px) { .hope-img { width: 82%; } }

    .landing-actions-deck {
      position: relative; z-index: 40; margin-top: -32px; width: 100%; max-width: 56rem;
      margin-left: auto; margin-right: auto; padding: 0 8px;
      display: grid; grid-template-columns: 1fr; gap: 16px;
    }
    @media (min-width: 640px) { .landing-actions-deck { margin-top: -80px; padding: 0; grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 1024px) { .landing-actions-deck { margin-top: -112px; } }

    .cartiglio-btn {
      position: relative; overflow: hidden; border-radius: 16px;
      border: 1px solid #615843;
      background: radial-gradient(circle at 24% 20%, rgba(255,252,238,0.28), transparent 68%), #BAB497;
      padding: 20px 24px; text-align: left;
      box-shadow: 0 20px 38px -10px rgba(0,0,0,0.88), inset 0 1px 0 rgba(255,252,240,0.45);
      display: flex; align-items: center; gap: 16px; transition: transform 0.2s, background 0.2s;
    }
    .cartiglio-btn:hover { transform: translateY(-2px); background-color: #c3bd9f; }
    .darkbox-btn {
      position: relative; overflow: hidden; border-radius: 16px;
      border: 1px solid rgba(143,135,116,0.75);
      background: linear-gradient(180deg, rgba(52,39,1,0.90) 0%, rgba(10,8,0,0.95) 100%);
      padding: 20px 24px; text-align: left;
      box-shadow: 0 20px 38px -10px rgba(0,0,0,0.9), inset 0 1px 0 rgba(252,245,222,0.12);
      display: flex; align-items: center; gap: 16px; transition: transform 0.2s, border-color 0.2s;
    }
    .darkbox-btn:hover { transform: translateY(-2px); border-color: rgba(221,220,74,0.7); }

    .collection-cards-deck {
      position: relative; z-index: 40; margin-top: -112px; width: 100%; max-width: 72rem;
      margin-left: auto; margin-right: auto; padding: 0 8px;
      display: grid; grid-template-columns: 1fr; gap: 16px;
    }
    @media (min-width: 640px) { .collection-cards-deck { margin-top: -176px; padding: 0; } }
    @media (min-width: 768px) { .collection-cards-deck { margin-top: -208px; grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (min-width: 1024px) { .collection-cards-deck { margin-top: -256px; } }

    .coll-action-card {
      position: relative; overflow: hidden; border-radius: 16px; border: 1px solid;
      padding: 16px; text-align: left; display: flex; align-items: center; gap: 14px;
      box-shadow: 0 18px 36px -10px rgba(0,0,0,0.8); transition: transform 0.2s;
    }
    .coll-action-card:hover { transform: translateY(-2px); }

    .avis-badge, .hr-badge {
      position: relative; overflow: hidden; flex-shrink: 0; border-radius: 12px;
      display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; padding: 6px;
    }
    .avis-badge {
      border: 1px solid rgba(255,228,160,0.65);
      background: linear-gradient(145deg, #c2410c 0%, #b45309 42%, #92400e 78%, #78350f 100%);
    }
    .hr-badge {
      border: 1px solid rgba(186,230,253,0.75);
      background: linear-gradient(145deg, #0ea5e9 0%, #0284c7 42%, #1d4ed8 78%, #312e81 100%);
    }
    .avis-badge img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: screen; filter: contrast(1.25) brightness(1.15); }
    .hr-badge svg { width: 100%; height: 100%; }

    /* Hero Textbox */
    .hero-textbox {
      position: relative; z-index: 30; width: 100%; margin-top: -24px; border-radius: 16px;
      border: 1px solid rgba(156,126,59,0.7); background: var(--bg-paper); backdrop-filter: blur(12px);
      box-shadow: var(--paper-shadow); overflow: hidden;
    }
    @media (min-width: 640px) { .hero-textbox { margin-top: -32px; } }
    .hero-textbox.padded { padding: 40px 20px 24px; display: flex; flex-direction: column; gap: 16px; }
    @media (min-width: 640px) { .hero-textbox.padded { padding: 48px 32px 32px; gap: 20px; } }
    @media (min-width: 1024px) { .hero-textbox.padded { padding: 48px 40px 32px; } }

    .textbox-rank-split { position: relative; display: flex; flex-direction: column; }
    @media (min-width: 768px) { .textbox-rank-split { display: block; } }
    .textbox-rank-left {
      position: relative; z-index: 10; padding: 44px 20px 32px;
      display: flex; flex-direction: column; justify-content: center; gap: 16px;
    }
    @media (min-width: 640px) { .textbox-rank-left { padding: 56px 32px 40px; } }
    @media (min-width: 768px) { .textbox-rank-left { width: 54%; min-height: 210px; } }
    @media (min-width: 1024px) { .textbox-rank-left { padding: 56px 40px 40px; } }
    .textbox-rank-right {
      position: relative; height: 208px; pointer-events: none;
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.72) 18%, #000 36%);
      mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.72) 18%, #000 36%);
    }
    @media (min-width: 640px) { .textbox-rank-right { height: 256px; } }
    @media (min-width: 768px) {
      .textbox-rank-right {
        position: absolute; top: 0; right: 0; bottom: 0; width: 54%; height: auto;
        -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.58) 22%, #000 44%);
        mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.58) 22%, #000 44%);
      }
    }
    .textbox-rank-right img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }

    .corner-tl, .corner-tr, .corner-bl, .corner-br {
      position: absolute; z-index: 20; width: 12px; height: 12px; pointer-events: none;
      border-color: rgba(200,157,60,0.65); border-style: solid; border-width: 0;
    }
    .corner-tl { top: 10px; left: 10px; border-top-width: 1px; border-left-width: 1px; }
    .corner-tr { top: 10px; right: 10px; border-top-width: 1px; border-right-width: 1px; }
    .corner-bl { bottom: 10px; left: 10px; border-bottom-width: 1px; border-left-width: 1px; }
    .corner-br { bottom: 10px; right: 10px; border-bottom-width: 1px; border-right-width: 1px; }

    /* Buttons */
    .btn-gold-cta {
      display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 8px;
      background: linear-gradient(to bottom, #faf0d7, #e2cb97); color: #1a1306;
      border: 1px solid #f5e3b5; font-size: 12px; font-weight: 700;
      box-shadow: inset 0 1px 0 #ffffff, 0 6px 16px -4px rgba(0,0,0,0.45);
    }
    .btn-outline-cta {
      display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 12px;
      border: 1px solid var(--border-strong); background: var(--bg-ink-well);
      color: var(--ink-primary); font-size: 12px; font-weight: 600;
    }
    .btn-outline-cta:hover { border-color: var(--accent-ochre); }
    .btn-dark-pill {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 600;
      border: 1px solid var(--border-hairline); background: var(--bg-ink-well);
      color: var(--ink-secondary); white-space: nowrap;
    }
    .btn-dark-pill:hover { border-color: var(--accent-ochre); color: var(--ink-primary); }

    /* Meta Sets Medallions */
    .meta-section { width: 100%; display: flex; flex-direction: column; gap: 28px; margin-top: 48px; }
    .meta-grid { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 24px; }
    .meta-medallion {
      position: relative; width: 160px; height: 160px; border-radius: 999px;
      border: 1px solid rgba(156,126,59,0.8);
      background: radial-gradient(circle at 50% 40%, rgba(66,54,30,0.94) 0%, rgba(23,19,10,0.98) 76%);
      box-shadow: inset 0 1px 0 rgba(243,230,196,0.18), 0 18px 36px -10px rgba(0,0,0,0.75);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 16px; text-align: center; transition: transform 0.25s, border-color 0.25s;
    }
    @media (min-width: 640px) { .meta-medallion { width: 192px; height: 192px; padding: 20px; } }
    .meta-medallion:hover { transform: translateY(-4px); border-color: var(--accent-ochre); }
    .medallion-ring {
      position: absolute; inset: 9px; border-radius: 999px; border: 1px dashed var(--border-hairline);
      pointer-events: none; transition: transform 0.5s, border-color 0.3s;
    }
    .meta-medallion:hover .medallion-ring { transform: rotate(45deg); border-color: rgba(200,157,60,0.8); }
    .diamond-tick { position: absolute; width: 6px; height: 6px; background: rgba(200,157,60,0.8); transform: rotate(45deg); pointer-events: none; }
    .diamond-tick.t { top: 6px; left: 50%; margin-left: -3px; }
    .diamond-tick.b { bottom: 6px; left: 50%; margin-left: -3px; }
    .diamond-tick.l { left: 6px; top: 50%; margin-top: -3px; }
    .diamond-tick.r { right: 6px; top: 50%; margin-top: -3px; }
    .meta-expanded-row { width: 100%; display: flex; flex-direction: column; align-items: center; }
    @media (min-width: 640px) { .meta-expanded-row { flex-direction: row; align-items: stretch; } }
    .meta-medallion.attached {
      z-index: 20; flex-shrink: 0; margin-bottom: -40px; align-self: center;
      border-width: 2px; border-color: rgba(200,157,60,0.85);
      background: radial-gradient(circle at 50% 40%, rgba(54,44,24,0.98) 0%, rgba(19,15,8,1) 78%);
    }
    @media (min-width: 640px) { .meta-medallion.attached { margin-bottom: 0; margin-right: -48px; } }
    .meta-card-attached {
      position: relative; z-index: 10; flex: 1; width: 100%; border-radius: 16px;
      border: 1px solid rgba(156,126,59,0.75); background: var(--bg-paper);
      backdrop-filter: blur(12px); box-shadow: var(--paper-shadow);
      padding: 52px 16px 20px; display: flex; flex-direction: column; gap: 14px;
    }
    @media (min-width: 640px) { .meta-card-attached { padding: 24px 24px 24px 64px; } }
    .meta-pieces-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    @media (min-width: 640px) { .meta-pieces-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; } }
    .meta-piece-btn {
      text-align: left; border-radius: 12px; border: 1px solid var(--border-hairline);
      background: rgba(35,28,15,0.85); padding: 10px;
      display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
    }
    .meta-piece-btn.span2 { grid-column: span 2 / span 2; }
    @media (min-width: 640px) { .meta-piece-btn.span2 { grid-column: span 1 / span 1; } }
    .meta-piece-btn.owned { border-color: rgba(87,181,124,0.8); background: var(--accent-pine-soft); }

    /* Shared Workspace / FilterBar / Cards */
    .page-stack { display: flex; flex-direction: column; gap: 22px; }
    .top-crumb-bar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      border-radius: 16px; border: 1px solid var(--border-hairline); background: var(--bg-paper);
      padding: 14px 20px; box-shadow: var(--paper-shadow);
    }
    .rank-banner {
      position: relative; border-radius: 16px; border: 1px solid var(--border-hairline);
      background: var(--bg-counter); color: var(--ink-on-dark); overflow: hidden;
      box-shadow: var(--paper-shadow); display: grid; grid-template-columns: 1fr;
    }
    @media (min-width: 768px) { .rank-banner { grid-template-columns: 8fr 4fr; } }
    .rank-banner-body { padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
    @media (min-width: 640px) { .rank-banner-body { padding: 24px; } }
    .rank-banner-media { position: relative; min-height: 160px; }
    .rank-banner-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .rank-banner-fade {
      position: absolute; inset: 0;
      background: linear-gradient(to top, var(--bg-counter), transparent);
    }
    @media (min-width: 768px) {
      .rank-banner-fade { background: linear-gradient(to right, var(--bg-counter), transparent); }
    }

    .filter-bar {
      border-radius: 16px; border: 1px solid var(--border-hairline);
      background: var(--bg-paper); padding: 14px 16px; box-shadow: var(--paper-shadow);
      display: flex; flex-direction: column; gap: 12px;
    }
    .filter-row-1 { display: flex; flex-direction: column; gap: 10px; }
    @media (min-width: 1024px) { .filter-row-1 { flex-direction: row; } }
    .search-input {
      width: 100%; height: 40px; padding: 8px 14px; border-radius: 12px;
      border: 1px solid var(--border-hairline); background: var(--bg-ink-well);
      font-size: 14px; color: var(--ink-primary);
    }
    .status-tabs {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
      border-radius: 12px; border: 1px solid var(--border-hairline); background: var(--bg-ink-well); padding: 4px; flex-shrink: 0;
    }
    @media (min-width: 640px) { .status-tabs { display: flex; } }
    .status-tab {
      padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 600;
      color: var(--ink-secondary); text-align: center; white-space: nowrap;
    }
    .status-tab.active { background: var(--accent-ochre); color: #14110a; font-weight: 700; }

    .filter-row-2 {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 8px; padding-top: 8px; border-top: 1px solid rgba(107,86,40,0.45); font-size: 12px;
    }
    .filter-select {
      height: 34px; padding: 4px 10px; border-radius: 8px; border: 1px solid var(--border-hairline);
      background: var(--bg-ink-well); font-size: 12px; font-weight: 600; color: var(--ink-primary);
    }

    .rank-workspace { display: grid; grid-template-columns: 1fr; gap: 24px; align-items: start; }
    @media (min-width: 1024px) { .rank-workspace { grid-template-columns: 8fr 4fr; } }
    .cards-col { display: flex; flex-direction: column; gap: 12px; }
    .aside-col { display: none; }
    @media (min-width: 1024px) { .aside-col { display: block; } }

    .armor-card {
      border-radius: 16px; border: 1px solid var(--border-hairline);
      background: var(--bg-paper); box-shadow: var(--paper-shadow); overflow: hidden;
    }
    .armor-card.selected { border-color: var(--accent-ochre); }
    .armor-card.done { border-color: rgba(87,181,124,0.7); }
    .armor-card-head { display: flex; align-items: stretch; justify-content: space-between; }
    .armor-art-flush {
      width: 68px; min-height: 76px; padding: 8px; flex-shrink: 0;
      border-right: 1px solid var(--border-hairline);
      background: radial-gradient(circle at 50% 38%, rgba(182,138,58,0.28), rgba(44,34,18,0.9));
      display: flex; align-items: center; justify-content: center;
    }
    @media (min-width: 640px) { .armor-art-flush { width: 96px; min-height: 88px; padding: 12px; } }
    .armor-art-flush img { width: 100%; height: 100%; object-fit: contain; }
    .armor-head-body {
      flex: 1; min-width: 0; padding: 12px 14px;
      display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
    }
    @media (min-width: 640px) { .armor-head-body { padding: 14px 16px; align-items: center; } }
    .armor-card-body { border-top: 1px solid var(--border-hairline); background: rgba(50,41,23,0.6); padding: 16px; display: flex; flex-direction: column; gap: 14px; }
    .rank-subpanel { border-radius: 12px; border: 1px solid var(--border-hairline); background: var(--bg-paper); padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .pieces-grid-5 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    @media (min-width: 640px) { .pieces-grid-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
    .piece-toggle {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 10px; border-radius: 8px; border: 1px solid var(--border-hairline);
      background: linear-gradient(to bottom, #332917, #241d10); color: var(--ink-secondary);
      font-size: 12px; font-weight: 600;
    }
    .piece-toggle.checked { background: var(--accent-pine-soft); border-color: var(--accent-pine); color: var(--ink-primary); }
    .skills-grid-2 { display: grid; grid-template-columns: 1fr; gap: 8px; }
    @media (min-width: 640px) { .skills-grid-2 { grid-template-columns: repeat(2, 1fr); } }
    .skill-tile { text-align: left; padding: 8px; border-radius: 8px; border: 1px solid var(--border-hairline); background: var(--bg-paper-elevated); font-size: 12px; }
    .skill-tile.active { background: rgba(87,181,124,0.12); border-color: rgba(87,181,124,0.4); }
    .mats-grid-2 { display: grid; grid-template-columns: 1fr; gap: 8px; }
    @media (min-width: 640px) { .mats-grid-2 { grid-template-columns: repeat(2, 1fr); } }
    .mat-card { padding: 8px; border-radius: 8px; border: 1px solid var(--border-hairline); background: var(--bg-paper-elevated); font-size: 12px; }

    /* Aside */
    .detail-aside {
      position: sticky; top: 96px; border-radius: 16px; border: 1px solid var(--border-hairline);
      background: var(--bg-paper); padding: 20px; box-shadow: var(--paper-shadow);
      display: flex; flex-direction: column; gap: 18px;
    }
    .res-grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; text-align: center; }
    .res-box { padding: 8px 4px; border-radius: 8px; background: var(--bg-paper-elevated); border: 1px solid var(--border-hairline); display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 12px; font-weight: 700; }

    /* Builder */
    .builder-grid-2 { display: grid; grid-template-columns: 1fr; gap: 20px; align-items: start; }
    @media (min-width: 1024px) { .builder-grid-2 { grid-template-columns: 7fr 5fr; } }
    .builder-slots-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
    @media (min-width: 640px) { .builder-slots-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .builder-slot-card {
      border-radius: 16px; border: 1px solid var(--border-hairline); background: var(--bg-paper);
      padding: 14px; display: flex; flex-direction: column; gap: 10px; box-shadow: var(--paper-shadow);
    }
    .jewel-pill {
      display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 999px;
      border: 1px solid var(--border-strong); background: var(--bg-ink-well); font-size: 11px; font-weight: 600;
    }
    .jewel-pill.filled { border-color: var(--accent-ochre); background: var(--accent-ochre-soft); color: var(--ink-primary); }

    /* Modals */
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center;
      padding: 12px; background: rgba(0,0,0,0.72); backdrop-filter: blur(4px);
    }
    .modal-shell {
      width: 100%; max-width: 56rem; max-height: 90vh; display: flex; flex-direction: column;
      border-radius: 16px; border: 1px solid var(--border-strong); background: var(--bg-paper);
      color: var(--ink-primary); box-shadow: var(--modal-shadow); overflow: hidden;
    }
    .modal-head {
      padding: 16px 20px; border-bottom: 1px solid var(--border-hairline);
      background: var(--bg-counter); color: var(--ink-on-dark);
      display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-shrink: 0;
    }
    .modal-body { padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; }
    .modal-grid-2 { display: grid; grid-template-columns: 1fr; gap: 12px; }
    @media (min-width: 768px) { .modal-grid-2 { grid-template-columns: repeat(2, 1fr); } }
    .modal-grid-3 { display: grid; grid-template-columns: 1fr; gap: 8px; }
    @media (min-width: 640px) { .modal-grid-3 { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .modal-grid-3 { grid-template-columns: repeat(3, 1fr); } }

    .check-box {
      width: 16px; height: 16px; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;
      border: 1px solid var(--border-strong); font-size: 11px; font-weight: 800; flex-shrink: 0;
    }
    .check-box.on { background: var(--accent-pine); border-color: var(--accent-pine-strong); color: #091a0f; }
  </style>
</head>
<body>
  <div class="bg-parallax" aria-hidden="true">
    <img id="bg-parallax-img" alt="" />
    <div class="bg-parallax-veil"></div>
  </div>

  <div class="app-shell">
    <header id="site-header" class="site-header"></header>
    <main id="app-main" class="page-main"></main>
    <footer class="site-footer">
      The Forbidden Canteen · Monster Hunter Wilds — Forum, Chat &amp; Registro Armature (Copia Offline Sincronizzata)
    </footer>
  </div>

  <div id="modal-root"></div>

  <script>
    window.__MHW_DATA__ = ${safeJson(payload)};
  </script>
  <script>
    (function () {
      var D = window.__MHW_DATA__;
      var STORAGE_KEY = "mhwilds-offline-html-v2";
      var BUILDER_KEY = "mhwilds-offline-builder-v1";
      var PIECE_LABELS = ["Testa", "Busto", "Braccia", "Vita", "Gambe"];
      var PIECE_INDEX = { Testa: 0, Busto: 1, Braccia: 2, Vita: 3, Gambe: 4 };
      var BUILDER_GRID_ORDER = ["weapon", 2, 0, 3, 1, 4];

      function asset(path) {
        return (D.assets && D.assets[path]) || path;
      }

      function matIcon(name) {
        if (!D.materialIconIndex || !D.materialIconPalette) return "";
        var idx = D.materialIconIndex[name];
        return idx !== undefined ? (D.materialIconPalette[idx] || "") : "";
      }

      function esc(v) {
        return String(v == null ? "" : v)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function loadSyncState() {
        var fallback = {
          progress: Object.assign({}, D.initialProgress || {}),
          weaponProgress: Object.assign({}, D.initialWeaponProgress || {})
        };
        try {
          var raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object" && parsed.exportedAt === D.exportedAt) {
              return {
                progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : fallback.progress,
                weaponProgress: parsed.weaponProgress && typeof parsed.weaponProgress === "object" ? parsed.weaponProgress : fallback.weaponProgress
              };
            }
          }
        } catch (e) {}
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            exportedAt: D.exportedAt,
            progress: fallback.progress,
            weaponProgress: fallback.weaponProgress
          }));
        } catch (e2) {}
        return fallback;
      }

      function loadBuilderState() {
        var empty = {
          activeBuild: { name: "Nuovo Set Cacciatore", weapon: null, pieces: {} },
          savedBuilds: []
        };
        try {
          var raw = localStorage.getItem(BUILDER_KEY);
          if (raw) {
            var p = JSON.parse(raw);
            if (p && typeof p === "object") {
              return {
                activeBuild: p.activeBuild && typeof p.activeBuild === "object" ? p.activeBuild : empty.activeBuild,
                savedBuilds: Array.isArray(p.savedBuilds) ? p.savedBuilds : []
              };
            }
          }
        } catch (e) {}
        return empty;
      }

      function pageFromHash() {
        var h = (window.location.hash || "").toLowerCase();
        if (h === "#collezione-armature") return "collection";
        if (h === "#vedi-collezione") return "armors";
        if (h === "#basso-grado") return "rank-L";
        if (h === "#alto-grado") return "rank-H";
        if (h === "#collezione-armi") return "weapons";
        if (h === "#crea-set") return "set-builder";
        if (h === "#forum") return "forum";
        return "landing";
      }

      var initialSync = loadSyncState();
      var initialBuilder = loadBuilderState();
      var startPage = pageFromHash();

      var state = {
        page: startPage,
        progress: initialSync.progress,
        weaponProgress: initialSync.weaponProgress,
        search: "",
        completion: "all",
        armorRankFilter: startPage === "rank-L" ? "L" : startPage === "rank-H" ? "H" : "ALL",
        expandedRanks: { L: startPage === "rank-L", H: startPage === "rank-H" },
        starTier: "ALL",
        weaponFilter: null,
        elementFilter: null,
        showMaterials: false,
        expandedIds: { "L-1": true, "H-19": true, "H-52": true },
        selectedArmorId: 1,
        expandedMetaIds: {},
        weaponSearch: "",
        weaponCompletion: "all",
        weaponCategory: "ALL",
        weaponRarity: "ALL",
        weaponElement: null,
        expandedWeaponCats: { great_sword: true },
        expandedWeaponTrees: {},
        activeBuild: initialBuilder.activeBuild,
        savedBuilds: initialBuilder.savedBuilds,
        pickerSearch: "",
        pickerClassFilter: "ALL",
        pickerRankFilter: "H",
        kinsectAttack: "ALL",
        kinsectDust: "ALL",
        expandedKinsectSlug: null,
        modal: null,
        skillsSearch: "",
        weaponsTab: "weapons"
      };

      function saveProgress() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            exportedAt: D.exportedAt,
            progress: state.progress,
            weaponProgress: state.weaponProgress
          }));
        } catch (e) {}
      }

      function saveBuilder() {
        try {
          localStorage.setItem(BUILDER_KEY, JSON.stringify({
            activeBuild: state.activeBuild,
            savedBuilds: state.savedBuilds
          }));
        } catch (e) {}
      }

      function keyOf(id, rank, slot) {
        return id + "-" + rank + "-" + slot;
      }

      function wKeyOf(treeId, stageIndex) {
        return "w-" + treeId + "-" + stageIndex;
      }

      function getSetComp(armor) {
        var done = 0, total = 0;
        armor.ranks.forEach(function (r) {
          armor.availablePieces.forEach(function (s) {
            total++;
            if (state.progress[keyOf(armor.id, r, s)]) done++;
          });
        });
        return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
      }

      function isRankDone(armor, rank) {
        if (armor.ranks.indexOf(rank) === -1) return false;
        return armor.availablePieces.every(function (s) { return !!state.progress[keyOf(armor.id, rank, s)]; });
      }

      function isSetDone(armor) {
        return armor.ranks.every(function (r) { return isRankDone(armor, r); });
      }

      function getRankComp(rank) {
        var donePieces = 0, totalPieces = 0, doneSets = 0, totalSets = 0;
        D.armors.forEach(function (a) {
          if (a.ranks.indexOf(rank) === -1) return;
          totalSets++;
          var rd = true;
          a.availablePieces.forEach(function (s) {
            totalPieces++;
            if (state.progress[keyOf(a.id, rank, s)]) donePieces++;
            else rd = false;
          });
          if (rd) doneSets++;
        });
        return {
          donePieces: donePieces, totalPieces: totalPieces, doneSets: doneSets, totalSets: totalSets,
          pct: totalPieces ? Math.round((donePieces / totalPieces) * 100) : 0
        };
      }

      function getGlobalComp() {
        var donePieces = 0, totalPieces = 0, doneSets = 0;
        D.armors.forEach(function (a) {
          var s = getSetComp(a);
          donePieces += s.done; totalPieces += s.total;
          if (s.total > 0 && s.done === s.total) doneSets++;
        });
        return {
          donePieces: donePieces, totalPieces: totalPieces, doneSets: doneSets, totalSets: D.armors.length,
          pct: totalPieces ? Math.round((donePieces / totalPieces) * 100) : 0
        };
      }

      function getWeaponTreeComp(tree) {
        var done = 0, total = tree.stages.length;
        tree.stages.forEach(function (st) {
          if (state.weaponProgress[wKeyOf(tree.id, st.stageIndex)]) done++;
        });
        return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
      }

      function isWeaponTreeDone(tree) {
        return tree.stages.every(function (st) { return !!state.weaponProgress[wKeyOf(tree.id, st.stageIndex)]; });
      }

      function getGlobalWeaponComp() {
        var doneStages = 0, totalStages = 0, doneTrees = 0;
        D.weaponTrees.forEach(function (t) {
          var s = getWeaponTreeComp(t);
          doneStages += s.done; totalStages += s.total;
          if (s.total > 0 && s.done === s.total) doneTrees++;
        });
        return {
          doneStages: doneStages, totalStages: totalStages, doneTrees: doneTrees, totalTrees: D.weaponTrees.length,
          pct: totalStages ? Math.round((doneStages / totalStages) * 100) : 0
        };
      }

      function getElementIcon(name) {
        var l = String(name || "").toLowerCase();
        var norm = l.indexOf("fisico") !== -1 ? "raw" : l;
        var found = D.elementTypes.find(function (e) {
          return e.name.toLowerCase() === l || e.shortName.toLowerCase() === l || e.id.toLowerCase() === norm;
        });
        if (found && found.icon) return '<img src="' + found.icon + '" alt="' + esc(name) + '" style="width:14px;height:14px;object-fit:contain;vertical-align:middle;" />';
        return "";
      }

      function getWeaponClass(name) {
        var l = String(name || "").toLowerCase();
        return D.weaponClasses.find(function (w) {
          return w.name.toLowerCase() === l || w.englishName.toLowerCase() === l || w.id.toLowerCase() === l;
        });
      }

      function isInsectGlaiveName(name) {
        var l = String(name || "").trim().toLowerCase();
        return l === "falcione insetto" || l === "insect glaive" || l === "insect_glaive";
      }

      function getKinsectBySlug(slug) {
        if (!slug) return null;
        return (D.kinsects || []).find(function (k) { return k.slug === slug; }) || null;
      }

      function getArmorThumb(armor) {
        if (armor.materialIconType === "bone-white") return asset("/assets/aistudio/09_Bone_White_b4e6627d.webp");
        if (armor.materialIconType === "ore-white") return asset("/assets/aistudio/Ore-White_04db65e2.webp");
        if (armor.monsterIconSlug) return asset("/assets/monsters/" + armor.monsterIconSlug + ".webp");
        return "";
      }

      function getWeaponThumb(tree) {
        if (tree.materialIconType === "bone-white") return asset("/assets/aistudio/09_Bone_White_b4e6627d.webp");
        if (tree.materialIconType === "ore-white") return asset("/assets/aistudio/Ore-White_04db65e2.webp");
        if (tree.monsterIconSlug) return asset("/assets/monsters/" + tree.monsterIconSlug + ".webp");
        var wc = getWeaponClass(tree.weaponClassName);
        return (wc && wc.icon) || "";
      }

      function titleOrnamentHtml(eyebrow) {
        var sprite = asset("/assets/aistudio/7htonsrosc5d1_aa3efb6c.png");
        var divStyle = "background-image:url(&quot;" + sprite + "&quot;);background-size:268.0067% 2396.9697%;background-position:46.1615% 0.0000%;aspect-ratio:597 / 33;";
        return (
          '<div class="title-ornament">' +
            '<div class="eyebrow-row">' +
              '<span class="eyebrow-line-l"></span>' +
              '<span class="eyebrow-node"></span>' +
              '<span class="eyebrow-text">' + esc(eyebrow) + '</span>' +
              '<span class="eyebrow-node"></span>' +
              '<span class="eyebrow-line-r"></span>' +
            '</div>' +
            '<div class="ornamental-divider" style="' + divStyle + '"></div>' +
          '</div>'
        );
      }

      function scoutflyCrestHtml(sizePx) {
        var sprite = asset("/assets/aistudio/7htonsrosc5d1_aa3efb6c.png");
        var st = "width:" + sizePx + "px;height:" + Math.round(sizePx * 239 / 282) + "px;background-image:url(&quot;" + sprite + "&quot;);background-repeat:no-repeat;background-size:567.3759% 330.9623%;background-position:41.4264% 12.8623%;mix-blend-mode:screen;filter:contrast(2.15) brightness(0.84) sepia(0.32) hue-rotate(-6deg);";
        return '<div aria-hidden="true" style="' + st + '"></div>';
      }

      function highRankSvg() {
        return '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="60" cy="56" r="45" stroke="rgba(224,242,254,0.32)" stroke-width="1.2" stroke-dasharray="4 4"/>' +
          '<path d="M60 12L73 27L98 20L89 45L106 54L83 71L89 96L60 85L31 96L37 71L14 54L31 45L22 20L47 27L60 12Z" stroke="#bae6fd" stroke-width="3.2" stroke-linejoin="round" fill="rgba(56,189,248,0.28)"/>' +
          '<path d="M60 26L78 43L71 73L60 82L49 73L42 43L60 26Z" stroke="#e0f2fe" stroke-width="2.4" stroke-linejoin="round" fill="rgba(3,105,161,0.65)"/>' +
          '<path d="M60 34L64.5 51.5L82 56L64.5 60.5L60 78L55.5 60.5L38 56L55.5 51.5L60 34Z" fill="#f0f9ff"/>' +
          '<circle cx="60" cy="56" r="4.2" fill="#fbbf24" stroke="#ffffff" stroke-width="1"/>' +
          '</svg>';
      }

      function reticleSvgHtml() {
        return '<div class="arkveld-glow"></div>' +
          '<svg class="arkveld-reticle" viewBox="0 0 600 600" fill="none">' +
            '<circle cx="300" cy="300" r="258" stroke="var(--border-hairline)" stroke-width="1"/>' +
            '<circle cx="300" cy="300" r="238" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="4 6"/>' +
            '<path d="M300 26V66M300 534V574M26 300H66M534 300H574" stroke="var(--accent-ochre)" stroke-width="1.2" stroke-opacity="0.65"/>' +
          '</svg>';
      }

      function aggregateSkills(armor, rank) {
        var rData = armor.skillsByRank[rank];
        if (!rData) return [];
        var map = {};
        rData.skills.forEach(function (entry) {
          var slot = entry.piece ? PIECE_INDEX[entry.piece] : undefined;
          var checked = slot !== undefined ? !!state.progress[keyOf(armor.id, rank, slot)] : false;
          if (!map[entry.name]) {
            map[entry.name] = {
              name: entry.name, equippedLevel: 0, totalRankLevel: 0,
              equippedPiecesCount: 0, totalPiecesGrantingSkill: 0,
              isExplicitSetSkill: false, isGroupSkill: false
            };
          }
          var it = map[entry.name];
          it.totalRankLevel += entry.level;
          it.totalPiecesGrantingSkill += 1;
          if (entry.isSetSkill) it.isExplicitSetSkill = true;
          if (entry.isGroupSkill) it.isGroupSkill = true;
          if (checked) { it.equippedLevel += entry.level; it.equippedPiecesCount += 1; }
        });
        return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
          if (a.isExplicitSetSkill !== b.isExplicitSetSkill) return a.isExplicitSetSkill ? -1 : 1;
          if (a.isGroupSkill !== b.isGroupSkill) return a.isGroupSkill ? -1 : 1;
          return b.totalRankLevel - a.totalRankLevel;
        });
      }

      function filterArmors(rankScope) {
        var raw = state.search.trim().toLowerCase();
        var q = raw.replace(/^(armatura|set|corazza)\\s+/i, "").trim() || raw;
        return D.armors.filter(function (a) {
          if (a.ranks.indexOf(rankScope) === -1) return false;
          if (state.starTier !== "ALL" && a.tierBadges[rankScope] !== state.starTier) return false;
          if (state.weaponFilter) {
            var cls = (a.recommendedWeapons && a.recommendedWeapons.classes) || [];
            if (!cls.some(function (c) { return c.toLowerCase() === state.weaponFilter.toLowerCase(); })) return false;
          }
          if (state.elementFilter) {
            var rec = (a.recommendedWeapons && a.recommendedWeapons.element) || "";
            var wk = (a.huntingNotes && a.huntingNotes.primaryWeakness) || "";
            var f = state.elementFilter.toLowerCase();
            if (rec.toLowerCase().indexOf(f) === -1 && wk.toLowerCase().indexOf(f) === -1) return false;
          }
          if (state.completion !== "all") {
            var done = isRankDone(a, rankScope);
            if (state.completion === "completed" && !done) return false;
            if (state.completion === "incomplete" && done) return false;
          }
          if (q) {
            var inName = a.name.toLowerCase().indexOf(q) !== -1 || (a.variantSubtitle || "").toLowerCase().indexOf(q) !== -1 || a.ranks.some(function (r) {
              var rd = a.skillsByRank && a.skillsByRank[r];
              if (!rd) return false;
              var pns = Object.values(rd.pieceNames || {}).concat(Object.values(rd.betaPieceNames || {}));
              return pns.some(function (pn) { return pn.toLowerCase().indexOf(q) !== -1; });
            });
            var inWeak = a.huntingNotes && a.huntingNotes.primaryWeakness.toLowerCase().indexOf(q) !== -1;
            var inHit = a.huntingNotes && a.huntingNotes.bestHitzone.toLowerCase().indexOf(q) !== -1;
            var inSkill = a.ranks.some(function (r) {
              var rd = a.skillsByRank && a.skillsByRank[r];
              if (!rd) return false;
              return rd.skills.some(function (s) { return s.name.toLowerCase().indexOf(q) !== -1; }) ||
                (rd.betaSkills && rd.betaSkills.some(function (s) { return s.name.toLowerCase().indexOf(q) !== -1; }));
            });
            if (!inName && !inWeak && !inHit && !inSkill) return false;
          }
          return true;
        });
      }

      function filterWeapons() {
        var q = state.weaponSearch.trim().toLowerCase();
        return D.weaponTrees.filter(function (tree) {
          if (state.weaponCategory !== "ALL" && tree.weaponClassId !== state.weaponCategory) return false;
          if (state.weaponRarity !== "ALL" && !tree.stages.some(function (st) { return String(st.rarity) === state.weaponRarity; })) return false;
          if (state.weaponElement && tree.element.toLowerCase().indexOf(state.weaponElement.toLowerCase()) === -1) return false;
          if (state.weaponCompletion !== "all") {
            var done = isWeaponTreeDone(tree);
            if (state.weaponCompletion === "completed" && !done) return false;
            if (state.weaponCompletion === "incomplete" && done) return false;
          }
          if (q) {
            var toks = q.split(/\\s+/).filter(Boolean);
            var hay = [tree.treeName, tree.weaponClassName, tree.monsterName, tree.element]
              .concat(tree.stages.map(function (st) { return st.name; }))
              .concat(tree.innateSkills.map(function (sk) { return sk.name; }))
              .join(" ").toLowerCase();
            if (!toks.every(function (tok) { return hay.indexOf(tok) !== -1; })) return false;
          }
          return true;
        });
      }

      function togglePiece(id, rank, slot) {
        var k = keyOf(id, rank, slot);
        if (state.progress[k]) delete state.progress[k];
        else state.progress[k] = true;
        saveProgress();
        render();
      }

      function toggleRank(armorId, rank) {
        var armor = D.armors.find(function (a) { return a.id === armorId; });
        if (!armor) return;
        var done = isRankDone(armor, rank);
        armor.availablePieces.forEach(function (s) {
          var k = keyOf(armor.id, rank, s);
          if (done) delete state.progress[k];
          else state.progress[k] = true;
        });
        saveProgress();
        render();
      }

      function toggleFullSet(armorId) {
        var armor = D.armors.find(function (a) { return a.id === armorId; });
        if (!armor) return;
        var done = isSetDone(armor);
        armor.ranks.forEach(function (r) {
          armor.availablePieces.forEach(function (slot) {
            var k = keyOf(armor.id, r, slot);
            if (done) delete state.progress[k];
            else state.progress[k] = true;
          });
        });
        saveProgress();
        render();
      }

      function toggleWeaponStage(treeId, stageIndex) {
        var k = wKeyOf(treeId, stageIndex);
        if (state.weaponProgress[k]) delete state.weaponProgress[k];
        else state.weaponProgress[k] = true;
        saveProgress();
        render();
      }

      function toggleWeaponTree(treeId) {
        var tree = D.weaponTrees.find(function (t) { return t.id === treeId; });
        if (!tree) return;
        var done = isWeaponTreeDone(tree);
        tree.stages.forEach(function (st) {
          var k = wKeyOf(tree.id, st.stageIndex);
          if (done) delete state.weaponProgress[k];
          else state.weaponProgress[k] = true;
        });
        saveProgress();
        render();
      }

      function navigate(page) {
        state.page = page;
        state.starTier = "ALL";
        if (page === "armors") {
          state.armorRankFilter = "ALL";
          state.expandedRanks = { L: false, H: false };
        } else if (page === "rank-L") {
          state.armorRankFilter = "L";
          state.expandedRanks = { L: true, H: false };
        } else if (page === "rank-H") {
          state.armorRankFilter = "H";
          state.expandedRanks = { L: false, H: true };
        }
        var h =
          page === "collection" ? "#collezione-armature"
          : page === "armors" ? "#vedi-collezione"
          : page === "rank-L" ? "#basso-grado"
          : page === "rank-H" ? "#alto-grado"
          : page === "weapons" ? "#collezione-armi"
          : page === "set-builder" ? "#crea-set"
          : page === "forum" ? "#forum"
          : "#panoramica";
        if (window.location.hash !== h) {
          try { window.history.pushState(null, "", h); } catch (e) {}
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      }

      function renderHeader() {
        var gs = getGlobalComp();
        var ws = getGlobalWeaponComp();
        var emblemSrc = asset("/assets/wilds_emblem_transparent.webp");
        var isArmoryActive =
          state.page === "collection" || state.page === "armors" ||
          state.page === "rank-L" || state.page === "rank-H" ||
          state.page === "weapons" || state.page === "set-builder";

        var navItems = [
          { id: "landing", label: "Panoramica" },
          { id: "forum", label: "Forum & Chat" },
          { id: "collection", label: "Cassa Oggetti" }
        ];

        var activeStats = state.page === "weapons"
          ? { label: "Armi forgiate", done: ws.doneStages, total: ws.totalStages, pct: ws.pct }
          : { label: "Pezzi armatura", done: gs.donePieces, total: gs.totalPieces, pct: gs.pct };

        document.getElementById("site-header").innerHTML =
          '<div class="nav-inner">' +
            '<button type="button" class="brand-btn" data-nav="landing">' +
              '<div class="wilds-emblem sm"><img src="' + emblemSrc + '" alt="MHWilds" /></div>' +
              '<div style="min-width:0">' +
                '<div class="brand-title font-editorial">The Forbidden Canteen</div>' +
                '<div class="brand-sub">Monster Hunter Wilds · Gilda</div>' +
              '</div>' +
            '</button>' +
            '<nav class="nav-tabs" aria-label="Navigazione principale">' +
              navItems.map(function (it) {
                var act = it.id === "collection" ? isArmoryActive : state.page === it.id;
                return '<button type="button" class="nav-tab ' + (act ? "active" : "") + '" data-nav="' + it.id + '">' + esc(it.label) + '</button>';
              }).join("") +
            '</nav>' +
            '<div class="nav-right">' +
              (isArmoryActive
                ? '<div class="nav-stats-pill">' +
                    '<span style="color:var(--ink-muted)">' + esc(activeStats.label) + ':</span>' +
                    '<strong class="tabular-nums">' + activeStats.done + '/' + activeStats.total + '</strong>' +
                    '<span class="font-mono tabular-nums" style="font-weight:700;color:var(--accent-pine-strong)">' + activeStats.pct + '%</span>' +
                  '</div>'
                : '') +
              '<button type="button" class="btn-nav-opt" data-open-modal="settings">⚙ Opzioni</button>' +
            '</div>' +
          '</div>';
      }

      function renderLanding() {
        var arkveldSrc = asset("/assets/aistudio/MHWilds-Arkveld_Render_001_33437e89.webp");
        var emblemSrc = asset("/assets/wilds_emblem_transparent.webp");
        var feastSrc = asset("/assets/aistudio/monster-hunter-wilds-title-update-1-dinner-table-waypoint_69af87d0.webp");
        var avisSrc = asset("/assets/aistudio/is-there-an-image-of-this-tattoo-like-a-png-that-i-can-show-v0-xp3zlmtiu1xf1_4082c872.webp");

        return (
          '<div style="padding-bottom:40px">' +
            '<section class="hero-section">' +
              titleOrnamentHtml("Monster Hunter Wilds · Terre Proibite") +
              '<div class="fit-title-wrap"><h1 class="hero-title font-tall-display font-tall-display-condensed" data-fit-title="clamp(3.2rem, 15.5vw, 16rem)" style="font-size:clamp(3.2rem, 15.5vw, 16rem)">The Forbidden Canteen</h1></div>' +
              '<div class="arkveld-stage">' +
                reticleSvgHtml() +
                '<img class="arkveld-img" src="' + arkveldSrc + '" alt="Arkveld — Spettro Bianco delle Terre Proibite" />' +
              '</div>' +
              '<div class="landing-actions-deck">' +
                '<button type="button" class="cartiglio-btn" data-nav="forum">' +
                  '<div style="width:48px;height:48px;border-radius:12px;border:1px solid rgba(69,63,50,0.5);background:#453F32;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#DDDC4A;font-size:20px">💬</div>' +
                  '<div style="min-width:0;flex:1">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                      '<span class="font-editorial" style="font-size:19px;font-weight:700;text-transform:uppercase;color:#453F32;line-height:1">Forum &amp; Chat</span>' +
                      '<span style="color:#453F32;font-weight:700">→</span>' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;margin:6px 0">' +
                      '<span style="width:6px;height:6px;transform:rotate(45deg);border:1px solid rgba(69,63,50,0.7);background:#DDDC4A"></span>' +
                      '<span style="height:1px;flex:1;background:rgba(69,63,50,0.4)"></span>' +
                      '<span class="font-mono" style="font-size:9.5px;text-transform:uppercase;letter-spacing:0.16em;color:#453F32;font-weight:700">Taverna · Live</span>' +
                      '<span style="height:1px;flex:1;background:rgba(69,63,50,0.4)"></span>' +
                      '<span style="width:6px;height:6px;transform:rotate(45deg);border:1px solid rgba(69,63,50,0.7);background:#DDDC4A"></span>' +
                    '</div>' +
                    '<div style="font-size:12px;font-weight:500;color:rgba(69,63,50,0.9);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Bacheca pubblica e chat private 1-a-1</div>' +
                  '</div>' +
                '</button>' +
                '<button type="button" class="darkbox-btn" data-nav="collection">' +
                  '<div class="avis-badge"><img src="' + avisSrc + '" alt="Avis" /></div>' +
                  '<div style="min-width:0;flex:1">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                      '<span class="font-editorial" style="font-size:19px;font-weight:700;text-transform:uppercase;color:#FCF5DE;line-height:1">Cassa Oggetti</span>' +
                      '<span style="color:#DDDC4A;font-weight:700">→</span>' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">' +
                      '<span class="font-mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.18em;color:#DDDC4A;font-weight:600">Registro &amp; Officina</span>' +
                      '<span style="height:1px;flex:1;background:rgba(143,135,116,0.4)"></span>' +
                    '</div>' +
                    '<div style="font-size:12px;color:rgba(252,245,222,0.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Armature, 14 categorie armi, Crea Set &amp; Meta</div>' +
                  '</div>' +
                '</button>' +
              '</div>' +
              '<div class="hero-textbox">' +
                '<span class="corner-tl"></span><span class="corner-tr"></span><span class="corner-bl"></span><span class="corner-br"></span>' +
                '<div class="textbox-rank-split">' +
                  '<div class="textbox-rank-left">' +
                    '<div style="display:flex;align-items:flex-start;gap:16px">' +
                      '<div class="wilds-emblem md"><img src="' + emblemSrc + '" alt="MHWilds" /></div>' +
                      '<div style="flex:1;min-width:0">' +
                        '<h2 class="font-editorial" style="margin:0 0 8px;font-size:22px;font-weight:700;text-transform:uppercase;color:var(--ink-primary);line-height:1.25">La taverna e l&#39;archivio della Gilda nelle Terre Proibite</h2>' +
                        '<p style="margin:0;font-size:14.5px;color:var(--ink-secondary);line-height:1.6">Confrontati con altri cacciatori nel forum e nelle chat private 1-a-1, consulta il catalogo di armature e armi oppure componi la tua prossima build nell&#39;officina.</p>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                  '<div class="textbox-rank-right">' +
                    '<img src="' + feastSrc + '" alt="Banchetto della Taverna della Gilda nelle Terre Proibite" />' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</section>' +
          '</div>'
        );
      }

      function renderCollection() {
        var gs = getGlobalComp();
        var ws = getGlobalWeaponComp();
        var hopeSrc = asset("/assets/aistudio/newhope_2b3ad7ec.webp");
        var avisSrc = asset("/assets/aistudio/is-there-an-image-of-this-tattoo-like-a-png-that-i-can-show-v0-xp3zlmtiu1xf1_4082c872.webp");

        var metaHtml = D.metaSets.map(function (build) {
          var weapon = getWeaponClass(build.weaponName);
          var ownedCount = build.pieces.filter(function (p) { return !!state.progress[keyOf(p.armorId, p.rank, p.slot)]; }).length;
          var expanded = !!state.expandedMetaIds[build.id];
          var wIconHtml = weapon && weapon.icon
            ? '<img src="' + weapon.icon + '" alt="' + esc(build.weaponName) + '" class="weapon-ink-icon" style="width:48px;height:48px;object-fit:contain;position:relative;z-index:2" />'
            : '';

          if (!expanded) {
            return (
              '<button type="button" class="meta-medallion" data-toggle-meta="' + esc(build.id) + '" aria-expanded="false">' +
                '<span class="medallion-ring"></span>' +
                '<span class="diamond-tick t"></span><span class="diamond-tick b"></span><span class="diamond-tick l"></span><span class="diamond-tick r"></span>' +
                wIconHtml +
                '<span class="font-editorial" style="position:relative;z-index:2;margin-top:6px;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-primary)">' + esc(build.title) + '</span>' +
                '<span style="position:relative;z-index:2;width:56px;height:1px;background:rgba(156,126,59,0.7);margin:4px 0"></span>' +
                '<span class="font-mono" style="position:relative;z-index:2;font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:var(--ink-muted)">Vedi set <strong style="color:var(--accent-ochre)">' + ownedCount + '/5</strong></span>' +
              '</button>'
            );
          }

          var piecesHtml = build.pieces.map(function (p, idx) {
            var owned = !!state.progress[keyOf(p.armorId, p.rank, p.slot)];
            var slotMeta = D.slotIcons[p.slot];
            var mIcon = asset("/assets/monsters/" + p.monsterIconSlug + ".webp");
            return (
              '<button type="button" class="meta-piece-btn ' + (idx === 4 ? "span2 " : "") + (owned ? "owned" : "") + '" data-piece="' + p.armorId + ':' + p.rank + ':' + p.slot + '">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px">' +
                  '<span class="font-mono" style="display:inline-flex;align-items:center;gap:5px;font-size:10px;color:var(--ink-muted);text-transform:uppercase">' +
                    (slotMeta ? '<img src="' + slotMeta.src + '" alt="" style="width:14px;height:14px;object-fit:contain" />' : '') +
                    esc(p.slotLabel) +
                  '</span>' +
                  '<span class="check-box ' + (owned ? "on" : "") + '">' + (owned ? "✓" : "") + '</span>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:8px;min-width:0">' +
                  '<img src="' + mIcon + '" alt="" style="width:28px;height:28px;object-fit:contain;flex-shrink:0" />' +
                  '<span style="font-size:12px;font-weight:700;color:var(--ink-primary);line-height:1.2">' + esc(p.armorName) + ' <span class="font-mono" style="font-size:10px;color:var(--accent-ochre)">' + esc(p.variantBadge) + '</span></span>' +
                '</div>' +
                '<div style="padding-top:6px;border-top:1px solid rgba(107,86,40,0.5);font-size:10px;color:var(--ink-secondary)">' + esc(p.highlightSkill) + '</div>' +
              '</button>'
            );
          }).join("");

          return (
            '<div class="meta-expanded-row">' +
              '<button type="button" class="meta-medallion attached" data-toggle-meta="' + esc(build.id) + '" aria-expanded="true">' +
                '<span class="medallion-ring"></span>' +
                '<span class="diamond-tick t"></span><span class="diamond-tick b"></span><span class="diamond-tick l"></span><span class="diamond-tick r"></span>' +
                wIconHtml +
                '<span class="font-editorial" style="position:relative;z-index:2;margin-top:6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--ink-primary)">' + esc(build.weaponName) + '</span>' +
                '<span class="font-mono" style="position:relative;z-index:2;margin-top:2px;font-size:9.5px;text-transform:uppercase;color:var(--ink-muted)">▲ Comprimi</span>' +
              '</button>' +
              '<div class="meta-card-attached">' +
                '<span class="corner-tl"></span><span class="corner-tr"></span><span class="corner-bl"></span><span class="corner-br"></span>' +
                '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;padding-bottom:12px;border-bottom:1px solid rgba(107,86,40,0.85)">' +
                  '<div>' +
                    '<div style="font-size:10.5px;font-weight:600;text-transform:uppercase;letter-spacing:0.2em;color:var(--accent-ochre)">' + esc(build.buildType) + ' · Alto Grado · ' + esc(build.weaponTag) + '</div>' +
                    '<h3 class="font-editorial" style="margin:4px 0 0;font-size:19px;font-weight:700;text-transform:uppercase;color:var(--ink-primary)">' + esc(build.title) + '</h3>' +
                  '</div>' +
                  '<div style="display:flex;align-items:center;gap:12px">' +
                    '<span class="font-mono tabular-nums" style="font-size:12px;font-weight:600;color:' + (ownedCount === 5 ? "var(--accent-pine-strong)" : "var(--ink-secondary)") + '">' + ownedCount + '/5 pezzi</span>' +
                    '<button type="button" data-jump-weapon="' + esc(build.weaponName) + '" style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.14em;color:var(--ink-primary)">Armature →</button>' +
                    '<button type="button" data-toggle-meta="' + esc(build.id) + '" style="padding:4px 8px;border:1px solid var(--border-hairline);border-radius:6px;font-size:10px;font-weight:600;color:var(--ink-muted)">Chiudi</button>' +
                  '</div>' +
                '</div>' +
                '<p style="margin:0;font-size:13px;color:var(--ink-secondary);line-height:1.5">' + esc(build.summary) + '</p>' +
                '<div class="meta-pieces-grid">' + piecesHtml + '</div>' +
                '<div style="padding-top:10px;border-top:1px solid rgba(107,86,40,0.65);font-size:11px;color:var(--ink-secondary);display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
                  '<strong style="text-transform:uppercase;letter-spacing:0.14em;color:var(--ink-primary)">Sinergie:</strong> ' +
                  build.activatedBonuses.map(esc).join(' <span style="color:var(--accent-ochre)">◆</span> ') +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join("");

        return (
          '<div style="padding-bottom:40px">' +
            '<section class="hero-section">' +
              titleOrnamentHtml("Cassa Oggetti · Officina della Gilda") +
              '<div class="fit-title-wrap"><h1 class="hero-title font-tall-display font-tall-display-condensed" data-fit-title="clamp(3.8rem, 17vw, 17.5rem)" style="font-size:clamp(3.8rem, 17vw, 17.5rem)">Cassa Oggetti</h1></div>' +
              '<div class="arkveld-stage hope">' +
                reticleSvgHtml() +
                '<img class="arkveld-img hope-img" src="' + hopeSrc + '" alt="Due Cacciatori — Cassa Oggetti Monster Hunter Wilds" />' +
              '</div>' +
              '<div class="collection-cards-deck">' +
                '<button type="button" class="coll-action-card" data-nav="armors" style="background:linear-gradient(135deg, rgba(218, 180, 98, 0.94) 0%, rgba(182, 138, 52, 0.96) 100%);border-color:rgba(237, 208, 138, 0.85)">' +
                  '<div class="avis-badge"><img src="' + avisSrc + '" alt="Avis" /></div>' +
                  '<div style="min-width:0;flex:1">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                      '<span class="font-editorial" style="font-size:16px;font-weight:700;text-transform:uppercase;color:#1a1306">Armature</span>' +
                      '<span class="tabular-nums" style="font-size:12px;font-weight:800;color:#1a1306">' + gs.pct + '%</span>' +
                    '</div>' +
                    '<div style="font-size:12px;color:rgba(43,32,10,0.85);margin-top:2px">' + gs.doneSets + '/' + gs.totalSets + ' set · Basso &amp; Alto Grado</div>' +
                  '</div>' +
                '</button>' +
                '<button type="button" class="coll-action-card" data-nav="weapons" style="background:rgba(23,19,10,0.95);border-color:var(--border-strong)">' +
                  '<div style="width:48px;height:48px;border-radius:12px;border:1px solid rgba(200,157,60,0.6);background:var(--bg-ink-well);display:flex;align-items:center;justify-content:center;flex-shrink:0">' +
                    scoutflyCrestHtml(32) +
                  '</div>' +
                  '<div style="min-width:0;flex:1">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                      '<span class="font-editorial" style="font-size:16px;font-weight:700;text-transform:uppercase;color:var(--ink-primary)">Armi</span>' +
                      '<span class="tabular-nums" style="font-size:12px;font-weight:800;color:var(--accent-ochre)">' + ws.pct + '%</span>' +
                    '</div>' +
                    '<div style="font-size:12px;color:var(--ink-muted);margin-top:2px">' + ws.doneTrees + '/' + ws.totalTrees + ' alberi · 14 categorie</div>' +
                  '</div>' +
                '</button>' +
                '<button type="button" class="coll-action-card" data-nav="set-builder" style="background:linear-gradient(135deg, rgba(244, 249, 253, 0.96) 0%, rgba(218, 234, 247, 0.94) 100%);border-color:rgba(197, 220, 237, 0.9)">' +
                  '<div class="hr-badge">' + highRankSvg() + '</div>' +
                  '<div style="min-width:0;flex:1">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                      '<span class="font-editorial" style="font-size:16px;font-weight:700;text-transform:uppercase;color:#0f2235">Crea Set</span>' +
                      '<span style="color:#0f2235;font-weight:700">→</span>' +
                    '</div>' +
                    '<div style="font-size:12px;color:rgba(30,58,87,0.85);margin-top:2px">6 slot equipaggiamento e gioielli</div>' +
                  '</div>' +
                '</button>' +
              '</div>' +
              '<div class="hero-textbox padded">' +
                '<span class="corner-tl"></span><span class="corner-tr"></span><span class="corner-bl"></span><span class="corner-br"></span>' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px">' +
                  '<div style="max-width:42rem;min-width:0">' +
                    '<div class="font-mono" style="font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:var(--accent-ochre);margin-bottom:6px">Spiegazione · Registro Equipaggiamento</div>' +
                    '<h2 class="font-editorial" style="margin:0 0 8px;font-size:20px;font-weight:700;text-transform:uppercase;color:var(--ink-primary)">Traccia set completi, armi e materiali delle Terre Proibite</h2>' +
                    '<p style="margin:0;font-size:13.5px;color:var(--ink-secondary);line-height:1.55">Segna ogni singolo pezzo forgiato in Basso e Alto Grado (α / β / γ), filtra per abilità, arma o elemento e consulta in basso i <strong>Set Salvati</strong> pronti per l&#39;endgame.</p>' +
                  '</div>' +
                  '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
                    '<button type="button" class="btn-outline-cta" data-open-modal="weapons">⚔ Guida Armi &amp; Elementi</button>' +
                    '<button type="button" class="btn-outline-cta" data-open-modal="skills">📖 Dizionario Abilità</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</section>' +
            '<section class="meta-section">' +
              '<div style="text-align:center">' +
                titleOrnamentHtml("Build & Combinazioni Consigliate") +
                '<div class="fit-title-wrap"><h2 class="font-tall-display font-tall-display-condensed" data-fit-title="clamp(3rem, 12vw, 9.5rem)" style="margin:0 0 8px;font-size:clamp(3rem, 12vw, 9.5rem);color:var(--ink-primary)">Set Salvati</h2></div>' +
                '<p style="margin:0 auto;font-size:14px;color:var(--ink-secondary);max-width:36rem">Seleziona un emblema per aprire i 5 pezzi del set e segnarli nel taccuino.</p>' +
              '</div>' +
              '<div class="meta-grid">' + metaHtml + '</div>' +
            '</section>' +
          '</div>'
        );
      }

      function renderArmorCard(armor, rankScope, selected) {
        var cardKey = rankScope + "-" + armor.id;
        var comp = getSetComp(armor);
        var allDone = comp.total > 0 && comp.done === comp.total;
        var isSel = selected && selected.id === armor.id;
        var exp = !!state.expandedIds[cardKey];
        var thumb = getArmorThumb(armor);
        var headerRank = armor.ranks.indexOf(rankScope) !== -1 ? rankScope : armor.ranks[0];
        var tierBadge = armor.tierBadges[headerRank] || "";
        var pieceDef = armor.defense && armor.defense[headerRank];
        var setDef = pieceDef ? pieceDef * armor.availablePieces.length : null;
        var resList = [
          { k: "Fuoco", v: armor.resistances.fire },
          { k: "Acqua", v: armor.resistances.water },
          { k: "Tuono", v: armor.resistances.thunder },
          { k: "Ghiaccio", v: armor.resistances.ice },
          { k: "Drago", v: armor.resistances.dragon }
        ];

        var expandedBody = "";
        if (exp) {
          var rDone = isRankDone(armor, rankScope);
          var rMeta = D.rankMeta[rankScope];
          var rDoneCnt = armor.availablePieces.filter(function (s) { return !!state.progress[keyOf(armor.id, rankScope, s)]; }).length;
          var aggSkills = aggregateSkills(armor, rankScope);
          var rankDef = armor.defense && armor.defense[rankScope];
          var piecesGrid = armor.availablePieces.map(function (s) {
            var chk = !!state.progress[keyOf(armor.id, rankScope, s)];
            var sm = D.slotIcons[s];
            return (
              '<button type="button" class="piece-toggle ' + (chk ? "checked" : "") + '" data-piece="' + armor.id + ':' + rankScope + ':' + s + '">' +
                '<span style="display:flex;align-items:center;gap:6px;min-width:0"><img src="' + sm.src + '" alt="" style="width:16px;height:16px" /><span>' + PIECE_LABELS[s] + '</span></span>' +
                '<span class="check-box ' + (chk ? "on" : "") + '">' + (chk ? "✓" : "") + '</span>' +
              '</button>'
            );
          }).join("");

          var skillsBlock = aggSkills.length === 0 ? "" :
            '<div style="padding-top:8px;border-top:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:8px">' +
              '<div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted)">Abilità del Grado (' + rankScope + ')</div>' +
              '<div class="skills-grid-2">' +
                aggSkills.map(function (sk) {
                  var isSp = sk.isExplicitSetSkill || sk.isGroupSkill;
                  return (
                    '<button type="button" class="skill-tile ' + (sk.equippedLevel > 0 ? "active" : "") + '" data-skill-search="' + esc(sk.name) + '">' +
                      '<div style="display:flex;justify-content:space-between;gap:8px">' +
                        '<span style="font-weight:600;color:var(--ink-primary)">' + (isSp ? "✦ " : "") + esc(sk.name) + '</span>' +
                        '<span class="tabular-nums" style="font-weight:700;font-size:11px;color:var(--ink-secondary)">' +
                          (isSp ? sk.equippedPiecesCount + '/' + sk.totalPiecesGrantingSkill + ' pz' : 'Lv ' + sk.equippedLevel + '/' + sk.totalRankLevel) +
                        '</span>' +
                      '</div>' +
                    '</button>'
                  );
                }).join("") +
              '</div>' +
            '</div>';

          var matsBlock = !state.showMaterials ? "" :
            '<div style="padding-top:8px;border-top:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:8px">' +
              '<div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted)">Materiali richiesti per pezzo</div>' +
              '<div class="mats-grid-2">' +
                armor.availablePieces.map(function (s) {
                  var craft = D.craftMap[keyOf(armor.id, rankScope, s)];
                  return (
                    '<div class="mat-card">' +
                      '<div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:4px"><span>' + esc(craft.pieceName) + '</span><span class="tabular-nums" style="color:var(--accent-ochre)">' + craft.zennyCost.toLocaleString("it-IT") + ' z</span></div>' +
                      craft.materials.map(function (m) {
                        return '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-secondary);margin-top:2px"><span style="display:flex;align-items:center;gap:5px"><img src="' + matIcon(m.name) + '" alt="" style="width:14px;height:14px" />' + esc(m.name) + '</span><span class="tabular-nums" style="font-weight:600">x' + m.quantity + '</span></div>';
                      }).join("") +
                    '</div>'
                  );
                }).join("") +
              '</div>' +
            '</div>';

          expandedBody =
            '<div class="armor-card-body">' +
              '<div class="rank-subpanel">' +
                '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">' +
                  '<div style="display:flex;align-items:center;gap:8px">' +
                    '<span style="padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700;background:' + (rankScope === "L" ? "var(--rank-l-bg)" : "var(--rank-h-bg)") + ';color:' + (rankScope === "L" ? "var(--rank-l-ink)" : "var(--rank-h-ink)") + '">' + esc(rMeta.label) + ' (' + rankScope + ')</span>' +
                    '<span class="tabular-nums" style="font-size:12px;font-weight:600;color:var(--ink-muted)">' + rDoneCnt + '/' + armor.availablePieces.length + ' pezzi · ' + esc(tierBadge) + (rankDef ? ' · Dif. ' + rankDef + '/pz' : '') + '</span>' +
                  '</div>' +
                  '<div style="display:flex;gap:8px">' +
                    '<button type="button" class="btn-dark-pill" data-open-rank-modal="' + armor.id + ':' + rankScope + '">Scheda ' + rankScope + ' &amp; Materiali</button>' +
                    '<button type="button" data-toggle-rank="' + armor.id + ':' + rankScope + '" style="padding:6px 12px;border-radius:8px;font-size:11px;font-weight:700;background:' + (rDone ? "#57b57c" : "#dfb85d") + ';color:#14110a">' + (rDone ? "Rimuovi tutti" : "Completa grado") + '</button>' +
                  '</div>' +
                '</div>' +
                (armor.skillsByRank[rankScope] && armor.skillsByRank[rankScope].summaryNote ? '<p style="margin:0;font-size:12px;color:var(--ink-secondary)">' + esc(armor.skillsByRank[rankScope].summaryNote) + '</p>' : '') +
                '<div class="pieces-grid-5">' + piecesGrid + '</div>' +
                skillsBlock + matsBlock +
              '</div>' +
            '</div>';
        }

        return (
          '<article class="armor-card ' + (allDone ? "done" : isSel ? "selected" : "") + '">' +
            '<div class="armor-card-head">' +
              '<button type="button" class="armor-art-flush" data-select-armor="' + armor.id + '" title="Clic: seleziona scheda">' +
                (thumb ? '<img src="' + thumb + '" alt="' + esc(armor.name) + '" />' : '<span>' + esc(armor.name.slice(0,2).toUpperCase()) + '</span>') +
              '</button>' +
              '<div class="armor-head-body">' +
                '<div style="min-width:0;flex:1">' +
                  '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">' +
                    '<h3 class="font-editorial" data-select-armor="' + armor.id + '" style="margin:0;font-size:17px;font-weight:700;color:var(--ink-primary);cursor:pointer">' + esc(armor.name) + '</h3>' +
                    '<span class="tabular-nums" style="font-size:12px;font-weight:600;color:var(--ink-muted)">' + esc(tierBadge) + (pieceDef ? ' · Dif. ' + pieceDef : '') + '</span>' +
                    (armor.huntingNotes ? '<span style="font-size:12px;color:var(--ink-secondary)">· ' + getElementIcon(armor.huntingNotes.primaryWeakness.split("/")[0].trim()) + ' Deb. ' + esc(armor.huntingNotes.primaryWeakness) + '</span>' : '') +
                  '</div>' +
                  '<div class="tabular-nums" style="margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:11px">' +
                    (pieceDef && setDef ? '<span style="padding:2px 6px;border-radius:4px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);font-weight:700;color:var(--accent-ochre)">Dif. ' + pieceDef + '/pz <span style="font-weight:400;color:var(--ink-muted)">(' + setDef + ' set)</span></span>' : '') +
                    resList.map(function (r) {
                      var col = r.v > 0 ? "var(--accent-pine)" : r.v < 0 ? "var(--accent-vermilion)" : "var(--ink-secondary)";
                      return '<span style="display:inline-flex;align-items:center;gap:3px;font-weight:600;color:' + col + '">' + getElementIcon(r.k) + (r.v > 0 ? "+" + r.v : r.v) + '</span>';
                    }).join("") +
                  '</div>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' +
                  '<button type="button" class="tabular-nums" data-fullset="' + armor.id + '" style="padding:6px 10px;border-radius:8px;font-size:12px;font-weight:700;border:1px solid var(--border-hairline);background:' + (allDone ? "var(--accent-pine)" : "var(--bg-paper-elevated)") + ';color:' + (allDone ? "#fff" : "var(--ink-primary)") + '">' + comp.done + '/' + comp.total + '</button>' +
                  '<button type="button" data-toggle-expand="' + esc(cardKey) + '" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);color:var(--ink-primary);font-size:12px">' + (exp ? "▾" : "▸") + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            expandedBody +
          '</article>'
        );
      }

      function renderRankSection(rankScope, rankArmors, stats, isExpanded, selected) {
        var meta = D.rankMeta[rankScope];
        var avisSrc = asset("/assets/aistudio/is-there-an-image-of-this-tattoo-like-a-png-that-i-can-show-v0-xp3zlmtiu1xf1_4082c872.webp");
        var badgeEl = rankScope === "L"
          ? '<div class="avis-badge" style="width:56px;height:56px"><img src="' + avisSrc + '" alt="" /></div>'
          : '<div class="hr-badge" style="width:56px;height:56px">' + highRankSvg() + '</div>';

        var cardsHtml = !isExpanded ? "" :
          (rankArmors.length === 0
            ? '<div class="armor-card" style="padding:32px;text-align:center"><p class="font-editorial" style="margin:0 0 6px;font-weight:700">Nessuna armatura trovata</p><p style="margin:0 0 12px;font-size:12px;color:var(--ink-muted)">Modifica la ricerca o rimuovi alcuni filtri attivi.</p><button type="button" id="reset-filters-btn" class="btn-dark-pill">Ripristina filtri</button></div>'
            : '<div style="display:flex;flex-direction:column;gap:12px">' +
                rankArmors.map(function (a) { return renderArmorCard(a, rankScope, selected); }).join("") +
              '</div>');

        return (
          '<section style="display:flex;flex-direction:column;gap:12px">' +
            '<div class="rank-banner">' +
              '<span class="corner-tl"></span><span class="corner-tr"></span><span class="corner-bl"></span><span class="corner-br"></span>' +
              '<div class="rank-banner-body">' +
                '<div style="display:flex;align-items:flex-start;gap:16px;cursor:pointer" data-toggle-rank-section="' + rankScope + '">' +
                  badgeEl +
                  '<div style="min-width:0">' +
                    '<div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.12em;color:var(--accent-ochre)">Registro ' + esc(meta.label) + ' · ' + esc(meta.starsLabel) + '</div>' +
                    '<h2 class="font-editorial" style="margin:4px 0 6px;font-size:24px;font-weight:700;color:#fff">' + esc(meta.label) + ': ' + esc(meta.subtitle) + '</h2>' +
                    '<p style="margin:0;font-size:13px;color:var(--ink-on-dark-muted);line-height:1.5">' + esc(meta.description) + '</p>' +
                  '</div>' +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1);font-size:12px">' +
                  '<div class="tabular-nums" style="display:flex;flex-wrap:wrap;gap:12px">' +
                    '<span><strong>Pezzi forgiati:</strong> ' + stats.donePieces + ' / ' + stats.totalPieces + '</span> · ' +
                    '<span><strong>Set completati:</strong> ' + stats.doneSets + ' / ' + stats.totalSets + '</span> · ' +
                    '<strong style="color:#6ee7b7">' + stats.pct + '% completato</strong>' +
                  '</div>' +
                  '<button type="button" data-toggle-rank-section="' + rankScope + '" style="padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;border:1px solid rgba(237,208,138,0.75);background:' + (isExpanded ? "rgba(255,255,255,0.1)" : "linear-gradient(to bottom, #dfb85d, #b58b32)") + ';color:' + (isExpanded ? "var(--accent-ochre)" : "#14110a") + '">' +
                    (isExpanded ? "▲ Comprimi (" + rankArmors.length + " set)" : "▼ Esplora " + rankArmors.length + " set") +
                  '</button>' +
                '</div>' +
              '</div>' +
              '<div class="rank-banner-media"><img src="' + asset(meta.bannerImg) + '" alt="' + esc(meta.label) + '" /><div class="rank-banner-fade"></div></div>' +
            '</div>' +
            cardsHtml +
          '</section>'
        );
      }

      function renderArmorsPage() {
        var gs = getGlobalComp();
        var lowArmors = filterArmors("L");
        var highArmors = filterArmors("H");
        var lowStats = getRankComp("L");
        var highStats = getRankComp("H");
        var combined = state.armorRankFilter === "L" ? lowArmors : state.armorRankFilter === "H" ? highArmors : lowArmors.concat(highArmors.filter(function (h) { return !lowArmors.some(function (l) { return l.id === h.id; }); }));
        var totalInScope = state.armorRankFilter === "ALL" ? D.armors.length : D.armors.filter(function (a) { return a.ranks.indexOf(state.armorRankFilter) !== -1; }).length;
        var hasFilter = Boolean(state.search.trim() || state.completion !== "all" || state.starTier !== "ALL" || state.weaponFilter || state.elementFilter);
        var isLowExp = hasFilter ? lowArmors.length > 0 : state.expandedRanks.L;
        var isHighExp = hasFilter ? highArmors.length > 0 : state.expandedRanks.H;
        var showLow = state.armorRankFilter !== "H" && (!hasFilter || state.armorRankFilter === "L" || lowArmors.length > 0);
        var showHigh = state.armorRankFilter !== "L" && (!hasFilter || state.armorRankFilter === "H" || highArmors.length > 0);
        var tiers = state.armorRankFilter === "ALL" ? D.starTiers : D.starTiers.filter(function (t) { return t.rank === state.armorRankFilter; });

        var selected = combined.find(function (a) { return a.id === state.selectedArmorId; }) ||
          combined[0] || D.armors.find(function (a) { return a.id === state.selectedArmorId; }) || null;

        var asideHtml = "";
        if (selected) {
          var sComp = getSetComp(selected);
          var sThumb = getArmorThumb(selected);
          asideHtml =
            '<aside class="detail-aside">' +
              '<div style="display:flex;align-items:center;gap:14px">' +
                '<div style="width:84px;height:84px;border-radius:12px;border:1px solid var(--border-hairline);padding:10px;background:radial-gradient(circle at 50% 38%, rgba(182,138,58,0.28), rgba(44,34,18,0.9));display:flex;align-items:center;justify-content:center;flex-shrink:0">' +
                  (sThumb ? '<img src="' + sThumb + '" alt="" style="width:100%;height:100%;object-fit:contain" />' : '') +
                '</div>' +
                '<div style="min-width:0"><div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--accent-ochre)">Scheda Tecnica</div><h3 class="font-editorial" style="margin:2px 0 0;font-size:20px;font-weight:700;color:var(--ink-primary)">' + esc(selected.name) + '</h3></div>' +
              '</div>' +
              '<div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px"><span>Avanzamento Set</span><strong class="tabular-nums" style="color:var(--accent-pine)">' + sComp.done + '/' + sComp.total + ' pezzi (' + sComp.pct + '%)</strong></div><div style="width:100%;height:8px;border-radius:999px;background:var(--bg-paper-alt);overflow:hidden"><div style="height:100%;background:var(--accent-pine);width:' + sComp.pct + '%"></div></div></div>' +
              (selected.ranks.some(function (r) { return selected.defense && selected.defense[r] !== undefined; })
                ? '<div style="display:flex;flex-direction:column;gap:6px">' +
                    '<div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted)">Difesa Base</div>' +
                    selected.ranks.map(function (r) {
                      var defVal = selected.defense && selected.defense[r];
                      if (defVal === undefined) return '';
                      return '<div style="padding:7px 10px;border-radius:8px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--ink-secondary)">' + esc(D.rankMeta[r].shortLabel) + ' (' + esc(selected.tierBadges[r]) + ')</span><strong class="tabular-nums" style="color:var(--accent-ochre)">' + defVal + '/pz <span style="font-weight:400;color:var(--ink-muted)">(' + (defVal * selected.availablePieces.length) + ' set)</span></strong></div>';
                    }).join("") +
                  '</div>'
                : '') +
              (selected.huntingNotes
                ? '<div style="padding:14px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);font-size:12px;display:flex;flex-direction:column;gap:8px">' +
                    '<div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted)">Note di Caccia</div>' +
                    '<div style="display:flex;justify-content:space-between"><span>Debolezza</span><strong>' + esc(selected.huntingNotes.primaryWeakness) + '</strong></div>' +
                    '<div style="display:flex;justify-content:space-between"><span>Tipo Danno</span><strong>' + esc(selected.huntingNotes.effectiveWeapon) + '</strong></div>' +
                    '<div style="padding-top:6px;border-top:1px solid var(--border-hairline)"><span style="color:var(--ink-muted)">Punti deboli: </span><strong>' + esc(selected.huntingNotes.bestHitzone) + '</strong></div>' +
                  '</div>'
                : '') +
              '<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--border-hairline)">' +
                selected.ranks.map(function (r) {
                  return '<button type="button" data-open-rank-modal="' + selected.id + ':' + r + '" style="display:flex;justify-content:space-between;padding:9px 14px;border-radius:8px;background:var(--bg-counter);color:var(--ink-on-dark);font-size:12px;font-weight:600"><span>Apri Scheda ' + esc(D.rankMeta[r].label) + '</span><span class="tabular-nums" style="color:var(--accent-ochre)">' + esc(selected.tierBadges[r]) + '</span></button>';
                }).join("") +
              '</div>' +
            '</aside>';
        }

        return (
          '<div class="page-stack">' +
            '<div class="top-crumb-bar">' +
              '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">' +
                '<button type="button" data-nav="collection" style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent-ochre)">← Cassa Oggetti</button>' +
                '<span style="color:var(--border-hairline)">|</span>' +
                '<h1 class="font-editorial" style="margin:0;font-size:19px;font-weight:700">Collezione Armature: Basso &amp; Alto Grado</h1>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:12px;font-size:12px" class="tabular-nums">' +
                '<span style="color:var(--ink-secondary)">Forgiati: <strong>' + gs.donePieces + '/' + gs.totalPieces + '</strong> (' + gs.pct + '%)</span>' +
                '<button type="button" class="btn-dark-pill" data-nav="weapons">Vai ad Armi →</button>' +
              '</div>' +
            '</div>' +
            '<div class="filter-bar">' +
              '<div class="filter-row-1">' +
                '<input id="rank-search" type="search" class="search-input" value="' + esc(state.search) + '" placeholder="Cerca armatura, abilità o debolezza..." />' +
                '<div class="status-tabs">' +
                  [{ id: "all", l: "Tutte" }, { id: "incomplete", l: "Mancanti" }, { id: "completed", l: "Complete" }].map(function (t) {
                    return '<button type="button" class="status-tab ' + (state.completion === t.id ? "active" : "") + '" data-comp="' + t.id + '">' + t.l + '</button>';
                  }).join("") +
                '</div>' +
                '<div class="status-tabs">' +
                  [{ id: "ALL", l: "Tutti" }, { id: "L", l: "Basso (L)" }, { id: "H", l: "Alto (H)" }].map(function (o) {
                    return '<button type="button" class="status-tab ' + (state.armorRankFilter === o.id ? "active" : "") + '" data-rank-scope="' + o.id + '">' + o.l + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +
              '<div class="filter-row-2">' +
                '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
                  '<select id="star-select" class="filter-select">' +
                    '<option value="ALL">Tutte le stelle (1★ – 8★)</option>' +
                    tiers.map(function (t) { return '<option value="' + esc(t.id) + '" ' + (state.starTier === t.id ? "selected" : "") + '>' + esc(t.label) + '</option>'; }).join("") +
                  '</select>' +
                  '<button type="button" class="btn-dark-pill" data-open-modal="weapons">⚔ Arma &amp; Elemento</button>' +
                  '<button type="button" class="btn-dark-pill" data-open-modal="skills">📖 Dizionario Abilità</button>' +
                  ((state.weaponFilter || state.elementFilter) ? '<button type="button" id="clear-we-btn" style="padding:6px 10px;border-radius:8px;font-size:12px;font-weight:600;background:var(--accent-vermilion-soft);color:var(--accent-vermilion);border:1px solid rgba(217,107,82,0.3)">' + esc([state.weaponFilter, state.elementFilter].filter(Boolean).join(" · ")) + ' ✕</button>' : '') +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
                  '<span class="tabular-nums" style="color:var(--ink-muted);font-weight:600">' + combined.length + ' / ' + totalInScope + ' set</span>' +
                  '<button type="button" class="btn-dark-pill" id="toggle-mats-btn">' + (state.showMaterials ? "Nascondi materiali" : "Materiali") + '</button>' +
                  '<button type="button" class="btn-dark-pill" id="expand-all-btn">▼ Espandi</button>' +
                  '<button type="button" class="btn-dark-pill" id="collapse-all-btn">▲ Comprimi</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="rank-workspace">' +
              '<div class="cards-col">' +
                (!showLow && !showHigh
                  ? '<div class="armor-card" style="padding:40px;text-align:center"><h3 class="font-editorial" style="margin:0 0 8px">Nessuna armatura trovata</h3><p style="font-size:12px;color:var(--ink-muted)">Modifica la ricerca o rimuovi alcuni filtri attivi.</p><button type="button" id="reset-filters-btn" class="btn-dark-pill" style="margin-top:8px">Ripristina tutti i filtri</button></div>'
                  : (showLow ? renderRankSection("L", lowArmors, lowStats, isLowExp, selected) : "") +
                    (showHigh ? renderRankSection("H", highArmors, highStats, isHighExp, selected) : "")) +
              '</div>' +
              '<div class="aside-col">' + asideHtml + '</div>' +
            '</div>' +
          '</div>'
        );
      }

      function renderWeaponsPage() {
        var ws = getGlobalWeaponComp();
        var filtered = filterWeapons();
        var byClass = {};
        filtered.forEach(function (t) {
          if (!byClass[t.weaponClassId]) byClass[t.weaponClassId] = [];
          byClass[t.weaponClassId].push(t);
        });

        var catsHtml = D.weaponClasses.filter(function (wc) {
          return state.weaponCategory === "ALL" ? (byClass[wc.id] && byClass[wc.id].length > 0) : wc.id === state.weaponCategory;
        }).map(function (wc) {
          var trees = byClass[wc.id] || [];
          var catDone = trees.filter(isWeaponTreeDone).length;
          var expCat = state.weaponCategory !== "ALL" || !!state.expandedWeaponCats[wc.id] || Boolean(state.weaponSearch.trim());

          var treesHtml = !expCat ? "" :
            '<div style="display:flex;flex-direction:column;gap:10px">' +
              trees.map(function (tree) {
                var tc = getWeaponTreeComp(tree);
                var done = tc.total > 0 && tc.done === tc.total;
                var expT = !!state.expandedWeaponTrees[tree.id];
                var thumb = getWeaponThumb(tree);

                var stagesHtml = !expT ? "" :
                  '<div class="armor-card-body">' +
                    '<div style="font-size:12px;color:var(--ink-secondary)">' + esc(tree.summaryNote) + '</div>' +
                    '<div class="modal-grid-3">' +
                      tree.stages.map(function (st) {
                        var chk = !!state.weaponProgress[wKeyOf(tree.id, st.stageIndex)];
                        return (
                          '<div class="rank-subpanel" style="border-color:' + (chk ? "var(--accent-pine)" : "var(--border-hairline)") + ';background:' + (chk ? "var(--accent-pine-soft)" : "var(--bg-paper)") + '">' +
                            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                              '<button type="button" data-w-stage="' + tree.id + ':' + st.stageIndex + '" style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;color:var(--ink-primary);text-align:left">' +
                                '<span class="check-box ' + (chk ? "on" : "") + '">' + (chk ? "✓" : "") + '</span>' +
                                '<span>' + esc(st.name) + '</span>' +
                              '</button>' +
                              '<span class="font-mono" style="font-size:10px;color:var(--accent-ochre)">R' + st.rarity + '</span>' +
                            '</div>' +
                            '<div class="tabular-nums" style="font-size:11px;color:var(--ink-secondary);display:flex;flex-wrap:wrap;gap:8px">' +
                              '<span>ATK ' + st.attack + '</span>' +
                              (st.elementValue ? '<span>ELM ' + st.elementValue + '</span>' : '') +
                              '<span>AFF ' + st.affinity + '%</span>' +
                              '<span>' + st.zennyCost.toLocaleString("it-IT") + ' z</span>' +
                            '</div>' +
                            '<div style="font-size:11px;color:var(--ink-muted)">' +
                              st.materials.map(function (m) {
                                return '<div style="display:flex;justify-content:space-between;margin-top:2px"><span style="display:flex;align-items:center;gap:4px"><img src="' + matIcon(m.name) + '" alt="" style="width:13px;height:13px" />' + esc(m.name) + '</span><span>x' + m.quantity + '</span></div>';
                              }).join("") +
                            '</div>' +
                          '</div>'
                        );
                      }).join("") +
                    '</div>' +
                  '</div>';

                return (
                  '<article class="armor-card ' + (done ? "done" : "") + '">' +
                    '<div class="armor-card-head">' +
                      '<div class="armor-art-flush"><img src="' + thumb + '" alt="' + esc(tree.monsterName) + '" /></div>' +
                      '<div class="armor-head-body">' +
                        '<div style="min-width:0;flex:1">' +
                          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">' +
                            '<h3 class="font-editorial" style="margin:0;font-size:16px;font-weight:700">' + esc(tree.treeName) + '</h3>' +
                            '<span class="font-mono" style="font-size:11px;color:var(--accent-ochre)">R' + tree.maxRarity + ' · ' + esc(tree.starTier) + '</span>' +
                            '<span style="font-size:12px;color:var(--ink-secondary)">' + getElementIcon(tree.element) + ' ' + esc(tree.element) + '</span>' +
                          '</div>' +
                          '<div style="margin-top:4px;font-size:12px;color:var(--ink-muted)">' + esc(tree.monsterName) + ' · ' + tree.innateSkills.map(function (sk) { return esc(sk.name + " Lv " + sk.level); }).join(" · ") + '</div>' +
                        '</div>' +
                        '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' +
                          '<button type="button" class="tabular-nums" data-w-tree="' + tree.id + '" style="padding:6px 10px;border-radius:8px;font-size:12px;font-weight:700;border:1px solid var(--border-hairline);background:' + (done ? "var(--accent-pine)" : "var(--bg-paper-elevated)") + ';color:' + (done ? "#fff" : "var(--ink-primary)") + '">' + tc.done + '/' + tc.total + '</button>' +
                          '<button type="button" data-w-expand-tree="' + tree.id + '" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);color:var(--ink-primary);font-size:12px">' + (expT ? "▾" : "▸") + '</button>' +
                        '</div>' +
                      '</div>' +
                    '</div>' +
                    stagesHtml +
                  '</article>'
                );
              }).join("") +
            '</div>';

          return (
            '<section style="display:flex;flex-direction:column;gap:10px">' +
              '<div style="width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-radius:14px;border:1px solid var(--border-strong);background:var(--bg-counter);color:var(--ink-on-dark)">' +
                '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">' +
                  '<button type="button" data-w-expand-cat="' + esc(wc.id) + '" style="display:flex;align-items:center;gap:12px;text-align:left;color:var(--ink-on-dark)">' +
                    (wc.icon ? '<img src="' + wc.icon + '" alt="" class="weapon-ink-icon" style="width:32px;height:32px;object-fit:contain" />' : '') +
                    '<div><div class="font-editorial" style="font-size:17px;font-weight:700">' + esc(wc.name) + '</div><div style="font-size:11px;color:var(--ink-muted)">' + esc(wc.roleTag) + '</div></div>' +
                  '</button>' +
                  (wc.id === "insect_glaive"
                    ? '<button type="button" data-open-kinsects="1" class="btn-dark-pill" style="border-color:rgba(200,157,60,0.75);color:var(--accent-ochre);font-weight:700">✦ Kinsetto</button>'
                    : '') +
                '</div>' +
                '<button type="button" data-w-expand-cat="' + esc(wc.id) + '" class="tabular-nums" style="display:flex;align-items:center;gap:12px;font-size:12px;color:var(--ink-on-dark)">' +
                  '<span>' + catDone + '/' + trees.length + ' alberi</span>' +
                  '<span style="color:var(--accent-ochre)">' + (expCat ? "▲" : "▼") + '</span>' +
                '</button>' +
              '</div>' +
              treesHtml +
            '</section>'
          );
        }).join("");

        return (
          '<div class="page-stack">' +
            '<section class="rank-banner">' +
              '<span class="corner-tl"></span><span class="corner-tr"></span><span class="corner-bl"></span><span class="corner-br"></span>' +
              '<div class="rank-banner-body">' +
                '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.1)">' +
                  '<button type="button" data-nav="collection" style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent-ochre)">← Cassa Oggetti</button>' +
                  '<button type="button" data-nav="armors" class="btn-dark-pill">Vai a Collezione Armature →</button>' +
                '</div>' +
                '<div style="display:flex;align-items:flex-start;gap:16px">' +
                  '<div style="width:52px;height:52px;border-radius:12px;border:1px solid rgba(200,157,60,0.6);background:var(--bg-ink-well);display:flex;align-items:center;justify-content:center;flex-shrink:0">' + scoutflyCrestHtml(36) + '</div>' +
                  '<div>' +
                    '<div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.12em;color:var(--accent-ochre)">Collezione Armi · 14 Categorie Ufficiali</div>' +
                    '<h1 class="font-editorial" style="margin:4px 0 6px;font-size:24px;font-weight:700;color:#fff">Armi: Alberi, Elementi &amp; Forgiatura</h1>' +
                    '<p style="margin:0;font-size:13px;color:var(--ink-on-dark-muted);line-height:1.5">Filtra per categoria d&#39;arma, rarità ed elemento e segna gli stadi forgiati nel taccuino.</p>' +
                  '</div>' +
                '</div>' +
                '<div class="tabular-nums" style="display:flex;flex-wrap:wrap;gap:14px;font-size:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1)">' +
                  '<span><strong>Stadi forgiati:</strong> ' + ws.doneStages + ' / ' + ws.totalStages + '</span> · ' +
                  '<span><strong>Alberi completi:</strong> ' + ws.doneTrees + ' / ' + ws.totalTrees + '</span> · ' +
                  '<strong style="color:#6ee7b7">' + ws.pct + '% completato</strong>' +
                '</div>' +
              '</div>' +
              '<div class="rank-banner-media"><img src="' + asset("/assets/aistudio/wilds_high_rank_04222627.webp") + '" alt="Armi Wilds" /><div class="rank-banner-fade"></div></div>' +
            '</section>' +
            '<div class="filter-bar">' +
              '<div class="filter-row-1">' +
                '<input id="weapon-search" type="search" class="search-input" value="' + esc(state.weaponSearch) + '" placeholder="Cerca arma, mostro, elemento o abilità..." />' +
                '<div class="status-tabs">' +
                  [{ id: "all", l: "Tutte" }, { id: "incomplete", l: "Mancanti" }, { id: "completed", l: "Complete" }].map(function (t) {
                    return '<button type="button" class="status-tab ' + (state.weaponCompletion === t.id ? "active" : "") + '" data-w-comp="' + t.id + '">' + t.l + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +
              '<div class="filter-row-2">' +
                '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
                  '<select id="weapon-cat-select" class="filter-select">' +
                    '<option value="ALL">Tutte le 14 categorie</option>' +
                    D.weaponClasses.map(function (w) { return '<option value="' + esc(w.id) + '" ' + (state.weaponCategory === w.id ? "selected" : "") + '>' + esc(w.name) + '</option>'; }).join("") +
                  '</select>' +
                  '<select id="weapon-rarity-select" class="filter-select">' +
                    '<option value="ALL">Tutte le rarità</option>' +
                    D.weaponRarityTiers.map(function (r) { return '<option value="' + esc(r.id) + '" ' + (state.weaponRarity === r.id ? "selected" : "") + '>' + esc(r.label) + '</option>'; }).join("") +
                  '</select>' +
                  '<select id="weapon-el-select" class="filter-select">' +
                    '<option value="">Tutti gli elementi</option>' +
                    D.elementTypes.map(function (el) { return '<option value="' + esc(el.shortName) + '" ' + (state.weaponElement === el.shortName ? "selected" : "") + '>' + esc(el.name) + '</option>'; }).join("") +
                  '</select>' +
                '</div>' +
                '<div style="display:flex;gap:8px;align-items:center">' +
                  '<span class="tabular-nums" style="color:var(--ink-muted);font-weight:600">' + filtered.length + ' / ' + D.weaponTrees.length + ' alberi</span>' +
                  '<button type="button" class="btn-dark-pill" data-open-modal="skills">📖 Dizionario Abilità</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            (catsHtml || '<div class="armor-card" style="padding:36px;text-align:center"><p class="font-editorial" style="margin:0 0 8px">Nessuna arma trovata</p><button type="button" id="reset-w-filters-btn" class="btn-dark-pill">Azzera filtri</button></div>') +
          '</div>'
        );
      }

      function getArmorAvailableVariants(armor, rank) {
        if (rank === "L") return ["α"];
        var rData = armor.skillsByRank && armor.skillsByRank[rank];
        if (rData && rData.availableVariants && rData.availableVariants.length > 0) {
          return rData.availableVariants;
        }
        return ["α"];
      }

      function getArmorPieceSlots(armor, rank, slot, variant) {
        var rData = armor.skillsByRank && armor.skillsByRank[rank];
        if (!rData) return [];
        var pieceName = PIECE_LABELS[slot];
        if (rank === "H" && variant === "β" && rData.betaPieceSlots) {
          return (rData.betaPieceSlots[pieceName] || []).slice();
        }
        return ((rData.pieceSlots && rData.pieceSlots[pieceName]) || []).slice();
      }

      function getArmorPieceEffectiveSkills(armor, rank, slot, variant) {
        var rData = armor.skillsByRank && armor.skillsByRank[rank];
        if (!rData) return [];
        var pieceName = PIECE_LABELS[slot];
        var src = (rank === "H" && variant === "β" && rData.betaSkills) ? rData.betaSkills : rData.skills;
        return (src || []).filter(function (s) { return s.piece === pieceName; });
      }

      function computeBuilderStats() {
        var b = state.activeBuild;
        var res = { fire: 0, water: 0, thunder: 0, ice: 0, dragon: 0 };
        var defBase = 0;
        var skills = {};
        function addSk(name, lvl, isSet, isGroup) {
          if (!name || !lvl) return;
          if (!skills[name]) skills[name] = { name: name, level: 0, piecesCount: 0, isSet: false, isGroup: false };
          skills[name].level += lvl;
          skills[name].piecesCount += 1;
          if (isSet) skills[name].isSet = true;
          if (isGroup) skills[name].isGroup = true;
        }
        if (b.weapon) {
          if (b.weapon.innateSkillName) addSk(b.weapon.innateSkillName, b.weapon.innateSkillLevel || 1, false, false);
          (b.weapon.jewels || []).forEach(function (jid) {
            var d = D.decorations.find(function (x) { return x.id === jid; });
            if (d) addSk(d.skillName, d.levelGrant, false, false);
          });
        }
        [0, 1, 2, 3, 4].forEach(function (slot) {
          var p = b.pieces && b.pieces[slot];
          if (!p) return;
          var armor = D.armors.find(function (a) { return a.id === p.armorId; });
          if (!armor) return;
          res.fire += armor.resistances.fire;
          res.water += armor.resistances.water;
          res.thunder += armor.resistances.thunder;
          res.ice += armor.resistances.ice;
          res.dragon += armor.resistances.dragon;
          defBase += (armor.defense && armor.defense[p.rank]) || (p.rank === "H" ? 48 : 16);
          getArmorPieceEffectiveSkills(armor, p.rank, slot, p.variant).forEach(function (sk) {
            addSk(sk.name, sk.level, !!sk.isSetSkill, !!sk.isGroupSkill);
          });
          (p.jewels || []).forEach(function (jid) {
            var d = D.decorations.find(function (x) { return x.id === jid; });
            if (d) addSk(d.skillName, d.levelGrant, false, false);
          });
        });
        var skillList = Object.keys(skills).map(function (k) {
          var item = skills[k];
          var prog = D.skillProgressions[k];
          var eff = item.level;
          if (prog && prog.tiers) {
            eff = prog.tiers.reduce(function (best, t) { return item.piecesCount >= t.pieces ? t.level : best; }, 0);
          }
          return { name: k, level: eff, rawPieces: item.piecesCount, isSet: item.isSet, isGroup: item.isGroup, hasProg: !!prog };
        }).sort(function (a, b2) {
          if (a.isSet !== b2.isSet) return a.isSet ? -1 : 1;
          if (a.isGroup !== b2.isGroup) return a.isGroup ? -1 : 1;
          return b2.level - a.level;
        });
        return { def: defBase, res: res, skills: skillList };
      }

      function renderSetBuilderPage() {
        var b = state.activeBuild;
        var st = computeBuilderStats();

        var slotCardsHtml = BUILDER_GRID_ORDER.map(function (slot) {
          if (slot === "weapon") {
            var w = b.weapon;
            var wc = w ? getWeaponClass(w.weaponClassName) : null;
            var isIg = !!(w && isInsectGlaiveName(w.weaponClassName));
            var eqKinsect = isIg ? getKinsectBySlug(w.kinsectSlug) : null;
            var jewelsHtml = !w || !w.slots || w.slots.length === 0 ? '<span style="font-size:11px;color:var(--ink-muted)">Nessuno slot gioiello</span>' :
              w.slots.map(function (lvl, idx) {
                var jid = w.jewels && w.jewels[idx];
                var d = jid ? D.decorations.find(function (x) { return x.id === jid; }) : null;
                return '<button type="button" class="jewel-pill ' + (d ? "filled" : "") + '" data-b-jewel="weapon:' + idx + ':' + lvl + '">[' + lvl + '] ' + (d ? esc(d.name) : "Vuoto") + '</button>';
              }).join("");
            var kinsectSlotHtml = isIg
              ? '<button type="button" class="jewel-pill ' + (eqKinsect ? "filled" : "") + '" data-b-pick-kinsect="1" style="border-color:rgba(200,157,60,0.75)">✦ Kinsetto: ' + (eqKinsect ? esc(eqKinsect.name) : "Vuoto") + '</button>'
              : '';
            return (
              '<div class="builder-slot-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:center">' +
                  '<span class="font-mono" style="font-size:11px;text-transform:uppercase;color:var(--accent-ochre);font-weight:700">⚔ Arma</span>' +
                  '<button type="button" class="btn-dark-pill" data-open-modal="builder-weapon">' + (w ? "Cambia" : "+ Scegli") + '</button>' +
                '</div>' +
                (w
                  ? '<div style="display:flex;align-items:center;gap:10px">' +
                      (wc && wc.icon ? '<img src="' + wc.icon + '" alt="" class="weapon-ink-icon" style="width:32px;height:32px;object-fit:contain" />' : '') +
                      '<div><div class="font-editorial" style="font-weight:700;font-size:15px">' + esc(w.customName || w.weaponClassName) + '</div><div style="font-size:11px;color:var(--ink-secondary)">' + esc(w.weaponClassName) + ' · ' + esc(w.element) + (w.innateSkillName ? ' · ' + esc(w.innateSkillName) + ' Lv ' + (w.innateSkillLevel || 1) : '') + '</div></div>' +
                    '</div>'
                  : '<div style="font-size:12px;color:var(--ink-muted)">Nessuna arma equipaggiata</div>') +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid rgba(107,86,40,0.45)">' + jewelsHtml + kinsectSlotHtml + '</div>' +
              '</div>'
            );
          }

          var p = b.pieces && b.pieces[slot];
          var armor = p ? D.armors.find(function (a) { return a.id === p.armorId; }) : null;
          var sm = D.slotIcons[slot];
          var thumb = armor ? getArmorThumb(armor) : "";
          var pJewelsHtml = !p || !p.slots || p.slots.length === 0 ? '<span style="font-size:11px;color:var(--ink-muted)">Nessuno slot gioiello</span>' :
            p.slots.map(function (lvl, idx) {
              var jid = p.jewels && p.jewels[idx];
              var d = jid ? D.decorations.find(function (x) { return x.id === jid; }) : null;
              return '<button type="button" class="jewel-pill ' + (d ? "filled" : "") + '" data-b-jewel="' + slot + ':' + idx + ':' + lvl + '">[' + lvl + '] ' + (d ? esc(d.name) : "Vuoto") + '</button>';
            }).join("");

          return (
            '<div class="builder-slot-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:center">' +
                '<span class="font-mono" style="display:inline-flex;align-items:center;gap:6px;font-size:11px;text-transform:uppercase;color:var(--accent-ochre);font-weight:700">' +
                  (sm ? '<img src="' + sm.src + '" alt="" style="width:16px;height:16px" />' : '') + PIECE_LABELS[slot] +
                '</span>' +
                '<div style="display:flex;gap:6px">' +
                  (p ? '<button type="button" data-b-clear-slot="' + slot + '" style="font-size:11px;color:var(--accent-vermilion);padding:2px 6px">✕</button>' : '') +
                  '<button type="button" class="btn-dark-pill" data-b-pick-armor="' + slot + '">' + (armor ? "Cambia" : "+ Scegli") + '</button>' +
                '</div>' +
              '</div>' +
              (armor
                ? '<div style="display:flex;align-items:center;gap:10px">' +
                    (thumb ? '<img src="' + thumb + '" alt="" style="width:32px;height:32px;object-fit:contain" />' : '') +
                    '<div><div class="font-editorial" style="font-weight:700;font-size:15px">' + esc(armor.name) + ' <span class="font-mono" style="font-size:11px;color:var(--accent-ochre)">' + esc(p.rank) + ' ' + esc(p.variant) + '</span></div><div style="font-size:11px;color:var(--ink-secondary)">' + esc(PIECE_LABELS[slot]) + '</div></div>' +
                  '</div>'
                : '<div style="font-size:12px;color:var(--ink-muted)">Slot vuoto</div>') +
              '<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid rgba(107,86,40,0.45)">' + pJewelsHtml + '</div>' +
            '</div>'
          );
        }).join("");

        return (
          '<div class="page-stack">' +
            '<div class="top-crumb-bar">' +
              '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">' +
                '<button type="button" data-nav="collection" style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent-ochre)">← Cassa Oggetti</button>' +
                '<span style="color:var(--border-hairline)">|</span>' +
                '<span class="font-editorial" style="font-size:16px;font-weight:700">6 Slot &amp; Gioielli</span>' +
              '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
                D.samplePresetBuilds.map(function (pr) {
                  return '<button type="button" class="btn-dark-pill" data-b-preset="' + esc(pr.id) + '">✦ ' + esc(pr.label) + '</button>';
                }).join("") +
                '<button type="button" id="b-save-btn" class="btn-gold-cta">💾 Salva Build</button>' +
                '<button type="button" id="b-reset-btn" class="btn-dark-pill" style="color:var(--accent-vermilion)">↺ Azzera</button>' +
              '</div>' +
            '</div>' +
            '<header style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding-top:4px">' +
              titleOrnamentHtml("MHWilds · Officina") +
              '<div class="fit-title-wrap"><h1 class="hero-title font-tall-display font-tall-display-condensed" data-fit-title="clamp(3.4rem, 15vw, 14rem)" style="margin:0;font-size:clamp(3.4rem, 15vw, 14rem);color:var(--ink-primary)">Creazione Set</h1></div>' +
            '</header>' +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">' +
              '<input id="b-name-input" type="text" class="search-input" style="max-width:24rem" value="' + esc(b.name || "") + '" placeholder="Nome della build..." />' +
              (state.savedBuilds.length > 0
                ? '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span style="font-size:11px;color:var(--ink-muted)">Salvate:</span>' +
                    state.savedBuilds.map(function (sb) {
                      return '<button type="button" class="btn-dark-pill" data-b-load="' + esc(sb.id) + '">' + esc(sb.build.name) + '</button>';
                    }).join("") +
                  '</div>'
                : '') +
            '</div>' +
            '<div class="builder-grid-2">' +
              '<div class="builder-slots-grid">' + slotCardsHtml + '</div>' +
              '<aside class="detail-aside" style="position:sticky;top:88px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center"><h2 class="font-editorial" style="margin:0;font-size:18px;font-weight:700">Riepilogo Abilità &amp; Difese</h2><span class="font-mono" style="font-size:12px;color:var(--accent-ochre)">Dif. Base: ' + st.def + '</span></div>' +
                '<div class="res-grid-5">' +
                  [{ l: "Fuoco", v: st.res.fire }, { l: "Acqua", v: st.res.water }, { l: "Tuono", v: st.res.thunder }, { l: "Ghiaccio", v: st.res.ice }, { l: "Drago", v: st.res.dragon }].map(function (r) {
                    return '<div class="res-box">' + getElementIcon(r.l) + '<span>' + (r.v > 0 ? "+" + r.v : r.v) + '</span></div>';
                  }).join("") +
                '</div>' +
                (b.weapon && isInsectGlaiveName(b.weapon.weaponClassName)
                  ? (function () {
                      var ak = getKinsectBySlug(b.weapon.kinsectSlug);
                      return (
                        '<div style="border-radius:12px;border:1px solid rgba(200,157,60,0.55);background:var(--bg-ink-well);padding:10px 12px;display:flex;flex-direction:column;gap:6px">' +
                          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                            '<strong class="font-mono" style="font-size:11px;text-transform:uppercase;color:var(--accent-ochre)">✦ Kinsetto Abbinato</strong>' +
                            '<button type="button" class="btn-dark-pill" data-b-pick-kinsect="1">' + (ak ? "Cambia" : "Scegli") + '</button>' +
                          '</div>' +
                          (ak
                            ? '<div style="font-size:12px;font-weight:700">' + esc(ak.name) + ' <span style="color:var(--accent-ochre);font-weight:600">· ' + esc(ak.attackType) + ' · Polvere ' + esc(ak.dustType) + '</span></div>' +
                              '<div style="font-size:11px;color:var(--ink-secondary)">' + ak.bonuses.map(esc).join(" · ") + '</div>' +
                              '<div class="font-mono tabular-nums" style="font-size:10px;color:var(--ink-muted)">Pot ' + ak.power.max + ' · Vel ' + ak.speed.max + ' · Res ' + ak.stamina.max + ' · Polv ' + ak.powderEffect.max + '</div>'
                            : '<div style="font-size:11px;color:var(--ink-muted)">Nessun kinsetto selezionato. Usa lo slot Kinsetto per sceglierne uno.</div>') +
                        '</div>'
                      );
                    })()
                  : '') +
                '<div style="display:flex;flex-direction:column;gap:8px;max-height:420px;overflow-y:auto">' +
                  (st.skills.length === 0
                    ? '<div style="font-size:12px;color:var(--ink-muted);text-align:center;padding:20px">Seleziona arma, armature e gioielli per calcolare le abilità attive.</div>'
                    : st.skills.map(function (sk) {
                        var active = sk.level > 0;
                        return '<div class="skill-tile ' + (active ? "active" : "") + '"><div style="display:flex;justify-content:space-between;gap:8px"><span style="font-weight:700">' + ((sk.isSet || sk.isGroup) ? "✦ " : "") + esc(sk.name) + '</span><span class="tabular-nums font-mono" style="font-weight:700;color:' + (active ? "var(--accent-pine-strong)" : "var(--ink-muted)") + '">' + (sk.hasProg ? sk.rawPieces + ' pz (Lv ' + sk.level + ')' : 'Lv ' + sk.level) + '</span></div></div>';
                      }).join("")) +
                '</div>' +
              '</aside>' +
            '</div>' +
          '</div>'
        );
      }

      function renderModal() {
        var root = document.getElementById("modal-root");
        if (!state.modal) { root.innerHTML = ""; return; }
        var title = "", subtitle = "", body = "";

        if (state.modal.type === "rank") {
          var armor = D.armors.find(function (a) { return a.id === state.modal.armorId; });
          var rank = state.modal.rank;
          if (!armor) { root.innerHTML = ""; return; }
          var rMeta = D.rankMeta[rank];
          var rDef = armor.defense && armor.defense[rank];
          title = armor.name + " — " + rMeta.label;
          subtitle = (armor.tierBadges[rank] || "") + " · " + rMeta.starsLabel + (rDef ? " · Dif. " + rDef + "/pz (" + (rDef * armor.availablePieces.length) + " set)" : "");
          var missingMap = {}, zennyMissing = 0;
          armor.availablePieces.forEach(function (s) {
            if (state.progress[keyOf(armor.id, rank, s)]) return;
            var c = D.craftMap[keyOf(armor.id, rank, s)];
            zennyMissing += c.zennyCost;
            c.materials.forEach(function (m) {
              if (!missingMap[m.name]) missingMap[m.name] = { name: m.name, quantity: 0, icon: matIcon(m.name) };
              missingMap[m.name].quantity += m.quantity;
            });
          });
          var missingArr = Object.keys(missingMap).map(function (k) { return missingMap[k]; });
          body =
            '<div style="border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);padding:14px">' +
              '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
                '<strong style="font-size:12px;text-transform:uppercase;color:var(--ink-muted)">Materiali ancora mancanti</strong>' +
                '<strong class="tabular-nums" style="font-size:12px;color:var(--accent-ochre)">Totale Zenny: ' + zennyMissing.toLocaleString("it-IT") + ' z</strong>' +
              '</div>' +
              (missingArr.length === 0
                ? '<div style="font-size:12px;font-weight:600;color:var(--accent-pine)">✓ Tutti i pezzi di questo grado risultano forgiati.</div>'
                : '<div class="modal-grid-3">' + missingArr.map(function (m) {
                    return '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:8px;background:var(--bg-paper);border:1px solid var(--border-hairline);font-size:12px"><span style="display:flex;align-items:center;gap:6px"><img src="' + m.icon + '" alt="" style="width:16px;height:16px" />' + esc(m.name) + '</span><strong class="tabular-nums">x' + m.quantity + '</strong></div>';
                  }).join("") + '</div>') +
            '</div>' +
            '<div class="modal-grid-2">' +
              armor.availablePieces.map(function (s) {
                var c = D.craftMap[keyOf(armor.id, rank, s)];
                var chk = !!state.progress[keyOf(armor.id, rank, s)];
                var sm = D.slotIcons[s];
                return (
                  '<div style="border-radius:12px;border:1px solid ' + (chk ? "var(--accent-pine)" : "var(--border-hairline)") + ';background:' + (chk ? "var(--accent-pine-soft)" : "var(--bg-paper-elevated)") + ';padding:14px;display:flex;flex-direction:column;gap:8px">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center">' +
                      '<button type="button" data-piece="' + armor.id + ':' + rank + ':' + s + '" style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;color:var(--ink-primary)">' +
                        '<img src="' + sm.src + '" alt="" style="width:20px;height:20px" />' + esc(c.pieceName) +
                        '<span class="check-box ' + (chk ? "on" : "") + '">' + (chk ? "✓" : "") + '</span>' +
                      '</button>' +
                      '<strong class="tabular-nums" style="font-size:12px;color:var(--accent-ochre)">' + c.zennyCost.toLocaleString("it-IT") + ' z</strong>' +
                    '</div>' +
                    '<div style="padding-top:8px;border-top:1px solid var(--border-hairline);font-size:11px;color:var(--ink-muted)">' +
                      c.materials.map(function (m) {
                        return '<div style="display:flex;justify-content:space-between;margin-top:3px"><span style="display:flex;align-items:center;gap:5px"><img src="' + matIcon(m.name) + '" alt="" style="width:14px;height:14px" />' + esc(m.name) + '</span><span class="tabular-nums">x' + m.quantity + '</span></div>';
                      }).join("") +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>';
        } else if (state.modal.type === "skills") {
          title = "Dizionario Abilità di Wilds";
          subtitle = "Abilità Armatura, Set Bonus & Gruppi";
          var sq = state.skillsSearch.trim().toLowerCase();
          var allSkills = Object.keys(D.skillsDict).sort(function (a, b) { return a.localeCompare(b, "it"); })
            .filter(function (n) { return !sq || n.toLowerCase().indexOf(sq) !== -1 || D.skillsDict[n].toLowerCase().indexOf(sq) !== -1; });
          body =
            '<input id="skills-search-input" type="search" class="search-input" value="' + esc(state.skillsSearch) + '" placeholder="Cerca nome o effetto abilità..." />' +
            '<div class="modal-grid-2">' +
              allSkills.map(function (n) {
                return '<button type="button" data-skill-jump="' + esc(n) + '" style="text-align:left;padding:12px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated)">' +
                  '<strong style="display:block;font-size:13px;color:var(--ink-primary);margin-bottom:4px">' + esc(n) + '</strong>' +
                  '<span style="font-size:12px;color:var(--ink-secondary);line-height:1.45">' + esc(D.skillsDict[n]) + '</span>' +
                '</button>';
              }).join("") +
            '</div>';
        } else if (state.modal.type === "weapons") {
          title = "Armi & Elementi di Caccia";
          subtitle = "14 Classi d'Arma · 6 Elementi e 4 Status";
          body =
            '<div style="display:flex;gap:8px">' +
              '<button type="button" data-wtab="weapons" style="padding:8px 14px;border-radius:8px;font-size:12px;font-weight:600;border:1px solid var(--border-hairline);background:' + (state.weaponsTab === "weapons" ? "var(--bg-counter)" : "var(--bg-paper-elevated)") + ';color:' + (state.weaponsTab === "weapons" ? "var(--ink-on-dark)" : "var(--ink-secondary)") + '">14 Classi d&#39;Arma</button>' +
              '<button type="button" data-wtab="elements" style="padding:8px 14px;border-radius:8px;font-size:12px;font-weight:600;border:1px solid var(--border-hairline);background:' + (state.weaponsTab === "elements" ? "var(--bg-counter)" : "var(--bg-paper-elevated)") + ';color:' + (state.weaponsTab === "elements" ? "var(--ink-on-dark)" : "var(--ink-secondary)") + '">Elementi &amp; Status</button>' +
            '</div>' +
            (state.weaponsTab === "weapons"
              ? '<div class="modal-grid-2">' + D.weaponClasses.map(function (w) {
                  return '<button type="button" data-jump-weapon="' + esc(w.name) + '" style="text-align:left;padding:14px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);display:flex;flex-direction:column;gap:8px">' +
                    '<div style="display:flex;align-items:center;gap:10px">' +
                      (w.icon ? '<img src="' + w.icon + '" alt="" class="weapon-ink-icon" style="width:32px;height:32px;object-fit:contain" />' : '') +
                      '<div><strong style="font-size:14px;color:var(--ink-primary)">' + esc(w.name) + '</strong><div style="font-size:11px;color:var(--ink-muted)">' + esc(w.englishName) + ' · ' + esc(w.roleTag) + '</div></div>' +
                    '</div>' +
                    '<div style="font-size:12px;color:var(--ink-secondary);line-height:1.45">' + esc(w.playstyleNotes) + '</div>' +
                    '<div style="font-size:11px;font-weight:600;color:var(--accent-pine)">Abilità: ' + esc(w.coreSkills.join(" · ")) + '</div>' +
                  '</button>';
                }).join("") + '</div>'
              : '<div class="modal-grid-2">' + D.elementTypes.map(function (el) {
                  return '<button type="button" data-jump-element="' + esc(el.shortName) + '" style="text-align:left;padding:14px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);display:flex;flex-direction:column;gap:8px">' +
                    '<div style="display:flex;align-items:center;gap:10px">' +
                      (el.icon ? '<img src="' + el.icon + '" alt="" style="width:24px;height:24px;object-fit:contain" />' : '') +
                      '<div><strong style="font-size:14px;color:var(--ink-primary)">' + esc(el.name) + '</strong></div>' +
                    '</div>' +
                    '<div style="font-size:12px;color:var(--ink-secondary)">' + esc(el.description) + '</div>' +
                    '<div style="font-size:11px;color:var(--ink-primary)"><strong>Efficace su:</strong> ' + esc(el.weakMonsters.join(", ")) + '</div>' +
                  '</button>';
                }).join("") + '</div>');
        } else if (state.modal.type === "detail") {
          var da = D.armors.find(function (a) { return a.id === state.modal.armorId; });
          if (!da) { root.innerHTML = ""; return; }
          var dComp = getSetComp(da);
          var dThumb = getArmorThumb(da);
          title = da.name;
          subtitle = "Scheda Tecnica Armatura · " + dComp.done + "/" + dComp.total + " pezzi (" + dComp.pct + "%)";
          body =
            '<div style="display:flex;align-items:center;gap:14px">' +
              (dThumb ? '<img src="' + dThumb + '" alt="" style="width:68px;height:68px;object-fit:contain;border-radius:10px;border:1px solid var(--border-hairline);padding:6px;background:rgba(44,34,18,0.85)" />' : '') +
              '<div style="flex:1;min-width:0">' +
                '<div style="font-size:12px;color:var(--ink-secondary);margin-bottom:6px">Avanzamento Set: <strong style="color:var(--accent-pine)">' + dComp.done + '/' + dComp.total + '</strong></div>' +
                '<div style="width:100%;height:8px;border-radius:999px;background:var(--bg-paper-alt);overflow:hidden"><div style="height:100%;background:var(--accent-pine);width:' + dComp.pct + '%"></div></div>' +
              '</div>' +
            '</div>' +
            (da.huntingNotes
              ? '<div style="padding:12px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);font-size:12px;display:flex;flex-direction:column;gap:6px">' +
                  '<div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted)">Note di Caccia</div>' +
                  '<div style="display:flex;justify-content:space-between"><span>Debolezza</span><strong>' + esc(da.huntingNotes.primaryWeakness) + '</strong></div>' +
                  '<div style="display:flex;justify-content:space-between"><span>Tipo Danno</span><strong>' + esc(da.huntingNotes.effectiveWeapon) + '</strong></div>' +
                  '<div style="display:flex;justify-content:space-between"><span>Zona</span><strong>' + esc(da.huntingNotes.bestHitzone) + '</strong></div>' +
                '</div>'
              : '') +
            '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
              da.ranks.map(function (r) {
                return '<button type="button" class="btn-dark-pill" data-open-rank-modal="' + da.id + ':' + r + '">Scheda ' + r + ' &amp; Materiali</button>';
              }).join("") +
            '</div>';
        } else if (state.modal.type === "builder-weapon") {
          title = "Seleziona Arma";
          subtitle = "Creazione Set · Catalogo Completo";
          var pq = state.pickerSearch.trim().toLowerCase();
          var matchingTrees = D.weaponTrees.filter(function (t) {
            if (state.pickerClassFilter !== "ALL" && t.weaponClassId !== state.pickerClassFilter) return false;
            if (!pq) return true;
            return t.treeName.toLowerCase().indexOf(pq) !== -1 || t.monsterName.toLowerCase().indexOf(pq) !== -1 || t.element.toLowerCase().indexOf(pq) !== -1;
          }).slice(0, 60);
          body =
            '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
              '<input id="picker-search-input" type="search" class="search-input" style="flex:1;min-width:180px" value="' + esc(state.pickerSearch) + '" placeholder="Cerca arma, mostro o elemento..." />' +
              '<select id="picker-class-select" class="filter-select"><option value="ALL">Tutte le classi</option>' + D.weaponClasses.map(function (w) { return '<option value="' + esc(w.id) + '" ' + (state.pickerClassFilter === w.id ? "selected" : "") + '>' + esc(w.name) + '</option>'; }).join("") + '</select>' +
            '</div>' +
            '<div class="modal-grid-2">' +
              matchingTrees.map(function (t) {
                var last = t.stages[t.stages.length - 1];
                return '<button type="button" data-b-set-weapon="' + t.id + '" style="text-align:left;padding:12px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);display:flex;align-items:center;gap:10px">' +
                  '<img src="' + getWeaponThumb(t) + '" alt="" style="width:36px;height:36px;object-fit:contain" />' +
                  '<div style="min-width:0"><strong style="display:block;font-size:13px;color:var(--ink-primary)">' + esc(last ? last.name : t.treeName) + '</strong><span style="font-size:11px;color:var(--ink-secondary)">' + esc(t.weaponClassName) + ' · ' + esc(t.element) + ' · R' + t.maxRarity + '</span></div>' +
                '</button>';
              }).join("") +
            '</div>';
        } else if (state.modal.type === "builder-armor") {
          var bSlot = state.modal.slot;
          var bSlotName = PIECE_LABELS[bSlot];
          title = "Scegli " + bSlotName;
          subtitle = "Creazione Set · Basso & Alto Grado";
          var apq = state.pickerSearch.trim().toLowerCase();
          var matchingEntries = [];
          D.armors.forEach(function (a) {
            if (a.availablePieces.indexOf(bSlot) === -1) return;
            if (a.ranks.indexOf(state.pickerRankFilter) === -1) return;
            var rData = a.skillsByRank && a.skillsByRank[state.pickerRankFilter];
            var variants = getArmorAvailableVariants(a, state.pickerRankFilter);
            variants.forEach(function (v) {
              var skills = getArmorPieceEffectiveSkills(a, state.pickerRankFilter, bSlot, v);
              var slots = getArmorPieceSlots(a, state.pickerRankFilter, bSlot, v);
              var offName = (state.pickerRankFilter === "H" && v === "β" && rData && rData.betaPieceNames)
                ? rData.betaPieceNames[bSlotName]
                : (rData && rData.pieceNames && rData.pieceNames[bSlotName]);
              if (apq) {
                var hitName = a.name.toLowerCase().indexOf(apq) !== -1 || (offName || "").toLowerCase().indexOf(apq) !== -1;
                var hitSk = skills.some(function (s) { return s.name.toLowerCase().indexOf(apq) !== -1; });
                if (!hitName && !hitSk) return;
              }
              matchingEntries.push({ armor: a, variant: v, skills: skills, slots: slots, offName: offName });
            });
          });
          body =
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
              '<input id="picker-search-input" type="search" class="search-input" style="flex:1;min-width:180px" value="' + esc(state.pickerSearch) + '" placeholder="Cerca set o abilità del pezzo..." />' +
              '<div class="status-tabs">' +
                '<button type="button" class="status-tab ' + (state.pickerRankFilter === "H" ? "active" : "") + '" data-picker-rank="H">Alto Grado (H)</button>' +
                '<button type="button" class="status-tab ' + (state.pickerRankFilter === "L" ? "active" : "") + '" data-picker-rank="L">Basso Grado (L)</button>' +
              '</div>' +
            '</div>' +
            '<div class="modal-grid-2">' +
              matchingEntries.map(function (ent) {
                var a = ent.armor;
                var v = ent.variant;
                var pieceSkills = ent.skills.map(function (s) { return s.name + (s.isSetSkill ? " (Set)" : s.isGroupSkill ? " (Gruppo)" : " Lv " + s.level); }).join(" · ");
                var pDef = a.defense && a.defense[state.pickerRankFilter];
                var slotsStr = ent.slots.length > 0 ? ent.slots.map(function (n) { return "[" + n + "]"; }).join("") : "—";
                var dispName = state.pickerRankFilter === "H" && a.name.slice(-1) !== v ? a.name + " " + v : a.name;
                return '<button type="button" data-b-set-armor="' + bSlot + ':' + a.id + ':' + state.pickerRankFilter + ':' + esc(v) + '" style="text-align:left;padding:12px;border-radius:12px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated);display:flex;align-items:center;justify-content:space-between;gap:10px">' +
                  '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
                    '<img src="' + getArmorThumb(a) + '" alt="" style="width:32px;height:32px;object-fit:contain;flex-shrink:0" />' +
                    '<div style="min-width:0"><strong style="display:block;font-size:13px;color:var(--ink-primary)">' + esc(dispName) + (pDef ? ' <span class="font-mono" style="font-size:11px;font-weight:600;color:var(--accent-ochre)">· Dif. ' + pDef + '</span>' : '') + '</strong>' + (ent.offName ? '<div style="font-size:10px;color:var(--ink-muted)">' + esc(ent.offName) + '</div>' : '') + '<span style="font-size:11px;color:var(--ink-secondary)">' + esc(pieceSkills || "Nessuna abilità") + '</span></div>' +
                  '</div>' +
                  '<span class="font-mono" style="font-size:12px;font-weight:700;color:var(--accent-ochre);flex-shrink:0">' + slotsStr + '</span>' +
                '</button>';
              }).join("") +
            '</div>';
        } else if (state.modal.type === "builder-jewel") {
          var jTarget = state.modal.target;
          var jIdx = state.modal.index;
          var jLvl = state.modal.maxLevel;
          var wantKind = jTarget === "weapon" ? "weapon" : "armor";
          title = "Scegli Gioiello (Slot " + jLvl + ")";
          subtitle = "Decorazioni Compatibili";
          var jq = state.pickerSearch.trim().toLowerCase();
          var decos = D.decorations.filter(function (d) {
            if (d.kind !== wantKind || d.slotLevel > jLvl) return false;
            if (!jq) return true;
            return d.name.toLowerCase().indexOf(jq) !== -1 || d.skillName.toLowerCase().indexOf(jq) !== -1;
          });
          body =
            '<div style="display:flex;gap:8px"><input id="picker-search-input" type="search" class="search-input" value="' + esc(state.pickerSearch) + '" placeholder="Cerca gioiello o abilità..." /><button type="button" class="btn-dark-pill" data-b-set-jewel="' + esc(jTarget) + ':' + jIdx + ':">Rimuovi</button></div>' +
            '<div class="modal-grid-3">' +
              decos.map(function (d) {
                return '<button type="button" data-b-set-jewel="' + esc(jTarget) + ':' + jIdx + ':' + esc(d.id) + '" style="text-align:left;padding:10px;border-radius:10px;border:1px solid var(--border-hairline);background:var(--bg-paper-elevated)">' +
                  '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:12px"><span>' + esc(d.name) + '</span><span class="font-mono" style="color:var(--accent-ochre)">[' + d.slotLevel + ']</span></div>' +
                  '<div style="font-size:11px;color:var(--ink-secondary);margin-top:2px">' + esc(d.skillName) + ' +' + d.levelGrant + '</div>' +
                '</button>';
              }).join("") +
            '</div>';
        } else if (state.modal.type === "kinsects" || state.modal.type === "builder-kinsect") {
          var isKPicker = state.modal.type === "builder-kinsect";
          var activeKSlug = isKPicker && state.activeBuild.weapon ? state.activeBuild.weapon.kinsectSlug : null;
          title = isKPicker ? "Scegli Kinsetto" : "Compendio Kinsetti";
          subtitle = "Falcione Insetto · " + (D.kinsects || []).length + " Kinsetti Ufficiali";
          var kq = state.pickerSearch.trim().toLowerCase();
          var kList = (D.kinsects || []).filter(function (k) {
            if (state.kinsectAttack !== "ALL" && k.attackType !== state.kinsectAttack) return false;
            if (state.kinsectDust !== "ALL" && k.dustType !== state.kinsectDust) return false;
            if (!kq) return true;
            return [k.name, k.attackType, k.dustType].concat(k.bonuses || []).join(" ").toLowerCase().indexOf(kq) !== -1;
          });
          body =
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
              '<input id="picker-search-input" type="search" class="search-input" style="flex:1;min-width:180px" value="' + esc(state.pickerSearch) + '" placeholder="Cerca kinsetto, polvere o bonus..." />' +
              '<div class="status-tabs">' +
                ["ALL", "Taglio", "Impatto"].map(function (att) {
                  return '<button type="button" class="status-tab ' + (state.kinsectAttack === att ? "active" : "") + '" data-kinsect-att="' + att + '">' + (att === "ALL" ? "Tutti" : att) + '</button>';
                }).join("") +
              '</div>' +
              '<select id="kinsect-dust-select" class="filter-select">' +
                ["ALL", "Recupero", "Scoppio", "Paralisi", "Veleno"].map(function (ds) {
                  return '<option value="' + ds + '" ' + (state.kinsectDust === ds ? "selected" : "") + '>' + (ds === "ALL" ? "Polvere: Tutte" : "Polvere: " + ds) + '</option>';
                }).join("") +
              '</select>' +
              (isKPicker && activeKSlug ? '<button type="button" class="btn-dark-pill" style="color:var(--accent-vermilion)" data-b-set-kinsect="">Rimuovi</button>' : '') +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px">' +
              kList.map(function (k) {
                var kSel = isKPicker && activeKSlug === k.slug;
                var kExp = state.expandedKinsectSlug === k.slug;
                return (
                  '<div style="border-radius:12px;border:1px solid ' + (kSel ? "var(--accent-ochre)" : "var(--border-hairline)") + ';background:' + (kSel ? "rgba(200,157,60,0.14)" : "var(--bg-paper-elevated)") + ';padding:12px">' +
                    '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">' +
                      '<div style="min-width:0;flex:1">' +
                        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">' +
                          '<strong class="font-editorial" style="font-size:15px;color:var(--ink-primary)">' + esc(k.name) + '</strong>' +
                          '<span style="font-size:12px;font-weight:600;color:var(--accent-ochre)">' + esc(k.attackType) + '</span>' +
                          '<span style="font-size:12px;color:var(--ink-secondary)">· Polvere ' + esc(k.dustType) + '</span>' +
                        '</div>' +
                        '<div style="font-size:11px;color:var(--ink-secondary);margin-top:3px">' + (k.bonuses || []).map(esc).join(" · ") + '</div>' +
                        '<div class="font-mono tabular-nums" style="font-size:11px;color:var(--ink-muted);margin-top:5px">' +
                          'Pot ' + k.power.min + '→' + k.power.max + ' · Vel ' + k.speed.min + '→' + k.speed.max + ' · Res ' + k.stamina.min + '→' + k.stamina.max + ' · Polv ' + k.powderEffect.min + '→' + k.powderEffect.max +
                        '</div>' +
                      '</div>' +
                      '<div style="display:flex;gap:6px;flex-shrink:0">' +
                        '<button type="button" class="btn-dark-pill" data-kinsect-expand="' + esc(k.slug) + '">' + (kExp ? "▾ Lv 1–10" : "▸ Lv 1–10") + '</button>' +
                        (isKPicker ? '<button type="button" class="' + (kSel ? "btn-dark-pill" : "btn-gold-cta") + '" data-b-set-kinsect="' + esc(k.slug) + '">' + (kSel ? "Selezionato" : "Scegli") + '</button>' : '') +
                      '</div>' +
                    '</div>' +
                    (kExp
                      ? '<div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(107,86,40,0.45);font-size:11px">' +
                          (k.bonuses || []).map(function (b) {
                            var desc = (D.kinsectBonusDescriptions && D.kinsectBonusDescriptions[b]) || "";
                            return '<div style="margin-bottom:3px"><strong style="color:var(--accent-ochre)">' + esc(b) + ':</strong> ' + esc(desc) + '</div>';
                          }).join("") +
                          '<div style="overflow-x:auto;margin-top:6px"><table class="font-mono tabular-nums" style="width:100%;border-collapse:collapse;font-size:11px"><thead><tr style="border-bottom:1px solid var(--border-hairline);color:var(--ink-muted)"><th style="text-align:left;padding:3px">Lv</th><th style="text-align:right;padding:3px">Pot</th><th style="text-align:right;padding:3px">Vel</th><th style="text-align:right;padding:3px">Res</th><th style="text-align:right;padding:3px">Polv</th></tr></thead><tbody>' +
                            (k.levels || []).map(function (lv) {
                              return '<tr style="' + (lv.level === 10 ? "color:var(--accent-ochre);font-weight:700" : "color:var(--ink-secondary)") + '"><td style="padding:2px 3px">Lv ' + lv.level + '</td><td style="text-align:right;padding:2px 3px">' + lv.power + '</td><td style="text-align:right;padding:2px 3px">' + lv.speed + '</td><td style="text-align:right;padding:2px 3px">' + lv.stamina + '</td><td style="text-align:right;padding:2px 3px">' + lv.powderEffect + '</td></tr>';
                            }).join("") +
                          '</tbody></table></div>' +
                        '</div>'
                      : '') +
                  '</div>'
                );
              }).join("") +
            '</div>';
        } else if (state.modal.type === "settings") {
          title = "Opzioni & Salvataggio";
          subtitle = "Archivio Offline · Sincronizzato " + D.exportedAt.slice(0, 10);
          body =
            '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
              '<button type="button" id="offline-export-json" class="btn-gold-cta">Esporta JSON</button>' +
              '<button type="button" id="offline-reset-progress" style="padding:8px 14px;border-radius:8px;border:1px solid rgba(217,107,82,0.45);color:var(--accent-vermilion);font-size:12px;font-weight:700">Azzera dati salvati</button>' +
            '</div>' +
            '<p style="margin:0;font-size:12px;color:var(--ink-secondary)">Copia HTML autonoma e sincronizzata di The Forbidden Canteen: armature, armi, meta set e crea set funzionano offline e salvano nella memoria locale del browser.</p>';
        }

        root.innerHTML =
          '<div class="modal-backdrop" id="modal-backdrop">' +
            '<div class="modal-shell">' +
              '<div class="modal-head">' +
                '<div style="min-width:0"><div style="font-size:11px;font-weight:600;text-transform:uppercase;color:var(--accent-ochre)">' + esc(subtitle) + '</div><h2 class="font-editorial" style="margin:2px 0 0;font-size:18px;font-weight:700">' + esc(title) + '</h2></div>' +
                '<button type="button" id="modal-close-btn" style="padding:6px 10px;font-size:16px;color:var(--ink-on-dark)">✕</button>' +
              '</div>' +
              '<div class="modal-body">' + body + '</div>' +
            '</div>' +
          '</div>';
      }

      function render() {
        var activeEl = document.activeElement;
        var activeId = activeEl && activeEl.id ? activeEl.id : null;
        var selStart = activeEl && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;

        renderHeader();
        var main = document.getElementById("app-main");
        if (state.page === "landing") main.innerHTML = renderLanding();
        else if (state.page === "collection") main.innerHTML = renderCollection();
        else if (state.page === "weapons") main.innerHTML = renderWeaponsPage();
        else if (state.page === "set-builder") main.innerHTML = renderSetBuilderPage();
        else if (state.page === "forum") {
          main.innerHTML =
            '<section style="max-width:46rem;margin:24px auto;border-radius:16px;border:1px solid rgba(156,126,59,0.75);background:var(--bg-paper);padding:28px;box-shadow:var(--paper-shadow);text-align:center">' +
              '<div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.22em;color:var(--accent-ochre);margin-bottom:8px">The Forbidden Canteen · Copia Offline</div>' +
              '<div class="fit-title-wrap"><h1 class="font-tall-display font-tall-display-condensed" data-fit-title="clamp(2.8rem, 10vw, 5.2rem)" style="margin:0 0 10px;font-size:clamp(2.8rem, 10vw, 5.2rem);color:var(--ink-primary)">Forum &amp; Chat 1-a-1</h1></div>' +
              '<p style="margin:0 0 18px;font-size:14px;color:var(--ink-secondary);line-height:1.6">Il Forum pubblico e le Chat private 1-a-1 richiedono la connessione al server online della Gilda. Tutte le altre sezioni (Cassa Oggetti, Armature, 14 Categorie Armi, Crea Set e Set Salvati) sono attive anche qui offline.</p>' +
              '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">' +
                '<button type="button" class="btn-gold-cta" data-nav="landing">Torna alla Panoramica</button>' +
                '<button type="button" class="btn-outline-cta" data-nav="collection">Cassa Oggetti</button>' +
              '</div>' +
            '</section>';
        }
        else main.innerHTML = renderArmorsPage();

        renderModal();
        fitDisplayTitles();

        if (activeId) {
          var el = document.getElementById(activeId);
          if (el) {
            el.focus();
            if (selStart !== null && typeof el.setSelectionRange === "function") {
              try { el.setSelectionRange(selStart, selStart); } catch (e) {}
            }
          }
        }
      }

      function fitDisplayTitles() {
        var els = document.querySelectorAll("[data-fit-title]");
        els.forEach(function (textEl) {
          var wrap = textEl.parentElement;
          if (!wrap) return;
          var targetFs = textEl.getAttribute("data-fit-title") || "";
          textEl.style.fontSize = targetFs;
          var available = wrap.clientWidth;
          if (available <= 0) return;
          var safeW = Math.max(0, available - 8);
          var visualW = textEl.scrollWidth * 0.84;
          if (visualW > safeW && visualW > 0) {
            var computed = parseFloat(window.getComputedStyle(textEl).fontSize);
            if (isFinite(computed) && computed > 0) {
              var scaled = Math.max(18, Math.floor(((computed * safeW) / visualW) * 10) / 10);
              textEl.style.fontSize = scaled + "px";
            }
          }
        });
      }

      document.addEventListener("click", function (e) {
        if (!e.target || typeof e.target.closest !== "function") return;
        var t = e.target.closest("[data-nav],[data-open-modal],[data-open-kinsects],[data-toggle-meta],[data-piece],[data-jump-weapon],[data-jump-element],[data-select-armor],[data-toggle-expand],[data-toggle-rank-section],[data-rank-scope],[data-fullset],[data-toggle-rank],[data-open-rank-modal],[data-comp],[data-skill-search],[data-skill-jump],[data-wtab],[data-w-comp],[data-w-expand-cat],[data-w-expand-tree],[data-w-stage],[data-w-tree],[data-b-preset],[data-b-load],[data-b-pick-armor],[data-b-clear-slot],[data-b-jewel],[data-b-pick-kinsect],[data-b-set-kinsect],[data-kinsect-att],[data-kinsect-expand],[data-b-set-weapon],[data-b-set-armor],[data-b-set-jewel],[data-picker-rank],#modal-close-btn,#modal-backdrop,#clear-we-btn,#toggle-mats-btn,#expand-all-btn,#collapse-all-btn,#reset-filters-btn,#reset-w-filters-btn,#b-save-btn,#b-reset-btn,#offline-export-json,#offline-reset-progress");
        if (!t) return;
        if (t.id === "modal-backdrop" && e.target !== t) return;

        if (t.hasAttribute("data-nav")) { navigate(t.getAttribute("data-nav")); return; }
        if (t.hasAttribute("data-open-modal")) { state.pickerSearch = ""; state.modal = { type: t.getAttribute("data-open-modal") }; render(); return; }
        if (t.hasAttribute("data-open-kinsects")) { state.pickerSearch = ""; state.kinsectAttack = "ALL"; state.kinsectDust = "ALL"; state.expandedKinsectSlug = null; state.modal = { type: "kinsects" }; render(); return; }
        if (t.id === "modal-close-btn" || t.id === "modal-backdrop") { state.modal = null; render(); return; }
        if (t.hasAttribute("data-toggle-meta")) {
          var mid = t.getAttribute("data-toggle-meta");
          state.expandedMetaIds[mid] = !state.expandedMetaIds[mid];
          render(); return;
        }
        if (t.hasAttribute("data-piece")) {
          var p = t.getAttribute("data-piece").split(":");
          togglePiece(Number(p[0]), p[1], Number(p[2]));
          return;
        }
        if (t.hasAttribute("data-jump-weapon")) {
          state.weaponFilter = t.getAttribute("data-jump-weapon");
          state.search = ""; state.elementFilter = null; state.modal = null;
          navigate("armors"); return;
        }
        if (t.hasAttribute("data-jump-element")) {
          state.elementFilter = t.getAttribute("data-jump-element");
          state.modal = null;
          navigate("armors"); return;
        }
        if (t.hasAttribute("data-skill-jump")) {
          state.search = t.getAttribute("data-skill-jump");
          state.modal = null;
          if (state.page === "landing" || state.page === "collection" || state.page === "weapons" || state.page === "set-builder") navigate("armors");
          else render();
          return;
        }
        if (t.hasAttribute("data-skill-search")) {
          state.search = t.getAttribute("data-skill-search");
          render(); return;
        }
        if (t.hasAttribute("data-wtab")) {
          state.weaponsTab = t.getAttribute("data-wtab"); render(); return;
        }
        if (t.hasAttribute("data-select-armor")) {
          var sid = Number(t.getAttribute("data-select-armor"));
          state.selectedArmorId = sid;
          if (window.innerWidth < 1024) state.modal = { type: "detail", armorId: sid };
          render(); return;
        }
        if (t.hasAttribute("data-toggle-expand")) {
          var eid = t.getAttribute("data-toggle-expand");
          state.expandedIds[eid] = !state.expandedIds[eid]; render(); return;
        }
        if (t.hasAttribute("data-toggle-rank-section")) {
          var rsec = t.getAttribute("data-toggle-rank-section");
          state.expandedRanks[rsec] = !state.expandedRanks[rsec]; render(); return;
        }
        if (t.hasAttribute("data-rank-scope")) {
          var rs = t.getAttribute("data-rank-scope");
          state.armorRankFilter = rs; state.starTier = "ALL";
          if (rs === "L") state.expandedRanks = { L: true, H: false };
          else if (rs === "H") state.expandedRanks = { L: false, H: true };
          render(); return;
        }
        if (t.hasAttribute("data-fullset")) {
          toggleFullSet(Number(t.getAttribute("data-fullset"))); return;
        }
        if (t.hasAttribute("data-toggle-rank")) {
          var tr = t.getAttribute("data-toggle-rank").split(":");
          toggleRank(Number(tr[0]), tr[1]); return;
        }
        if (t.hasAttribute("data-open-rank-modal")) {
          var orm = t.getAttribute("data-open-rank-modal").split(":");
          state.modal = { type: "rank", armorId: Number(orm[0]), rank: orm[1] }; render(); return;
        }
        if (t.hasAttribute("data-comp")) {
          state.completion = t.getAttribute("data-comp"); render(); return;
        }
        if (t.id === "clear-we-btn") {
          state.weaponFilter = null; state.elementFilter = null; render(); return;
        }
        if (t.id === "toggle-mats-btn") {
          state.showMaterials = !state.showMaterials; render(); return;
        }
        if (t.id === "expand-all-btn") {
          if (state.armorRankFilter !== "H") {
            state.expandedRanks.L = true;
            filterArmors("L").forEach(function (a) { state.expandedIds["L-" + a.id] = true; });
          }
          if (state.armorRankFilter !== "L") {
            state.expandedRanks.H = true;
            filterArmors("H").forEach(function (a) { state.expandedIds["H-" + a.id] = true; });
          }
          render(); return;
        }
        if (t.id === "collapse-all-btn") {
          if (Object.keys(state.expandedIds).length > 0) state.expandedIds = {};
          else if (state.armorRankFilter === "ALL") state.expandedRanks = { L: false, H: false };
          render(); return;
        }
        if (t.id === "reset-filters-btn") {
          state.search = ""; state.completion = "all"; state.starTier = "ALL";
          state.weaponFilter = null; state.elementFilter = null; state.armorRankFilter = "ALL";
          render(); return;
        }
        if (t.hasAttribute("data-w-comp")) {
          state.weaponCompletion = t.getAttribute("data-w-comp"); render(); return;
        }
        if (t.hasAttribute("data-w-expand-cat")) {
          var wcId = t.getAttribute("data-w-expand-cat");
          state.expandedWeaponCats[wcId] = !state.expandedWeaponCats[wcId]; render(); return;
        }
        if (t.hasAttribute("data-w-expand-tree")) {
          var wtId = Number(t.getAttribute("data-w-expand-tree"));
          state.expandedWeaponTrees[wtId] = !state.expandedWeaponTrees[wtId]; render(); return;
        }
        if (t.hasAttribute("data-w-stage")) {
          var wsParts = t.getAttribute("data-w-stage").split(":");
          toggleWeaponStage(Number(wsParts[0]), Number(wsParts[1])); return;
        }
        if (t.hasAttribute("data-w-tree")) {
          toggleWeaponTree(Number(t.getAttribute("data-w-tree"))); return;
        }
        if (t.id === "reset-w-filters-btn") {
          state.weaponSearch = ""; state.weaponCompletion = "all"; state.weaponCategory = "ALL"; state.weaponRarity = "ALL"; state.weaponElement = null;
          render(); return;
        }
        if (t.hasAttribute("data-b-preset")) {
          var pid = t.getAttribute("data-b-preset");
          var foundP = D.samplePresetBuilds.find(function (x) { return x.id === pid; });
          if (foundP) { state.activeBuild = JSON.parse(JSON.stringify(foundP.build)); saveBuilder(); render(); }
          return;
        }
        if (t.hasAttribute("data-b-load")) {
          var sbid = t.getAttribute("data-b-load");
          var foundS = state.savedBuilds.find(function (x) { return x.id === sbid; });
          if (foundS) { state.activeBuild = JSON.parse(JSON.stringify(foundS.build)); saveBuilder(); render(); }
          return;
        }
        if (t.id === "b-save-btn") {
          var copy = JSON.parse(JSON.stringify(state.activeBuild));
          copy.name = (copy.name || "").trim() || "Nuovo Set Cacciatore";
          state.savedBuilds = [{ id: "sb_" + Date.now(), savedAt: Date.now(), build: copy }].concat(state.savedBuilds).slice(0, 12);
          saveBuilder(); render(); return;
        }
        if (t.id === "b-reset-btn") {
          state.activeBuild = { name: "Nuovo Set Cacciatore", weapon: null, pieces: {} };
          saveBuilder(); render(); return;
        }
        if (t.hasAttribute("data-b-pick-armor")) {
          state.pickerSearch = "";
          state.modal = { type: "builder-armor", slot: Number(t.getAttribute("data-b-pick-armor")) };
          render(); return;
        }
        if (t.hasAttribute("data-b-clear-slot")) {
          var cs = Number(t.getAttribute("data-b-clear-slot"));
          if (state.activeBuild.pieces) delete state.activeBuild.pieces[cs];
          saveBuilder(); render(); return;
        }
        if (t.hasAttribute("data-b-jewel")) {
          var jp = t.getAttribute("data-b-jewel").split(":");
          state.pickerSearch = "";
          state.modal = { type: "builder-jewel", target: jp[0], index: Number(jp[1]), maxLevel: Number(jp[2]) };
          render(); return;
        }
        if (t.hasAttribute("data-picker-rank")) {
          state.pickerRankFilter = t.getAttribute("data-picker-rank"); render(); return;
        }
        if (t.hasAttribute("data-b-pick-kinsect")) {
          if (state.activeBuild.weapon && isInsectGlaiveName(state.activeBuild.weapon.weaponClassName)) {
            state.pickerSearch = ""; state.kinsectAttack = "ALL"; state.kinsectDust = "ALL";
            state.expandedKinsectSlug = state.activeBuild.weapon.kinsectSlug || null;
            state.modal = { type: "builder-kinsect" }; render();
          }
          return;
        }
        if (t.hasAttribute("data-b-set-kinsect")) {
          if (state.activeBuild.weapon && isInsectGlaiveName(state.activeBuild.weapon.weaponClassName)) {
            var kSlug = t.getAttribute("data-b-set-kinsect") || undefined;
            state.activeBuild.weapon.kinsectSlug = kSlug;
            state.modal = null; saveBuilder(); render();
          }
          return;
        }
        if (t.hasAttribute("data-kinsect-att")) {
          state.kinsectAttack = t.getAttribute("data-kinsect-att"); render(); return;
        }
        if (t.hasAttribute("data-kinsect-expand")) {
          var ke = t.getAttribute("data-kinsect-expand");
          state.expandedKinsectSlug = state.expandedKinsectSlug === ke ? null : ke;
          render(); return;
        }
        if (t.hasAttribute("data-b-set-weapon")) {
          var wt = D.weaponTrees.find(function (x) { return x.id === Number(t.getAttribute("data-b-set-weapon")); });
          if (wt) {
            var last = wt.stages[wt.stages.length - 1];
            var slots = (last && last.slots) || [3, 1];
            var innate = wt.innateSkills && wt.innateSkills[0];
            var keepKinsect =
              isInsectGlaiveName(wt.weaponClassName) &&
              state.activeBuild.weapon &&
              isInsectGlaiveName(state.activeBuild.weapon.weaponClassName)
                ? state.activeBuild.weapon.kinsectSlug
                : undefined;
            state.activeBuild.weapon = {
              weaponClassName: wt.weaponClassName,
              customName: last ? last.name : wt.treeName,
              element: wt.element,
              tierId: "high-r7",
              slots: slots.slice(),
              innateSkillName: innate ? innate.name : undefined,
              innateSkillLevel: innate ? innate.level : undefined,
              jewels: slots.map(function () { return null; }),
              weaponTreeId: wt.id,
              kinsectSlug: keepKinsect
            };
            state.modal = null; saveBuilder(); render();
          }
          return;
        }
        if (t.hasAttribute("data-b-set-armor")) {
          var ba = t.getAttribute("data-b-set-armor").split(":");
          var bSl = Number(ba[0]), bAid = Number(ba[1]), bR = ba[2], bVar = ba[3];
          var bArmor = D.armors.find(function (x) { return x.id === bAid; });
          var bSlots = bArmor ? getArmorPieceSlots(bArmor, bR, bSl, bVar) : (bR === "L" ? [1] : (bVar === "β" ? [3, 1] : [2, 1]));
          if (!state.activeBuild.pieces) state.activeBuild.pieces = {};
          state.activeBuild.pieces[bSl] = {
            armorId: bAid, rank: bR, variant: bVar, slots: bSlots, jewels: bSlots.map(function () { return null; })
          };
          state.modal = null; saveBuilder(); render(); return;
        }
        if (t.hasAttribute("data-b-set-jewel")) {
          var sj = t.getAttribute("data-b-set-jewel").split(":");
          var sTgt = sj[0], sIdx = Number(sj[1]), sId = sj[2] || null;
          if (sTgt === "weapon" && state.activeBuild.weapon) {
            state.activeBuild.weapon.jewels[sIdx] = sId;
          } else if (state.activeBuild.pieces && state.activeBuild.pieces[Number(sTgt)]) {
            state.activeBuild.pieces[Number(sTgt)].jewels[sIdx] = sId;
          }
          state.modal = null; saveBuilder(); render(); return;
        }
        if (t.id === "offline-export-json") {
          var blob = new Blob([JSON.stringify({ game: "Monster Hunter Wilds", version: 2, progress: state.progress, weaponProgress: state.weaponProgress }, null, 2)], { type: "application/json" });
          var u = URL.createObjectURL(blob);
          var a = document.createElement("a"); a.href = u; a.download = "mhwilds-registro-armature.json";
          a.click(); URL.revokeObjectURL(u); return;
        }
        if (t.id === "offline-reset-progress") {
          state.progress = {}; state.weaponProgress = {}; saveProgress(); state.modal = null; render(); return;
        }
      });

      document.addEventListener("input", function (e) {
        if (e.target.id === "rank-search") { state.search = e.target.value; render(); }
        if (e.target.id === "weapon-search") { state.weaponSearch = e.target.value; render(); }
        if (e.target.id === "skills-search-input") { state.skillsSearch = e.target.value; render(); }
        if (e.target.id === "picker-search-input") { state.pickerSearch = e.target.value; render(); }
        if (e.target.id === "b-name-input") { state.activeBuild.name = e.target.value; saveBuilder(); }
      });

      document.addEventListener("change", function (e) {
        if (e.target.id === "star-select") { state.starTier = e.target.value; render(); }
        if (e.target.id === "weapon-cat-select") { state.weaponCategory = e.target.value; render(); }
        if (e.target.id === "weapon-rarity-select") { state.weaponRarity = e.target.value; render(); }
        if (e.target.id === "weapon-el-select") { state.weaponElement = e.target.value || null; render(); }
        if (e.target.id === "picker-class-select") { state.pickerClassFilter = e.target.value; render(); }
        if (e.target.id === "kinsect-dust-select") { state.kinsectDust = e.target.value; render(); }
      });

      window.addEventListener("hashchange", function () {
        state.page = pageFromHash();
        if (state.page === "rank-L") { state.armorRankFilter = "L"; state.expandedRanks = { L: true, H: false }; }
        else if (state.page === "rank-H") { state.armorRankFilter = "H"; state.expandedRanks = { L: false, H: true }; }
        else if (state.page === "armors") { state.armorRankFilter = "ALL"; }
        render();
      });

      var bgImg = document.getElementById("bg-parallax-img");
      if (bgImg) bgImg.src = asset("/assets/aistudio/wilds_background_dbf3db3d.jpg");

      var rafId = 0;
      window.addEventListener("scroll", function () {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () {
          if (!bgImg) return;
          var off = Math.min((window.scrollY || 0) * 0.08, 60);
          bgImg.style.transform = "translate3d(0, -" + off + "px, 0) scale(1.04)";
        });
      }, { passive: true });

      window.addEventListener("resize", function () { fitDisplayTitles(); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { fitDisplayTitles(); });
      }

      render();
    })();
  </script>
</body>
</html>`;
}

export async function downloadOfflineHtml(
  progress: ProgressMap,
  weaponProgress: ProgressMap = {}
): Promise<void> {
  const assetMap = await buildInlinedAssetMap();
  const html = generateOfflineHtml(progress, assetMap, weaponProgress);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `mhwilds-registro-offline-${new Date().toISOString().slice(0, 10)}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
