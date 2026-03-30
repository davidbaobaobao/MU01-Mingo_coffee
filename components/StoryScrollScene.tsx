"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/**
 * StoryScrollScene
 *
 * Layout: 300vh scroll track → 100vh sticky panel.
 * The video fills the entire viewport (full bleed, no container).
 * Frame 0 is visible from the moment the section enters the screen.
 * Text lives in the left-side dark gradient zone — the right 60% of the
 * video is always clear so the pour action is never obscured.
 *
 * Scroll drives:
 *   - video.currentTime  (forward on scroll-down, backward on scroll-up)
 *   - per-element opacity + translateY reveal
 *   - scroll hint fades out after first 15% of progress
 */
export default function StoryScrollScene() {
  const trackRef   = useRef<HTMLDivElement>(null);
  const videoRef   = useRef<HTMLVideoElement>(null);
  const hintRef    = useRef<HTMLDivElement>(null);

  const tagRef   = useRef<HTMLSpanElement>(null);
  const headRef  = useRef<HTMLHeadingElement>(null);
  const body1Ref = useRef<HTMLParagraphElement>(null);
  const body2Ref = useRef<HTMLParagraphElement>(null);
  const linkRef  = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const video = videoRef.current;
    if (!track || !video) return;

    video.preload = "auto";
    const onLoaded = () => { video.currentTime = 0; };
    video.addEventListener("loadedmetadata", onLoaded);
    if (video.readyState >= 1) onLoaded();

    // Text reveals compressed into 0–0.55 of progress.
    // Progress beyond 0.55 is a comfortable hold — scene stays frozen
    // while the user keeps scrolling before the next section appears.
    const elements: { el: React.RefObject<HTMLElement | null>; s: number; e: number }[] = [
      { el: tagRef,   s: 0.04, e: 0.14 },
      { el: headRef,  s: 0.12, e: 0.24 },
      { el: body1Ref, s: 0.22, e: 0.36 },
      { el: body2Ref, s: 0.34, e: 0.48 },
      { el: linkRef,  s: 0.46, e: 0.55 },
    ];

    // Lerped display progress for smoothness
    let targetProgress = 0;
    let displayProgress = 0;
    let rafId = 0;

    const getTargetProgress = () => {
      const rect     = track.getBoundingClientRect();
      const trackH   = track.offsetHeight;
      const vh       = window.innerHeight;
      const scrolled = -rect.top;
      const maxScroll = trackH - vh;
      return Math.max(0, Math.min(1, scrolled / maxScroll));
    };

    const applyProgress = (p: number) => {
      // Video scrub — map full progress range to video duration
      if (video.duration) {
        video.currentTime = Math.min(p, 1) * video.duration;
      }

      // Text elements
      elements.forEach(({ el, s, e }) => {
        const node = el.current;
        if (!node) return;
        let t = 0;
        if (p >= s && p <= e) {
          t = (p - s) / (e - s);
        } else if (p > e) {
          t = 1;
        }
        // ease-out cubic on t for extra smoothness
        const eased = 1 - Math.pow(1 - t, 3);
        node.style.opacity   = String(eased);
        node.style.transform = `translateY(${(1 - eased) * 28}px)`;
      });

      // Scroll hint fades out in first 10% of progress
      if (hintRef.current) {
        hintRef.current.style.opacity = String(Math.max(0, 1 - p / 0.10));
      }
    };

    const tick = () => {
      // Lerp factor: 0.10 = smooth but responsive
      displayProgress += (targetProgress - displayProgress) * 0.10;
      applyProgress(displayProgress);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = getTargetProgress();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    targetProgress = getTargetProgress();
    applyProgress(0);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      video.removeEventListener("loadedmetadata", onLoaded);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={trackRef} style={{ height: "450vh" }}>
      {/* ── Sticky full-viewport panel ── */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* ── Video — true full bleed ── */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          aria-label="Preparación de café V60 en la tostadería Mingo"
        >
          <source src="/scroll_v60.mp4" type="video/mp4" />
        </video>

        {/* ── Overlays ──
             Left gradient: dark zone for text legibility (left 45% → transparent)
             Bottom gradient: mild anchor to separate from next section  */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              "linear-gradient(to right, rgba(26,10,8,0.82) 0%, rgba(26,10,8,0.60) 28%, rgba(26,10,8,0.18) 50%, transparent 66%)",
              "linear-gradient(to top,   rgba(26,10,8,0.40) 0%, transparent 25%)",
            ].join(", "),
          }}
        />

        {/* ── Text block — left column, vertically centered ── */}
        <div
          className="absolute inset-0 flex items-center"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="w-full max-w-7xl mx-auto px-6 lg:px-10"
          >
            {/* Constrain text to left ~42% — right side stays clear */}
            <div
              className="flex flex-col gap-5"
              style={{ maxWidth: "min(42vw, 560px)", pointerEvents: "auto" }}
            >
              {/* Tag */}
              <span
                ref={tagRef}
                className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold uppercase"
                style={{
                  backgroundColor: "rgba(186,237,221,0.15)",
                  color: "var(--color-tertiary-fixed)",
                  border: "1px solid rgba(186,237,221,0.30)",
                  letterSpacing: "0.12em",
                  fontFamily: "var(--font-jakarta), sans-serif",
                  backdropFilter: "blur(6px)",
                  opacity: 0,
                  transform: "translateY(32px)",
                }}
              >
                Nuestra Historia
              </span>

              {/* Headline */}
              <h2
                ref={headRef}
                className="font-bold leading-tight"
                style={{
                  fontFamily: "var(--font-noto), Georgia, serif",
                  fontSize: "clamp(1.75rem, 3vw, 2.75rem)",
                  letterSpacing: "-0.02em",
                  color: "#ffffff",
                  textShadow: "0 2px 20px rgba(26,10,8,0.5)",
                  opacity: 0,
                  transform: "translateY(32px)",
                }}
              >
                Inspirados por el Alma del{" "}
                <em style={{ color: "var(--color-primary-fixed-dim)", fontStyle: "italic" }}>
                  Modernisme
                </em>
              </h2>

              {/* Body 1 */}
              <p
                ref={body1Ref}
                className="text-sm lg:text-base leading-relaxed"
                style={{
                  color: "rgba(255,237,234,0.85)",
                  fontFamily: "var(--font-jakarta), sans-serif",
                  textShadow: "0 1px 8px rgba(26,10,8,0.6)",
                  opacity: 0,
                  transform: "translateY(32px)",
                }}
              >
                Mingo nació del deseo de armonizar la grandeza arquitectónica de Barcelona con
                la precisión del café de especialidad. Como los maestros del Modernisme Catalán,
                creemos que la belleza reside en la tensión entre lo estructurado y lo orgánico.
              </p>

              {/* Body 2 */}
              <p
                ref={body2Ref}
                className="text-sm lg:text-base leading-relaxed"
                style={{
                  color: "rgba(255,237,234,0.85)",
                  fontFamily: "var(--font-jakarta), sans-serif",
                  textShadow: "0 1px 8px rgba(26,10,8,0.6)",
                  opacity: 0,
                  transform: "translateY(32px)",
                }}
              >
                Cada tueste es un tributo a la artesanía del pasado, actualizado con prácticas
                sostenibles y la búsqueda incansable del perfil perfecto. Desde nuestros suelos
                de azulejo hasta nuestras mezclas de tonos terracota, te invitamos a respirar
                la hora dorada mediterránea.
              </p>

              {/* Link */}
              <Link
                href="/our-story"
                ref={linkRef}
                className="self-start text-sm font-semibold"
                style={{
                  color: "var(--color-primary-fixed-dim)",
                  textDecoration: "underline",
                  textDecorationColor: "var(--color-tertiary-fixed)",
                  fontFamily: "var(--font-jakarta), sans-serif",
                  opacity: 0,
                  transform: "translateY(32px)",
                }}
              >
                Leer nuestra historia completa →
              </Link>
            </div>
          </div>
        </div>

        {/* ── Scroll hint — bottom center, fades out as scroll begins ── */}
        <div
          ref={hintRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
            <rect x="7" y="1" width="6" height="16" rx="3" stroke="rgba(220,193,184,0.7)" strokeWidth="1.5"/>
            <rect x="9" y="4" width="2" height="5" rx="1" fill="rgba(220,193,184,0.7)">
              <animate attributeName="y" values="4;9;4" dur="1.8s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="1;0;1" dur="1.8s" repeatCount="indefinite"/>
            </rect>
            <path d="M5 24 L10 30 L15 24" stroke="rgba(220,193,184,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span
            className="text-xs uppercase tracking-widest"
            style={{
              color: "rgba(220,193,184,0.7)",
              letterSpacing: "0.14em",
              fontFamily: "var(--font-jakarta), sans-serif",
            }}
          >
            Desplaza
          </span>
        </div>
      </div>
    </div>
  );
}
