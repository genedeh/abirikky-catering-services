import galleryContent from "@/content/gallery.json";

export type GalleryItem = {
  id: string;
  slug?: string;
  title: string;
  shape: "tall" | "wide" | "square" | "large" | "medium";
  media: {
    id: string;
    url: string;
    alt: string;
    type?: string;
  };
};

export const galleryItems: GalleryItem[] = galleryContent.map((item) => ({
  id: item.id,
  title: item.title,
  shape: item.shape as GalleryItem["shape"],
  media: {
    id: `${item.id}-image`,
    url: item.image,
    alt: item.alt,
    type: "image",
  },
}));
