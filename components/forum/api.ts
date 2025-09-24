import { Post, Reply } from "./types"

// Placeholder API helpers for FastAPI backend
const API_BASE = "/api/posts"

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(API_BASE)
  if (!res.ok) throw new Error("Failed to fetch posts")
  return res.json()
}

export async function createPost(post: Omit<Post, "id" | "createdAt" | "replies">): Promise<Post> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  })
  if (!res.ok) throw new Error("Failed to create post")
  return res.json()
}

export async function getReplies(postId: string): Promise<Reply[]> {
  const res = await fetch(`${API_BASE}/${postId}/replies`)
  if (!res.ok) throw new Error("Failed to fetch replies")
  return res.json()
}

export async function createReply(postId: string, reply: Omit<Reply, "id" | "createdAt">): Promise<Reply> {
  const res = await fetch(`${API_BASE}/${postId}/replies`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reply),
  })
  if (!res.ok) throw new Error("Failed to create reply")
  return res.json()
}
