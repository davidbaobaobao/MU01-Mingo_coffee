import Link from "next/link";

interface HeroVideoProps {
  videoSrc: string;
  posterSrc?: string;
  tag: string;
  headline: string;
  italicWord?: string;
  subhead: string;
  cta1Label: string;
  cta1Href: string;
  cta2Label?: string;
  cta2Href?: string;
}

export default function HeroVideo({
  videoSrc,
  posterSrc,
  tag,
  headline,
  italicWord,
  subhead,
  cta1Label,
  cta1Href,
  cta2Label,
  cta2Href,
}: HeroVideoProps) {
  const renderHeadline = () => {
    if (!italicWord) return <span className="text-white">{headline}</span>;
    const parts = headline.split(italicWord);
    return (
      <>
        <span className="text-white">{parts[0]}</span>
        <em className="not-italic" style={{ color: "var(--color-primary-fixed-dim)" }}>
          {italicWord}
        </em>
        <span className="text-white">{parts[1]}</span>
      </>
    );
  };

  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden">
      {/* ── Video background ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={posterSrc}
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(26,10,8,0.88) 0%, rgba(26,10,8,0.55) 40%, rgba(26,10,8,0.18) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Left vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 20% 80%, rgba(26,10,8,0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-16 lg:pb-24 pt-24">
        <div className="max-w-2xl flex flex-col gap-6">
          {/* Tag */}
          <span
            className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "rgba(186,237,221,0.18)",
              color: "var(--color-tertiary-fixed)",
              border: "1px solid rgba(186,237,221,0.35)",
              letterSpacing: "0.12em",
              fontFamily: "var(--font-jakarta), sans-serif",
              backdropFilter: "blur(6px)",
            }}
          >
            {tag}
          </span>

          {/* Headline */}
          <h1
            className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
            style={{
              fontFamily: "var(--font-noto), Georgia, serif",
              letterSpacing: "-0.02em",
              textShadow: "0 2px 24px rgba(26,10,8,0.5)",
            }}
          >
            {renderHeadline()}
          </h1>

          {/* Subhead */}
          <p
            className="text-base lg:text-lg leading-relaxed max-w-xl"
            style={{
              color: "rgba(255,237,234,0.88)",
              fontFamily: "var(--font-jakarta), sans-serif",
              textShadow: "0 1px 8px rgba(26,10,8,0.6)",
            }}
          >
            {subhead}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mt-2">
            <Link
              href={cta1Href}
              className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:brightness-110 hover:shadow-lg"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
                fontFamily: "var(--font-jakarta), sans-serif",
                boxShadow: "0 4px 20px rgba(156,68,31,0.45)",
              }}
            >
              {cta1Label}
            </Link>
            {cta2Label && cta2Href && (
              <Link
                href={cta2Href}
                className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:bg-white/20"
                style={{
                  backgroundColor: "rgba(255,255,255,0.12)",
                  color: "#fff",
                  fontFamily: "var(--font-jakarta), sans-serif",
                  border: "1px solid rgba(255,255,255,0.25)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {cta2Label}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 lg:right-12 z-10 flex flex-col items-center gap-2 opacity-60">
        <span
          style={{
            color: "var(--color-outline-variant)",
            fontFamily: "var(--font-jakarta), sans-serif",
            letterSpacing: "0.15em",
            writingMode: "vertical-rl",
            fontSize: "0.6875rem",
            textTransform: "uppercase",
          }}
        >
          Descubrir
        </span>
        <div
          className="w-px h-12"
          style={{ background: "linear-gradient(to bottom, var(--color-outline-variant), transparent)" }}
        />
      </div>
    </section>
  );
}
