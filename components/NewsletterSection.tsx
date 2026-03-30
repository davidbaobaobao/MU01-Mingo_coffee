"use client";

import { useState } from "react";

interface NewsletterSectionProps {
  headline: string;
  subhead: string;
  variant?: "light" | "coral";
}

export default function NewsletterSection({
  headline,
  subhead,
  variant = "light",
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isCoral = variant === "coral";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      className="py-20"
      style={{
        backgroundColor: isCoral
          ? "var(--color-primary-container)"
          : "var(--color-surface-container-low)",
      }}
    >
      <div className="max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-6">
        <h2
          className="text-3xl lg:text-4xl font-bold"
          style={{
            fontFamily: "var(--font-noto), Georgia, serif",
            color: isCoral ? "var(--color-on-primary-container)" : "var(--color-primary)",
          }}
        >
          {headline}
        </h2>
        <p
          className="text-base leading-relaxed"
          style={{
            color: isCoral ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)",
            fontFamily: "var(--font-jakarta), sans-serif",
          }}
        >
          {subhead}
        </p>

        {submitted ? (
          <p
            className="text-sm font-semibold px-6 py-3 rounded-lg"
            style={{
              backgroundColor: "var(--color-tertiary-fixed)",
              color: "var(--color-on-tertiary-fixed)",
            }}
          >
            ¡Gracias! Te hemos añadido al oasis.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu dirección de email"
              required
              className="flex-1 px-4 py-3 rounded-md text-sm outline-none transition-all"
              style={{
                backgroundColor: isCoral
                  ? "var(--color-surface-container-lowest)"
                  : "var(--color-surface-container-high)",
                color: "var(--color-on-surface)",
                fontFamily: "var(--font-jakarta), sans-serif",
                border: "none",
              }}
              onFocus={(e) => {
                e.currentTarget.style.backgroundColor =
                  "var(--color-surface-container-lowest)";
                e.currentTarget.style.outline =
                  "2px solid var(--color-primary-fixed-dim)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.outline = "none";
              }}
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap"
              style={{
                backgroundColor: isCoral
                  ? "var(--color-surface-container-lowest)"
                  : "var(--color-primary)",
                color: isCoral ? "var(--color-primary)" : "var(--color-on-primary)",
                fontFamily: "var(--font-jakarta), sans-serif",
              }}
            >
              Suscribirme
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
