import type { Metadata } from "next";
import { siteName } from "../site-metadata";
import BirthdayGift from "./birthday-gift";

const title = "Amor, um presente pra você";
const description = "Guardei uma surpresa de aniversário pra você abrir no dia 23 de dezembro.";
const preview = {
  url: "/preview/aniversario.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Um presente bordô com laço dourado numa biblioteca à luz de velas.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/aniversario" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    url: "/aniversario",
    title,
    description,
    images: [preview],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: preview.url, alt: preview.alt }],
  },
};

export default function BirthdayPage() {
  return <BirthdayGift />;
}
