import Image from "next/image";
import Link from "next/link";

interface HeroSplitProps {
  tag: string;
  headline: string;
  italicWord?: string;
  subhead: string;
  cta1Label: string;
  cta1Href: string;
  cta2Label?: string;
  cta2Href?: string;
  imageSrc: string;
  imageAlt: string;
  bgColor?: string;
}

export default function HeroSplit({
  tag,
  headline,
  italicWord,
  subhead,
  cta1Label,
  cta1Href,
  cta2Label,
  cta2Href,
  imageSrc,
  imageAlt,
  bgColor = "var(--color-surface-container-low)",
}: HeroSplitProps) {
  // Split headline to italicize the specified word
  const renderHeadline = () => {
    if (!italicWord) {
      return (
        <span style={{ color: "var(--color-primary)", fontFamily: "var(--font-noto), Georgia, serif" }}>
          {headline}
        </span>
      );
    }
    const parts = headline.split(italicWord);
    return (
      <>
        <span style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
          {parts[0]}
        </span>
        <em style={{ color: "var(--color-primary)", fontFamily: "var(--font-noto), Georgia, serif", fontStyle: "italic" }}>
          {italicWord}
        </em>
        <span style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
          {parts[1]}
        </span>
      </>
    );
  };

  return (
    <section
      className="overflow-hidden"
      style={{ backgroundColor: bgColor }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-0 items-center min-h-[600px] py-16 lg:py-24">
        {/* Text — 3 cols */}
        <div className="lg:col-span-3 flex flex-col gap-6 lg:pr-12">
          {/* Tag pill */}
          <span
            className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "var(--color-tertiary-fixed)",
              color: "var(--color-on-tertiary-fixed)",
              letterSpacing: "0.12em",
              fontFamily: "var(--font-jakarta), sans-serif",
            }}
          >
            {tag}
          </span>

          {/* Headline */}
          <h1
            className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            {renderHeadline()}
          </h1>

          {/* Subhead */}
          <p
            className="text-base lg:text-lg leading-relaxed max-w-lg"
            style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}
          >
            {subhead}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mt-2">
            <Link
              href={cta1Href}
              className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
                fontFamily: "var(--font-jakarta), sans-serif",
              }}
            >
              {cta1Label}
            </Link>
            {cta2Label && cta2Href && (
              <Link
                href={cta2Href}
                className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: "var(--color-secondary-container)",
                  color: "var(--color-on-secondary-container)",
                  fontFamily: "var(--font-jakarta), sans-serif",
                }}
              >
                {cta2Label}
              </Link>
            )}
          </div>
        </div>

        {/* Image — 2 cols, bleeds off right */}
        <div className="lg:col-span-2 relative h-72 lg:h-[520px] bleed-right overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
      </div>
    </section>
  );
}
