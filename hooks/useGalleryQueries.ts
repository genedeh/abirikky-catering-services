"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/constants/queryKeys";
import {
  getGalleryItems,
  type GalleryItemsParams,
} from "@/services/localContentService";

export function useGalleryItemsQuery(params: GalleryItemsParams) {
  return useQuery({
    queryKey: queryKeys.gallery.list(params),
    queryFn: () => getGalleryItems(params),
  });
}
