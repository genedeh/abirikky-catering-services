import {
  blogCategories,
  blogPosts,
  blogPostsBySlug,
  type BlogPost,
} from "@/constants/blogData";
import { galleryItems, type GalleryItem } from "@/constants/galleryData";
import {
  menuBadges,
  menuItems,
  menuItemsBySlug,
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

export type MenuItemsParams = {
  page: number;
  limit: number;
  category?: string;
  search?: string;
  status?: string;
};

export type GalleryItemsParams = {
  page: number;
  limit: number;
  visible: boolean;
};

export type BlogPostsParams = {
  page: number;
  limit: number;
  category?: string;
  search?: string;
  status?: string;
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

export function getMenuItems(params: MenuItemsParams) {
  const category = params.category ? slugify(params.category) : "";
  const search = params.search?.trim().toLocaleLowerCase() ?? "";
  const items = menuItems.filter((item) => {
    const matchesCategory =
      !category || category === "all" || item.categorySlug === category;
    const matchesSearch =
      !search ||
      (item.name + " " + (item.description ?? "")).toLocaleLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return paginate(items, params.page, params.limit);
}

export function getMenuSectionItems(params: { limit: number; category: string }) {
  const category = slugify(params.category);
  const items = menuItems.filter(
    (item) =>
      !category ||
      category === "all" ||
      item.categorySlug === category,
  );

  return { items: items.slice(0, Math.max(0, params.limit)) };
}

export function getMenuItem(slug: string): MenuCardItem | null {
  return menuItemsBySlug[slug] ?? null;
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
  const category = params.category ? slugify(params.category) : "";
  const search = params.search?.trim().toLocaleLowerCase() ?? "";
  const posts = blogPosts.filter((post) => {
    const matchesCategory =
      !category || category === "all" || post.categorySlug === category;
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

    return matchesCategory && matchesSearch;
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

  const relatedPosts = blogPosts
    .filter((candidate) => candidate.slug !== slug && candidate.category === post.category)
    .slice(0, 3);

  return { post, relatedPosts };
}

export function getBlogCategories() {
  return blogCategories.map((name) => ({
    name,
    slug: name === "All" ? "all" : slugify(name),
  }));
}

const BLOG_VIEW_COUNTS_KEY = "blog_view_counts";

export function trackBlogView(postSlug: string) {
  const counts = readStoredRecord(BLOG_VIEW_COUNTS_KEY);
  const localViews = (counts[postSlug] ?? 0) + 1;
  counts[postSlug] = localViews;
  writeStoredRecord(BLOG_VIEW_COUNTS_KEY, counts);

  return {
    totalViews: (blogPostsBySlug[postSlug]?.viewsTotal ?? 0) + localViews,
  };
}

function readStoredRecord(key: string): Record<string, number> {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const stored = window.localStorage.getItem(key);
    const parsed = stored ? (JSON.parse(stored) as unknown) : null;

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).filter(
        ([, value]) => typeof value === "number" && Number.isFinite(value),
      ),
    ) as Record<string, number>;
  } catch {
    return {};
  }
}

function writeStoredRecord(key: string, value: Record<string, number>) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Browser storage can be unavailable in private or quota-limited contexts.
  }
}
