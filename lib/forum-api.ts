// API abstraction layer for FastAPI backend integration
import { Post, Reply, CreatePostRequest, CreateReplyRequest } from './forum-types'

const API_BASE = '/api/posts'

// Simulated delay for realistic loading states
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getPosts(): Promise<Post[]> {
  try {
    await delay(300) // Simulate network delay
    const response = await fetch(API_BASE, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('getPosts error:', error)
    throw new Error('Unable to load posts. Please try again.')
  }
}

export async function createPost(postData: CreatePostRequest): Promise<Post> {
  try {
    await delay(500) // Simulate network delay
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    })
    
    if (!response.ok) {
      throw new Error(`Failed to create post: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('createPost error:', error)
    throw new Error('Failed to create post. Please try again.')
  }
}

export async function getReplies(postId: string): Promise<Reply[]> {
  try {
    await delay(200)
    const response = await fetch(`${API_BASE}/${postId}/replies`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch replies: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('getReplies error:', error)
    throw new Error('Unable to load replies.')
  }
}

export async function createReply(replyData: CreateReplyRequest): Promise<Reply> {
  try {
    await delay(400)
    const response = await fetch(`${API_BASE}/${replyData.postId}/replies`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(replyData),
    })
    
    if (!response.ok) {
      throw new Error(`Failed to create reply: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('createReply error:', error)
    throw new Error('Failed to post reply. Please try again.')
  }
}
