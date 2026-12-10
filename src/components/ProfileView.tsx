import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Globe,
  Lock,
  MessageCircle,
  MessageSquare,
  Pencil,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type {
  ForumCategory,
  HunterProfile,
  PublicHunterProfileResponse,
} from "../types";
import {
  fetchHunterProfile,
  sanitizeSafeImageSrc,
} from "../services/forumService";
import {
  WildsCornerFiligree,
  WildsGuildLaurelWatermark,
  WildsScoutflyCrest,
} from "./WildsUiMotifs";

interface ProfileViewProps {
  targetUserId: string | null;
  currentSession: HunterProfile | null;
  onBackToForum: () => void;
  onOpenAccountOptions: () => void;
  onOpenChatWithUser: (userId: string, nickname: string) => void;
  onGoToLogin: () => void;
}

function formatDate(ms?: number): string {
  if (!ms) return "";
  try {
    return new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(ms));
  } catch {
    return "";
  }
}

function formatPostTimestamp(ms: number): string {
  try {
    return new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ms));
  } catch {
    return "";
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/[\s_.-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "C";
}

function categoryBadgeStyle(category: ForumCategory): string {
  switch (category) {
    case "Build & Armi":
      return "bg-[#261f12] text-[var(--accent-ochre)]";
    case "Aiuto Caccia":
      return "bg-[#2a1714] text-[#ffd0c4]";
    case "Lore & Mostri":
      return "bg-[#14202b] text-[#b9e1ff]";
    case "Generale":
    default:
      return "bg-[#14241a] text-[#bbf7d0]";
  }
}

export function ProfileView({
  targetUserId,
  currentSession,
  onBackToForum,
  onOpenAccountOptions,
  onOpenChatWithUser,
  onGoToLogin,
}: ProfileViewProps) {
  const resolvedId = targetUserId || currentSession?.userId || null;

  const [data, setData] = useState<PublicHunterProfileResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!currentSession || !resolvedId) {
      setData(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void fetchHunterProfile(resolvedId)
      .then((res) => {
        if (!cancelled) {
          setData(res);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Impossibile caricare il profilo richiesto."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    resolvedId,
    currentSession?.userId,
    currentSession?.bio,
    currentSession?.avatarUrl,
    currentSession?.bannerUrl,
    currentSession?.isPrivate,
  ]);

  if (!currentSession) {
    return (
      <section className="max-w-xl mx-auto py-10">
        <div className="relative rounded-[4px] bg-[var(--bg-paper)] p-6 sm:p-8 shadow-[var(--paper-shadow)] text-center space-y-4 overflow-hidden">
          <WildsCornerFiligree size="sm" />
          <div className="w-12 h-12 mx-auto rounded-[4px] mh-recessed-well flex items-center justify-center">
            <WildsScoutflyCrest className="w-9 h-9" />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-tall-display uppercase text-3xl text-[var(--ink-primary)]">
              Profilo Cacciatore
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Accedi con il tuo account della Gilda per aprire la tua pagina profilo o visitare i profili degli altri cacciatori.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onGoToLogin}
              className="px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Accedi o Registrati
            </button>
            <button
              type="button"
              onClick={onBackToForum}
              className="px-4 py-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] cursor-pointer"
            >
              Vai al Forum
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto py-16 text-center space-y-3">
        <WildsScoutflyCrest className="w-12 h-10 mx-auto animate-pulse" />
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-ochre)] font-semibold">
          Caricamento registro cacciatore...
        </p>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="max-w-xl mx-auto py-10">
        <div className="rounded-[4px] bg-[var(--bg-paper)] p-6 shadow-[var(--paper-shadow)] text-center space-y-4">
          <p className="font-editorial text-lg font-bold text-[var(--ink-primary)]">
            {error || "Profilo non disponibile."}
          </p>
          <button
            type="button"
            onClick={onBackToForum}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Torna al Forum</span>
          </button>
        </div>
      </section>
    );
  }

  // Private profile gate for non-owners
  if (!data.canView && data.isPrivate) {
    return (
      <section className="max-w-3xl mx-auto py-4 sm:py-8 space-y-4">
        <div>
          <button
            type="button"
            onClick={onBackToForum}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[var(--bg-paper)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
            <span>Torna al Forum</span>
          </button>
        </div>

        <div className="relative rounded-[4px] bg-[var(--bg-paper)] border-b border-[var(--accent-ochre)]/45 p-6 sm:p-10 shadow-[var(--paper-shadow)] text-center space-y-4 overflow-hidden">
          <WildsCornerFiligree size="sm" />
          <WildsGuildLaurelWatermark className="hidden sm:block absolute right-6 -bottom-4 w-28 h-36 opacity-[0.06]" />

          <div className="w-14 h-14 mx-auto rounded-[6px] mh-recessed-well flex items-center justify-center ring-1 ring-[var(--accent-ochre)]/40">
            <Lock className="w-7 h-7 text-[var(--accent-ochre)]" strokeWidth={2.2} />
          </div>

          <div className="space-y-1.5 relative z-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent-ochre)]">
              Profilo Riservato
            </div>
            <h1 className="font-tall-display uppercase text-3xl sm:text-5xl text-[var(--ink-primary)]">
              {data.profile.nickname}
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto leading-relaxed">
              Questo profilo è impostato come privato. Foto profilo, banner, bio e attività non sono visibili agli altri cacciatori.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 relative z-10">
            <button
              type="button"
              onClick={() =>
                onOpenChatWithUser(data.profile.userId, data.profile.nickname)
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Scrivi in privato</span>
            </button>
            <button
              type="button"
              onClick={onBackToForum}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Torna al Forum</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const p = data.profile;
  const safeAvatar = sanitizeSafeImageSrc(p.avatarUrl);
  const safeBanner = sanitizeSafeImageSrc(p.bannerUrl);
  const joinedLabel = formatDate(p.createdAt);

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-10">
      {/* Breadcrumb bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToForum}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[var(--bg-paper)] hover:bg-[var(--bg-paper-elevated)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors shadow-[var(--paper-shadow)]"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
          <span>Torna al Forum</span>
        </button>

        {data.isSelf && (
          <button
            type="button"
            onClick={onOpenAccountOptions}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Modifica Profilo</span>
          </button>
        )}
      </div>

      {/* Hero Profile Card with Banner & Avatar */}
      <section className="relative rounded-[4px] bg-[var(--bg-paper)] border-b border-[var(--accent-ochre)]/50 shadow-[var(--paper-shadow)] overflow-hidden">
        {/* Banner Profilo */}
        <div className="relative h-44 sm:h-60 w-full bg-[var(--bg-counter)] overflow-hidden">
          {safeBanner ? (
            <img
              src={safeBanner}
              alt={`Banner profilo di ${p.nickname}`}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#3a2d1e] via-[#261f16] to-[#1a150f] relative">
              <WildsGuildLaurelWatermark className="absolute right-8 -bottom-6 w-40 h-52 opacity-[0.09]" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-paper)] via-[var(--bg-paper)]/35 to-black/25 pointer-events-none" />
          <WildsCornerFiligree size="sm" />
        </div>

        {/* Identity Row overlapping Banner */}
        <div className="relative z-10 px-4 sm:px-7 pb-6 -mt-12 sm:-mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 min-w-0">
            {/* Avatar Frame */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-[6px] border-2 border-[var(--accent-ochre)]/75 bg-[var(--bg-ink-well)] shadow-[var(--modal-shadow)] overflow-hidden flex items-center justify-center shrink-0">
              {safeAvatar ? (
                <img
                  src={safeAvatar}
                  alt={`Foto profilo di ${p.nickname}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-tall-display text-3xl sm:text-4xl text-[var(--accent-ochre)] select-none">
                  {getInitials(p.nickname)}
                </span>
              )}
            </div>

            <div className="space-y-1.5 min-w-0 pb-0.5">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-[var(--bg-ink-well)] text-[var(--accent-pine-strong)] font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Cacciatore Gilda</span>
                </span>

                {p.isPrivate ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-[var(--bg-ink-well)] text-[var(--accent-ochre)] font-semibold">
                    <Lock className="w-3 h-3" />
                    <span>Profilo Privato</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-[var(--bg-ink-well)] text-[var(--ink-secondary)] font-semibold">
                    <Globe className="w-3 h-3 text-[var(--accent-ochre)]" />
                    <span>Profilo Pubblico</span>
                  </span>
                )}

                {p.isBanned && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-red-950/85 text-red-200 font-bold">
                    <ShieldAlert className="w-3 h-3" />
                    <span>BANNATO</span>
                  </span>
                )}
              </div>

              <h1 className="font-tall-display uppercase text-3xl sm:text-5xl text-[var(--ink-primary)] leading-[1.02] break-words">
                {p.nickname}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)] font-mono">
                {joinedLabel && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
                    <span>Membro dal {joinedLabel}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
                  <span className="tabular-nums">
                    {data.posts.length} {data.posts.length === 1 ? "post" : "post"}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {data.isSelf ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] mh-recessed-well text-xs font-semibold text-[var(--accent-pine-strong)]">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Il tuo Profilo</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenChatWithUser(p.userId, p.nickname)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Messaggio Privato</span>
              </button>
            )}
          </div>
        </div>

        {/* Bio Box */}
        <div className="px-4 sm:px-7 pb-6">
          <div className="rounded-[2px] mh-recessed-well p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent-ochre)] font-bold">
                Bio Cacciatore
              </span>
              {data.isSelf && (
                <button
                  type="button"
                  onClick={onOpenAccountOptions}
                  className="text-[11px] font-semibold text-[var(--accent-ochre)] hover:underline cursor-pointer"
                >
                  Modifica in Opzioni
                </button>
              )}
            </div>
            {p.bio && p.bio.trim().length > 0 ? (
              <p className="text-sm text-[var(--ink-primary)]/95 leading-relaxed whitespace-pre-wrap break-words">
                {p.bio}
              </p>
            ) : (
              <p className="text-xs text-[var(--ink-muted)] italic">
                {data.isSelf
                  ? "Non hai ancora scritto una bio. Apri Opzioni per aggiungere la tua bio, foto profilo e banner."
                  : "Questo cacciatore non ha ancora scritto una bio."}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Hunter's Public Forum Posts */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h2 className="font-editorial text-base sm:text-lg font-bold text-[var(--ink-primary)]">
            Avvisi in Bacheca di {p.nickname}
          </h2>
          <span className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            {data.posts.length} pubblicati
          </span>
        </div>

        {data.posts.length === 0 ? (
          <div className="rounded-[4px] bg-[var(--bg-paper)] p-6 text-center shadow-[var(--paper-shadow)] text-xs text-[var(--ink-muted)]">
            Nessun post pubblicato in bacheca finora.
          </div>
        ) : (
          <div className="space-y-2.5">
            {data.posts.map((post) => (
              <article
                key={post.id}
                className="rounded-[4px] bg-[var(--bg-paper)] p-4 shadow-[var(--paper-shadow)] space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${categoryBadgeStyle(
                      post.category
                    )}`}
                  >
                    {post.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                    {formatPostTimestamp(post.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-[var(--ink-primary)]/95 leading-relaxed whitespace-pre-wrap break-words">
                  {post.content}
                </p>
                <div className="text-[11px] font-mono text-[var(--ink-muted)] tabular-nums">
                  {post.commentCount}{" "}
                  {post.commentCount === 1 ? "commento" : "commenti"}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
