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
    <div className="mb-8 pb-4 border-b border-dashed border-gray-300/70">
      <div className="flex items-baseline gap-2 mb-1">
        <span className="font-mono text-[1.05rem] text-gray-700 underline underline-offset-2">{post.user.username}</span>
        <span className="text-xs text-gray-500 font-mono">{new Date(post.createdAt).toLocaleString()}</span>
        {post.tag && (
          <span className={`ml-2 px-2 py-0.5 rounded border text-xs font-mono ${tagColors[post.tag]}`}>{post.tag}</span>
        )}
      </div>
      <div className="font-sans text-[1.13rem] text-gray-800 mb-2 leading-snug" style={{letterSpacing: "-0.01em"}}>
        {post.message}
      </div>
      <button
        className="text-xs font-mono text-blue-700 underline underline-offset-2 hover:text-blue-900 mb-2"
        onClick={() => setShowReplies((v) => !v)}
      >
        {showReplies ? "Hide replies" : `Show replies (${post.replies?.length || 0})`}
      </button>
      {showReplies && post.replies && post.replies.length > 0 && (
        <div className="ml-4 mt-1 space-y-3">
          {post.replies.map((reply) => (
            <div key={reply.id} className="border-l-2 border-dotted border-gray-300 pl-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-sm text-gray-600 underline underline-offset-2">{reply.user.username}</span>
                <span className="text-xs text-gray-400 font-mono">{new Date(reply.createdAt).toLocaleString()}</span>
              </div>
              <div className="font-sans text-gray-700 text-[1.05rem] mt-0.5 mb-1" style={{letterSpacing: "-0.01em"}}>{reply.message}</div>
            </div>
          ))}
        </div>
      )}
      <form onSubmit={handleReply} className="mt-3 flex flex-col gap-1">
        <textarea
          className="font-mono text-[1rem] bg-gray-50 border border-gray-300 rounded px-2 py-1 resize-none focus:outline-none focus:ring-2 focus:ring-blue-200"
          rows={2}
          placeholder="Reply..."
          value={replyMsg}
          onChange={e => setReplyMsg(e.target.value)}
          disabled={replyLoading}
        />
        <div className="flex items-center gap-2 mt-1">
          <button
            type="submit"
            className="font-mono px-3 py-1 rounded bg-blue-100 border border-blue-300 text-blue-800 hover:bg-blue-200 transition disabled:opacity-60"
            disabled={replyLoading || !replyMsg.trim()}
          >
            {replyLoading ? "Replying..." : "Reply"}
          </button>
          {replyError && <span className="text-xs text-red-500 font-mono">{replyError}</span>}
        </div>
      </form>
    </div>
  )
}
