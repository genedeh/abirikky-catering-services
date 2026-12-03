import type { Metadata } from "next";

import { galleryItems } from "@/constants/galleryData";
import { getSiteUrl, serializeJsonLd } from "@/utils/siteUrl";
import { GalleryPageView } from "@/views/gallery/GalleryPageView";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse Abirikky catering moments, Nigerian dishes, wedding spreads, and event tables.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Abirikky Catering Gallery",
    description:
      "Browse Nigerian dishes, wedding spreads, and event catering moments from Abirikky.",
    url: "/gallery",
    type: "website",
  },
};

export default function GalleryPage() {
  const siteUrl = getSiteUrl();
  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Abirikky Catering Gallery",
    url: `${siteUrl}/gallery`,
    associatedMedia: galleryItems.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      description: item.media.alt,
      contentUrl: `${siteUrl}${item.media.url}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(gallerySchema) }}
      />
      <GalleryPageView initialItems={galleryItems} />
    </>
  );
}
