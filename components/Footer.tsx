import Link from "next/link";

const navLinks = [
  { href: "/our-story", label: "Nuestra Historia" },
  { href: "/menu", label: "Menú" },
  { href: "/locations", label: "Ubicaciones" },
  { href: "/brew-guides", label: "Guías de Café" },
];

const legalLinks = [
  { href: "/aviso-legal", label: "Aviso Legal" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/cookies", label: "Cookies" },
];

export default function Footer() {
  return (
    <footer
      className="rounded-t-[2rem] mt-auto"
      style={{ backgroundColor: "var(--color-espresso)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand column */}
        <div className="flex flex-col gap-4">
          <span
            className="text-3xl font-bold italic"
            style={{
              fontFamily: "var(--font-noto), Georgia, serif",
              color: "var(--color-surface-container-lowest)",
            }}
          >
            Mingo
          </span>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "var(--color-outline-variant)" }}
          >
            Pintado a mano en Barcelona. Un oasis modernista donde el patrimonio
            catalán se encuentra con la cultura del café artesanal.
          </p>
          <a
            href="https://instagram.com/mingocoffee"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:opacity-80 transition-opacity"
            style={{
              color: "var(--color-outline-variant)",
              textDecoration: "underline",
              textDecorationColor: "var(--color-tertiary-fixed)",
            }}
          >
            @mingocoffee
          </a>
        </div>

        {/* Pages */}
        <div className="flex flex-col gap-4">
          <span
            className="text-xs uppercase tracking-widest font-semibold"
            style={{ color: "var(--color-tertiary-fixed)", letterSpacing: "0.12em" }}
          >
            Páginas
          </span>
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{
                    color: "var(--color-outline-variant)",
                    textDecoration: "underline",
                    textDecorationColor: "var(--color-tertiary-fixed)",
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit + Legal */}
        <div className="flex flex-col gap-4">
          <span
            className="text-xs uppercase tracking-widest font-semibold"
            style={{ color: "var(--color-tertiary-fixed)", letterSpacing: "0.12em" }}
          >
            Visítanos
          </span>
          <address
            className="text-sm not-italic leading-relaxed"
            style={{ color: "var(--color-outline-variant)" }}
          >
            Carrer de Mallorca, 255<br />
            08008 Barcelona, Spain<br />
            <br />
            Lun – Dom: 08:00 – 19:00
          </address>

          <div className="mt-4 flex flex-col gap-2">
            {legalLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs hover:opacity-80 transition-opacity"
                style={{
                  color: "var(--color-outline-variant)",
                  opacity: 0.6,
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div
        className="border-t max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-2"
        style={{ borderColor: "rgba(220,193,184,0.10)" }}
      >
        <p className="text-xs" style={{ color: "var(--color-outline-variant)", opacity: 0.5 }}>
          © {new Date().getFullYear()} Mingo Coffee Barcelona S.L. Todos los derechos reservados.
        </p>
        <p className="text-xs" style={{ color: "var(--color-outline-variant)", opacity: 0.5 }}>
          Diseñado con alma en Barcelona.
        </p>
      </div>
    </footer>
  );
}
