import { useEffect, useRef } from "react";

export function BackgroundParallax() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!imgRef.current) return;
        const offset = Math.min((window.scrollY || 0) * 0.08, 60);
        imgRef.current.style.transform = `translate3d(0, -${offset}px, 0) scale(1.04)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#2a231a]"
    >
      <img
        ref={imgRef}
        src="/assets/aistudio/wilds_background_dbf3db3d.jpg"
        alt=""
        width={1080}
        height={1920}
        loading="eager"
        decoding="async"
        fetchPriority="low"
        className="w-full h-[115%] object-cover will-change-transform"
        style={{
          transform: "translate3d(0, 0px, 0) scale(1.04)",
          opacity: 0.56,
          filter: "saturate(1.06) brightness(1.16) contrast(1.02)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 16%, rgba(212, 168, 72, 0.16), transparent 55%), radial-gradient(circle at 82% 24%, rgba(87, 181, 124, 0.09), transparent 56%), linear-gradient(180deg, rgba(42, 35, 26, 0.20) 0%, rgba(42, 35, 26, 0.40) 55%, rgba(42, 35, 26, 0.60) 100%)",
        }}
      />
    </div>
  );
}
