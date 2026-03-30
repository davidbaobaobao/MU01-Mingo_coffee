"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/our-story", label: "Nuestra Historia" },
  { href: "/menu", label: "Menú" },
  { href: "/locations", label: "Ubicaciones" },
  { href: "/brew-guides", label: "Guías de Café" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="glass-nav sticky top-0 z-50 w-full"
      style={{ borderBottom: "1px solid rgba(220,193,184,0.20)" }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="shrink-0" aria-label="Mingo Coffee – Inicio">
          <Image
            src="/logo.svg"
            alt="Mingo Coffee Barcelona"
            width={72}
            height={56}
            priority
            className="h-14 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm transition-colors"
                  style={{
                    fontFamily: "var(--font-jakarta), sans-serif",
                    fontWeight: active ? "700" : "500",
                    color: active
                      ? "var(--color-primary)"
                      : "var(--color-on-surface-variant)",
                    borderBottom: active
                      ? "2px solid var(--color-tertiary-fixed)"
                      : "2px solid transparent",
                    paddingBottom: "2px",
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <div className="flex items-center gap-4">
          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{
                backgroundColor: "var(--color-on-surface)",
                transform: open ? "rotate(45deg) translate(4px, 4px)" : "",
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{
                backgroundColor: "var(--color-on-surface)",
                opacity: open ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{
                backgroundColor: "var(--color-on-surface)",
                transform: open ? "rotate(-45deg) translate(4px, -4px)" : "",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{ backgroundColor: "var(--color-surface-container-low)" }}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-base font-medium"
              style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-jakarta), sans-serif" }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
