import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de Mingo Coffee Barcelona S.L. conforme al RGPD y la LOPDGDD.",
};

export default function PrivacidadPage() {
  return (
    <section className="py-24" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <h1
            className="text-4xl font-bold mb-10"
            style={{ fontFamily: "var(--font-noto), Georgia, serif", color: "var(--color-primary)" }}
          >
            Política de Privacidad
          </h1>
        </RevealOnScroll>
        <div
          className="flex flex-col gap-8 text-sm leading-relaxed"
          style={{ color: "var(--color-on-surface-variant)", fontFamily: "var(--font-jakarta), sans-serif" }}
        >
          <RevealOnScroll delay={80}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                1. Responsable del Tratamiento
              </h2>
              <p>
                <strong style={{ color: "var(--color-on-surface)" }}>Mingo Coffee Barcelona S.L.</strong><br />
                Carrer de Mallorca, 255, 08008 Barcelona, España<br />
                Email: pendiente de comunicación por el cliente
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={160}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                2. Finalidades del Tratamiento
              </h2>
              <ul className="flex flex-col gap-2 list-disc ml-5">
                <li>Gestión de suscripciones al boletín de noticias y guías de café.</li>
                <li>Procesamiento de pedidos y reservas.</li>
                <li>Envío de comunicaciones comerciales (con consentimiento previo).</li>
                <li>Mejora de la experiencia en el sitio web mediante analítica anónima.</li>
              </ul>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={240}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                3. Base Legal
              </h2>
              <p>
                El tratamiento de datos se basa en el consentimiento del interesado (Art. 6.1.a RGPD), la ejecución de un contrato (Art. 6.1.b RGPD) y el interés legítimo del responsable (Art. 6.1.f RGPD).
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={320}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                4. Conservación de Datos
              </h2>
              <p>
                Los datos se conservarán durante el tiempo necesario para cumplir con la finalidad para la que fueron recabados y para determinar las posibles responsabilidades derivadas de la misma.
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={400}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                5. Derechos de los Interesados
              </h2>
              <p>Conforme al RGPD, usted tiene derecho a:</p>
              <ul className="flex flex-col gap-2 list-disc ml-5 mt-2">
                <li><strong style={{ color: "var(--color-on-surface)" }}>Acceso:</strong> conocer qué datos suyos tratamos.</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Rectificación:</strong> corregir datos inexactos.</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Supresión:</strong> solicitar la eliminación de sus datos.</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Portabilidad:</strong> recibir sus datos en formato estructurado.</li>
                <li><strong style={{ color: "var(--color-on-surface)" }}>Oposición y limitación</strong> del tratamiento.</li>
              </ul>
              <p className="mt-3">
                Para ejercer estos derechos, diríjase a: Carrer de Mallorca, 255, 08008 Barcelona, o por email al indicado en el apartado 1.
              </p>
            </section>
          </RevealOnScroll>

          <RevealOnScroll delay={480}>
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-noto), Georgia, serif" }}>
                6. Reclamación ante la AEPD
              </h2>
              <p>
                Si considera que el tratamiento de sus datos no es adecuado, puede presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
              </p>
            </section>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
