import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSplit from "@/components/HeroSplit";
import NewsletterSection from "@/components/NewsletterSection";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Nuestra Historia",
  description:
    "El ritual del vertido matutino. Descubre la ciencia matizada y el alma mediterránea detrás de cada taza de Mingo Coffee.",
};

const guides = [
  { title: "El Arte del V60 Perfecto", meta: "7 min de lectura · Intermedio", image: "/guide-v60.jpeg", alt: "Preparación V60 con luz dramática" },
  { title: "Cold Brew: La Lenta Floración", meta: "Proceso de 12h · Principiante", image: "/guide-coldbrew.jpeg", alt: "Café frío con iluminación dramática" },
  { title: "El Ajuste del Espresso", meta: "30 min de lectura · Experto", image: "/guide-espresso.jpeg", alt: "Detalle de máquina de espresso" },
];

export default function OurStoryPage() {
  return (
    <>
      <HeroSplit
        tag="Rituales Artesanales"
        headline="El Ritual del Vertido Matutino"
        subhead="Eleva tu preparación en casa a una práctica meditativa. Descubre la ciencia matizada y el alma mediterránea detrás de cada taza."
        cta1Label="Comenzar a Preparar"
        cta1Href="/brew-guides"
        cta2Label="Nuestra Filosofía"
        cta2Href="#philosophy"
        imageSrc="/hero-story.jpeg"
        imageAlt="Vertido V60 en la tostadería Mingo"
      />

      {/* ── Roasting Philosophy ── */}
      <section id="philosophy" className="py-24" style={{ backgroundColor: "var(--color-surface-container-low)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealOnScroll
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-xl overflow-hidden shadow-ambient-lg"
            style={{ backgroundColor: "var(--color-surface-container-lowest)" }}
          >
            <div className="flex flex-col justify-center gap-6 p-10 lg:p-14">
              <h2
                className="text-3xl lg:text-4xl font-bold leading-tight"
                style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}
              >
                Persiguiendo el Flamenco:{" "}
                <em style={{ color: "var(--color-primary)", fontStyle: "italic" }}>
                  Nuestra Filosofía de Tueste
                </em>
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Como el vibrante plumaje de nuestro tocayo, el café Mingo es una celebración
                del equilibrio, la gracia y la intensidad. Aprende cómo tendemos el puente
                entre la tradición barcelonesa y la excelencia moderna de la tercera ola.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Tostamos en pequeños lotes, honrando el perfil suave y avellana del
                Mediterráneo. Cada origen se selecciona personalmente por nuestro equipo
                durante viajes anuales a las cooperativas productoras.
              </p>
              <Link href="/brew-guides" className="self-start text-sm font-semibold hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-primary)", textDecoration: "underline", textDecorationColor: "var(--color-tertiary-fixed)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Leer la historia completa →
              </Link>
            </div>
            <div className="relative h-72 lg:h-auto min-h-[320px]">
              <Image src="/story-machine.jpeg" alt="Interior de máquina de espresso de latón, luz cálida" fill className="object-cover" sizes="50vw" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── Brew Guides Preview ── */}
      <section className="py-24" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealOnScroll className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest mb-3 font-semibold"
              style={{ color: "var(--color-tertiary)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
              Domina el Vertido
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold"
              style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
              Guías detalladas para el barista doméstico exigente.
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guides.map((g, i) => (
              <RevealOnScroll key={g.title} delay={i * 100} as="article" className="group flex flex-col gap-4 cursor-pointer">
                <div className="relative h-56 rounded-xl overflow-hidden">
                  <Image src={g.image} alt={g.alt} fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" sizes="33vw" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold leading-snug"
                    style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                    {g.title}
                  </h3>
                  <p className="text-xs" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                    {g.meta}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll className="text-center mt-12" delay={200}>
            <Link href="/brew-guides" className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
              Ver todas las guías
            </Link>
          </RevealOnScroll>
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
