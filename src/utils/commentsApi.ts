import type { Comment } from "../types";

const KEY_PREFIX = "comments:";

const makeId = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

export function getComments(postId: string): Comment[] {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + postId);
    return raw ? (JSON.parse(raw) as Comment[]) : [];
  } catch {
    return [];
  }
}

export function addComment(
  postId: string,
  data: Pick<Comment, "name" | "message">
): Comment[] {
  const list = getComments(postId);
  const newComment: Comment = {
    id: makeId(),
    name: data.name,
    message: data.message,
    createdAt: new Date().toISOString(),
  };
  const next = [newComment, ...list];
  localStorage.setItem(KEY_PREFIX + postId, JSON.stringify(next));
  return next;
}
