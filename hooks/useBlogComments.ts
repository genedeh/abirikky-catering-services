"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/constants/queryKeys";
import { getLocalBlogComments } from "@/services/localCommentsService";
import {
  readBlogCommentUserName,
  type BlogCommentReaction,
  writeBlogCommentUserName,
} from "@/utils/blogCommentStorage";
import {
  useCreateBlogCommentMutation,
  useReactToBlogCommentMutation,
} from "@/hooks/useBlogCommentMutations";
import type { BlogComment } from "@/constants/blogCommentsData";

const DEFAULT_VISIBLE_REPLY_COUNT = 1;
const REPLY_BATCH_SIZE = 5;

function countComments(comments: BlogComment[]): number {
  return comments.reduce(
    (total, comment) => total + 1 + countComments(comment.replies),
    0,
  );
}

export function useBlogComments(postSlug?: string | null) {
  const resolvedPostSlug = postSlug ?? "";
  const [userName, setUserName] = useState(() => readBlogCommentUserName());
  const [expandedReplies, setExpandedReplies] = useState<Record<string, number>>(
    {},
  );
  const [reactions, setReactions] = useState<Record<string, BlogCommentReaction>>(
    {},
  );
  const commentsQuery = useQuery({
    enabled: Boolean(postSlug),
    queryKey: queryKeys.blog.comments(resolvedPostSlug),
    queryFn: () => getLocalBlogComments(resolvedPostSlug),
  });
  const createCommentMutation = useCreateBlogCommentMutation(resolvedPostSlug);
  const reactionMutation = useReactToBlogCommentMutation(resolvedPostSlug);

  const comments = useMemo(() => commentsQuery.data ?? [], [commentsQuery.data]);
  const totalCommentCount = useMemo(() => countComments(comments), [comments]);

  const saveUserName = useCallback((nextUserName: string) => {
    const trimmedName = nextUserName.trim();

    if (!trimmedName) {
      return;
    }

    writeBlogCommentUserName(trimmedName);
    setUserName(trimmedName);
  }, []);

  const addComment = useCallback(
    (body: string, author: string) => {
      const trimmedBody = body.trim();

      if (!trimmedBody || !resolvedPostSlug) {
        return;
      }

      createCommentMutation.mutate({
        parentCommentId: null,
        commenterName: author,
        commentText: trimmedBody,
      });
    },
    [createCommentMutation, resolvedPostSlug],
  );

  const addReply = useCallback(
    (commentId: string, body: string, author: string) => {
      const trimmedBody = body.trim();

      if (!trimmedBody || !resolvedPostSlug) {
        return;
      }

      createCommentMutation.mutate({
        parentCommentId: commentId,
        commenterName: author,
        commentText: trimmedBody,
      });

      setExpandedReplies((currentCounts) => ({
        ...currentCounts,
        [commentId]:
          (currentCounts[commentId] ?? DEFAULT_VISIBLE_REPLY_COUNT) + 1,
      }));
    },
    [createCommentMutation, resolvedPostSlug],
  );

  const toggleReaction = useCallback(
    (commentId: string, reaction: BlogCommentReaction) => {
      if (!resolvedPostSlug) {
        return;
      }

      const previousReaction = reactions[commentId];
      const nextReaction =
        previousReaction === reaction ? undefined : reaction;

      setReactions((currentReactions) => {
        const nextReactions = { ...currentReactions };

        if (nextReaction) {
          nextReactions[commentId] = nextReaction;
        } else {
          delete nextReactions[commentId];
        }

        return nextReactions;
      });

      reactionMutation.mutate({
        commentId,
        previousReaction,
        reactionType: nextReaction,
      });
    },
    [reactionMutation, reactions, resolvedPostSlug],
  );

  const expandMoreReplies = useCallback((commentId: string, replyCount: number) => {
    setExpandedReplies((currentCounts) => {
      const currentCount = currentCounts[commentId] ?? DEFAULT_VISIBLE_REPLY_COUNT;

      return {
        ...currentCounts,
        [commentId]: Math.min(currentCount + REPLY_BATCH_SIZE, replyCount),
      };
    });
  }, []);

  const collapseReplies = useCallback((commentId: string) => {
    setExpandedReplies((currentCounts) => ({
      ...currentCounts,
      [commentId]: DEFAULT_VISIBLE_REPLY_COUNT,
    }));
  }, []);

  const getVisibleReplyCount = useCallback(
    (commentId: string) =>
      expandedReplies[commentId] ?? DEFAULT_VISIBLE_REPLY_COUNT,
    [expandedReplies],
  );

  return {
    addComment,
    addReply,
    collapseReplies,
    comments,
    commentsError: commentsQuery.error,
    expandMoreReplies,
    getVisibleReplyCount,
    isCommentsError: commentsQuery.isError,
    isCommentsLoading: commentsQuery.isLoading,
    isCommentSubmitting: createCommentMutation.isPending,
    isReactionSubmitting: reactionMutation.isPending,
    reactions,
    refetchComments: commentsQuery.refetch,
    saveUserName,
    toggleDislike: (commentId: string) => toggleReaction(commentId, "dislike"),
    toggleLike: (commentId: string) => toggleReaction(commentId, "like"),
    totalCommentCount,
    userName,
  };
}
