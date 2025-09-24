"use client"

import { useState, useEffect } from 'react'
import { Post, Reply, Tag, User } from '@/lib/forum-types'
import { getPosts, createPost } from '@/lib/forum-api'
import PostComponent from './PostNew'

// Sample users for demo
const sampleUsers: User[] = [
  { id: '1', username: 'mindful_student' },
  { id: '2', username: 'hopeful_heart' },
  { id: '3', username: 'zen_seeker' },
  { id: '4', username: 'quiet_strength' }
]

// Sample posts with authentic mental wellness content
const samplePosts: Post[] = [
  {
    id: 'post-1',
    user: sampleUsers[0],
    message: "Been feeling really overwhelmed with midterms coming up. My anxiety is through the roof and I can't seem to focus on anything. Does anyone have strategies that actually work?",
    tag: 'vent',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'reply-1',
        postId: 'post-1',
        user: sampleUsers[1],
        message: "I totally get this. What helps me is breaking everything into 15-minute chunks. Even if I only study for 15 minutes, it's better than nothing and usually I end up doing more.",
        createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'post-2',
    user: sampleUsers[2],
    message: "Just wanted to share - I finally reached out to the counseling center today after putting it off for months. Scared but hopeful.",
    tag: 'progress',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'reply-2',
        postId: 'post-2',
        user: sampleUsers[3],
        message: "That takes so much courage! Proud of you for taking that step. The counseling center really helped me last semester.",
        createdAt: new Date(Date.now() - 5.5 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'post-3',
    user: sampleUsers[1],
    message: "Anyone know good ways to deal with homesickness? It hits worse at night and I'm struggling to sleep.",
    tag: 'advice',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'reply-3',
        postId: 'post-3',
        user: sampleUsers[0],
        message: "Video calls with family before bed help me. Also writing in a journal about what I'm grateful for here at school.",
        createdAt: new Date(Date.now() - 11 * 60 * 60 * 1000).toISOString()
      }
    ]
  }
]

const tagOptions: { label: string; value: Tag }[] = [
  { label: 'vent', value: 'vent' },
  { label: 'advice', value: 'advice' },
  { label: 'progress', value: 'progress' },
  { label: 'support', value: 'support' },
  { label: 'celebration', value: 'celebration' }
]

export default function Forum() {
  const [posts, setPosts] = useState<Post[]>(samplePosts)
  const [currentUser] = useState<User>(sampleUsers[0]) // Placeholder current user
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  
  // Composer state
  const [newPostText, setNewPostText] = useState('')
  const [selectedTag, setSelectedTag] = useState<Tag>('vent')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [postError, setPostError] = useState('')

  // Uncomment when backend is ready
  // useEffect(() => {
  //   setIsLoading(true)
  //   getPosts()
  //     .then(setPosts)
  //     .catch(() => setError('Failed to load posts'))
  //     .finally(() => setIsLoading(false))
  // }, [])

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPostText.trim()) return

    setIsSubmitting(true)
    setPostError('')

    try {
      // Optimistic update
      const optimisticPost: Post = {
        id: `temp-${Date.now()}`,
        user: currentUser,
        message: newPostText.trim(),
        tag: selectedTag,
        createdAt: new Date().toISOString(),
        replies: []
      }

      setPosts([optimisticPost, ...posts])
      setNewPostText('')

      // Actual API call (will be replaced when backend is ready)
      // await createPost({
      //   user: currentUser,
      //   message: newPostText.trim(),
      //   tag: selectedTag
      // })

    } catch (error) {
      setPostError('Failed to create post. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReplyAdded = (postId: string, reply: Reply) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { ...post, replies: [...post.replies, reply] }
          : post
      )
    )
  }

  return (
    <div className="min-h-screen bg-stone-50" style={{ fontFamily: 'IBM Plex Mono, Space Grotesk, ui-monospace, ui-sans-serif' }}>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-mono text-stone-800 mb-2" style={{ letterSpacing: '-0.02em' }}>
            wellness forum
          </h1>
          <p className="text-sm font-mono text-stone-600">
            a space for students to share, support, and connect
          </p>
          <div className="w-16 h-px bg-stone-300 mx-auto mt-3"></div>
        </header>

        {/* Composer */}
        <form onSubmit={handleCreatePost} className="mb-8 bg-white border border-stone-200 border-dashed rounded-sm p-4">
          <textarea
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            placeholder="share what's on your mind..."
            className="w-full p-3 text-sm font-mono bg-stone-50 border border-stone-300 rounded-sm resize-none focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-500"
            rows={4}
            disabled={isSubmitting}
          />
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3">
              <label className="text-xs font-mono text-stone-600">tag:</label>
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value as Tag)}
                className="px-2 py-1 text-xs font-mono bg-white border border-stone-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-400"
                disabled={isSubmitting}
              >
                {tagOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <button
              type="submit"
              disabled={!newPostText.trim() || isSubmitting}
              className="px-4 py-1.5 text-xs font-mono bg-stone-800 text-white rounded-sm hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'posting...' : 'post'}
            </button>
          </div>
          
          {postError && (
            <p className="text-xs font-mono text-red-600 mt-2">{postError}</p>
          )}
        </form>

        {/* Posts Feed */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="text-center py-8">
              <p className="font-mono text-sm text-stone-500">loading posts...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="font-mono text-sm text-red-600">{error}</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-8">
              <p className="font-mono text-sm text-stone-500">no posts yet. be the first to share!</p>
            </div>
          ) : (
            posts.map(post => (
              <PostComponent
                key={post.id}
                post={post}
                currentUser={currentUser}
                onReplyAdded={handleReplyAdded}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-stone-200 border-dotted text-center">
          <p className="text-xs font-mono text-stone-500">
            remember: you're not alone in this journey
          </p>
        </footer>
      </div>
    </div>
  )
}
