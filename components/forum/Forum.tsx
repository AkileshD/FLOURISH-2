import React, { useEffect, useState } from "react"
import { Post, Reply, Tag, User } from "./types"
import { getPosts, createPost, createReply } from "./api"
import PostComponent from "./Post"

// Sample users
const users: User[] = [
  { id: "1", username: "sunnyday" },
  { id: "2", username: "sageleaf" },
  { id: "3", username: "blueberry" },
]

// Sample data
const samplePosts: Post[] = [
  {
    id: "p1",
    user: users[0],
    message: "Feeling a bit overwhelmed lately. Anyone else struggling with motivation?",
    tag: "vent",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    replies: [
      {
        id: "r1",
        postId: "p1",
        user: users[1],
        message: "Same here! I try to break tasks into tiny steps. Hang in there You Can!",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.5).toISOString(),
      },
    ],
  },
  {
    id: "p2",
    user: users[1],
    message: "Does anyone have advice for better sleep? My mind races at night.",
    tag: "advice",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    replies: [
      {
        id: "r2",
        postId: "p2",
        user: users[2],
        message: "I use a sleep playlist and put my phone away early. Helps a lot!",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4.5).toISOString(),
      },
    ],
  },
  {
    id: "p3",
    user: users[2],
    message: "Small win: I meditated 3 days in a row!",
    tag: "progress",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    replies: [
      {
        id: "r3",
        postId: "p3",
        user: users[0],
        message: "That’s awesome! Keep it up!",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23.5).toISOString(),
      },
    ],
  },
]

const tagOptions: { label: string; value: Tag }[] = [
  { label: "Vent", value: "vent" },
  { label: "Advice", value: "advice" },
  { label: "Progress", value: "progress" },
  { label: "Other", value: "other" },
]

export default function Forum() {
  const [posts, setPosts] = useState<Post[]>(samplePosts)
  const [composerMsg, setComposerMsg] = useState("")
  const [composerTag, setComposerTag] = useState<Tag>("vent")
  const [composerLoading, setComposerLoading] = useState(false)
  const [composerError, setComposerError] = useState("")
  const [user] = useState<User>(users[0]) // Placeholder user
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Uncomment to use backend
  // useEffect(() => {
  //   setLoading(true)
  //   getPosts().then(setPosts).catch(() => setError("Failed to load posts")).finally(() => setLoading(false))
  // }, [])

  const handleNewPost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!composerMsg.trim()) return
    setComposerLoading(true)
    setComposerError("")
    const optimisticPost: Post = {
      id: `local-${Date.now()}`,
      user,
      message: composerMsg,
      tag: composerTag,
      createdAt: new Date().toISOString(),
      replies: [],
    }
    setPosts([optimisticPost, ...posts])
    setComposerMsg("")
    try {
      // await createPost({ user, message: composerMsg, tag: composerTag })
    } catch {
      setComposerError("Failed to post. Try again.")
    } finally {
      setComposerLoading(false)
    }
  }

  const handleReply = async (postId: string, message: string) => {
    const postIdx = posts.findIndex((p) => p.id === postId)
    if (postIdx === -1) return
    const optimisticReply: Reply = {
      id: `local-reply-${Date.now()}`,
      postId,
      user,
      message,
      createdAt: new Date().toISOString(),
    }
    setPosts((prev) => {
      const newPosts = [...prev]
      newPosts[postIdx] = {
        ...newPosts[postIdx],
        replies: [...(newPosts[postIdx].replies || []), optimisticReply],
      }
      return newPosts
    })
    // await createReply(postId, { user, message })
  }

  return (
    <div className="max-w-2xl mx-auto px-2 py-8 font-sans" style={{fontFamily: 'IBM Plex Mono, Space Grotesk, ui-monospace, ui-sans-serif'}}>
      <h1 className="text-3xl font-bold mb-6 text-center font-mono text-gray-800 tracking-tight" style={{letterSpacing: '-0.03em'}}>Wellness Forum</h1>
      <form onSubmit={handleNewPost} className="mb-8 flex flex-col gap-2">
        <textarea
          className="font-mono text-[1.1rem] bg-beige-50 border border-gray-300 rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-green-200 shadow-sm"
          rows={3}
          placeholder="Share a thought, question, or progress..."
          value={composerMsg}
          onChange={e => setComposerMsg(e.target.value)}
          disabled={composerLoading}
        />
        <div className="flex items-center gap-3 mt-1">
          <select
            className="font-mono px-2 py-1 rounded border border-gray-300 bg-gray-50 text-gray-700"
            value={composerTag}
            onChange={e => setComposerTag(e.target.value as Tag)}
            disabled={composerLoading}
          >
            {tagOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <button
            type="submit"
            className="font-mono px-4 py-1.5 rounded bg-green-100 border border-green-300 text-green-800 hover:bg-green-200 transition disabled:opacity-60"
            disabled={composerLoading || !composerMsg.trim()}
          >
            {composerLoading ? "Posting..." : "Post"}
          </button>
          {composerError && <span className="text-xs text-red-500 font-mono ml-2">{composerError}</span>}
        </div>
      </form>
      <div className="border-t border-dotted border-gray-300/70 pt-6 mt-2">
        {loading ? (
          <div className="font-mono text-gray-500 text-center">Loading posts...</div>
        ) : error ? (
          <div className="font-mono text-red-500 text-center">{error}</div>
        ) : posts.length === 0 ? (
          <div className="font-mono text-gray-400 text-center">No posts yet.</div>
        ) : (
          <div className="space-y-8">
            {posts.map(post => (
              <PostComponent key={post.id} post={post} onReply={handleReply} />
            ))}
          </div>
        )}
      </div>
      <div className="mt-12 text-center text-xs text-gray-400 font-mono">
        <span>Retro-inspired, slightly imperfect, and made for real people.</span>
      </div>
    </div>
  )
}
