import type { Metadata } from "next";

export const siteName = "Até o nosso abraço";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = new URL(
  process.env.SITE_URL?.trim() ||
    (vercelHost ? `https://${vercelHost}` : `http://localhost:${process.env.PORT || 3000}`),
);

const previewImage = {
  url: "/preview/cartinha.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Envelope fechado com lacre de coração sobre uma mesa, com Belém iluminada à janela.",
};

export function pageMetadata(
  path: "/" | "/surpresa",
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName,
      url: path,
      title,
      description,
      images: [previewImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: previewImage.url, alt: previewImage.alt }],
    },
  };
}
