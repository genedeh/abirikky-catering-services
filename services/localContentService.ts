import {
  blogPosts,
  blogPostsBySlug,
  type BlogPost,
} from "@/constants/blogData";
import { galleryItems, type GalleryItem } from "@/constants/galleryData";
import {
  menuBadges,
  menuItems,
  type MenuBadge,
  type MenuCardItem,
} from "@/constants/menuData";
import { slugify } from "@/utils/slugify";

export type Pagination = {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type PaginatedResponse<T> = {
  items: T[];
  pagination: Pagination;
};

export type GalleryItemsParams = {
  page: number;
  limit: number;
  visible: boolean;
};

export type BlogPostsParams = {
  page: number;
  limit: number;
  search?: string;
};

function paginate<T>(items: T[], page: number, limit: number): PaginatedResponse<T> {
  const resolvedLimit = Math.max(1, limit);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / resolvedLimit));
  const resolvedPage = Math.min(Math.max(1, page), totalPages);
  const start = (resolvedPage - 1) * resolvedLimit;

  return {
    items: items.slice(start, start + resolvedLimit),
    pagination: {
      page: resolvedPage,
      limit: resolvedLimit,
      totalItems,
      totalPages,
      hasNextPage: resolvedPage < totalPages,
      hasPreviousPage: resolvedPage > 1,
    },
  };
}

export function getMenuSectionItems(params: { limit: number; category: string }) {
  const category = slugify(params.category);
  const filteredItems = menuItems.filter(
    (item) =>
      !category ||
      category === "all" ||
      item.categorySlug === category,
  );

  const limit = Math.max(0, params.limit);

  if (category && category !== "all") {
    return { items: filteredItems.slice(0, limit) };
  }

  const categoryGroups = Array.from(new Set(menuItems.map((item) => item.category)))
    .map((itemCategory) => menuItems.filter((item) => item.category === itemCategory));
  const featuredItems: MenuCardItem[] = [];

  for (let itemIndex = 0; featuredItems.length < limit; itemIndex += 1) {
    const round = categoryGroups
      .map((items) => items[itemIndex])
      .filter((item): item is MenuCardItem => Boolean(item));

    if (round.length === 0) {
      break;
    }

    featuredItems.push(...round.slice(0, limit - featuredItems.length));
  }

  return { items: featuredItems };
}

export function getMenuCategories(): MenuBadge[] {
  return menuBadges.map((category) => ({
    ...category,
    slug: category.slug ?? slugify(category.label),
  }));
}

export function getGalleryItems(params: GalleryItemsParams) {
  return paginate<GalleryItem>(galleryItems, params.page, params.limit);
}

export function getBlogPosts(params: BlogPostsParams) {
  const search = params.search?.trim().toLocaleLowerCase() ?? "";
  const posts = blogPosts.filter((post) => {
    const matchesSearch = !search
      ? true
      : [
          post.title,
          post.excerpt,
          post.author,
          post.content.join(" "),
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(search);

    return matchesSearch;
  });

  return paginate(posts, params.page, params.limit);
}

export function getBlogPost(slug: string): {
  post: BlogPost | null;
  relatedPosts: BlogPost[];
} {
  const post = blogPostsBySlug[slug] ?? null;

  if (!post) {
    return { post: null, relatedPosts: [] };
  }

  const otherPosts = blogPosts.filter((candidate) => candidate.slug !== slug);
  const relatedPosts = [
    ...otherPosts.filter((candidate) => candidate.category === post.category),
    ...otherPosts.filter((candidate) => candidate.category !== post.category),
  ].slice(0, 3);

  return { post, relatedPosts };
}
