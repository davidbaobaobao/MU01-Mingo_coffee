"use client";

import Image from "next/image";
import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const espressoItems = [
  { name: "Café con Leche", price: "€3,80", desc: "Preparación española tradicional. Doble shot equilibrado con leche entera sedosa al vapor.", tag: "Clásico" },
  { name: "Cortado Bombón", price: "€4,20", desc: "Una capa decadente de leche condensada azucarada coronada con espresso intenso y microespuma.", tag: "Firma" },
  { name: "Flat White", price: "€4,00", desc: "Microespuma aterciopelada vertida sobre un doble ristretto para un acabado cremoso y concentrado.", tag: null },
  { name: "Macchiato", price: "€3,20", desc: "Un espresso «manchado» con solo una cucharada de espuma para cortar la intensidad.", tag: null },
];

const specialtyItems = [
  { name: "V60 Etíope Single", price: "€5,50", desc: "Notas de jazmín, bergamota y melocotón blanco. Cuerpo limpio, tipo té." },
  { name: "Aeropress Estacional", price: "€4,80", desc: "Preparado a presión para una taza de cuerpo completo con acidez vibrante. Origen: Colombia." },
];

const coldBrewItems = [
  { name: "Signature Nitro", price: "€5,20", desc: "Infusión en frío de 18 horas con nitrógeno para una cremosidad estilo Guinness." },
  { name: "Tónica y Lima", price: "€5,80", desc: "Concentrado de cold brew, agua tónica premium y un toque de lima mediterránea fresca." },
];

const foodItems = [
  { name: "Tosta de Aguacate e Hibisco", badge: "Inspirado en Gaudí", desc: "Masa madre de panaderos locales, aguacate hass machacado, cebolla encurtida en hibisco y pimentón ahumado.", price: "€12,50", image: "/menu-avocado.jpeg", imageAlt: "Tosta de aguacate con cebolla de hibisco en Mingo Coffee", bg: "var(--color-surface-container-lowest)", textDark: true },
  { name: "Tarta de Almendra Catalana", badge: "Elección del Chef", desc: "Una obra maestra sin harina de almendras Marcona, ralladura de naranja y una pizca de canela. Servida con crème fraîche.", price: "€6,50", image: "/menu-tarta.jpeg", imageAlt: "Tarta de almendra catalana en Mingo Coffee", bg: "var(--color-primary)", textDark: false },
];

const tabs = ["Espresso", "Especialidad", "Cold Brew", "Cocina"] as const;
type Tab = (typeof tabs)[number];

export default function MenuTabs() {
  const [activeTab, setActiveTab] = useState<Tab>("Espresso");

  return (
    <>
      {/* Tab bar */}
      <div className="sticky top-16 z-40 border-b"
        style={{ backgroundColor: "var(--color-surface-container-lowest)", borderColor: "rgba(220,193,184,0.20)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex gap-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="py-4 text-sm shrink-0 transition-colors border-b-2"
              style={{
                fontFamily: "var(--font-jakarta), sans-serif",
                fontWeight: activeTab === tab ? "700" : "500",
                color: activeTab === tab ? "var(--color-primary)" : "var(--color-on-surface-variant)",
                borderBottomColor: activeTab === tab ? "var(--color-primary)" : "transparent",
              }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── Espresso ── */}
      {activeTab === "Espresso" && (
        <section className="py-20" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 flex flex-col">
              <RevealOnScroll>
                <h2 className="text-3xl font-bold mb-8"
                  style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}>
                  Espresso
                </h2>
              </RevealOnScroll>
              <div className="flex flex-col" style={{ gap: "1.4rem" }}>
                {espressoItems.map((item, i) => (
                  <RevealOnScroll key={item.name} delay={i * 70} className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-semibold" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                          {item.name}
                        </span>
                        {item.tag && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{
                              backgroundColor: item.tag === "Firma" ? "var(--color-primary-container)" : "var(--color-surface-container-high)",
                              color: item.tag === "Firma" ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)",
                              fontFamily: "var(--font-jakarta), sans-serif",
                            }}>
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-sm" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                        {item.desc}
                      </p>
                    </div>
                    <span className="text-base font-bold shrink-0" style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {item.price}
                    </span>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
            <RevealOnScroll delay={120} className="rounded-xl overflow-hidden shadow-ambient flex flex-col"
              style={{ backgroundColor: "var(--color-surface-container-high)" }}>
              <div className="relative h-48">
                <Image src="/story-barcelona.jpeg" alt="Arquitectura del Eixample barcelonés" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                  La Tradición Catalana
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Nuestro espresso se tuesta en pequeños lotes para honrar el perfil suave y avellana del Mediterráneo.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* ── Especialidad + Cold Brew ── */}
      {activeTab === "Especialidad" && (
        <section className="py-20" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <RevealOnScroll>
                <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}>
                  Especialidad
                </h2>
              </RevealOnScroll>
              <div className="flex flex-col" style={{ gap: "1.4rem" }}>
                {specialtyItems.map((item, i) => (
                  <RevealOnScroll key={item.name} delay={i * 80} className="flex justify-between gap-4">
                    <div>
                      <p className="font-semibold" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.name}</p>
                      <p className="text-sm mt-1" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.desc}</p>
                    </div>
                    <span className="font-bold shrink-0" style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.price}</span>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
            <div>
              <RevealOnScroll delay={60}>
                <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}>
                  Cold Brew
                </h2>
              </RevealOnScroll>
              <div className="flex flex-col" style={{ gap: "1.4rem" }}>
                {coldBrewItems.map((item, i) => (
                  <RevealOnScroll key={item.name} delay={60 + i * 80} className="flex justify-between gap-4">
                    <div>
                      <p className="font-semibold" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.name}</p>
                      <p className="text-sm mt-1" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.desc}</p>
                    </div>
                    <span className="font-bold shrink-0" style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.price}</span>
                  </RevealOnScroll>
                ))}
              </div>
              <RevealOnScroll delay={200} className="mt-8 rounded-xl p-5 flex items-start gap-3" style={{ backgroundColor: "var(--color-tertiary-fixed)" }}>
                <span className="text-xl">🌿</span>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-tertiary-fixed)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                  Pregunta a nuestros baristas por el perfil rotativo de tueste claro del día.
                </p>
              </RevealOnScroll>
            </div>
          </div>
        </section>
      )}

      {/* ── Cold Brew standalone ── */}
      {activeTab === "Cold Brew" && (
        <section className="py-20" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-10">
            <RevealOnScroll>
              <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}>
                Cold Brew
              </h2>
            </RevealOnScroll>
            <div className="flex flex-col" style={{ gap: "1.4rem" }}>
              {coldBrewItems.map((item, i) => (
                <RevealOnScroll key={item.name} delay={i * 80} className="flex justify-between gap-4">
                  <div>
                    <p className="font-semibold" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.name}</p>
                    <p className="text-sm mt-1" style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.desc}</p>
                  </div>
                  <span className="font-bold shrink-0" style={{ color: "var(--color-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>{item.price}</span>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Cocina ── */}
      {activeTab === "Cocina" && (
        <section className="py-20" style={{ backgroundColor: "var(--color-surface-container-low)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <RevealOnScroll>
              <h2 className="text-3xl font-bold mb-10" style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-on-surface)" }}>
                La Cocina
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {foodItems.map((item, i) => (
                <RevealOnScroll key={item.name} delay={i * 120} as="article"
                  className="rounded-xl overflow-hidden shadow-ambient flex flex-col"
                  style={{ backgroundColor: item.bg }}>
                  <div className="relative h-64">
                    <Image src={item.image} alt={item.imageAlt} fill className="object-cover" sizes="50vw" />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <span className="self-start text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide"
                      style={{ backgroundColor: "rgba(255,255,255,0.25)", color: item.textDark ? "var(--color-on-surface-variant)" : "var(--color-on-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {item.badge}
                    </span>
                    <h3 className="text-xl font-bold"
                      style={{ fontFamily: "var(--font-noto), Georgia, serif", color: item.textDark ? "var(--color-on-surface)" : "var(--color-on-primary)" }}>
                      {item.name}
                    </h3>
                    <p className="text-sm leading-relaxed"
                      style={{ color: item.textDark ? "var(--color-on-surface-variant)" : "rgba(255,255,255,0.85)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {item.desc}
                    </p>
                    <span className="text-lg font-bold mt-2"
                      style={{ color: item.textDark ? "var(--color-primary)" : "var(--color-on-primary)", fontFamily: "var(--font-jakarta), sans-serif" }}>
                      {item.price}
                    </span>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
