import type { Metadata } from "next";
import HeroSplit from "@/components/HeroSplit";
import NewsletterSection from "@/components/NewsletterSection";
import MenuTabs from "@/components/MenuTabs";

export const metadata: Metadata = {
  title: "Menú",
  description:
    "Un diálogo curado entre el alma catalana y el tueste de especialidad. Espresso, especialidades, cold brew y cocina artesanal.",
};

export default function MenuPage() {
  return (
    <>
      <HeroSplit
        tag="Artesanal y Fresco"
        headline="The Moderniste Oasis"
        italicWord="Moderniste"
        subhead="Un diálogo curado entre el alma catalana y el tueste de especialidad. Experimenta la calidez de Barcelona en cada taza."
        cta1Label="Ver el Menú Completo"
        cta1Href="#menu-content"
        imageSrc="/hero-menu.jpeg"
        imageAlt="Arte latte en Mingo Coffee visto desde arriba"
      />
      <div id="menu-content">
        <MenuTabs />
      </div>
      <NewsletterSection
        headline="Únete al Oasis"
        subhead="Recibe guías mensuales, ítems del menú secreto e invitaciones a nuestras catas en la azotea al atardecer."
        variant="light"
      />
    </>
  );
}
