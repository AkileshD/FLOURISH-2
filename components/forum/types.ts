// Legacy types - use @/lib/forum-types instead
export type Tag = "vent" | "advice" | "progress" | "support" | "celebration"

export interface User {
  id: string
  username: string
}

export interface Reply {
  id: string
  postId: string
  user: User
  message: string
  createdAt: string
}

export interface Post {
  id: string
  user: User
  message: string
  tag?: Tag
  createdAt: string
  replies: Reply[]
}
