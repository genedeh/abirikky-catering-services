"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/constants/queryKeys";
import {
  getMenuCategories,
  getMenuSectionItems,
} from "@/services/localContentService";

export function useMenuSectionItemsQuery(
  params = { limit: 15, category: "all" },
) {
  return useQuery({
    queryKey: queryKeys.menu.section(params),
    queryFn: () => getMenuSectionItems(params),
    select: (data) => data.items,
  });
}

export function useMenuCategoriesQuery() {
  return useQuery({
    queryKey: queryKeys.menu.categories,
    queryFn: getMenuCategories,
  });
}
