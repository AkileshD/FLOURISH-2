"use client"

import { useState } from 'react'
import { Post, Reply, Tag, User } from '@/lib/forum-types'

const tagStyles: Record<Tag, string> = {
  vent: "bg-amber-50 text-amber-800 border-amber-200 border-dashed",
  advice: "bg-blue-50 text-blue-800 border-blue-200 border-dashed", 
  progress: "bg-green-50 text-green-800 border-green-200 border-dashed",
  support: "bg-purple-50 text-purple-800 border-purple-200 border-dashed",
  celebration: "bg-pink-50 text-pink-800 border-pink-200 border-dashed"
}

interface PostProps {
  post: Post
  currentUser: User
  onReplyAdded: (postId: string, reply: Reply) => void
}

export default function PostComponent({ post, currentUser, onReplyAdded }: PostProps) {
  const [showReplies, setShowReplies] = useState(true)
  const [isReplying, setIsReplying] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [replyError, setReplyError] = useState('')

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    
    if (diffMins < 1) return "just now"
    if (diffMins < 60) return `${diffMins}m ago`
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!replyText.trim()) return

    setIsSubmitting(true)
    setReplyError('')

    try {
      // Optimistic update
      const optimisticReply: Reply = {
        id: `temp-${Date.now()}`,
        postId: post.id,
        user: currentUser,
        message: replyText.trim(),
        createdAt: new Date().toISOString()
      }
      
      onReplyAdded(post.id, optimisticReply)
      setReplyText('')
      setIsReplying(false)

      // Actual API call (will be replaced when backend is ready)
      // await createReply({
      //   postId: post.id,
      //   user: currentUser,
      //   message: replyText.trim()
      // })
      
    } catch (error) {
      setReplyError('Failed to post reply. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mb-7 pb-5 border-b border-stone-200 border-dotted">
      {/* Post Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-stone-700 text-sm underline decoration-dotted underline-offset-2">
            @{post.user.username}
          </span>
          <span className="font-mono text-xs text-stone-500">
            {formatTime(post.createdAt)}
          </span>
          {post.tag && (
            <span className={`px-2 py-0.5 rounded-sm text-xs font-mono border ${tagStyles[post.tag]}`}>
              {post.tag}
            </span>
          )}
        </div>
      </div>

      {/* Post Message */}
      <div className="mb-3 pl-1">
        <p className="text-stone-800 leading-relaxed font-sans text-base" 
           style={{ fontFamily: 'Space Grotesk, ui-sans-serif' }}>
          {post.message}
        </p>
      </div>

      {/* Reply Controls */}
      <div className="flex items-center gap-4 text-xs font-mono text-stone-600 mb-3">
        <button 
          onClick={() => setShowReplies(!showReplies)}
          className="underline decoration-dotted underline-offset-2 hover:text-stone-800 transition-colors"
        >
          {showReplies ? 'hide replies' : `show replies (${post.replies.length})`}
        </button>
        <button 
          onClick={() => setIsReplying(!isReplying)}
          className="underline decoration-dotted underline-offset-2 hover:text-stone-800 transition-colors"
        >
          reply
        </button>
      </div>

      {/* Reply Form */}
      {isReplying && (
        <form onSubmit={handleReplySubmit} className="mb-4 ml-2">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full p-2 text-sm font-mono bg-stone-50 border border-stone-300 rounded-sm resize-none focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400"
            rows={3}
            disabled={isSubmitting}
          />
          <div className="flex items-center gap-2 mt-2">
            <button
              type="submit"
              disabled={!replyText.trim() || isSubmitting}
              className="px-3 py-1 text-xs font-mono bg-stone-100 border border-stone-300 rounded-sm hover:bg-stone-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'posting...' : 'post reply'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsReplying(false)
                setReplyText('')
                setReplyError('')
              }}
              className="px-3 py-1 text-xs font-mono text-stone-600 hover:text-stone-800 transition-colors"
            >
              cancel
            </button>
          </div>
          {replyError && (
            <p className="text-xs font-mono text-red-600 mt-1">{replyError}</p>
          )}
        </form>
      )}

      {/* Replies */}
      {showReplies && post.replies.length > 0 && (
        <div className="ml-4 space-y-3">
          {post.replies.map((reply) => (
            <div key={reply.id} className="border-l-2 border-stone-300 border-dotted pl-3">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-mono text-xs text-stone-600 underline decoration-dotted underline-offset-2">
                  @{reply.user.username}
                </span>
                <span className="font-mono text-xs text-stone-500">
                  {formatTime(reply.createdAt)}
                </span>
              </div>
              <p className="text-stone-700 text-sm leading-relaxed font-sans"
                 style={{ fontFamily: 'Space Grotesk, ui-sans-serif' }}>
                {reply.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
