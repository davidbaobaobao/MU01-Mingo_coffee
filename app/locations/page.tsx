import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterSection from "@/components/NewsletterSection";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Ubicaciones",
  description:
    "Visítanos en el corazón de L'Eixample barcelonés. Carrer de Mallorca, 255 — abierto todos los días de 08:00 a 19:00.",
};

const amenities = [
  { icon: "📶", title: "Espacio de Trabajo Artesanal", desc: "Velocidad de fibra óptica con tranquilidad mediterránea." },
  { icon: "🐾", title: "Pet Friendly", desc: "Nuestra terraza exterior está abierta a todos tus compañeros." },
  { icon: "🥐", title: "Bollería Local", desc: "Recién entregada cada mañana de las mejores pastelerías de Barcelona." },
];

export default function LocationsPage() {
  return (
    <>
      {/* ── Full-bleed hero ── */}
      <section className="relative h-[60vh] overflow-hidden flex items-end">
        <Image src="/hero-locations.jpeg" alt="Exterior de Mingo Coffee con toldo verde salvia en Barcelona"
          fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(41,23,20,0.65), transparent 60%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-12 w-full">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ backgroundColor: "var(--color-tertiary-fixed)", color: "var(--color-on-tertiary-fixed)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
            Nuestra Tienda Insignia
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold leading-none"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif", color: "var(--color-surface-container-lowest)" }}>
            Mingo <em style={{ fontStyle: "italic" }}>Barcelona</em>
          </h1>
        </div>
      </section>

      {/* ── Location details ── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface-container-low)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Info — 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <RevealOnScroll>
              <h2 className="text-3xl lg:text-4xl font-bold"
                style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}>
                Visítanos en L'Eixample
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={80} className="flex items-start gap-3">
              <span className="text-xl mt-0.5">📍</span>
              <div>
                <p className="font-semibold" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Carrer de Mallorca, 255
                </p>
                <p className="text-sm" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  08008 Barcelona, España
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={140} className="flex items-start gap-3">
              <span className="text-xl mt-0.5">🕗</span>
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold mb-1"
                  style={{ color: "var(--color-tertiary)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Horas de Calidez
                </p>
                <p className="font-semibold" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Lun – Dom: 08:00 – 19:00
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200} className="rounded-xl p-6 flex flex-col gap-3 shadow-ambient"
              style={{ backgroundColor: "var(--color-surface-container-lowest)" }}>
              <h3 className="text-lg font-bold"
                style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                Experiencia Artesanal
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Situada en el corazón de Barcelona, nuestra sala de Carrer de Mallorca cuenta
                con azulejos originales del siglo XIX y mobiliario de roble hecho a medida. Es
                más que un café; es una pausa curada en tu viaje urbano.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={260} className="flex items-center gap-3">
              <a href="https://maps.google.com/?q=Carrer+de+Mallorca+255+Barcelona"
                target="_blank" rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                📍 Cómo Llegar
              </a>
              <button className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-opacity hover:opacity-80"
                style={{ border: "2px solid var(--color-primary)", color: "var(--color-primary)", background: "transparent", cursor: "pointer" }}
                aria-label="Compartir">
                ↗
              </button>
            </RevealOnScroll>
          </div>

          {/* Bento — 7 cols */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <RevealOnScroll delay={100} className="col-span-2 relative h-64 rounded-xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: "var(--color-surface-container)" }}>
              <Image src="/hero-locations.jpeg" alt="Mapa de ubicación de Mingo Coffee en Barcelona"
                fill className="object-cover opacity-50" sizes="60vw" />
              <div className="relative z-10 flex flex-col items-center gap-2 px-4 py-3 rounded-xl"
                style={{ backgroundColor: "var(--color-surface-container-lowest)", boxShadow: "var(--shadow-ambient)" }}>
                <span className="text-2xl">📍</span>
                <span className="text-sm font-semibold" style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Carrer de Mallorca, 255
                </span>
                <a href="https://maps.google.com/?q=Carrer+de+Mallorca+255+Barcelona"
                  target="_blank" rel="noopener noreferrer" className="text-xs underline"
                  style={{ color: "var(--color-tertiary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Abrir en Google Maps
                </a>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={180} className="relative h-48 rounded-xl overflow-hidden shadow-ambient">
              <Image src="/hero-home.jpeg" alt="Arte latte en Mingo Coffee" fill className="object-cover" sizes="30vw" />
            </RevealOnScroll>
            <RevealOnScroll delay={240} className="relative h-48 rounded-xl overflow-hidden shadow-ambient" style={{ marginTop: "-2rem" }}>
              <Image src="/story-barcelona.jpeg" alt="Interior de Mingo Coffee Barcelona" fill className="object-cover" sizes="30vw" />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ── Amenities ── */}
      <section className="py-20" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealOnScroll>
            <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif", color: "var(--color-on-surface)", fontStyle: "italic" }}>
              The Mingo Amenities
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {amenities.map((a, i) => (
              <RevealOnScroll key={a.title} delay={i * 100}
                className="rounded-xl p-8 flex flex-col gap-4"
                style={{ backgroundColor: "var(--color-surface-container)" }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                  style={{ backgroundColor: "var(--color-tertiary-fixed)" }}>
                  {a.icon}
                </div>
                <h3 className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                  {a.title}
                </h3>
                <p className="text-sm leading-relaxed"
                  style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  {a.desc}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <RevealOnScroll>
        <NewsletterSection
          headline="Únete al Oasis"
          subhead="Recibe invitaciones exclusivas a nuestros eventos de cata y guías mensuales de café."
          variant="light"
        />
      </RevealOnScroll>
    </>
  );
}
