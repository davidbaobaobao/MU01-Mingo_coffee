import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Información sobre el uso de cookies en el sitio web de Mingo Coffee Barcelona.",
};

export default function CookiesPage() {
  return (
    <section className="py-24" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <h1
            className="text-4xl font-bold mb-10"
            style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}
          >
            Política de Cookies
          </h1>
        </RevealOnScroll>
        <div
          className="flex flex-col gap-8 text-sm leading-relaxed"
          style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}
        >
          <RevealOnScroll delay={80}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                ¿Qué son las cookies?
              </h2>
              <p>
                Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita un sitio web. Se utilizan para recordar sus preferencias y mejorar la experiencia de navegación.
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={160}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                Tipos de cookies que utilizamos
              </h2>
              <div className="flex flex-col gap-4">
                <div
                  className="rounded-xl p-5"
                  style={{ backgroundColor: "var(--color-surface-container-low)" }}
                >
                  <h3 className="font-semibold mb-1" style={{ color: "var(--color-on-surface)" }}>
                    Estrictamente necesarias
                  </h3>
                  <p>Esenciales para el funcionamiento del sitio web. No pueden desactivarse. No almacenan información personal identificable.</p>
                </div>
                <div
                  className="rounded-xl p-5"
                  style={{ backgroundColor: "var(--color-surface-container-low)" }}
                >
                  <h3 className="font-semibold mb-1" style={{ color: "var(--color-on-surface)" }}>
                    Analíticas (Google Analytics)
                  </h3>
                  <p>
                    Nos permiten medir el tráfico y el comportamiento de los usuarios en el sitio para mejorar nuestros contenidos. Los datos son anónimos y agregados. Puede optar por no participar desactivándolas a continuación.
                  </p>
                </div>
              </div>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={240}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                Gestión de cookies
              </h2>
              <p>
                Puede configurar su navegador para bloquear o eliminar las cookies. Tenga en cuenta que deshabilitar algunas cookies puede afectar la funcionalidad del sitio web. Para más información, consulte la ayuda de su navegador.
              </p>
              <div className="flex gap-3 mt-5">
                <button
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--color-primary)",
                    color: "var(--color-on-primary)",
                    fontFamily: "var(--font-jakarta), sans-serif",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Aceptar todas
                </button>
                <button
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: "var(--color-surface-container-high)",
                    color: "var(--color-on-surface-variant)",
                    fontFamily: "var(--font-jakarta), sans-serif",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Solo necesarias
                </button>
              </div>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={320}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                Más información
              </h2>
              <p>
                Para cualquier consulta sobre nuestra política de cookies, puede contactar con nosotros en: Carrer de Mallorca, 255, 08008 Barcelona, España.
              </p>
              <p className="mt-2">
                Última actualización: marzo 2026.
              </p>
            </section>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
