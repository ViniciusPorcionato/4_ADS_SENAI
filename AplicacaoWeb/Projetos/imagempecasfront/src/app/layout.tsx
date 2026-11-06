import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NEXORA | Informática e eletrônicos",
    template: "%s | NEXORA",
  },
  description:
    "Catálogo de componentes para computadores, peças e eletrônicos da NEXORA.",
  icons: { icon: "/design/chip.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
