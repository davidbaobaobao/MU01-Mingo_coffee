import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import StoryScrollScene from "@/components/StoryScrollScene";
import NewsletterSection from "@/components/NewsletterSection";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Mingo Coffee Barcelona — The Moderniste Oasis",
  description:
    "Sabor la tensión entre geometría y curvas orgánicas en cada taza. Un santuario donde el patrimonio catalán se encuentra con la cultura del café artesanal.",
};

const menuHighlights = [
  { name: "Flamingo Coral Cortado", tag: "Signature", tagBg: "var(--color-primary-container)", tagColor: "var(--color-on-primary-container)", desc: "Double shot equilibrado con leche sedosa y un toque de hibisco en flor.", price: "€4,50", bg: "var(--color-surface-container-lowest)" },
  { name: "Barcelona Brewed", tag: null, tagBg: "", tagColor: "", desc: "Granos de origen único de Etiopía. Tostado claro, notas florales y brillantes.", price: "€3,80", bg: "var(--color-surface-container-low)" },
  { name: "Iced Matcha Latte", tag: null, tagBg: "", tagColor: "", desc: "Matcha ceremonial batido con leche de avena sobre hielo.", price: "€5,20", bg: "var(--color-tertiary-fixed)" },
  { name: "Ensaimada Moderniste", tag: "Baker's Pick", tagBg: "var(--color-surface-container-high)", tagColor: "var(--color-on-surface-variant)", desc: "Nuestra versión del clásico mallorquín. Azúcar coral y sal marina.", price: "€3,50", bg: "var(--color-primary-container)" },
  { name: "Cortado Bombón", tag: "Firma", tagBg: "var(--color-primary)", tagColor: "var(--color-on-primary)", desc: "Leche condensada azucarada coronada con espresso intenso y microespuma.", price: "€4,20", bg: "var(--color-surface-container)" },
  { name: "Signature Nitro", tag: null, tagBg: "", tagColor: "", desc: "Cold brew de 18 horas con nitrógeno. Cremosidad estilo Guinness.", price: "€5,20", bg: "var(--color-inverse-surface)" },
];

const menuCategories = [
  { label: "Espresso",    count: "8 bebidas",               href: "/menu" },
  { label: "Especialidad", count: "V60 · Aeropress · Chemex", href: "/menu" },
  { label: "Cold Brew",   count: "Nitro · Tónica · Clásico", href: "/menu" },
  { label: "Cocina",      count: "Toasts · Tartas · Bollería", href: "/menu" },
];

const timeline = [
  { year: "2018", title: "El Primer Grano", body: "Todo comenzó en un pequeño local del Eixample con una prensa francesa y el sueño de traer el café de especialidad al corazón modernista de Barcelona." },
  { year: "2020", title: "La Tostadería Propia", body: "Inauguramos nuestro obrador de tueste en pequeño lote. Cada perfil diseñado para honrar el origen del grano y el alma mediterránea." },
  { year: "2022", title: "Reconocimiento Nacional", body: "Mingo figura entre los diez mejores cafés de especialidad de España según la Specialty Coffee Association Española." },
  { year: "2024", title: "El Oasis Completo", body: "Abrimos la terraza exterior y la sala de catas privadas, convirtiendo Carrer de Mallorca en un destino de experiencia total." },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <HeroVideo
        videoSrc="/hero-home.mp4"
        posterSrc="/hero-poster.jpeg"
        tag="Establecido en Barcelona"
        headline="Un Oasis Modernista en el Corazón de Barcelona."
        subhead="Sabor la tensión entre geometría estructurada y curvas orgánicas en cada taza. Un santuario donde el patrimonio catalán se une a la cultura del café artesanal."
        cta1Label="Explorar el Menú"
        cta1Href="/menu"
        cta2Label="Nuestra Tostadería"
        cta2Href="/our-story"
      />

      {/* ── Story Scroll Scene ── */}
      <StoryScrollScene />

      {/* ════════════════════════════════════════
          MENÚ
      ════════════════════════════════════════ */}
      <section className="py-24 overflow-hidden" style={{ backgroundColor: "var(--color-surface-container-low)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* Header */}
          <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-widest mb-2 font-semibold"
                style={{ color: "var(--color-tertiary)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
                La Selección
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold"
                style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                Favoritos Artesanales
              </h2>
            </div>
            <Link href="/menu" className="self-start lg:self-auto text-sm font-semibold hover:opacity-80 transition-opacity"
              style={{ color: "var(--color-primary)", textDecoration: "underline", textDecorationColor: "var(--color-tertiary-fixed)", fontFamily: "var(--font-jakarta), sans-serif" }}>
              Ver menú completo →
            </Link>
          </RevealOnScroll>

          {/* Horizontal scroll cards — each card reveals with stagger */}
          <RevealOnScroll className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-2 px-2" delay={100} style={{ scrollbarWidth: "none" } as React.CSSProperties}>
            {menuHighlights.map((item, i) => (
              <article
                key={item.name}
                className="snap-start shrink-0 rounded-xl p-6 flex flex-col gap-3 shadow-ambient"
                style={{ backgroundColor: item.bg, minWidth: "17rem" }}
              >
                {item.tag && (
                  <span className="self-start text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide"
                    style={{ backgroundColor: item.tagBg, color: item.tagColor, fontFamily: "var(--font-jakarta), sans-serif" }}>
                    {item.tag}
                  </span>
                )}
                <h3 className="text-base font-bold leading-snug"
                  style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed flex-1"
                  style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  {item.desc}
                </p>
                <div className="flex items-center justify-between mt-auto pt-2">
                  <span className="text-lg font-bold" style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                    {item.price}
                  </span>
                  <Link href="/menu" className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                    Ver más
                  </Link>
                </div>
              </article>
            ))}
          </RevealOnScroll>

          {/* Category grid — staggered */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {menuCategories.map((cat, i) => (
              <RevealOnScroll key={cat.label} delay={i * 80}>
                <Link href={cat.href} className="group flex flex-col gap-1 rounded-xl p-5 transition-all hover:shadow-ambient h-full"
                  style={{ backgroundColor: "var(--color-surface-container)" }}>
                  <span className="text-base font-bold" style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                    {cat.label}
                  </span>
                  <span className="text-xs" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                    {cat.count}
                  </span>
                  <span className="text-xs font-semibold mt-2 group-hover:underline"
                    style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif", textDecorationColor: "var(--color-tertiary-fixed)" }}>
                    Explorar →
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          HISTORIA
      ════════════════════════════════════════ */}
      <section className="py-24" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left sticky panel */}
          <div className="flex flex-col gap-8 lg:sticky lg:top-24">
            <RevealOnScroll>
              <p className="text-xs uppercase tracking-widest mb-3 font-semibold"
                style={{ color: "var(--color-tertiary)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Quiénes Somos
              </p>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight"
                style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)", letterSpacing: "-0.02em" }}>
                Una{" "}
                <em style={{ color: "var(--color-primary)", fontStyle: "italic" }}>historia</em>
                {" "}escrita en café y azulejo
              </h2>
              <p className="mt-5 text-base leading-relaxed"
                style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Cada taza de Mingo es el resultado de años de curiosidad, viajes a los orígenes
                y un profundo respeto por los maestros artesanos que, como Gaudí, transformaron
                lo cotidiano en extraordinario.
              </p>
              <Link href="/our-story" className="inline-flex items-center mt-6 text-sm font-semibold hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-primary)", textDecoration: "underline", textDecorationColor: "var(--color-tertiary-fixed)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Leer la historia completa →
              </Link>
            </RevealOnScroll>

            <RevealOnScroll delay={120} className="relative h-72 rounded-xl overflow-hidden shadow-ambient-lg">
              <Image src="/story-machine.jpeg" alt="Máquina de espresso en la tostadería Mingo Coffee" fill className="object-cover" sizes="50vw" />
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(160deg, rgba(156,68,31,0.12) 0%, transparent 55%)" }} />
            </RevealOnScroll>
          </div>

          {/* Right: timeline — each item staggers */}
          <div className="flex flex-col gap-0">
            {timeline.map((item, i) => (
              <RevealOnScroll
                key={item.year}
                delay={i * 100}
                className="pb-10"
                style={{ borderLeft: "2px solid var(--color-outline-variant)", paddingLeft: "2rem", position: "relative" }}
              >
                <div
                  className="absolute -left-[9px] top-0 w-4 h-4 rounded-full"
                  style={{
                    backgroundColor: i === timeline.length - 1 ? "var(--color-primary)" : "var(--color-tertiary-fixed)",
                    border: "2px solid var(--color-surface)",
                  }}
                />
                <span className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "var(--color-tertiary)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  {item.year}
                </span>
                <h3 className="text-xl font-bold mt-1"
                  style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed mt-2"
                  style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  {item.body}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          UBICACIÓN + HORARIO
      ════════════════════════════════════════ */}
      <section className="py-24" style={{ backgroundColor: "var(--color-surface-container-low)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <RevealOnScroll className="mb-12">
            <p className="text-xs uppercase tracking-widest mb-2 font-semibold"
              style={{ color: "var(--color-tertiary)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
              Encuéntranos
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold"
              style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
              Visítanos en L'Eixample
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Location card */}
            <RevealOnScroll delay={60} className="lg:col-span-2 relative rounded-xl overflow-hidden" style={{ minHeight: "360px" }}>
              <Image src="/hero-locations.jpeg" alt="Exterior de Mingo Coffee con toldo verde salvia en Barcelona"
                fill className="object-cover" sizes="66vw" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(26,10,8,0.85) 0%, rgba(26,10,8,0.30) 50%, transparent 100%)" }} />
              <div className="absolute bottom-0 left-0 p-8 flex flex-col gap-3">
                <span className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
                  style={{ backgroundColor: "rgba(186,237,221,0.18)", color: "var(--color-tertiary-fixed)", border: "1px solid rgba(186,237,221,0.32)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Tienda Insignia
                </span>
                <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight"
                  style={{ fontFamily: "var(--font-noto), Georgia, serif", textShadow: "0 2px 12px rgba(26,10,8,0.6)" }}>
                  Carrer de Mallorca, 255
                </h3>
                <p className="text-sm" style={{ color: "rgba(255,237,234,0.80)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  08008 Barcelona · L'Eixample
                </p>
                <Link href="/locations" className="inline-flex items-center gap-2 self-start mt-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:brightness-110"
                  style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)", fontFamily: "var(--font-jakarta), sans-serif", boxShadow: "0 4px 20px rgba(156,68,31,0.40)" }}>
                  Cómo llegar →
                </Link>
              </div>
            </RevealOnScroll>

            {/* Hours card */}
            <RevealOnScroll delay={160} className="rounded-xl p-8 flex flex-col gap-6" style={{ backgroundColor: "var(--color-espresso)" }}>
              <div>
                <p className="text-xs uppercase tracking-widest mb-2 font-semibold"
                  style={{ color: "var(--color-tertiary-fixed)", letterSpacing: "0.12em", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Horario
                </p>
                <h3 className="text-xl font-bold"
                  style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-inverse-on-surface)" }}>
                  Horas de Calidez
                </h3>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { day: "Lunes – Viernes", hours: "08:00 – 19:00" },
                  { day: "Sábado",          hours: "08:00 – 20:00" },
                  { day: "Domingo",         hours: "09:00 – 18:00" },
                ].map((row) => (
                  <div key={row.day} className="flex items-center justify-between py-3"
                    style={{ borderBottom: "1px solid rgba(220,193,184,0.10)" }}>
                    <span className="text-sm" style={{ color: "rgba(255,237,234,0.75)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {row.day}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: "var(--color-inverse-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 mt-auto">
                {["WiFi de fibra óptica", "Terraza pet friendly", "Bollería local diaria"].map((a) => (
                  <div key={a} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--color-tertiary-fixed)" }} />
                    <span className="text-xs" style={{ color: "rgba(255,237,234,0.65)", fontFamily: "var(--font-jakarta), sans-serif" }}>{a}</span>
                  </div>
                ))}
              </div>

              <Link href="/locations" className="text-sm font-semibold hover:opacity-80 transition-opacity mt-1"
                style={{ color: "var(--color-tertiary-fixed)", textDecoration: "underline", textDecorationColor: "rgba(186,237,221,0.40)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                Ver toda la información →
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <RevealOnScroll>
        <NewsletterSection
          headline="Únete al Oasis"
          subhead="Recibe invitaciones exclusivas a nuestros eventos de cata y guías mensuales de café desde nuestra tostadería en Barcelona."
          variant="light"
        />
      </RevealOnScroll>
    </>
  );
}
