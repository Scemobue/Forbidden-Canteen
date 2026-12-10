import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Swords } from "lucide-react";
import { ELEMENT_TYPES, WEAPON_CLASSES } from "../data/wildsWeaponsAndElements";
import { ElementIcon } from "./Icons";

function useDismissPopover(
  containerRef: React.RefObject<HTMLDivElement | null>,
  open: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [containerRef, open, onClose]);
}

interface WeaponCategoryPopoverProps {
  value: string;
  onChange: (categoryId: string) => void;
  counts?: Record<string, { done: number; total: number }>;
  align?: "left" | "right";
}

export function WeaponCategoryPopover({
  value,
  onChange,
  counts,
  align = "left",
}: WeaponCategoryPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  useDismissPopover(containerRef, open, () => setOpen(false));

  const activeCat = WEAPON_CLASSES.find((wc) => wc.id === value);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`h-[38px] px-3 rounded-[2px] text-xs font-semibold inline-flex items-center justify-between gap-2 transition-colors whitespace-nowrap cursor-pointer ${
          activeCat
            ? "bg-[var(--accent-ochre-soft)] text-[var(--accent-ochre)] ring-1 ring-[var(--accent-ochre)]/55"
            : "mh-recessed-well text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          {activeCat?.icon ? (
            <img
              src={activeCat.icon}
              alt=""
              aria-hidden="true"
              className="w-4 h-4 object-contain weapon-ink-icon shrink-0"
            />
          ) : (
            <Swords className="w-3.5 h-3.5 text-[var(--accent-ochre)] shrink-0" />
          )}
          <span className="truncate">
            {activeCat ? activeCat.name : "Classe: Tutte"}
          </span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Seleziona classe arma"
          className={`absolute z-50 mt-2 w-[310px] sm:w-[460px] rounded-[4px] border border-white/[0.1] bg-[var(--bg-paper)] p-2.5 shadow-[var(--modal-shadow)] space-y-2 ${
            align === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0"
          }`}
        >
          <div className="flex items-center justify-between px-1.5 pb-1.5 border-b border-white/[0.06]">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[var(--accent-ochre)]">
              Classe Arma (14)
            </span>
            {value !== "ALL" && (
              <button
                type="button"
                onClick={() => {
                  onChange("ALL");
                  setOpen(false);
                }}
                className="text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                Mostra tutte
              </button>
            )}
          </div>

          <button
            type="button"
            role="option"
            aria-selected={value === "ALL"}
            onClick={() => {
              onChange("ALL");
              setOpen(false);
            }}
            className={`w-full px-2.5 py-2 rounded-[2px] text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
              value === "ALL"
                ? "mh-tactile-cta font-bold"
                : "text-[var(--ink-secondary)] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <span>Tutte le 14 classi</span>
            {value === "ALL" && <Check className="w-3.5 h-3.5" />}
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 max-h-[300px] overflow-y-auto pr-0.5">
            {WEAPON_CLASSES.map((wc) => {
              const active = value === wc.id;
              const stat = counts?.[wc.id];
              return (
                <button
                  key={wc.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(active ? "ALL" : wc.id);
                    setOpen(false);
                  }}
                  className={`px-2.5 py-2 rounded-[2px] text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer text-left ${
                    active
                      ? "mh-tactile-cta font-bold"
                      : "text-[var(--ink-secondary)] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {wc.icon && (
                      <img
                        src={wc.icon}
                        alt=""
                        aria-hidden="true"
                        className={`w-4 h-4 object-contain shrink-0 ${
                          active ? "" : "weapon-ink-icon"
                        }`}
                      />
                    )}
                    <span className="truncate">{wc.name}</span>
                  </span>
                  {stat ? (
                    <span
                      className={`text-[11px] font-mono tabular-nums shrink-0 ${
                        active ? "text-[#12100d]/85" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {stat.done}/{stat.total}
                    </span>
                  ) : active ? (
                    <Check className="w-3.5 h-3.5 shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface WeaponElementPopoverProps {
  value: string | null;
  onChange: (elementName: string | null) => void;
  align?: "left" | "right";
}

export function WeaponElementPopover({
  value,
  onChange,
  align = "left",
}: WeaponElementPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  useDismissPopover(containerRef, open, () => setOpen(false));

  const activeElement = value
    ? ELEMENT_TYPES.find((el) => el.name.toLowerCase() === value.toLowerCase())
    : undefined;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`h-[38px] px-3 rounded-[2px] text-xs font-semibold inline-flex items-center justify-between gap-2 transition-colors whitespace-nowrap cursor-pointer ${
          activeElement
            ? "bg-[var(--accent-ochre-soft)] text-[var(--accent-ochre)] ring-1 ring-[var(--accent-ochre)]/55"
            : "mh-recessed-well text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <ElementIcon
            element={activeElement?.name || "Attacco Fisico"}
            sizeClass="w-3.5 h-3.5"
          />
          <span className="truncate">
            {activeElement
              ? activeElement.id === "raw"
                ? "Attacco Fisico"
                : activeElement.shortName
              : "Elemento: Tutti"}
          </span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Seleziona elemento o status"
          className={`absolute z-50 mt-2 w-[280px] sm:w-[340px] rounded-[4px] border border-white/[0.1] bg-[var(--bg-paper)] p-2.5 shadow-[var(--modal-shadow)] space-y-2 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="flex items-center justify-between px-1.5 pb-1.5 border-b border-white/[0.06]">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[var(--accent-ochre)]">
              Elemento / Status
            </span>
            {value !== null && (
              <button
                type="button"
                onClick={() => {
                  onChange(null);
                  setOpen(false);
                }}
                className="text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                Mostra tutti
              </button>
            )}
          </div>

          <button
            type="button"
            role="option"
            aria-selected={value === null}
            onClick={() => {
              onChange(null);
              setOpen(false);
            }}
            className={`w-full px-2.5 py-2 rounded-[2px] text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
              value === null
                ? "mh-tactile-cta font-bold"
                : "text-[var(--ink-secondary)] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <span>Tutti gli elementi</span>
            {value === null && <Check className="w-3.5 h-3.5" />}
          </button>

          <div className="grid grid-cols-2 gap-1">
            {ELEMENT_TYPES.map((el) => {
              const active =
                value !== null && value.toLowerCase() === el.name.toLowerCase();
              return (
                <button
                  key={el.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(active ? null : el.name);
                    setOpen(false);
                  }}
                  className={`px-2.5 py-2 rounded-[2px] text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer text-left ${
                    active
                      ? "mh-tactile-cta font-bold"
                      : "text-[var(--ink-secondary)] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <ElementIcon element={el.name} sizeClass="w-3.5 h-3.5" />
                    <span className="truncate">
                      {el.id === "raw" ? "Att. Fisico" : el.shortName}
                    </span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
