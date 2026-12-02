"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/constants/queryKeys";
import type { BlogComment } from "@/constants/blogCommentsData";
import {
  createLocalBlogComment,
  type CreateCommentInput,
  updateLocalCommentReaction,
} from "@/services/localCommentsService";
import type { BlogCommentReaction } from "@/utils/blogCommentStorage";

type ReactionInput = {
  commentId: string;
  previousReaction?: BlogCommentReaction;
  reactionType?: BlogCommentReaction;
};

export function useCreateBlogCommentMutation(postSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCommentInput) =>
      createLocalBlogComment(postSlug, input),
    onMutate: async (input) => {
      const queryKey = queryKeys.blog.comments(postSlug);

      await queryClient.cancelQueries({ queryKey });

      const previousComments = queryClient.getQueryData<BlogComment[]>(queryKey);
      const optimisticComment: BlogComment = {
        id: "optimistic-" + Date.now(),
        postSlug,
        blogPostId: postSlug,
        parentCommentId: input.parentCommentId,
        author: input.commenterName,
        body: input.commentText,
        createdAtLabel: "just now",
        likes: 0,
        dislikes: 0,
        replies: [],
        status: "pending",
        isUserComment: true,
      };

      queryClient.setQueryData<BlogComment[]>(queryKey, (current) =>
        addOptimisticComment(
          current ?? [],
          optimisticComment,
          input.parentCommentId,
        ),
      );

      return { previousComments, queryKey };
    },
    onError: (_error, _input, context) => {
      if (context?.previousComments) {
        queryClient.setQueryData(context.queryKey, context.previousComments);
      }
    },
    onSettled: (_data, _error, _input, context) => {
      if (context?.queryKey) {
        queryClient.invalidateQueries({ queryKey: context.queryKey });
      }
    },
  });
}

export function useReactToBlogCommentMutation(postSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      commentId,
      previousReaction,
      reactionType,
    }: ReactionInput) => {
      updateLocalCommentReaction(
        postSlug,
        commentId,
        previousReaction,
        reactionType,
      );
    },
    onMutate: async ({ commentId, previousReaction, reactionType }) => {
      const queryKey = queryKeys.blog.comments(postSlug);

      await queryClient.cancelQueries({ queryKey });

      const previousComments = queryClient.getQueryData<BlogComment[]>(queryKey);

      queryClient.setQueryData<BlogComment[]>(queryKey, (current) =>
        updateCommentReaction(
          current ?? [],
          commentId,
          previousReaction,
          reactionType,
        ),
      );

      return { previousComments, queryKey };
    },
    onError: (_error, _input, context) => {
      if (context?.previousComments) {
        queryClient.setQueryData(context.queryKey, context.previousComments);
      }
    },
    onSettled: (_data, _error, _input, context) => {
      if (context?.queryKey) {
        queryClient.invalidateQueries({ queryKey: context.queryKey });
      }
    },
  });
}

function addOptimisticComment(
  comments: BlogComment[],
  comment: BlogComment,
  parentCommentId: string | null,
): BlogComment[] {
  if (!parentCommentId) {
    return [comment, ...comments];
  }

  let inserted = false;
  const nextComments = comments.map((currentComment) => {
    if (currentComment.id === parentCommentId) {
      inserted = true;
      return {
        ...currentComment,
        replies: [...currentComment.replies, comment],
      };
    }

    const replies = insertOptimisticReply(
      currentComment.replies,
      comment,
      parentCommentId,
    );
    if (replies !== currentComment.replies) {
      inserted = true;
      return { ...currentComment, replies };
    }

    return currentComment;
  });

  return inserted ? nextComments : [comment, ...comments];
}

function insertOptimisticReply(
  comments: BlogComment[],
  comment: BlogComment,
  parentCommentId: string,
): BlogComment[] {
  let inserted = false;
  const nextComments = comments.map((currentComment) => {
    if (currentComment.id === parentCommentId) {
      inserted = true;
      return {
        ...currentComment,
        replies: [...currentComment.replies, comment],
      };
    }

    const replies = insertOptimisticReply(
      currentComment.replies,
      comment,
      parentCommentId,
    );
    if (replies !== currentComment.replies) {
      inserted = true;
      return { ...currentComment, replies };
    }

    return currentComment;
  });

  return inserted ? nextComments : comments;
}

function updateCommentReaction(
  comments: BlogComment[],
  commentId: string,
  previousReaction: BlogCommentReaction | undefined,
  nextReaction: BlogCommentReaction | undefined,
): BlogComment[] {
  return comments.map((comment) => {
    if (comment.id === commentId) {
      return {
        ...comment,
        likes:
          comment.likes +
          Number(nextReaction === "like") -
          Number(previousReaction === "like"),
        dislikes:
          comment.dislikes +
          Number(nextReaction === "dislike") -
          Number(previousReaction === "dislike"),
      };
    }

    return {
      ...comment,
      replies: updateCommentReaction(
        comment.replies,
        commentId,
        previousReaction,
        nextReaction,
      ),
    };
  });
}
