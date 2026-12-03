"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/constants/queryKeys";
import {
  getBlogPost,
  getBlogPosts,
  type BlogPostsParams,
} from "@/services/localContentService";

export function useBlogPostsQuery(params: BlogPostsParams) {
  return useQuery({
    queryKey: queryKeys.blog.list(params),
    queryFn: () => getBlogPosts(params),
  });
}

export function useBlogPostQuery(slug: string) {
  return useQuery({
    queryKey: queryKeys.blog.detail(slug),
    queryFn: () => getBlogPost(slug),
  });
}
