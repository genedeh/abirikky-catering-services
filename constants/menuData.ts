import { slugify } from "@/utils/slugify";

export type MenuCategory = string;

export type MenuBadge = {
  label: MenuCategory;
  slug?: string;
};

export type MenuCardItem = {
  id: string;
  name: string;
  description?: string;
  availabilityStatus?: string;
  category: string;
  categorySlug?: string;
  image: string;
  imageAlt?: string;
};

export const menuBadges: MenuBadge[] = [
  { label: "All" },
  { label: "Rice" },
  { label: "Swallow" },
  { label: "Intercontinental" },
  { label: "Soups" },
  { label: "Protein" },
  { label: "Others" },
];

const categoryImages: Record<string, string> = {
  Rice: "/menu/jollof-rice.webp",
  Swallow: "/section/sectionImage2.webp",
  Intercontinental: "/hero/heroImage2.webp",
  Soups: "/section/sectionImage2.webp",
  Protein: "/hero/heroImage3.webp",
  Others: "/hero/heroImage1.webp",
};

const categoryItems: Record<string, string[]> = {
  Rice: [
    "Party Jollof Rice",
    "Coconut Rice",
    "Fried Rice",
    "Ofada Rice",
    "Native Rice",
    "Palm Oil Rice",
    "Basmati Jollof",
    "Seafood Rice",
    "Chicken Fried Rice",
    "Vegetable Rice",
    "Beef Jollof Rice",
    "Goat Meat Rice",
    "Asun Rice Bowl",
    "Prawn Fried Rice",
    "Abirikky Special Rice",
  ],
  Swallow: [
    "Pounded Yam",
    "Eba",
    "Amala",
    "Semo",
    "Wheat Swallow",
    "Fufu",
    "Oat Swallow",
    "Plantain Swallow",
    "Tuwo Shinkafa",
    "Starch",
    "Yellow Garri Eba",
    "White Amala",
    "Cassava Fufu",
    "Corn Meal Swallow",
    "Signature Swallow Platter",
  ],
  Intercontinental: [
    "Creamy Pasta",
    "Chicken Alfredo",
    "Grilled Fish Fillet",
    "Spaghetti Bolognese",
    "Stir Fry Noodles",
    "Roasted Potatoes",
    "Garden Salad",
    "Chicken Shawarma",
    "Beef Burger",
    "Seafood Pasta",
    "Grilled Chicken Breast",
    "Mashed Potatoes",
    "Caesar Salad",
    "Prawn Linguine",
    "Continental Breakfast Plate",
  ],
  Soups: [
    "Egusi Soup",
    "Efo Riro",
    "Afang Soup",
    "Edikang Ikong",
    "Ogbono Soup",
    "Bitterleaf Soup",
    "Okra Soup",
    "Oha Soup",
    "Banga Soup",
    "Nsala Soup",
    "Seafood Okra",
    "Gbegiri and Ewedu",
    "Vegetable Soup",
    "Uziza Soup",
    "Abirikky Native Soup",
  ],
  Protein: [
    "Peppered Chicken",
    "Grilled Turkey",
    "Asun",
    "Suya Beef",
    "Fried Fish",
    "Peppered Snail",
    "Goat Meat",
    "Barbecue Chicken",
    "Prawn Skewers",
    "Beef Kebabs",
    "Croaker Fish",
    "Chicken Wings",
    "Turkey Wings",
    "Spicy Gizzard",
    "Mixed Protein Platter",
  ],
  Others: [
    "Small Chops",
    "Moi Moi",
    "Akara Bites",
    "Plantain Cubes",
    "Yam Fries",
    "Peppered Ponmo",
    "Coleslaw",
    "Puff Puff",
    "Spring Rolls",
    "Samosa",
    "Dodo Gizzard",
    "Chapman Cup",
    "Fruit Platter",
    "Zobo Drink",
    "Catering Snack Box",
  ],
};

export const menuItems: MenuCardItem[] = Object.entries(categoryItems).flatMap(
  ([category, names]) =>
    names.map((name, itemIndex) => ({
      id: `${category.toLowerCase()}-${itemIndex + 1}`,
      name,
      category,
      categorySlug: slugify(category),
      image: categoryImages[category] ?? "/hero/heroImage1.webp",
    }))
);
