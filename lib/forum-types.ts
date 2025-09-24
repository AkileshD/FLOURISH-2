// Centralized TypeScript interfaces for the mental wellness forum

export type Tag = "vent" | "advice" | "progress" | "support" | "celebration"

export interface User {
  id: string
  username: string
  joinedAt?: string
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
  replyCount?: number
}

export interface CreatePostRequest {
  user: User
  message: string
  tag?: Tag
}

export interface CreateReplyRequest {
  postId: string
  user: User
  message: string
}
