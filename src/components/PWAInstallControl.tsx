import { useState } from "react";
import {
  CheckCircle2,
  Download,
  PlusSquare,
  Share,
  Smartphone,
  WifiOff,
  X,
} from "lucide-react";
import { useOnlineStatus, usePWAInstall } from "../hooks/usePWAInstall";

function IosInstallGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Installa su iOS e iPadOS"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-[4px] border border-white/[0.12] bg-[var(--bg-paper)] text-[var(--ink-primary)] shadow-[var(--modal-shadow)] overflow-hidden">
        <div className="px-4 py-3.5 border-b border-white/[0.06] bg-[var(--bg-counter)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Smartphone className="w-4 h-4 text-[var(--accent-ochre)] shrink-0" />
            <h2 className="font-editorial text-base font-bold truncate">
              Installa come App su iPhone / iPad
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi guida installazione"
            className="p-1.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 text-sm text-[var(--ink-secondary)]">
          <p className="leading-relaxed">
            Aggiungi <strong className="text-[var(--ink-primary)]">The Forbidden Canteen</strong> alla schermata Home per avviarla a schermo intero e consultare l&apos;armeria anche offline:
          </p>
          <ol className="space-y-3 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5 rounded-[2px] mh-recessed-well p-3">
              <Share className="w-4 h-4 text-[var(--accent-ochre)] shrink-0 mt-0.5" />
              <span>
                1. Tocca il pulsante <strong className="text-[var(--ink-primary)]">Condividi</strong> nella barra di Safari.
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-[2px] mh-recessed-well p-3">
              <PlusSquare className="w-4 h-4 text-[var(--accent-ochre)] shrink-0 mt-0.5" />
              <span>
                2. Scorri e seleziona{" "}
                <strong className="text-[var(--ink-primary)]">Aggiungi alla schermata Home</strong>, poi conferma con{" "}
                <strong className="text-[var(--ink-primary)]">Aggiungi</strong>.
              </span>
            </li>
          </ol>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Ho capito
          </button>
        </div>
      </div>
    </div>
  );
}

export function NavbarPWAInstallButton() {
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!canInstall && !isIOS)) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (canInstall) {
            void promptInstall();
          } else if (isIOS) {
            setShowIOSGuide(true);
          }
        }}
        title="Installa The Forbidden Canteen come app sul tuo dispositivo"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] mh-tactile-cta text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
      >
        <Download className="w-3.5 h-3.5" strokeWidth={2.3} />
        <span className="hidden sm:inline">Installa App</span>
        <span className="sm:hidden">App</span>
      </button>

      {showIOSGuide && (
        <IosInstallGuideModal onClose={() => setShowIOSGuide(false)} />
      )}
    </>
  );
}

export function SettingsPWAInstallSection() {
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  return (
    <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)]">
      <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
        App &amp; Accesso Offline
      </div>

      {isInstalled ? (
        <div className="inline-flex items-center gap-2 rounded-[2px] mh-recessed-well px-3 py-2 text-xs font-semibold text-[var(--accent-pine-strong)]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Applicazione installata e pronta all&apos;avvio autonomo.</span>
        </div>
      ) : canInstall ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[2px] mh-recessed-well p-3">
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed max-w-sm">
            Installa <strong className="text-[var(--ink-primary)]">Canteen MHW</strong> su desktop o smartphone per accedere al registro armature anche offline.
          </p>
          <button
            type="button"
            onClick={() => void promptInstall()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Installa App</span>
          </button>
        </div>
      ) : isIOS ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[2px] mh-recessed-well p-3">
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed max-w-sm">
            Su iPhone e iPad puoi aggiungere l&apos;app alla schermata Home direttamente da Safari.
          </p>
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Guida iOS</span>
          </button>
        </div>
      ) : (
        <p className="text-xs text-[var(--ink-secondary)] rounded-[2px] mh-recessed-well p-3 leading-relaxed">
          Puoi installare questa app dal menu del browser (<strong className="text-[var(--ink-primary)]">Installa app</strong> o <strong className="text-[var(--ink-primary)]">Aggiungi a schermata Home</strong>).
        </p>
      )}

      {showIOSGuide && (
        <IosInstallGuideModal onClose={() => setShowIOSGuide(false)} />
      )}
    </div>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-[var(--bg-counter)] border-b border-[var(--accent-ochre)]/45 text-[var(--ink-primary)] px-4 py-2 text-xs flex items-center justify-center gap-2"
    >
      <WifiOff className="w-3.5 h-3.5 text-[var(--accent-ochre)] shrink-0" />
      <span>
        Modalità offline: registro armature e armi consultabili in locale. Forum e Chat richiedono connessione.
      </span>
    </div>
  );
}
