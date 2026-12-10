import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  variable: "--font-sans",
  weight: "400 700",
});

const display = localFont({
  src: [
    {
      path: "./fonts/playfair-display.woff2",
      style: "normal",
      weight: "400 600",
    },
    {
      path: "./fonts/playfair-display-italic.woff2",
      style: "italic",
      weight: "400 600",
    },
  ],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Até o nosso abraço",
  description:
    "De Candiota a Belém, uma contagem regressiva para o nosso reencontro.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
