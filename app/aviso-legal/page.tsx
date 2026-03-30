import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description: "Información legal de Mingo Coffee Barcelona S.L. conforme a la Ley 34/2002 de Servicios de la Sociedad de la Información.",
};

export default function AvisoLegalPage() {
  return (
    <section className="py-24" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <h1
            className="text-4xl font-bold mb-10"
            style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}
          >
            Aviso Legal
          </h1>
        </RevealOnScroll>
        <div
          className="flex flex-col gap-8 text-sm leading-relaxed"
          style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}
        >
          <RevealOnScroll delay={80}>
            <section>
              <h2
                className="text-lg font-bold mb-3"
                style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}
              >
                1. Datos Identificativos
              </h2>
              <p>En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilita la siguiente información:</p>
              <ul className="mt-3 flex flex-col gap-2">
                <li><strong style={{ color: "var(--color-on-surface)" }}>Denominación social:</strong> Mingo Coffee Barcelona S.L.</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>CIF:</strong> Pendiente de comunicación por el cliente</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Domicilio social:</strong> Carrer de Mallorca, 255, 08008 Barcelona, España</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Email:</strong> Pendiente de comunicación por el cliente</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Actividad:</strong> Café y productos artesanales de especialidad</li>
              </ul>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={160}>
            <section>
              <h2
                className="text-lg font-bold mb-3"
                style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}
              >
                2. Propiedad Intelectual e Industrial
              </h2>
              <p>
                Los contenidos de este sitio web (textos, fotografías, gráficos, imágenes, tecnología, software, enlaces, y otros contenidos audiovisuales o sonoros) son propiedad de Mingo Coffee Barcelona S.L. o de terceros que han autorizado su uso, y están protegidos por la legislación española e internacional de propiedad intelectual e industrial.
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={240}>
            <section>
              <h2
                className="text-lg font-bold mb-3"
                style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}
              >
                3. Condiciones de Uso
              </h2>
              <p>
                El acceso y uso de este sitio web implica la aceptación de los presentes términos y condiciones. Mingo Coffee Barcelona S.L. se reserva el derecho a modificar, en cualquier momento, la presentación, configuración y contenido del sitio web.
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={320}>
            <section>
              <h2
                className="text-lg font-bold mb-3"
                style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}
              >
                4. Legislación Aplicable
              </h2>
              <p>
                Las relaciones establecidas entre Mingo Coffee Barcelona S.L. y el Usuario se regirán por lo dispuesto en la normativa española. Las partes se someten a los juzgados y tribunales de la ciudad de Barcelona para la resolución de cualquier conflicto.
              </p>
            </section>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
