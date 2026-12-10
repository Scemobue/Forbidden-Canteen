import React, { useMemo, useState } from "react";
import {
  Check,
  Download,
  FileCode2,
  RotateCcw,
  Search,
  Sparkles,
  Swords,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ArmorSet, PieceName, ProgressMap, RankCode } from "../types";
import { RANK_META, getArmorTierBadge } from "../data/wildsArmors";
import { getPieceCrafting } from "../data/wildsMaterials";
import {
  WILDS_SET_AND_GROUP_PROGRESSIONS,
  WILDS_SKILLS_DICTIONARY,
  getSkillDescription,
  getSkillMaxLevel,
} from "../data/wildsSkills";
import { ELEMENT_TYPES, WEAPON_CLASSES } from "../data/wildsWeaponsAndElements";
import {
  aggregateArmorSkills,
  exportProgressJson,
  makePieceKey,
  sanitizeProgressMap,
} from "../utils/progress";
import { downloadOfflineHtml } from "../utils/offlineHtmlExport";
import { ArmorArtwork, ArmorSlotIcon, ElementIcon, MaterialIcon } from "./Icons";
import { SettingsPWAInstallSection } from "./PWAInstallControl";

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  maxWidth = "max-w-3xl",
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidth} max-h-[92vh] sm:max-h-[88vh] flex flex-col rounded-[4px] border border-white/[0.1] bg-[var(--bg-paper)] text-[var(--ink-primary)] shadow-[var(--modal-shadow)] overflow-hidden`}
      >
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-white/[0.06] bg-[var(--bg-counter)] text-[var(--ink-primary)] flex items-center justify-between gap-3 sm:gap-4 shrink-0">
          <div className="min-w-0">
            {subtitle && (
              <div className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent-ochre)]">
                {subtitle}
              </div>
            )}
            <h2 className="font-editorial text-base sm:text-xl font-bold truncate">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra"
            className="p-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 sm:space-y-5">{children}</div>
      </div>
    </div>
  );
}

/* =========================================================
   1. RANK INFO & MATERIALS MODAL
   ========================================================= */
export function RankInfoModal({
  armor,
  rank,
  progress,
  onTogglePiece,
  onToggleRank,
  onClose,
}: {
  armor: ArmorSet;
  rank: RankCode;
  progress: ProgressMap;
  onTogglePiece: (armorId: number, rank: RankCode, slot: number) => void;
  onToggleRank: (armor: ArmorSet, rank: RankCode) => void;
  onClose: () => void;
}) {
  const meta = RANK_META[rank];
  const aggregated = aggregateArmorSkills(armor, rank, progress);
  const pieceDefense = armor.defense?.[rank];

  const missingTotals = useMemo(() => {
    const matMap = new Map<string, number>();
    let zennyTotal = 0;
    for (const slot of armor.availablePieces) {
      if (progress[makePieceKey(armor.id, rank, slot)]) continue;
      const craft = getPieceCrafting(armor.name, rank, slot);
      zennyTotal += craft.zennyCost;
      for (const m of craft.materials) {
        matMap.set(m.name, (matMap.get(m.name) || 0) + m.quantity);
      }
    }
    return {
      zennyTotal,
      materials: Array.from(matMap.entries()).map(([name, quantity]) => ({
        name,
        quantity,
      })),
    };
  }, [armor, rank, progress]);

  return (
    <ModalShell
      title={`${armor.name} — ${meta.label}`}
      subtitle={`${getArmorTierBadge(armor, rank)} · ${meta.starsLabel}${
        pieceDefense ? ` · Dif. ${pieceDefense}/pz` : ""
      }`}
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <ArmorArtwork armor={armor} size="md" />
          <div className="text-xs sm:text-[13px] text-[var(--ink-secondary)] space-y-1">
            <div>
              <strong className="text-[var(--ink-primary)]">Pezzi disponibili:</strong> {armor.availablePieces.length}
              {pieceDefense !== undefined && (
                <>
                  {" · "}
                  <strong className="text-[var(--ink-primary)]">Difesa base:</strong> {pieceDefense}/pz (
                  {pieceDefense * armor.availablePieces.length} set intero)
                </>
              )}
            </div>
            {armor.skillsByRank[rank]?.summaryNote && (
              <div>{armor.skillsByRank[rank]?.summaryNote}</div>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onToggleRank(armor, rank)}
          className="px-3.5 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          Alterna tutto il grado ({rank})
        </button>
      </div>

      {/* Missing Materials Summary */}
      <div className="rounded-[2px] mh-recessed-well p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Materiali ancora mancanti per completare il grado
          </h3>
          <span className="text-xs font-mono font-bold tabular-nums text-[var(--accent-ochre)]">
            Totale Zenny mancanti: {missingTotals.zennyTotal.toLocaleString("it-IT")} z
          </span>
        </div>

        {missingTotals.materials.length === 0 ? (
          <div className="text-xs font-semibold text-[var(--accent-pine-strong)] flex items-center gap-1.5">
            <Check className="w-4 h-4" />
            <span>Tutti i pezzi di questo grado risultano forgiati.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {missingTotals.materials.map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[2px] bg-[var(--bg-paper)] text-xs"
              >
                <span className="flex items-center gap-1.5 min-w-0 truncate">
                  <MaterialIcon name={m.name} sizeClass="w-4 h-4" />
                  <span className="truncate">{m.name}</span>
                </span>
                <span className="font-mono tabular-nums font-bold shrink-0">x{m.quantity}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Piece-by-piece breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {armor.availablePieces.map((slot) => {
          const craft = getPieceCrafting(armor.name, rank, slot);
          const pKey = craft.pieceName as PieceName;
          const checked = !!progress[makePieceKey(armor.id, rank, slot)];
          const rData = armor.skillsByRank[rank];
          const pieceSkills = (rData?.skills || []).filter(
            (s) => s.piece === craft.pieceName
          );
          const officialName = rData?.pieceNames?.[pKey];
          const alphaSlots = rData?.pieceSlots?.[pKey] || [];
          const betaSlots = rData?.betaPieceSlots?.[pKey] || [];
          return (
            <div
              key={slot}
              className={`rounded-[2px] p-3.5 space-y-2.5 ${
                checked
                  ? "bg-[#14241a] ring-1 ring-[var(--accent-pine)]/65"
                  : "mh-recessed-well"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onTogglePiece(armor.id, rank, slot)}
                  className="flex items-center gap-2 font-bold text-sm text-[var(--ink-primary)] cursor-pointer text-left min-w-0"
                >
                  <ArmorSlotIcon slot={slot} sizeClass="w-5 h-5" />
                  <span className="min-w-0">
                    <span className="block truncate">{officialName || craft.pieceName}</span>
                    {officialName && (
                      <span className="block text-[11px] font-mono font-normal text-[var(--ink-muted)]">
                        {craft.pieceName}
                        {alphaSlots.length > 0 && ` · α ${alphaSlots.map((n) => `[${n}]`).join("")}`}
                        {betaSlots.length > 0 && ` · β ${betaSlots.map((n) => `[${n}]`).join("")}`}
                      </span>
                    )}
                  </span>
                  <span
                    className={`w-4 h-4 rounded-[2px] inline-flex items-center justify-center shrink-0 ${
                      checked
                        ? "bg-[var(--accent-pine)] text-[#091a0f]"
                        : "border border-white/25"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                </button>
                <span className="text-xs font-mono font-bold tabular-nums text-[var(--accent-ochre)] shrink-0">
                  {craft.zennyCost.toLocaleString("it-IT")} z
                </span>
              </div>

              <div className="space-y-1 text-xs">
                {pieceSkills.map((sk, idx) => (
                  <div
                    key={`${sk.name}-${idx}`}
                    className="flex items-center justify-between text-[var(--ink-secondary)]"
                  >
                    <span className="flex items-center gap-1">
                      {(sk.isSetSkill || sk.isGroupSkill) && (
                        <Sparkles className="w-3 h-3 text-[var(--accent-ochre)]" />
                      )}
                      <span>{sk.name}</span>
                    </span>
                    <span className="tabular-nums font-semibold">
                      {sk.isSetSkill || sk.isGroupSkill ? "Set/Gruppo" : `Lv ${sk.level}`}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/[0.06] space-y-1 text-xs">
                {craft.materials.map((mat) => (
                  <div
                    key={mat.name}
                    className="flex items-center justify-between text-[var(--ink-secondary)]"
                  >
                    <span className="flex items-center gap-1.5 min-w-0 truncate">
                      <MaterialIcon name={mat.name} sizeClass="w-3.5 h-3.5" />
                      <span className="truncate">{mat.name}</span>
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[var(--ink-primary)]">
                      x{mat.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Skill Summary */}
      {aggregated.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Riepilogo Abilità Totali del Set
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {aggregated.map((sk) => (
              <div
                key={sk.name}
                className="p-3 rounded-[2px] mh-recessed-well"
              >
                <div className="flex items-center justify-between font-bold text-[var(--ink-primary)]">
                  <span>{sk.name}</span>
                  <span className="font-mono tabular-nums text-[var(--accent-pine-strong)]">
                    {sk.isExplicitSetSkill || sk.isGroupSkill
                      ? `${sk.equippedPiecesCount}/${sk.totalPiecesGrantingSkill} pz`
                      : `Lv ${sk.equippedLevel}/${sk.totalRankLevel}`}
                  </span>
                </div>
                <div className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                  {sk.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* =========================================================
   2. SKILLS DIRECTORY MODAL
   ========================================================= */
export function SkillsDirectoryModal({
  onSelectSkill,
  onClose,
}: {
  onSelectSkill: (skillName: string) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [skillType, setSkillType] = useState<"all" | "setgroup" | "standard">("all");

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return Object.keys(WILDS_SKILLS_DICTIONARY)
      .filter((name) => {
        const isSetGroup = Boolean(WILDS_SET_AND_GROUP_PROGRESSIONS[name]);
        if (skillType === "setgroup" && !isSetGroup) return false;
        if (skillType === "standard" && isSetGroup) return false;
        if (!q) return true;
        return (
          name.toLowerCase().includes(q) ||
          WILDS_SKILLS_DICTIONARY[name].toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.localeCompare(b, "it"));
  }, [query, skillType]);

  return (
    <ModalShell
      title="Dizionario Abilità di Wilds"
      subtitle="Abilità Set, Abilità di Gruppo & Standard"
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca per nome o effetto (es. Ferite, Frenesia, Affinità)..."
            className="w-full h-[38px] pl-9 pr-8 rounded-[2px] border-0 mh-recessed-well text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Svuota ricerca abilità"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-4 border-b border-white/[0.06] sm:border-b-0 shrink-0">
          {(
            [
              { id: "all", label: "Tutte" },
              { id: "setgroup", label: "Set & Gruppo" },
              { id: "standard", label: "Standard" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSkillType(t.id)}
              className={`pb-1.5 px-0.5 text-xs cursor-pointer transition-colors whitespace-nowrap border-b-2 ${
                skillType === t.id
                  ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)] font-bold"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] font-semibold"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)] px-0.5">
        <span className="font-mono tabular-nums font-semibold">
          {entries.length} {entries.length === 1 ? "abilità trovata" : "abilità trovate"}
        </span>
        {(query || skillType !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSkillType("all");
            }}
            className="text-[var(--accent-vermilion)] font-semibold hover:underline cursor-pointer"
          >
            Ripristina ricerca
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="py-10 text-center space-y-2 rounded-[2px] mh-recessed-well">
          <p className="font-editorial text-sm font-bold text-[var(--ink-primary)]">
            Nessuna abilità trovata
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            Prova con un altro termine o cambia la categoria qui sopra.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {entries.map((name) => {
            const prog = WILDS_SET_AND_GROUP_PROGRESSIONS[name];
            return (
              <button
                key={name}
                type="button"
                onClick={() => {
                  onSelectSkill(name);
                  onClose();
                }}
                className="text-left p-3 rounded-[2px] mh-recessed-well hover:bg-[var(--bg-paper-elevated)] transition-colors space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[var(--ink-primary)] flex items-center gap-1.5">
                    {prog && <Sparkles className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />}
                    <span>{name}</span>
                  </span>
                  <span className="text-xs font-mono font-semibold tabular-nums text-[var(--accent-ochre)]">
                    Max Lv {getSkillMaxLevel(name)}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {getSkillDescription(name)}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </ModalShell>
  );
}

/* =========================================================
   3. WEAPONS & ELEMENTS MODAL
   ========================================================= */
export function WeaponElementModal({
  activeWeapon,
  activeElement,
  onSelectWeapon,
  onSelectElement,
  onClose,
}: {
  activeWeapon: string | null;
  activeElement: string | null;
  onSelectWeapon: (weaponName: string | null) => void;
  onSelectElement: (elementName: string | null) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"weapons" | "elements">("weapons");

  return (
    <ModalShell
      title="Guida Armi & Elementi di Wilds"
      subtitle="Fai clic su un'arma o elemento per filtrare le armature consigliate"
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="flex items-center gap-5 border-b border-white/[0.06]">
        <button
          type="button"
          onClick={() => setTab("weapons")}
          className={`pb-2 px-0.5 text-xs font-bold cursor-pointer border-b-2 transition-colors ${
            tab === "weapons"
              ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
              : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          }`}
        >
          14 Classi d&apos;Arma
        </button>
        <button
          type="button"
          onClick={() => setTab("elements")}
          className={`pb-2 px-0.5 text-xs font-bold cursor-pointer border-b-2 transition-colors ${
            tab === "elements"
              ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
              : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          }`}
        >
          10 Elementi &amp; Status
        </button>
      </div>

      {tab === "weapons" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {WEAPON_CLASSES.map((w) => {
            const isSelected = activeWeapon === w.name;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  onSelectWeapon(isSelected ? null : w.name);
                  onClose();
                }}
                className={`text-left p-3.5 rounded-[2px] transition-colors space-y-2 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--accent-ochre-soft)] ring-1 ring-[var(--accent-ochre)]/65"
                    : "mh-recessed-well hover:bg-[var(--bg-paper-elevated)]"
                }`}
              >
                <div className="flex items-center gap-3">
                  {w.icon ? (
                    <img
                      src={w.icon}
                      alt={w.name}
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 object-contain weapon-ink-icon shrink-0"
                    />
                  ) : (
                    <Swords className="w-6 h-6 text-[var(--accent-ochre)]" />
                  )}
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[var(--ink-primary)]">
                      {w.name}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {w.englishName} · {w.roleTag}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {w.playstyleNotes}
                </p>
                <div className="text-xs font-semibold text-[var(--accent-pine-strong)]">
                  Abilità chiave: {w.coreSkills.join(" · ")}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ELEMENT_TYPES.map((el) => {
            const isSelected = activeElement === el.shortName;
            return (
              <button
                key={el.id}
                type="button"
                onClick={() => {
                  onSelectElement(isSelected ? null : el.shortName);
                  onClose();
                }}
                className={`text-left p-3.5 rounded-[2px] transition-colors space-y-2 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--accent-ochre-soft)] ring-1 ring-[var(--accent-ochre)]/65"
                    : "mh-recessed-well hover:bg-[var(--bg-paper-elevated)]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ElementIcon element={el.shortName} sizeClass="w-6 h-6" />
                  <div>
                    <div className="font-bold text-sm text-[var(--ink-primary)]">
                      {el.name}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {el.type === "raw"
                        ? "Danno Fisico"
                        : el.type === "element"
                        ? "Elemento"
                        : "Status Alterato"}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{el.description}</p>
                <div className="text-xs text-[var(--ink-primary)]">
                  <strong>Efficace su:</strong> {el.weakMonsters.join(", ")}
                </div>
                <div className="text-xs font-semibold text-[var(--accent-pine-strong)]">
                  Abilità: {el.keySkills.join(" · ")}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </ModalShell>
  );
}

/* =========================================================
   4. PERSONALIZATION & BACKUP MODAL
   ========================================================= */
export function PersonalizationModal({
  progress,
  weaponProgress = {},
  onImportProgress,
  onResetProgress,
  onReplayIntro,
  onClose,
}: {
  progress: ProgressMap;
  weaponProgress?: ProgressMap;
  onImportProgress: (next: ProgressMap) => void;
  onResetProgress: () => void;
  onReplayIntro: () => void;
  onClose: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importOk, setImportOk] = useState(false);

  const handleDownloadBackup = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mhwilds-registro-armature-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    setImportOk(false);
    if (file.size > 512_000) {
      setImportError("Il file selezionato supera il limite massimo consentito (512 KB).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const candidate = parsed?.progress && typeof parsed.progress === "object"
          ? parsed.progress
          : parsed;
        const sanitized = sanitizeProgressMap(candidate);
        if (!sanitized) {
          setImportError("Formato file non valido o dati danneggiati.");
          return;
        }
        onImportProgress(sanitized);
        setImportOk(true);
      } catch {
        setImportError("Impossibile leggere il file JSON selezionato.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <ModalShell
      title="Opzioni & Salvataggio"
      subtitle="Backup Locale & Guida Rapida"
      onClose={onClose}
      maxWidth="max-w-xl"
    >
      {/* Backup Export / Import */}
      <div className="space-y-2.5">
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
          Esporta / Ripristina Progressi
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              void downloadOfflineHtml(progress, weaponProgress);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-b from-[#dfb85d] to-[#b58b32] text-[#14110a] hover:brightness-105 text-xs font-bold cursor-pointer"
          >
            <FileCode2 className="w-4 h-4" />
            <span>Scarica HTML Offline</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-counter)] text-[var(--ink-on-dark)] hover:opacity-90 text-xs font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Esporta JSON</span>
          </button>

          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-paper-elevated)] hover:bg-[var(--bg-paper-alt)] text-xs font-semibold cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Importa JSON</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              onClose();
              onReplayIntro();
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper-elevated)] hover:bg-[var(--bg-paper-alt)] text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Rivedi Guida</span>
          </button>
        </div>

        {importError && (
          <p className="text-xs font-semibold text-[var(--accent-vermilion)]">
            {importError}
          </p>
        )}
        {importOk && (
          <p className="text-xs font-semibold text-[var(--accent-pine)]">
            Progressi importati con successo.
          </p>
        )}
      </div>

      {/* App & Offline Install */}
      <SettingsPWAInstallSection />

      {/* Reset Progress */}
      <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-vermilion)]">
          Azzera Dati Salvati
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--accent-vermilion)]/40 text-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-soft)] text-xs font-semibold cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Azzera tutti i pezzi segnati</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[var(--ink-primary)]">
              Confermi l&apos;azzeramento definitivo?
            </span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
                onClose();
              }}
              className="px-3 py-1.5 rounded-lg bg-[var(--accent-vermilion)] text-white text-xs font-bold cursor-pointer"
            >
              Sì, azzera tutto
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold cursor-pointer"
            >
              Annulla
            </button>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

/* =========================================================
   5. EXPEDITION INTRO MODAL
   ========================================================= */
export function BootIntroModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalShell
      title="Benvenuto a The Forbidden Canteen"
      subtitle="Monster Hunter Wilds · Forum, Chat &amp; Armature"
      onClose={onClose}
      maxWidth="max-w-lg"
    >
      <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] h-40">
        <img
          src="/assets/aistudio/wilds_Landing_boxtext_4063e9d1.jpeg"
          alt="The Forbidden Canteen — Monster Hunter Wilds"
          width={1000}
          height={563}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="space-y-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
        <p>
          Benvenuto nella taverna e archivio da campo di{" "}
          <strong className="text-[var(--ink-primary)]">Monster Hunter Wilds</strong>: uno spazio
          condiviso per discutere nel <strong className="text-[var(--ink-primary)]">Forum &amp; Chat 1-a-1</strong> e
          tracciare tutte le armature di <strong className="text-[var(--ink-primary)]">Basso Grado (1★–4★)</strong> e{" "}
          <strong className="text-[var(--ink-primary)]">Alto Grado (5★–8★, α / β / γ)</strong>.
        </p>
        <ul className="space-y-1.5 text-xs">
          <li>• <strong>Forum &amp; Chat 1-a-1:</strong> registra un nickname univoco protetto da password (3–20 caratteri), pubblica post o commenti (max 300 battute) e clicca un nickname per aprire una chat privata.</li>
          <li>• <strong>Tracker Armature &amp; Meta Set:</strong> segna i singoli pezzi (o doppio clic sul set completo) con materiali, Set Bonus e debolezze.</li>
          <li>• <strong>Salvataggio automatico:</strong> i tuoi progressi restano salvati nel browser e puoi esportarli in JSON o HTML offline.</li>
        </ul>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="w-full py-2.5 rounded-lg bg-gradient-to-b from-[#dfb85d] to-[#b58b32] text-[#14110a] hover:brightness-105 text-sm font-bold cursor-pointer shadow"
      >
        Entra nella Canteen
      </button>
    </ModalShell>
  );
}
