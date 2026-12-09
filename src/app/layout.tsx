import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gissell Geraldine Mariscal | Mercadotecnia, campañas e identidad de marca",
  description: "Portafolio de Gissell Geraldine Mariscal, estudiante de Mercadotecnia en CUCEA con formación técnica contable, capacitación en Meta Ads y práctica en producción multimedia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
