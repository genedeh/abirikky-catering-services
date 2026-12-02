import {
  blogCommentsBySlug,
  type BlogComment,
} from "@/constants/blogCommentsData";
import type { BlogCommentReaction } from "@/utils/blogCommentStorage";

export type CreateCommentInput = {
  parentCommentId: string | null;
  commenterName: string;
  commentText: string;
};

const LOCAL_COMMENTS_KEY_PREFIX = "blog_comments:";

export function getLocalBlogComments(postSlug: string): BlogComment[] {
  if (typeof window !== "undefined") {
    try {
      const stored = window.localStorage.getItem(
        LOCAL_COMMENTS_KEY_PREFIX + postSlug,
      );

      if (stored) {
        const parsed = JSON.parse(stored) as unknown;

        if (Array.isArray(parsed)) {
          return parsed as BlogComment[];
        }
      }
    } catch {
      // Fall back to the bundled comments if browser storage is unavailable.
    }
  }

  return cloneComments(blogCommentsBySlug[postSlug] ?? []);
}

export function createLocalBlogComment(
  postSlug: string,
  input: CreateCommentInput,
): BlogComment {
  const comments = getLocalBlogComments(postSlug);
  const comment: BlogComment = {
    id: "local-" + Date.now() + "-" + Math.random().toString(16).slice(2),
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

  const replyResult = input.parentCommentId
    ? addReply(comments, input.parentCommentId, comment)
    : null;
  const updatedComments = input.parentCommentId
    ? replyResult?.inserted
      ? replyResult.items
      : [comment, ...comments]
    : [comment, ...comments];

  saveLocalBlogComments(postSlug, updatedComments);
  return comment;
}

export function updateLocalCommentReaction(
  postSlug: string,
  commentId: string,
  previousReaction: BlogCommentReaction | undefined,
  nextReaction: BlogCommentReaction | undefined,
) {
  const comments = getLocalBlogComments(postSlug);
  const updatedComments = updateReaction(
    comments,
    commentId,
    previousReaction,
    nextReaction,
  );

  saveLocalBlogComments(postSlug, updatedComments);
}

function addReply(
  comments: BlogComment[],
  parentCommentId: string,
  reply: BlogComment,
): { items: BlogComment[]; inserted: boolean } {
  let inserted = false;
  const updated = comments.map((comment) => {
    if (comment.id === parentCommentId) {
      inserted = true;
      return { ...comment, replies: [...comment.replies, reply] };
    }

    const nested = addReply(comment.replies, parentCommentId, reply);
    if (nested.inserted) {
      inserted = true;
      return { ...comment, replies: nested.items };
    }

    return comment;
  });

  return { items: inserted ? updated : comments, inserted };
}

function updateReaction(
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
      replies: updateReaction(
        comment.replies,
        commentId,
        previousReaction,
        nextReaction,
      ),
    };
  });
}

function saveLocalBlogComments(postSlug: string, comments: BlogComment[]) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      LOCAL_COMMENTS_KEY_PREFIX + postSlug,
      JSON.stringify(comments),
    );
  } catch {
    // Keep the current session usable if browser storage is unavailable.
  }
}

function cloneComments(comments: BlogComment[]): BlogComment[] {
  return comments.map((comment) => ({
    ...comment,
    replies: cloneComments(comment.replies),
  }));
}
