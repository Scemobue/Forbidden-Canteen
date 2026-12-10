import { useLayoutEffect, useRef, type CSSProperties } from "react";

const SPRITE_URL = "/assets/aistudio/7htonsrosc5d1_aa3efb6c.png";
const SPRITE_W = 1600;
const SPRITE_H = 791;

interface SpriteRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function spriteBgStyle(rect: SpriteRect): CSSProperties {
  const posX = (rect.x / (SPRITE_W - rect.w)) * 100;
  const posY = (rect.y / (SPRITE_H - rect.h)) * 100;
  return {
    backgroundImage: `url("${SPRITE_URL}")`,
    backgroundRepeat: "no-repeat",
    backgroundSize: `${(SPRITE_W / rect.w) * 100}% ${(SPRITE_H / rect.h) * 100}%`,
    backgroundPosition: `${posX.toFixed(4)}% ${posY.toFixed(4)}%`,
    aspectRatio: `${rect.w} / ${rect.h}`,
  };
}

/**
 * Monster Hunter Wilds horizontal ornamental divider with glowing guild nodes
 * Extracted cleanly from the top-center of 7htonsrosc5d1_aa3efb6c.png
 */
export function WildsOrnamentalDivider({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full max-w-[520px] mx-auto ${className}`}
      style={{
        ...spriteBgStyle({ x: 463, y: 0, w: 597, h: 33 }),
        mixBlendMode: "screen",
        filter: "contrast(1.85) brightness(0.84) saturate(1.1)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
      }}
    />
  );
}

/**
 * Unified top editorial eyebrow + hairline gradient + diamond nodes + WildsOrnamentalDivider
 * Used identically above hero titles ("The Forbidden Canteen", "Cassa Oggetti")
 * and section/page titles ("Creazione Set", "Set Salvati", "Taverna & Forum").
 */
export function WildsTitleOrnament({
  eyebrow,
  className = "",
}: {
  eyebrow: string;
  className?: string;
}) {
  return (
    <div
      className={`relative z-10 flex flex-col items-center gap-1.5 w-full max-w-4xl mx-auto ${className}`}
    >
      <div className="flex items-center justify-center gap-2 sm:gap-4 w-full">
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-strong)]/70 to-[var(--accent-ochre)]/80"
        />
        <span
          aria-hidden="true"
          className="w-2 h-2 rotate-45 border border-[var(--accent-ochre)] bg-[var(--bg-canvas)] shrink-0"
        />
        <span className="text-[9.5px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.28em] text-[var(--ink-secondary)] text-center sm:whitespace-nowrap">
          {eyebrow}
        </span>
        <span
          aria-hidden="true"
          className="w-2 h-2 rotate-45 border border-[var(--accent-ochre)] bg-[var(--bg-canvas)] shrink-0"
        />
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--border-strong)]/70 to-[var(--accent-ochre)]/80"
        />
      </div>
      <WildsOrnamentalDivider className="max-w-[380px] opacity-85" />
    </div>
  );
}

/**
 * Winged Scoutfly / Forbidden Lands crest from 7htonsrosc5d1_aa3efb6c.png
 * Rendered in warm Tarnished Gold via calibrated contrast + screen blend
 */
export function WildsScoutflyCrest({
  className = "w-10 h-10",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${className}`}
      style={{
        ...spriteBgStyle({ x: 546, y: 71, w: 282, h: 239 }),
        mixBlendMode: "screen",
        filter:
          "contrast(2.15) brightness(0.84) sepia(0.32) hue-rotate(-6deg)",
        WebkitMaskImage:
          "radial-gradient(closest-side, #000 84%, transparent 100%)",
        maskImage: "radial-gradient(closest-side, #000 84%, transparent 100%)",
      }}
    />
  );
}

/**
 * Large embossed Guild Laurel Crest watermark from bottom-right of 7htonsrosc5d1_aa3efb6c.png
 */
export function WildsGuildLaurelWatermark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        ...spriteBgStyle({ x: 1246, y: 371, w: 310, h: 390 }),
        mixBlendMode: "screen",
        filter: "contrast(1.75) brightness(0.84) saturate(1.18)",
        WebkitMaskImage:
          "radial-gradient(closest-side, #000 72%, transparent 100%)",
        maskImage: "radial-gradient(closest-side, #000 72%, transparent 100%)",
      }}
    />
  );
}

/**
 * Official glowing MH Wilds diamond search jewel (clipped cleanly along diamond edge)
 */
export function WildsSearchDiamond({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${className}`}
      style={{
        ...spriteBgStyle({ x: 876, y: 50, w: 129, h: 129 }),
        clipPath: "polygon(50% 3%, 97% 50%, 50% 97%, 3% 50%)",
        filter: "brightness(1.04) contrast(1.08)",
      }}
    />
  );
}

/**
 * Official glowing MH Wilds diamond chevron button icon (clipped cleanly along diamond edge)
 */
export function WildsChevronDiamond({
  direction = "up",
  className = "w-5 h-5",
}: {
  direction?: "up" | "down";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${
        direction === "down" ? "rotate-180" : ""
      } ${className}`}
      style={{
        ...spriteBgStyle({ x: 871, y: 208, w: 139, h: 139 }),
        clipPath: "polygon(50% 3%, 97% 50%, 50% 97%, 3% 50%)",
      }}
    />
  );
}

/**
 * Official glowing double-chevron diamond from 7htonsrosc5d1_aa3efb6c.png
 */
export function WildsDoubleChevronDiamond({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${className}`}
      style={{
        ...spriteBgStyle({ x: 1036, y: 232, w: 91, h: 91 }),
        clipPath: "polygon(50% 3%, 97% 50%, 50% 97%, 3% 50%)",
      }}
    />
  );
}

/**
 * Crossed blades close/reset mark from 7htonsrosc5d1_aa3efb6c.png
 */
export function WildsCrossedBladesIcon({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${className}`}
      style={{
        ...spriteBgStyle({ x: 1043, y: 79, w: 71, h: 71 }),
        mixBlendMode: "screen",
        filter: "contrast(1.9) brightness(0.9)",
      }}
    />
  );
}

/**
 * Stepped Artian / Forbidden Lands corner filigree matching the bottom-left and bottom-center
 * panel frames of 7htonsrosc5d1_aa3efb6c.png
 */
export function WildsCornerFiligree({
  size = "md",
}: {
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-7 h-7" : "w-9 h-9 sm:w-11 sm:h-11";

  const CornerSvg = ({ flipClass = "" }: { flipClass?: string }) => (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={`pointer-events-none absolute z-20 ${dim} ${flipClass}`}
      aria-hidden="true"
    >
      {/* Outer hairline frame */}
      <path
        d="M4 40V14L14 4H40"
        stroke="var(--accent-ochre)"
        strokeOpacity="0.72"
        strokeWidth="1.2"
      />
      {/* Stepped geometric Artian inner lines */}
      <path
        d="M8 31V16L16 8H31M12 24V17L17 12H24"
        stroke="var(--ink-secondary)"
        strokeOpacity="0.48"
        strokeWidth="0.9"
      />
      {/* Glowing guild corner node */}
      <circle
        cx="11"
        cy="11"
        r="2.6"
        fill="#17130a"
        stroke="var(--accent-ochre)"
        strokeWidth="1.1"
      />
      <circle cx="11" cy="11" r="1.2" fill="#e5d46b" />
      <circle cx="40" cy="4" r="1.1" fill="var(--accent-ochre)" fillOpacity="0.7" />
      <circle cx="4" cy="40" r="1.1" fill="var(--accent-ochre)" fillOpacity="0.7" />
    </svg>
  );

  return size === "sm" ? (
    <>
      <CornerSvg flipClass="top-1.5 left-1.5" />
      <CornerSvg flipClass="top-1.5 right-1.5 scale-x-[-1]" />
      <CornerSvg flipClass="bottom-1.5 left-1.5 scale-y-[-1]" />
      <CornerSvg flipClass="bottom-1.5 right-1.5 scale-[-1]" />
    </>
  ) : (
    <>
      <CornerSvg flipClass="top-2 left-2 sm:top-2.5 sm:left-2.5" />
      <CornerSvg flipClass="top-2 right-2 sm:top-2.5 sm:right-2.5 scale-x-[-1]" />
      <CornerSvg flipClass="bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 scale-y-[-1]" />
      <CornerSvg flipClass="bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 scale-[-1]" />
    </>
  );
}

/**
 * 4-corner parchment cartiglio frame matching the "MHWilds" (#BAB497) specimen card
 */
export function WildsCartiglioFiligree() {
  const CartiglioCorner = ({ flipClass = "" }: { flipClass?: string }) => (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none absolute z-20 w-8 h-8 sm:w-10 sm:h-10 ${flipClass}`}
      aria-hidden="true"
    >
      <path d="M3 45V12L12 3H45" stroke="#453F32" strokeOpacity="0.88" strokeWidth="1.25" />
      <path d="M7 33V15L15 7H33M11 25V17L17 11H25" stroke="#453F32" strokeOpacity="0.58" strokeWidth="0.95" />
      <path d="M3 12L14 14L12 3" stroke="#453F32" strokeOpacity="0.45" strokeWidth="0.8" />
      <circle cx="11" cy="11" r="2.7" fill="#453F32" stroke="#DDDC4A" strokeWidth="0.95" />
      <circle cx="11" cy="11" r="1.15" fill="#DDDC4A" />
      <circle cx="44" cy="3" r="1.2" fill="#453F32" fillOpacity="0.75" />
      <circle cx="3" cy="44" r="1.2" fill="#453F32" fillOpacity="0.75" />
    </svg>
  );

  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#453F32]/28"
      />
      <CartiglioCorner flipClass="top-1.5 left-1.5" />
      <CartiglioCorner flipClass="top-1.5 right-1.5 scale-x-[-1]" />
      <CartiglioCorner flipClass="bottom-1.5 left-1.5 scale-y-[-1]" />
      <CartiglioCorner flipClass="bottom-1.5 right-1.5 scale-[-1]" />
    </>
  );
}

/**
 * Adjacent dark-amber (#342701 -> #0A0800) frame with opposite top-left ornate & bottom-right L-bracket corners
 */
export function WildsAsymmetricBoxFiligree() {
  return (
    <>
      <svg
        viewBox="0 0 52 52"
        fill="none"
        className="pointer-events-none absolute top-1.5 left-1.5 z-20 w-9 h-9 sm:w-11 sm:h-11"
        aria-hidden="true"
      >
        <path d="M3 48V13L13 3H48" stroke="#8F8774" strokeOpacity="0.88" strokeWidth="1.25" />
        <path d="M7 34V16L16 7H34M11 26V18L18 11H26" stroke="#8F8774" strokeOpacity="0.52" strokeWidth="0.9" />
        <circle cx="11.5" cy="11.5" r="2.8" fill="#181309" stroke="#DDDC4A" strokeOpacity="0.9" strokeWidth="1.05" />
        <circle cx="11.5" cy="11.5" r="1.2" fill="#DDDC4A" />
        <circle cx="47" cy="3" r="1.25" fill="#8F8774" />
        <circle cx="3" cy="47" r="1.25" fill="#8F8774" />
      </svg>

      <svg
        viewBox="0 0 44 44"
        fill="none"
        className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 w-8 h-8 sm:w-9 sm:h-9"
        aria-hidden="true"
      >
        <path d="M40 4V32L32 40H4" stroke="#8F8774" strokeOpacity="0.85" strokeWidth="1.2" />
        <path d="M35 12V30L30 35H12" stroke="#8F8774" strokeOpacity="0.45" strokeWidth="0.9" />
        <circle cx="40" cy="4" r="1.2" fill="#8F8774" />
        <circle cx="4" cy="40" r="1.2" fill="#8F8774" />
      </svg>
    </>
  );
}

/**
 * Responsive display heading that renders as large as the target clamp() allows
 * while guaranteeing it never overflows horizontally outside its container/viewport.
 */
export function FitDisplayTitle({
  as = "h1",
  children,
  fontSize,
  className = "",
  condenseScale = 0.84,
}: {
  as?: "h1" | "h2";
  children: string;
  fontSize: string;
  className?: string;
  condenseScale?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const textEl = textRef.current;
    if (!wrapper || !textEl) return;

    let rafId = 0;

    const fit = () => {
      // Restore CSS clamp() fontSize first to measure natural target size
      textEl.style.fontSize = fontSize;
      const availableWidth = wrapper.clientWidth;
      if (availableWidth <= 0) return;

      const safeWidth = Math.max(0, availableWidth - 8);
      const naturalWidth = textEl.scrollWidth;
      const visualWidth = naturalWidth * condenseScale;

      if (visualWidth > safeWidth && visualWidth > 0) {
        const computedPx = parseFloat(window.getComputedStyle(textEl).fontSize);
        if (Number.isFinite(computedPx) && computedPx > 0) {
          const scaledPx = Math.max(
            18,
            Math.floor(((computedPx * safeWidth) / visualWidth) * 10) / 10
          );
          textEl.style.fontSize = `${scaledPx}px`;
        }
      }
    };

    fit();

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(fit);
    });
    observer.observe(wrapper);

    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) fit();
      });
    }

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [children, fontSize, condenseScale]);

  const Tag = as;

  return (
    <div
      ref={wrapperRef}
      className="w-full max-w-full overflow-x-clip flex justify-center py-1"
    >
      <Tag
        ref={textRef}
        className={`inline-block font-tall-display uppercase font-extrabold whitespace-nowrap text-center select-none ${className}`}
        style={{
          fontSize,
          transform: condenseScale !== 1 ? `scaleX(${condenseScale})` : undefined,
          transformOrigin: "center bottom",
        }}
      >
        {children}
      </Tag>
    </div>
  );
}


