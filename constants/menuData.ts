import menuContent from "@/content/menu.json";
import { slugify } from "@/utils/slugify";

export type MenuCategory = string;

export type MenuBadge = {
  label: MenuCategory;
  slug?: string;
};

export type MenuCardItem = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  availabilityStatus?: string;
  category: string;
  categorySlug: string;
  image: string;
  imageAlt: string;
};

export const menuBadges: MenuBadge[] = [
  { label: "All" },
  ...menuContent.map(({ label }) => ({ label })),
];

export const menuItems: MenuCardItem[] = menuContent.flatMap((category) =>
  category.items.map((name, itemIndex) => ({
    id: `${slugify(category.label)}-${itemIndex + 1}`,
    slug: slugify(name),
    name,
    category: category.label,
    categorySlug: slugify(category.label),
    image: category.image,
    imageAlt: category.imageAlt,
  })),
);

export const menuItemsBySlug: Record<string, MenuCardItem> = Object.fromEntries(
  menuItems.map((item) => [item.slug, item]),
);
