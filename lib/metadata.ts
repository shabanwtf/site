import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SOCIAL_HANDLE } from "@/config";

interface ConstructMetadataProps {
  canonicalUrl?: string;
  description?: string;
  image?: string | null;
  keywords?: string[];
  manifest?: string | URL | null;
  noIndex?: boolean;
  title?: string;
  url?: string;
  video?: string | null;
}

export function constructMetadata({
  title,
  description,
  image,
  video,
  url,
  canonicalUrl,
  noIndex = false,
  manifest,
  keywords,
}: ConstructMetadataProps = {}): Metadata {
  return {
    title,
    description,
    keywords: [SITE_NAME, ...(keywords || [])],
    openGraph: {
      title,
      description,
      ...(image && {
        images: image,
      }),
      url,
      ...(video && {
        videos: video,
      }),
    },
    twitter: {
      title,
      description,
      ...(image && {
        card: "summary_large_image",
        images: [image],
      }),
      ...(video && {
        player: video,
      }),
      creator: `@${SOCIAL_HANDLE}`,
    },
    metadataBase: new URL(SITE_URL),
    ...((url || canonicalUrl) && {
      alternates: {
        canonical: url || canonicalUrl,
      },
    }),
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    ...(manifest && {
      manifest,
    }),
  };
}
