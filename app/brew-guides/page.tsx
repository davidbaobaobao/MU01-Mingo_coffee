import type { Metadata } from "next";
import Image from "next/image";
import HeroSplit from "@/components/HeroSplit";
import NewsletterSection from "@/components/NewsletterSection";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Guías de Café",
  description:
    "Guías detalladas elaboradas para el barista doméstico exigente. V60, cold brew, espresso y más desde la tostadería Mingo en Barcelona.",
};

const guides = [
  { title: "El Arte del V60 Perfecto", category: "Técnica", meta: "7 min de lectura · Intermedio", image: "/guide-v60.jpeg", alt: "Preparación V60 con luz dramática lateral", aspect: "aspect-square" },
  { title: "Cold Brew: La Lenta Floración", category: "Cold Brew", meta: "Proceso de 12h · Principiante", image: "/guide-coldbrew.jpeg", alt: "Vaso de café frío con alta contraste", aspect: "aspect-[4/5]" },
  { title: "El Ajuste del Espresso", category: "Espresso", meta: "30 min de lectura · Experto", image: "/guide-espresso.jpeg", alt: "Detalle de máquina de espresso", aspect: "aspect-square" },
  { title: "El Pour-Over como Meditación", category: "Técnica", meta: "5 min de lectura · Principiante", image: "/story-pourover.jpeg", alt: "Preparación pour-over en Mingo Coffee", aspect: "aspect-[4/5]" },
  { title: "Granos del Mundo: Etiopía", category: "Origen", meta: "10 min de lectura · Intermedio", image: "/story-beans.jpeg", alt: "Granos de café etíope de especialidad", aspect: "aspect-square" },
  { title: "Detrás de la Máquina", category: "Espresso", meta: "15 min de lectura · Experto", image: "/story-machine.jpeg", alt: "Interior de la máquina de espresso Mingo", aspect: "aspect-[4/5]" },
];

const categoryColors: Record<string, { bg: string; text: string }> = {
  Espresso:    { bg: "var(--color-primary-container)",   text: "var(--color-on-primary-container)" },
  "Cold Brew": { bg: "var(--color-tertiary-fixed)",      text: "var(--color-on-tertiary-fixed)" },
  Técnica:     { bg: "var(--color-surface-container-high)", text: "var(--color-on-surface-variant)" },
  Origen:      { bg: "var(--color-secondary-container)", text: "var(--color-on-secondary-container)" },
};

export default function BrewGuidesPage() {
  return (
    <>
      <HeroSplit
        tag="Domina el Vertido"
        headline="Guías Elaboradas para el Barista Exigente"
        subhead="Ciencia, meditación y alma mediterránea. Cada guía es una inmersión en el ritual del café de especialidad."
        cta1Label="Empezar a Leer"
        cta1Href="#guides-grid"
        cta2Label="Nuestra Historia"
        cta2Href="/our-story"
        imageSrc="/guide-v60.jpeg"
        imageAlt="Preparación V60 con luz dramática en Mingo Coffee"
      />

      {/* ── Masonry grid ── */}
      <section id="guides-grid" className="py-24" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {guides.map((g, i) => {
              const cat = categoryColors[g.category] ?? categoryColors["Técnica"];
              return (
                <RevealOnScroll
                  key={g.title}
                  delay={(i % 3) * 90}
                  as="article"
                  className="break-inside-avoid group flex flex-col gap-3 cursor-pointer"
                >
                  <div className={`relative w-full ${g.aspect} rounded-xl overflow-hidden`}>
                    <Image src={g.image} alt={g.alt} fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="33vw" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                      style={{ boxShadow: "inset 0 0 0 2px var(--color-tertiary-fixed)" }} />
                  </div>
                  <div className="flex flex-col gap-2 px-1">
                    <span className="self-start text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide"
                      style={{ backgroundColor: cat.bg, color: cat.text, fontFamily: "var(--font-jakarta), sans-serif", letterSpacing: "0.08em" }}>
                      {g.category}
                    </span>
                    <h3 className="text-lg font-bold leading-snug"
                      style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                      {g.title}
                    </h3>
                    <p className="text-xs" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {g.meta}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <RevealOnScroll>
        <NewsletterSection
          headline="Únete a la Mingo Brew Society"
          subhead="Recetas semanales, acceso anticipado a cosechas limitadas e historias desde la tostadería barcelonesa directamente a tu bandeja de entrada."
          variant="coral"
        />
      </RevealOnScroll>
    </>
  );
}
