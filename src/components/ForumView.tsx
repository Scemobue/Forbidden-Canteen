import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Ban,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  MessageCircle,
  MessageSquare,
  Pin,
  PinOff,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import type { User } from "firebase/auth";
import {
  FitDisplayTitle,
  WildsCornerFiligree,
  WildsGuildLaurelWatermark,
  WildsScoutflyCrest,
  WildsTitleOrnament,
} from "./WildsUiMotifs";
import type {
  ForumCategory,
  ForumComment,
  ForumPost,
  HunterProfile,
  KnownHunter,
  PrivateChatMessage,
  PrivateChatThread,
} from "../types";
import {
  FORUM_CATEGORIES,
  FORUM_POST_MAX_CHARS,
  NICKNAME_MAX_CHARS,
  NICKNAME_MIN_CHARS,
  PASSWORD_MAX_CHARS,
  PASSWORD_MIN_CHARS,
  PRIVATE_MSG_MAX_CHARS,
  banUserAsAdmin,
  checkNicknameAvailability,
  createForumComment,
  createForumPost,
  deleteForumCommentAsAdmin,
  deleteForumPost,
  deleteForumPostAsAdmin,
  fetchCurrentSession,
  loginHunterAccount,
  logoutHunterAccount,
  makePrivateChatId,
  registerHunterAccount,
  sanitizeSafeImageSrc,
  sendPrivateMessage,
  subscribeToComments,
  subscribeToKnownHunters,
  subscribeToMyPrivateChats,
  subscribeToPosts,
  subscribeToPrivateMessages,
  subscribeToSessionSync,
  syncBannedEntriesFromFirestore,
  togglePinPostAsAdmin,
  unbanUserAsAdmin,
  validateNickname,
  validatePassword,
} from "../services/forumService";
import {
  signInAdminGooglePopup,
  subscribeToBannedUsersInFirestore,
  subscribeToFirebaseAuth,
} from "../firebaseConfig";

function formatTimestamp(ms: number): string {
  try {
    const date = new Date(ms);
    const now = new Date();
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();
    const time = new Intl.DateTimeFormat("it-IT", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
    if (isToday) return `Oggi, ${time}`;
    return new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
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

function HunterAvatar({
  nickname,
  avatarUrl,
  isMine = false,
  size = "md",
}: {
  nickname: string;
  avatarUrl?: string;
  isMine?: boolean;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-6 h-6 text-[10px]" : "w-8 h-8 text-xs";
  const safeAvatar = sanitizeSafeImageSrc(avatarUrl);
  if (safeAvatar) {
    return (
      <img
        src={safeAvatar}
        alt=""
        aria-hidden="true"
        className={`${dim} rounded-[4px] object-cover shrink-0 select-none ring-1 ${
          isMine
            ? "ring-[var(--accent-ochre)]/60 bg-[var(--bg-ink-well)]"
            : "ring-white/10 bg-[var(--bg-ink-well)]"
        }`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${dim} rounded-[4px] font-editorial font-bold flex items-center justify-center shrink-0 select-none ${
        isMine
          ? "bg-[var(--accent-ochre)]/20 text-[var(--accent-ochre)] shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]"
          : "bg-[var(--bg-ink-well)] text-[var(--ink-primary)] shadow-[inset_0_1px_3px_rgba(0,0,0,0.45)]"
      }`}
    >
      {getInitials(nickname)}
    </div>
  );
}

function CharCounter({
  count,
  max,
  label = "battute",
}: {
  count: number;
  max: number;
  label?: string;
}) {
  const nearLimit = count >= max - Math.min(40, Math.floor(max * 0.15));
  const atLimit = count >= max;
  return (
    <span
      className={`font-mono text-[11px] tabular-nums font-semibold ${
        atLimit
          ? "text-[var(--accent-vermilion)]"
          : nearLimit
          ? "text-[var(--accent-ochre)]"
          : "text-[var(--ink-muted)]"
      }`}
    >
      {count}/{max} {label}
    </span>
  );
}

function AdminBadge() {
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded-[2px] bg-red-950/90 text-[10px] font-mono font-bold tracking-wider text-red-200 shrink-0">
      [ADMIN]
    </span>
  );
}

function PostCommentThread({
  post,
  profile,
  isAdminActive,
  bannedUserSet,
  isCurrentUserBanned,
  onBanUser,
  onUnbanUser,
  onAdminDeleteComment,
  onOpenChatWithUser,
  onOpenProfile,
  onError,
}: {
  post: ForumPost;
  profile: HunterProfile;
  isAdminActive: boolean;
  bannedUserSet: Set<string>;
  isCurrentUserBanned: boolean;
  onBanUser: (userId: string, nickname: string) => void;
  onUnbanUser: (userId: string) => void;
  onAdminDeleteComment: (postId: string, commentId: string) => void;
  onOpenChatWithUser: (userId: string, nickname: string) => void;
  onOpenProfile?: (userId: string) => void;
  onError: (msg: string) => void;
}) {
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const unsub = subscribeToComments(
      post.id,
      (rows) => setComments(rows),
      (err) => onError(err.message)
    );
    return unsub;
  }, [post.id, onError]);

  const handleSendComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || isCurrentUserBanned) return;
    const trimmed = draft.trim();
    if (!trimmed || trimmed.length > FORUM_POST_MAX_CHARS) return;
    setSending(true);
    try {
      await createForumComment(post.id, trimmed);
      setDraft("");
    } catch (err) {
      onError(err instanceof Error ? err.message : "Errore invio commento.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-3 pt-2.5 border-t border-white/[0.06] space-y-2">
      {comments.length === 0 ? (
        <p className="text-xs text-[var(--ink-muted)]">
          Nessun commento.
        </p>
      ) : (
        <div className="space-y-1.5">
          {comments.map((comment) => {
            const isMine = comment.authorId === profile.userId;
            const isAuthorBanned = bannedUserSet.has(comment.authorId);
            const showAdminBadge = Boolean(comment.isAdmin || (isAdminActive && isMine));
            return (
              <div
                key={comment.id}
                className="rounded-[2px] bg-[var(--bg-ink-well)] px-2.5 py-1.5 shadow-[var(--inset-well-shadow)] space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <HunterAvatar
                      nickname={comment.authorNickname}
                      avatarUrl={comment.authorAvatarUrl}
                      isMine={isMine}
                      size="sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onOpenProfile
                          ? onOpenProfile(comment.authorId)
                          : !isMine &&
                            onOpenChatWithUser(comment.authorId, comment.authorNickname)
                      }
                      title={
                        onOpenProfile
                          ? `Vedi profilo di ${comment.authorNickname}`
                          : `Apri chat privata con ${comment.authorNickname}`
                      }
                      className={`inline-flex items-center gap-1 font-bold transition-colors cursor-pointer truncate ${
                        isMine
                          ? "text-[var(--accent-ochre)] hover:underline"
                          : "text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] underline decoration-white/25 underline-offset-2"
                      }`}
                    >
                      <span>{comment.authorNickname}</span>
                      {isMine && <span>(Tu)</span>}
                    </button>
                    {!isMine && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenChatWithUser(comment.authorId, comment.authorNickname)
                        }
                        title={`Scrivi in privato a ${comment.authorNickname}`}
                        aria-label={`Scrivi in privato a ${comment.authorNickname}`}
                        className="text-[var(--accent-ochre)] hover:opacity-80 cursor-pointer shrink-0"
                      >
                        <MessageCircle className="w-3 h-3" strokeWidth={2.2} />
                      </button>
                    )}

                    {showAdminBadge && <AdminBadge />}

                    {isAdminActive && isAuthorBanned && (
                      <span className="px-1.5 py-0.5 rounded-[2px] bg-red-950/80 text-[10px] font-mono font-bold text-red-300">
                        BANNATO
                      </span>
                    )}

                    {isAdminActive && !isMine && (
                      <button
                        type="button"
                        onClick={() =>
                          isAuthorBanned
                            ? onUnbanUser(comment.authorId)
                            : onBanUser(comment.authorId, comment.authorNickname)
                        }
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] bg-amber-950/60 hover:bg-amber-800/80 text-[10px] font-mono font-bold text-amber-200 cursor-pointer transition-colors"
                      >
                        <Ban className="w-2.5 h-2.5" strokeWidth={2.2} />
                        <span>{isAuthorBanned ? "Sbanna ID" : "Banna ID"}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                      {formatTimestamp(comment.createdAt)}
                    </span>
                    {isAdminActive && (
                      <button
                        type="button"
                        onClick={() => onAdminDeleteComment(post.id, comment.id)}
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] bg-red-950/80 hover:bg-red-700 text-[10px] font-bold text-red-100 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3" strokeWidth={2.2} />
                        <span>Elimina</span>
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-xs text-[var(--ink-primary)]/90 leading-relaxed break-words whitespace-pre-wrap pl-7.5">
                  {comment.content}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {isCurrentUserBanned ? (
        <div className="rounded-[2px] bg-red-950/55 px-2.5 py-1.5 text-xs text-red-200 flex items-center gap-2">
          <Ban className="w-4 h-4 shrink-0 text-red-300" strokeWidth={2.2} />
          <span>Il tuo account è bannato e non può pubblicare commenti.</span>
        </div>
      ) : (
        <form onSubmit={(e) => void handleSendComment(e)} className="space-y-1.5 pt-1">
          <div className="flex flex-col sm:flex-row gap-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, FORUM_POST_MAX_CHARS))}
              maxLength={FORUM_POST_MAX_CHARS}
              rows={2}
              placeholder="Scrivi un commento..."
              className="flex-1 rounded-[2px] border-0 mh-recessed-well px-2.5 py-1.5 text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 resize-none"
            />
            <button
              type="submit"
              disabled={sending || draft.trim().length === 0}
              className="sm:self-end inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[2px] mh-tactile-cta text-xs font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition"
            >
              <Send className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>{sending ? "Invio..." : "Commenta"}</span>
            </button>
          </div>
          <div className="flex justify-end">
            <CharCounter count={draft.length} max={FORUM_POST_MAX_CHARS} />
          </div>
        </form>
      )}
    </div>
  );
}

export function ForumView({
  isAdminActive = false,
  onOpenProfile,
  pendingChatPeer = null,
  onConsumePendingChatPeer,
}: {
  isAdminActive?: boolean;
  onOpenProfile?: (userId: string) => void;
  pendingChatPeer?: { userId: string; nickname: string } | null;
  onConsumePendingChatPeer?: () => void;
}) {
  const [profile, setProfile] = useState<HunterProfile | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);

  // Auth Gate state: Register vs Login
  const [authTab, setAuthTab] = useState<"register" | "login">("register");
  const [nickInput, setNickInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [nickCheckState, setNickCheckState] = useState<{
    checking: boolean;
    available: boolean | null;
    reason?: string;
    checkedValue?: string;
  }>({ checking: false, available: null });

  // Forum state
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [activeCategory, setActiveCategory] = useState<"Tutte" | ForumCategory>("Tutte");
  const [searchQuery, setSearchQuery] = useState("");
  const [postCategory, setPostCategory] = useState<ForumCategory>("Generale");
  const [postDraft, setPostDraft] = useState("");
  const [posting, setPosting] = useState(false);
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [confirmDeletePostId, setConfirmDeletePostId] = useState<string | null>(null);

  // Private 1-on-1 chat state
  const [hunters, setHunters] = useState<KnownHunter[]>([]);
  const [threads, setThreads] = useState<PrivateChatThread[]>([]);
  const [chatTab, setChatTab] = useState<"threads" | "hunters">("threads");
  const [hunterSearch, setHunterSearch] = useState("");
  const [activePeer, setActivePeer] = useState<{
    userId: string;
    nickname: string;
  } | null>(null);
  const [chatMessages, setChatMessages] = useState<PrivateChatMessage[]>([]);
  const [chatDraft, setChatDraft] = useState("");
  const [sendingChat, setSendingChat] = useState(false);

  // Responsive mobile view switcher & feedback banner
  const [mobilePane, setMobilePane] = useState<"forum" | "chat">("forum");
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [bannedUserIds, setBannedUserIds] = useState<string[]>([]);
  const [currentUserBanned, setCurrentUserBanned] = useState(false);
  const [firebaseAuth, setFirebaseAuth] = useState<{
    authReady: boolean;
    user: User | null;
  }>({ authReady: false, user: null });
  const [adminStatusBanner, setAdminStatusBanner] = useState<string | null>(null);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  // Check existing server session on mount and keep in sync with Opzioni / App
  useEffect(() => {
    let active = true;
    void fetchCurrentSession()
      .then((sessionProfile) => {
        if (active) setProfile(sessionProfile);
      })
      .finally(() => {
        if (active) setSessionLoading(false);
      });
    const unsubSync = subscribeToSessionSync((next) => {
      if (active) setProfile(next);
    });
    return () => {
      active = false;
      unsubSync();
    };
  }, []);

  // Debounced live nickname uniqueness check while registering
  useEffect(() => {
    if (profile || authTab !== "register") {
      setNickCheckState({ checking: false, available: null });
      return;
    }
    const validation = validateNickname(nickInput);
    if (!validation.valid) {
      setNickCheckState({ checking: false, available: null });
      return;
    }

    let cancelled = false;
    setNickCheckState((prev) => ({ ...prev, checking: true }));
    const timer = window.setTimeout(() => {
      void checkNicknameAvailability(validation.cleaned)
        .then((res) => {
          if (!cancelled) {
            setNickCheckState({
              checking: false,
              available: res.available,
              reason: res.reason,
              checkedValue: validation.cleaned,
            });
          }
        })
        .catch(() => {
          if (!cancelled) {
            setNickCheckState({ checking: false, available: null });
          }
        });
    }, 320);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [nickInput, authTab, profile]);

  const handleServiceError = useCallback((err: Error) => {
    setErrorBanner(err.message);
  }, []);

  // Track Firebase Auth readiness for Firestore Admin sync
  useEffect(() => {
    return subscribeToFirebaseAuth(setFirebaseAuth);
  }, []);

  // Subscribe to posts + known hunters when authenticated
  useEffect(() => {
    if (!profile) return;
    const unsubPosts = subscribeToPosts((rows, meta) => {
      setPosts(rows);
      setBannedUserIds((prev) => {
        const merged = new Set(meta.bannedUserIds);
        for (const id of prev) {
          // Keep server list authoritative, Firestore sync merges separately
          if (meta.bannedUserIds.includes(id)) merged.add(id);
        }
        return Array.from(merged);
      });
      setCurrentUserBanned(meta.currentUserBanned);
    }, handleServiceError);
    const unsubHunters = subscribeToKnownHunters(
      (rows) => setHunters(rows),
      handleServiceError
    );
    return () => {
      unsubPosts();
      unsubHunters();
    };
  }, [profile, handleServiceError]);

  // Subscribe to Firestore bannedUsers ONLY when Admin Mode AND Firebase Auth are active
  useEffect(() => {
    if (!isAdminActive || !firebaseAuth.authReady || !firebaseAuth.user) {
      return;
    }
    return subscribeToBannedUsersInFirestore(
      firebaseAuth.authReady,
      firebaseAuth.user,
      (entries) => {
        if (entries.length === 0) return;
        const fsIds = entries.map((e) => e.userId);
        setBannedUserIds((prev) => Array.from(new Set([...prev, ...fsIds])));
        void syncBannedEntriesFromFirestore(entries).catch(() => undefined);
      }
    );
  }, [isAdminActive, firebaseAuth.authReady, firebaseAuth.user]);

  // Subscribe to my private chat threads
  useEffect(() => {
    if (!profile) return;
    return subscribeToMyPrivateChats(
      profile.userId,
      (rows) => setThreads(rows),
      handleServiceError
    );
  }, [profile, handleServiceError]);

  // Subscribe to active 1-on-1 chat messages
  const activeChatId =
    profile && activePeer
      ? makePrivateChatId(profile.userId, activePeer.userId)
      : null;

  useEffect(() => {
    if (!activePeer || !profile) {
      setChatMessages([]);
      return;
    }
    return subscribeToPrivateMessages(
      activePeer.userId,
      (rows) => setChatMessages(rows),
      handleServiceError
    );
  }, [activePeer, profile, handleServiceError]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages.length, activeChatId]);

  // Open pending DM peer requested from ProfileView
  useEffect(() => {
    if (!profile || !pendingChatPeer) return;
    if (pendingChatPeer.userId !== profile.userId) {
      setActivePeer(pendingChatPeer);
      setMobilePane("chat");
    }
    onConsumePendingChatPeer?.();
  }, [profile, pendingChatPeer, onConsumePendingChatPeer]);

  const categoryCounts = useMemo(() => {
    const counts: Record<"Tutte" | ForumCategory, number> = {
      Tutte: posts.length,
      Generale: 0,
      "Build & Armi": 0,
      "Aiuto Caccia": 0,
      "Lore & Mostri": 0,
    };
    for (const p of posts) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      if (activeCategory !== "Tutte" && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.content.toLowerCase().includes(q) ||
        p.authorNickname.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [posts, activeCategory, searchQuery]);

  const bannedUserSet = useMemo(() => new Set(bannedUserIds), [bannedUserIds]);
  const isCurrentUserBanned = Boolean(
    !isAdminActive &&
      profile &&
      (profile.isBanned || currentUserBanned || bannedUserSet.has(profile.userId))
  );

  const hunterAvatarMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const h of hunters) {
      if (h.avatarUrl) map.set(h.userId, h.avatarUrl);
    }
    for (const p of posts) {
      if (p.authorAvatarUrl && !map.has(p.authorId)) {
        map.set(p.authorId, p.authorAvatarUrl);
      }
    }
    if (profile?.avatarUrl) {
      map.set(profile.userId, profile.avatarUrl);
    }
    return map;
  }, [hunters, posts, profile]);

  const otherHunters = useMemo(() => {
    if (!profile) return [];
    const map = new Map<string, KnownHunter>();
    for (const h of hunters) {
      if (h.userId !== profile.userId) map.set(h.userId, h);
    }
    for (const p of posts) {
      if (p.authorId !== profile.userId && !map.has(p.authorId)) {
        map.set(p.authorId, {
          userId: p.authorId,
          nickname: p.authorNickname,
          createdAt: p.createdAt,
          avatarUrl: p.authorAvatarUrl,
        });
      }
    }
    const q = hunterSearch.trim().toLowerCase();
    const list = Array.from(map.values());
    if (!q) return list;
    return list.filter((h) => h.nickname.toLowerCase().includes(q));
  }, [hunters, posts, profile, hunterSearch]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;

    const nickCheck = validateNickname(nickInput);
    if (!nickCheck.valid) {
      setAuthError(nickCheck.error || "Nickname non valido.");
      return;
    }

    if (authTab === "register") {
      const passCheck = validatePassword(passwordInput);
      if (!passCheck.valid) {
        setAuthError(passCheck.error || "Password non valida.");
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError("Le due password non corrispondono.");
        return;
      }
      if (nickCheckState.available === false) {
        setAuthError(
          nickCheckState.reason || "Questo nickname è già registrato da un altro utente."
        );
        return;
      }
    } else if (!passwordInput) {
      setAuthError("Inserisci la tua password.");
      return;
    }

    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const authenticated =
        authTab === "register"
          ? await registerHunterAccount(nickCheck.cleaned, passwordInput)
          : await loginHunterAccount(nickCheck.cleaned, passwordInput);
      setProfile(authenticated);
      setPasswordInput("");
      setConfirmPasswordInput("");
      setNickInput("");
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Impossibile completare l'autenticazione."
      );
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logoutHunterAccount();
    setProfile(null);
    setPosts([]);
    setHunters([]);
    setThreads([]);
    setActivePeer(null);
    setChatMessages([]);
    setErrorBanner(null);
    setAuthTab("login");
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || posting || isCurrentUserBanned) return;
    const trimmed = postDraft.trim();
    if (!trimmed || trimmed.length > FORUM_POST_MAX_CHARS) return;
    setPosting(true);
    setErrorBanner(null);
    try {
      await createForumPost(postCategory, trimmed);
      setPostDraft("");
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile pubblicare il post."
      );
    } finally {
      setPosting(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    setErrorBanner(null);
    try {
      await deleteForumPost(postId);
      setConfirmDeletePostId(null);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile eliminare il post."
      );
    }
  };

  const handleAdminDeletePost = async (postId: string) => {
    setErrorBanner(null);
    try {
      await deleteForumPostAsAdmin(postId);
      setConfirmDeletePostId(null);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile eliminare il post."
      );
    }
  };

  const handleAdminDeleteComment = async (postId: string, commentId: string) => {
    setErrorBanner(null);
    try {
      await deleteForumCommentAsAdmin(postId, commentId);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile eliminare il commento."
      );
    }
  };

  const handleTogglePinPost = async (post: ForumPost) => {
    setErrorBanner(null);
    try {
      await togglePinPostAsAdmin(post.id, !post.pinned);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile fissare il post in alto."
      );
    }
  };

  const handleBanUser = async (userId: string, nickname: string) => {
    setErrorBanner(null);
    setAdminStatusBanner(null);
    try {
      const result = await banUserAsAdmin(userId, nickname);
      setBannedUserIds(result.bannedUserIds);
      setAdminStatusBanner(
        result.syncedToFirestore
          ? `${nickname} (${userId}) aggiunto a bannedUsers su Firestore.`
          : `${nickname} bannato nel forum. Collega Google Firestore per scrivere nella collezione bannedUsers.`
      );
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile bannare l'utente."
      );
    }
  };

  const handleUnbanUser = async (userId: string) => {
    setErrorBanner(null);
    setAdminStatusBanner(null);
    try {
      const result = await unbanUserAsAdmin(userId);
      setBannedUserIds(result.bannedUserIds);
      setAdminStatusBanner(`Ban rimosso per ${userId}.`);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile rimuovere il ban."
      );
    }
  };

  const handleConnectFirestoreAdmin = async () => {
    setErrorBanner(null);
    try {
      await signInAdminGooglePopup();
      setAdminStatusBanner("Account Google collegato alla collezione bannedUsers su Firestore.");
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Accesso Google per Firestore non riuscito."
      );
    }
  };

  const handleOpenChatWithUser = (userId: string, nickname: string) => {
    if (!profile || userId === profile.userId) return;
    setActivePeer({ userId, nickname });
    setMobilePane("chat");
  };

  const handleSendPrivateMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!profile || !activePeer || sendingChat) return;
    const trimmed = chatDraft.trim();
    if (!trimmed) return;
    setSendingChat(true);
    setErrorBanner(null);
    try {
      await sendPrivateMessage(activePeer.userId, trimmed);
      setChatDraft("");
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Impossibile inviare il messaggio privato."
      );
    } finally {
      setSendingChat(false);
    }
  };

  if (sessionLoading) {
    return (
      <section className="max-w-xl mx-auto py-16 text-center space-y-3">
        <WildsScoutflyCrest className="w-12 h-10 mx-auto animate-pulse" />
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-ochre)] font-semibold">
          Verifica identità cacciatore...
        </p>
      </section>
    );
  }

  // =========================================================================
  // GATE DI SICUREZZA: REGISTRAZIONE UNIVOCA O ACCESSO CON PASSWORD
  // =========================================================================
  if (!profile) {
    const nickCheck = validateNickname(nickInput);
    const passCheck = validatePassword(passwordInput);
    const hasLetter = /[a-zA-Z]/.test(passwordInput);
    const hasNumber = /[0-9]/.test(passwordInput);
    const hasMinLen = passwordInput.length >= PASSWORD_MIN_CHARS;
    const passwordsMatch =
      confirmPasswordInput.length > 0 && passwordInput === confirmPasswordInput;

    const canSubmit =
      authTab === "register"
        ? nickCheck.valid &&
          passCheck.valid &&
          passwordsMatch &&
          nickCheckState.available !== false &&
          !nickCheckState.checking
        : nickCheck.valid && passwordInput.length > 0;

    return (
      <section className="w-full py-4 sm:py-8 space-y-6">
        <div className="max-w-5xl mx-auto text-center space-y-2">
          <WildsTitleOrnament
            eyebrow="The Forbidden Canteen · Account Protetto"
            className="mb-1.5 sm:mb-3"
          />
          <FitDisplayTitle
            as="h1"
            fontSize="clamp(3.2rem, 12.5vw, 10.5rem)"
            className="tracking-[0.01em] text-[var(--ink-primary)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.72)]"
          >
            Taverna & Forum
          </FitDisplayTitle>
          <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto leading-relaxed">
            Ogni nickname è univoco e protetto da password per impedire furti d&apos;account o duplicati.
          </p>
        </div>

        <div className="max-w-xl mx-auto rounded-[4px] bg-[var(--bg-paper)] p-4 sm:p-5 shadow-[var(--paper-shadow)] space-y-4">
          {/* Switcher Registrati / Accedi */}
          <div className="flex items-center gap-5 border-b border-white/[0.06]">
            <button
              type="button"
              onClick={() => {
                setAuthTab("register");
                setAuthError(null);
              }}
              className={`pb-2 px-1 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer border-b-2 ${
                authTab === "register"
                  ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <UserPlus className="w-4 h-4" strokeWidth={2.2} />
              <span>Nuovo Account</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab("login");
                setAuthError(null);
              }}
              className={`pb-2 px-1 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer border-b-2 ${
                authTab === "login"
                  ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <LogIn className="w-4 h-4" strokeWidth={2.2} />
              <span>Accedi</span>
            </button>
          </div>

          <div className="flex items-start gap-2.5 rounded-[2px] mh-recessed-well p-2.5 text-xs text-[var(--ink-secondary)] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-ochre)] shrink-0 mt-0.5" strokeWidth={2.2} />
            <div>
              {authTab === "register" ? (
                <span>
                  Registra un <strong>nickname esclusivo</strong> ({NICKNAME_MIN_CHARS}–
                  {NICKNAME_MAX_CHARS} caratteri) protetto da password.
                </span>
              ) : (
                <span>
                  Inserisci <strong>nickname</strong> e <strong>password</strong> per accedere.
                </span>
              )}
            </div>
          </div>

          <form onSubmit={(e) => void handleAuthSubmit(e)} className="space-y-3">
            {/* Nickname */}
            <div className="space-y-1">
              <label
                htmlFor="hunter-nickname-input"
                className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
              >
                <span>Nickname Cacciatore</span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                  {nickCheck.cleaned.length}/{NICKNAME_MAX_CHARS}
                </span>
              </label>
              <input
                id="hunter-nickname-input"
                type="text"
                autoComplete="username"
                required
                minLength={NICKNAME_MIN_CHARS}
                maxLength={NICKNAME_MAX_CHARS}
                value={nickInput}
                onChange={(e) => {
                  setNickInput(e.target.value.slice(0, NICKNAME_MAX_CHARS));
                  if (authError) setAuthError(null);
                }}
                placeholder="Es. Cacciatore_Avis"
                className="w-full rounded-[2px] border-0 mh-recessed-well px-3 py-2 text-sm font-semibold text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50"
              />

              {/* Live status for registration */}
              {authTab === "register" && nickInput.trim().length > 0 && (
                <div className="text-[11px] flex items-center gap-1.5 pt-0.5">
                  {!nickCheck.valid ? (
                    <span className="text-[var(--ink-muted)]">{nickCheck.error}</span>
                  ) : nickCheckState.checking ? (
                    <span className="text-[var(--accent-ochre)]">
                      Verifica disponibilità nickname...
                    </span>
                  ) : nickCheckState.available === true ? (
                    <span className="text-[var(--accent-pine-strong)] inline-flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Nickname disponibile!
                    </span>
                  ) : nickCheckState.available === false ? (
                    <span className="text-[var(--accent-vermilion)] inline-flex items-center gap-1 font-semibold">
                      <XCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                      {nickCheckState.reason || "Nickname già occupato."}
                    </span>
                  ) : null}
                </div>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label
                htmlFor="hunter-password-input"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2.2} />
                <input
                  id="hunter-password-input"
                  type={showPassword ? "text" : "password"}
                  autoComplete={
                    authTab === "register" ? "new-password" : "current-password"
                  }
                  required
                  maxLength={PASSWORD_MAX_CHARS}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value.slice(0, PASSWORD_MAX_CHARS));
                    if (authError) setAuthError(null);
                  }}
                  placeholder={
                    authTab === "register"
                      ? `Minimo ${PASSWORD_MIN_CHARS} caratteri (lettere e numeri)`
                      : "Inserisci la password"
                  }
                  className="w-full rounded-[2px] border-0 mh-recessed-well pl-9 pr-10 py-2 text-sm font-semibold text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Nascondi password" : "Mostra password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={2.2} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={2.2} />
                  )}
                </button>
              </div>

              {authTab === "register" && (
                <div className="flex flex-wrap gap-3 pt-1 text-[11px]">
                  <span
                    className={`inline-flex items-center gap-1 ${
                      hasMinLen
                        ? "text-[var(--accent-pine-strong)] font-semibold"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" strokeWidth={2.2} />
                    Almeno {PASSWORD_MIN_CHARS} caratteri
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      hasLetter && hasNumber
                        ? "text-[var(--accent-pine-strong)] font-semibold"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" strokeWidth={2.2} />
                    Lettere e numeri
                  </span>
                </div>
              )}
            </div>

            {/* Conferma Password (solo registrazione) */}
            {authTab === "register" && (
              <div className="space-y-1">
                <label
                  htmlFor="hunter-password-confirm"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Conferma Password
                </label>
                <input
                  id="hunter-password-confirm"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  maxLength={PASSWORD_MAX_CHARS}
                  value={confirmPasswordInput}
                  onChange={(e) => {
                    setConfirmPasswordInput(
                      e.target.value.slice(0, PASSWORD_MAX_CHARS)
                    );
                    if (authError) setAuthError(null);
                  }}
                  placeholder="Ripeti la password"
                  className="w-full rounded-[2px] border-0 mh-recessed-well px-3 py-2 text-sm font-semibold text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50"
                />
                {confirmPasswordInput.length > 0 && !passwordsMatch && (
                  <p className="text-[11px] text-[var(--accent-vermilion)]">
                    Le password non coincidono ancora.
                  </p>
                )}
              </div>
            )}

            {authError && (
              <div className="rounded-[2px] bg-[var(--accent-vermilion-soft)] px-3 py-2 text-xs text-[#ffd0c4] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2.2} />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting || !canSubmit}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[2px] mh-tactile-cta font-bold text-sm uppercase tracking-wider disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition"
            >
              {authTab === "register" ? (
                <UserPlus className="w-4 h-4" strokeWidth={2.2} />
              ) : (
                <LogIn className="w-4 h-4" strokeWidth={2.2} />
              )}
              <span>
                {authSubmitting
                  ? "Verifica in corso..."
                  : authTab === "register"
                  ? "Crea Account Protetto"
                  : "Accedi al Forum"}
              </span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  // =========================================================================
  // INTERFACCIA FORUM + CHAT PRIVATA
  // =========================================================================
  return (
    <div className="space-y-4 pb-8">
      {/* Header Principale della Gilda (unico elemento con filetto/divisore dorato) */}
      <section className="relative rounded-[4px] bg-[var(--bg-paper)] border-b border-[var(--accent-ochre)]/50 p-3.5 sm:p-4 shadow-[var(--paper-shadow)] overflow-hidden">
        <WildsCornerFiligree size="sm" />
        <WildsGuildLaurelWatermark className="hidden sm:block absolute right-6 -bottom-4 w-28 h-36 opacity-[0.06]" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-[4px] bg-[var(--bg-ink-well)] shadow-[var(--inset-well-shadow)] flex items-center justify-center shrink-0">
              <WildsScoutflyCrest className="w-8 h-8" />
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em]">
                <span className="text-[var(--accent-ochre)]">
                  The Forbidden Canteen · Gilda
                </span>
                <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-pine-strong)]">
                  <ShieldCheck className="w-3 h-3" strokeWidth={2.2} />
                  Account Protetto
                </span>
              </div>
              <h1 className="font-tall-display uppercase text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--ink-primary)] leading-[1.02] break-words">
                Forum &amp; Chat Cacciatori
              </h1>
              <p className="text-xs text-[var(--ink-secondary)]">
                Bacheca avvisi della Gilda e messaggi privati tra cacciatori
              </p>
            </div>
          </div>

          {/* Tesserino Account Autenticato */}
          <div className="flex flex-wrap items-center gap-2.5 rounded-[4px] mh-recessed-well px-3 py-2">
            <HunterAvatar
              nickname={profile.nickname}
              avatarUrl={profile.avatarUrl}
              isMine
            />
            <div className="min-w-0 pr-1">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)] flex items-center gap-1">
                <UserCheck className="w-3 h-3 text-[var(--accent-pine-strong)]" strokeWidth={2.2} />
                <span>Identità Verificata</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenProfile?.(profile.userId)}
                  title="Apri la tua pagina profilo"
                  className="text-sm font-bold text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] hover:underline underline-offset-4 truncate cursor-pointer transition-colors"
                >
                  {profile.nickname}
                </button>
                <span
                  title={
                    profile.isPrivate
                      ? "Profilo Privato"
                      : "Nickname univoco protetto da password"
                  }
                  className="inline-flex items-center gap-0.5 text-[10px] font-mono text-[var(--accent-ochre)]"
                >
                  <Lock className="w-3 h-3" strokeWidth={2.2} />
                  <span>{profile.isPrivate ? "Privato" : "Protetto"}</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleLogout()}
              title="Esci dall'account"
              className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--bg-paper)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--accent-vermilion)] text-xs font-semibold text-[var(--ink-secondary)] cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>Esci</span>
            </button>
          </div>
        </div>
      </section>

      {isAdminActive && (
        <div className="rounded-[4px] bg-red-950/55 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2.5 shadow-[var(--paper-shadow)]">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <ShieldAlert className="w-4 h-4 text-red-300 shrink-0" strokeWidth={2.2} />
            <AdminBadge />
            <span className="font-semibold text-red-100">
              Admin Supremo attivo ({bannedUserIds.length} bannati).
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            {firebaseAuth.user ? (
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] bg-emerald-950/70 text-emerald-200 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.2} />
                <span>Firestore bannedUsers connesso</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => void handleConnectFirestoreAdmin()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-red-900/80 hover:bg-red-700 text-red-100 font-bold cursor-pointer transition-colors"
              >
                <span>Collega Firestore (bannedUsers)</span>
              </button>
            )}
          </div>
        </div>
      )}

      {adminStatusBanner && isAdminActive && (
        <div className="flex items-center justify-between gap-2.5 rounded-[4px] bg-[var(--bg-paper-elevated)] px-3 py-1.5 text-xs text-[var(--ink-primary)]">
          <span>{adminStatusBanner}</span>
          <button
            type="button"
            onClick={() => setAdminStatusBanner(null)}
            className="text-[11px] font-bold underline cursor-pointer"
          >
            Chiudi
          </button>
        </div>
      )}

      {errorBanner && (
        <div className="flex items-start justify-between gap-2.5 rounded-[4px] bg-[#2a1714] px-3 py-2 text-xs text-[#ffd0c4]">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2.2} />
            <span>{errorBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorBanner(null)}
            className="text-[11px] font-bold underline shrink-0 cursor-pointer"
          >
            Chiudi
          </button>
        </div>
      )}

      {/* Mobile Switcher: Forum Pubblico vs Messaggi Privati */}
      <div className="flex items-center gap-5 border-b border-white/[0.06] lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane("forum")}
          className={`pb-2 px-1 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition border-b-2 ${
            mobilePane === "forum"
              ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
              : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          }`}
        >
          <MessageSquare className="w-4 h-4" strokeWidth={2.2} />
          <span>Bacheca ({posts.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setMobilePane("chat")}
          className={`pb-2 px-1 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition border-b-2 ${
            mobilePane === "chat"
              ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
              : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          }`}
        >
          <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
          <span>
            Messaggi{activePeer ? ` · ${activePeer.nickname}` : ` (${threads.length})`}
          </span>
        </button>
      </div>

      {/* Griglia Principale: 7/12 Bacheca Pubblica + 5/12 Messaggi Privati */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* COLONNA SINISTRA: FORUM PUBBLICO */}
        <div
          className={`lg:col-span-7 space-y-3 ${
            mobilePane === "forum" ? "block" : "hidden lg:block"
          }`}
        >
          {/* Nuovo Post ("Scrivi in Bacheca" — nessun bordo esterno dorato) */}
          {isCurrentUserBanned ? (
            <div className="rounded-[4px] bg-red-950/55 p-3.5 text-sm text-red-100 flex items-start gap-3 shadow-[var(--paper-shadow)]">
              <Ban className="w-5 h-5 text-red-300 shrink-0 mt-0.5" strokeWidth={2.2} />
              <div className="space-y-1">
                <p className="font-bold">Account sospeso dalla moderazione</p>
                <p className="text-xs text-red-200/90 leading-relaxed">
                  Il tuo ID utente risulta nella lista bannedUsers. Non puoi pubblicare nuovi post o commenti nel forum.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => void handleCreatePost(e)}
              className="rounded-[4px] bg-[var(--bg-paper)] p-3 sm:p-3.5 shadow-[var(--paper-shadow)] space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-1.5">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[var(--accent-ochre)] fill-[var(--accent-ochre)]/25" strokeWidth={2.2} />
                  <h2 className="font-editorial text-sm font-bold uppercase tracking-wide text-[var(--ink-primary)]">
                    Scrivi in Bacheca
                  </h2>
                  {isAdminActive && <AdminBadge />}
                </div>

                {/* Selettori di categoria (in alto): tab testuali minimali con border-b-2 dorato sull'attivo */}
                <div className="flex flex-wrap items-center gap-3.5 -mb-[7px]">
                  {FORUM_CATEGORIES.map((cat) => {
                    const active = postCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPostCategory(cat)}
                        className={`pb-1.5 px-0.5 text-xs transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                          active
                            ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)] font-bold"
                            : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] font-semibold"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <textarea
                value={postDraft}
                onChange={(e) =>
                  setPostDraft(e.target.value.slice(0, FORUM_POST_MAX_CHARS))
                }
                maxLength={FORUM_POST_MAX_CHARS}
                rows={3}
                placeholder="Affiggi un avviso in bacheca..."
                className="w-full rounded-[2px] border-0 mh-recessed-well px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/65 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 resize-none leading-relaxed"
              />

              <div className="flex items-center justify-between gap-3">
                <CharCounter count={postDraft.length} max={FORUM_POST_MAX_CHARS} />
                <button
                  type="submit"
                  disabled={posting || postDraft.trim().length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[2px] mh-tactile-cta text-xs font-bold uppercase tracking-wider disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>{posting ? "Pubblicazione..." : "PUBBLICA"}</span>
                </button>
              </div>
            </form>
          )}

          {/* Barra Ricerca & Filtri Bacheca (nessun bordo esterno dorato) */}
          <div className="rounded-[4px] bg-[var(--bg-paper)] p-2.5 sm:p-3 space-y-2 shadow-[var(--paper-shadow)]">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--accent-ochre)]/85 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2.2} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca nella bacheca..."
                className="w-full h-[36px] rounded-[2px] border-0 mh-recessed-well pl-9 pr-8 text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Svuota ricerca forum"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2.2} />
                </button>
              )}
            </div>

            {/* Filtri bacheca (in basso): tab testuali minimali con border-b-2 dorato sull'attivo */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="flex flex-wrap items-center gap-4">
                {(["Tutte", ...FORUM_CATEGORIES] as const).map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`pb-1 px-0.5 text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 ${
                        active
                          ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)] font-bold"
                          : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] font-semibold"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[11px] tabular-nums ${
                          active ? "text-[var(--accent-ochre)]/85" : "text-[var(--ink-muted)]/80"
                        }`}
                      >
                        {categoryCounts[cat]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {(searchQuery || activeCategory !== "Tutte") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("Tutte");
                  }}
                  className="text-xs font-semibold text-[var(--accent-vermilion)] hover:underline cursor-pointer"
                >
                  Mostra tutti ({posts.length})
                </button>
              )}
            </div>
          </div>

          {/* Lista Post */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-[4px] bg-[var(--bg-paper)] p-6 text-center space-y-1.5 shadow-[var(--paper-shadow)]">
              <p className="font-editorial text-base font-bold text-[var(--ink-primary)]">
                Nessun avviso in bacheca
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Modifica i filtri o affiggi un nuovo avviso sopra.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPosts.map((post) => {
                const isMine = post.authorId === profile.userId;
                const isCommentsOpen = !!expandedComments[post.id];
                const isConfirmingDelete = confirmDeletePostId === post.id;
                const isAuthorBanned = bannedUserSet.has(post.authorId);
                const showAdminBadge = Boolean(post.isAdmin || (isAdminActive && isMine));
                return (
                  <article
                    key={post.id}
                    className={`rounded-[4px] p-3.5 shadow-[var(--paper-shadow)] space-y-2.5 transition-colors ${
                      post.pinned
                        ? "bg-[var(--bg-paper-elevated)]"
                        : "bg-[var(--bg-paper)]"
                    }`}
                  >
                    {post.pinned && (
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-[var(--bg-ink-well)] text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent-ochre)]">
                        <Pin className="w-3 h-3 fill-current" strokeWidth={2.2} />
                        <span>Fissato in alto</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <HunterAvatar
                          nickname={post.authorNickname}
                          avatarUrl={post.authorAvatarUrl}
                          isMine={isMine}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenProfile
                                  ? onOpenProfile(post.authorId)
                                  : !isMine &&
                                    handleOpenChatWithUser(post.authorId, post.authorNickname)
                              }
                              title={`Vedi profilo di ${post.authorNickname}`}
                              className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors cursor-pointer truncate ${
                                isMine
                                  ? "text-[var(--accent-ochre)] hover:underline underline-offset-4"
                                  : "text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] underline decoration-white/25 underline-offset-4"
                              }`}
                            >
                              <span>{post.authorNickname}</span>
                              {isMine && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded-[2px] bg-[var(--bg-ink-well)] text-[var(--accent-ochre)] font-bold no-underline">
                                  Tu
                                </span>
                              )}
                            </button>

                            {showAdminBadge && <AdminBadge />}

                            {isAdminActive && isAuthorBanned && (
                              <span className="px-1.5 py-0.5 rounded-[2px] bg-red-950/80 text-[10px] font-mono font-bold text-red-300">
                                BANNATO
                              </span>
                            )}

                            {isAdminActive && !isMine && (
                              <button
                                type="button"
                                onClick={() =>
                                  isAuthorBanned
                                    ? void handleUnbanUser(post.authorId)
                                    : void handleBanUser(post.authorId, post.authorNickname)
                                }
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] bg-amber-950/60 hover:bg-amber-800/80 text-[10px] font-mono font-bold text-amber-200 cursor-pointer transition-colors"
                              >
                                <Ban className="w-3 h-3" strokeWidth={2.2} />
                                <span>{isAuthorBanned ? "Sbanna ID" : "Banna ID"}</span>
                              </button>
                            )}
                          </div>
                          <div className="font-mono text-[10.5px] text-[var(--ink-muted)] tabular-nums">
                            {formatTimestamp(post.createdAt)}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider shrink-0 ${categoryBadgeStyle(
                          post.category
                        )}`}
                      >
                        {post.category}
                      </span>
                    </div>

                    <p className="text-[14px] text-[var(--ink-primary)]/95 leading-relaxed break-words whitespace-pre-wrap">
                      {post.content}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedComments((prev) => ({
                            ...prev,
                            [post.id]: !prev[post.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[var(--accent-ochre)]" strokeWidth={2.2} />
                        <span className="tabular-nums">
                          {isCommentsOpen ? "Nascondi commenti" : "Commenti"} ({post.commentCount})
                        </span>
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {!isMine && (
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenChatWithUser(post.authorId, post.authorNickname)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ochre)] hover:underline cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                            <span>Scrivi in privato</span>
                          </button>
                        )}

                        {isAdminActive && (
                          <>
                            <button
                              type="button"
                              onClick={() => void handleTogglePinPost(post)}
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-[2px] text-xs font-bold cursor-pointer transition-colors ${
                                post.pinned
                                  ? "bg-[var(--accent-ochre)] text-[#12100d]"
                                  : "bg-[var(--bg-ink-well)] text-[var(--accent-ochre)] hover:bg-[var(--accent-ochre)] hover:text-[#12100d]"
                              }`}
                            >
                              {post.pinned ? (
                                <PinOff className="w-3.5 h-3.5" strokeWidth={2.2} />
                              ) : (
                                <Pin className="w-3.5 h-3.5" strokeWidth={2.2} />
                              )}
                              <span>{post.pinned ? "Rimuovi fissaggio" : "Fissa in alto"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => void handleAdminDeletePost(post.id)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-[2px] bg-red-950/80 hover:bg-red-700 text-xs font-bold text-red-100 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={2.2} />
                              <span>Elimina</span>
                            </button>
                          </>
                        )}

                        {!isAdminActive && isMine && !isConfirmingDelete && (
                          <button
                            type="button"
                            onClick={() => setConfirmDeletePostId(post.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--accent-vermilion)] cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={2.2} />
                            <span>Elimina</span>
                          </button>
                        )}

                        {!isAdminActive && isMine && isConfirmingDelete && (
                          <div className="flex items-center gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => void handleDeletePost(post.id)}
                              className="px-2 py-0.5 rounded-[2px] bg-[var(--accent-vermilion)] text-white font-bold cursor-pointer"
                            >
                              Conferma
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeletePostId(null)}
                              className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                            >
                              Annulla
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {isCommentsOpen && (
                      <PostCommentThread
                        post={post}
                        profile={profile}
                        isAdminActive={isAdminActive}
                        bannedUserSet={bannedUserSet}
                        isCurrentUserBanned={isCurrentUserBanned}
                        onBanUser={(uid, nick) => void handleBanUser(uid, nick)}
                        onUnbanUser={(uid) => void handleUnbanUser(uid)}
                        onAdminDeleteComment={(pid, cid) =>
                          void handleAdminDeleteComment(pid, cid)
                        }
                        onOpenChatWithUser={handleOpenChatWithUser}
                        onOpenProfile={onOpenProfile}
                        onError={setErrorBanner}
                      />
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* COLONNA DESTRA: MESSAGGI PRIVATI (nessun bordo esterno dorato) */}
        <aside
          className={`lg:col-span-5 lg:sticky lg:top-24 space-y-3 ${
            mobilePane === "chat" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="rounded-[4px] bg-[var(--bg-paper)] shadow-[var(--paper-shadow)] overflow-hidden flex flex-col min-h-[500px] max-h-[78vh]">
            {/* Chat Header (senza sottotitolo ridondante) */}
            <div className="px-3.5 py-2.5 bg-[var(--bg-counter)] flex items-center justify-between gap-2">
              {activePeer ? (
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setActivePeer(null)}
                    title="Torna alle conversazioni"
                    className="p-1 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
                  </button>
                  <HunterAvatar
                    nickname={activePeer.nickname}
                    avatarUrl={hunterAvatarMap.get(activePeer.userId)}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenProfile?.(activePeer.userId)}
                      title={`Vedi profilo di ${activePeer.nickname}`}
                      className="font-editorial text-sm font-bold text-[var(--ink-primary)] hover:text-[var(--accent-ochre)] hover:underline underline-offset-4 truncate cursor-pointer text-left transition-colors"
                    >
                      {activePeer.nickname}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[var(--accent-ochre)]" strokeWidth={2.2} />
                  <div className="font-editorial text-sm font-bold uppercase text-[var(--ink-primary)]">
                    Messaggi Privati
                  </div>
                </div>
              )}
            </div>

            {activePeer ? (
              <>
                {/* Thread Messaggi Privati */}
                <div
                  ref={chatScrollRef}
                  className="flex-1 overflow-y-auto p-3 space-y-2 bg-[var(--bg-ink-well)]"
                >
                  {chatMessages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8 space-y-1.5">
                      <p className="text-xs font-bold text-[var(--ink-primary)]">
                        Conversazione con {activePeer.nickname}
                      </p>
                      <p className="text-[11px] text-[var(--ink-muted)] max-w-xs">
                        Scrivi il primo messaggio qui sotto.
                      </p>
                    </div>
                  ) : (
                    chatMessages.map((msg) => {
                      const mine = msg.senderId === profile.userId;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            mine ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-[4px] px-3 py-2 text-xs sm:text-[13px] leading-relaxed break-words whitespace-pre-wrap ${
                              mine
                                ? "bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)]"
                                : "bg-[var(--bg-paper)] text-[var(--ink-primary)]/90"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 mb-0.5 text-[10px] font-mono text-[var(--ink-muted)] tabular-nums">
                              <span className="font-bold text-[var(--accent-ochre)]">
                                {mine ? "Tu" : msg.senderNickname}
                              </span>
                              <span>{formatTimestamp(msg.createdAt)}</span>
                            </div>
                            <p>{msg.text}</p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Composer */}
                <form
                  onSubmit={(e) => void handleSendPrivateMessage(e)}
                  className="p-2.5 bg-[var(--bg-counter)] space-y-1.5"
                >
                  <textarea
                    value={chatDraft}
                    onChange={(e) =>
                      setChatDraft(e.target.value.slice(0, PRIVATE_MSG_MAX_CHARS))
                    }
                    maxLength={PRIVATE_MSG_MAX_CHARS}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void handleSendPrivateMessage();
                      }
                    }}
                    rows={3}
                    placeholder={`Scrivi a ${activePeer.nickname}...`}
                    className="w-full rounded-[2px] border-0 mh-recessed-well px-2.5 py-2 text-xs sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/65 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50 resize-y"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <CharCounter
                      count={chatDraft.length}
                      max={PRIVATE_MSG_MAX_CHARS}
                      label="caratteri"
                    />
                    <button
                      type="submit"
                      disabled={sendingChat || chatDraft.trim().length === 0}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] mh-tactile-cta text-xs font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition"
                    >
                      <Send className="w-3.5 h-3.5" strokeWidth={2.2} />
                      <span>{sendingChat ? "Invio..." : "Invia"}</span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Elenco Chat Aperte vs Directory Cacciatori */
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center gap-5 px-3.5 pt-2 bg-[var(--bg-counter)] border-b border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setChatTab("threads")}
                    className={`pb-2 px-0.5 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer border-b-2 ${
                      chatTab === "threads"
                        ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                    <span className="tabular-nums">Conversazioni ({threads.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChatTab("hunters")}
                    className={`pb-2 px-0.5 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer border-b-2 ${
                      chatTab === "hunters"
                        ? "border-[var(--accent-ochre)] text-[var(--accent-ochre)]"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" strokeWidth={2.2} />
                    <span className="tabular-nums">Cacciatori ({otherHunters.length})</span>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                  {chatTab === "threads" ? (
                    threads.length === 0 ? (
                      <div className="py-10 px-4 text-center space-y-3">
                        <div className="space-y-1">
                          <p className="font-editorial text-sm font-bold text-[var(--ink-primary)]">
                            Nessuna conversazione privata aperta
                          </p>
                          <p className="text-[11px] text-[var(--ink-muted)]">
                            Seleziona un cacciatore per avviare un messaggio diretto.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setChatTab("hunters")}
                          className="px-3 py-1.5 rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] text-xs font-bold text-[var(--accent-ochre)] cursor-pointer transition-colors"
                        >
                          Scegli un cacciatore
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {threads.map((t) => {
                          const peerId =
                            t.participants.find((id) => id !== profile.userId) || "";
                          const peerName =
                            t.participantNames[peerId] || "Cacciatore";
                          return (
                            <button
                              key={t.chatId}
                              type="button"
                              onClick={() => handleOpenChatWithUser(peerId, peerName)}
                              className="w-full text-left rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] px-3 py-2 transition cursor-pointer flex items-center gap-2.5 shadow-[var(--inset-well-shadow)]"
                            >
                              <HunterAvatar
                                nickname={peerName}
                                avatarUrl={hunterAvatarMap.get(peerId)}
                                size="sm"
                              />
                              <div className="flex-1 min-w-0 space-y-0.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-[var(--ink-primary)] truncate">
                                    {peerName}
                                  </span>
                                  <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums shrink-0">
                                    {formatTimestamp(t.updatedAt)}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[var(--ink-muted)] truncate">
                                  {t.lastMessagePreview || "Apri conversazione..."}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )
                  ) : (
                    <div className="space-y-2.5">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-[var(--accent-ochre)]/85 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2.2} />
                        <input
                          type="text"
                          value={hunterSearch}
                          onChange={(e) => setHunterSearch(e.target.value)}
                          placeholder="Cerca cacciatore..."
                          className="w-full h-[34px] rounded-[2px] border-0 mh-recessed-well pl-8 pr-7 py-1 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-1 focus:ring-[var(--accent-ochre)]/50"
                        />
                        {hunterSearch && (
                          <button
                            type="button"
                            onClick={() => setHunterSearch("")}
                            aria-label="Svuota ricerca cacciatori"
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-3 h-3" strokeWidth={2.2} />
                          </button>
                        )}
                      </div>

                      {otherHunters.length === 0 ? (
                        <p className="text-xs text-[var(--ink-muted)] text-center py-6">
                          Nessun altro cacciatore trovato.
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {otherHunters.map((h) => {
                            const isBanned = Boolean(h.isBanned || bannedUserSet.has(h.userId));
                            return (
                              <div
                                key={h.userId}
                                className="w-full rounded-[2px] bg-[var(--bg-ink-well)] hover:bg-[var(--bg-paper-elevated)] px-3 py-2 transition flex items-center justify-between gap-2 shadow-[var(--inset-well-shadow)]"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenProfile
                                      ? onOpenProfile(h.userId)
                                      : handleOpenChatWithUser(h.userId, h.nickname)
                                  }
                                  title={`Vedi profilo di ${h.nickname}`}
                                  className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer group"
                                >
                                  <HunterAvatar
                                    nickname={h.nickname}
                                    avatarUrl={h.avatarUrl}
                                    size="sm"
                                  />
                                  <span className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ochre)] group-hover:underline underline-offset-2 truncate transition-colors">
                                    {h.nickname}
                                  </span>
                                  {h.isPrivate && (
                                    <Lock
                                      aria-label="Profilo privato"
                                      className="w-3 h-3 text-[var(--ink-muted)] shrink-0"
                                      strokeWidth={2.2}
                                    />
                                  )}
                                  {isAdminActive && isBanned && (
                                    <span className="px-1.5 py-0.5 rounded-[2px] bg-red-950/80 text-[10px] font-mono font-bold text-red-300 shrink-0">
                                      BANNATO
                                    </span>
                                  )}
                                </button>

                                <div className="flex items-center gap-2 shrink-0">
                                  {isAdminActive && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        isBanned
                                          ? void handleUnbanUser(h.userId)
                                          : void handleBanUser(h.userId, h.nickname)
                                      }
                                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] bg-amber-950/60 hover:bg-amber-800/80 text-[10px] font-mono font-bold text-amber-200 cursor-pointer transition-colors"
                                    >
                                      <Ban className="w-3 h-3" strokeWidth={2.2} />
                                      <span>{isBanned ? "Sbanna ID" : "Banna ID"}</span>
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleOpenChatWithUser(h.userId, h.nickname)
                                    }
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-ochre)] cursor-pointer hover:underline"
                                  >
                                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                                    <span>Chat</span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
