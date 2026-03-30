import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["700"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-noto",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mingo Coffee Barcelona — The Moderniste Oasis",
    template: "%s | Mingo Coffee Barcelona",
  },
  description:
    "Sabor la tensión entre geometría y curvas orgánicas en cada taza. Un santuario donde el patrimonio catalán se encuentra con la cultura del café artesanal.",
  metadataBase: new URL("https://mingocoffee.es"),
  openGraph: {
    siteName: "Mingo Coffee Barcelona",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${notoSerif.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
