import type { Metadata } from "next";
import {
  SITE_DESCRIPTION,
  SITE_HOME_URL,
  SITE_NAME,
  SITE_SHORT_DESCRIPTION,
  SOCIAL_HANDLE,
} from "@/config";

interface ConstructMetadataProps {
  canonicalUrl?: string;
  description?: string;
  fullTitle?: string;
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
  fullTitle,
  description = SITE_DESCRIPTION,
  image,
  video,
  url,
  canonicalUrl,
  noIndex = false,
  manifest,
  keywords,
}: ConstructMetadataProps = {}): Metadata {
  return {
    title:
      fullTitle ||
      (title
        ? `${title} | ${SITE_NAME}`
        : `${SITE_NAME} - ${SITE_SHORT_DESCRIPTION}`),
    description,
    keywords: [
      SITE_NAME,
      "Shadcn UI",
      "UI",
      "Components",
      "Blocks",
      ...(keywords || []),
    ],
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
    metadataBase: new URL(SITE_HOME_URL),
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
