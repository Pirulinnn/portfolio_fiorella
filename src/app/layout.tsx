import type { Metadata } from "next";
import {
  Anton,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { FAVICON_URL } from "@/data/content";

const anton = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-anton",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-menu-serif",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-great-vibes",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fiorella Giannotto | Community Manager & Comunicación Social",
  description:
    "Portafolio de Fiorella Giannotto: estrategia digital, planificación mensual, grabación y edición de video para conectar marcas con su audiencia.",
  icons: {
    icon: [{ url: FAVICON_URL, type: "image/png" }],
    shortcut: FAVICON_URL,
    apple: FAVICON_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${cormorantGaramond.variable} ${greatVibes.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-white text-[#57094C] selection:bg-[#F0CA63] selection:text-[#57094C]">
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
