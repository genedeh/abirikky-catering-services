"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/constants/queryKeys";
import {
  getBlogCategories,
  getBlogPost,
  getBlogPosts,
  trackBlogView,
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

export function useBlogCategoriesQuery() {
  return useQuery({
    queryKey: queryKeys.blog.categories,
    queryFn: getBlogCategories,
  });
}

export function useTrackBlogViewMutation(postSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => trackBlogView(postSlug),
    onSuccess: (data) => {
      queryClient.setQueryData(
        queryKeys.blog.detail(postSlug),
        (current: ReturnType<typeof getBlogPost> | undefined) => {
          if (!current?.post) {
            return current;
          }

          return {
            ...current,
            post: {
              ...current.post,
              viewsTotal: data.totalViews,
            },
          };
        },
      );
    },
  });
}
