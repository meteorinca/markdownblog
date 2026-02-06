"use client"

import { useState } from "react"
import { User, Clock, Reply } from "lucide-react"
import type { Comment } from "@/lib/types"
import { timeAgo } from "@/lib/store"
import { cn } from "@/lib/utils"

interface CommentThreadProps {
  comments: Comment[]
  onReply: (content: string, author: string, parentId?: string) => void
  depth?: number
}

export function CommentThread({
  comments,
  onReply,
  depth = 0,
}: CommentThreadProps) {
  return (
    <div className={cn(depth > 0 && "ml-6 border-l-2 border-border/50 pl-4")}>
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onReply={onReply}
          depth={depth}
        />
      ))}
    </div>
  )
}

function CommentItem({
  comment,
  onReply,
  depth,
}: {
  comment: Comment
  onReply: (content: string, author: string, parentId?: string) => void
  depth: number
}) {
  const [replying, setReplying] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [replyAuthor, setReplyAuthor] = useState("")

  const handleSubmitReply = () => {
    if (!replyText.trim()) return
    onReply(replyText, replyAuthor || "anonymous", comment.id)
    setReplyText("")
    setReplyAuthor("")
    setReplying(false)
  }

  return (
    <div className="py-3">
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1 font-medium text-foreground/80">
          <User className="h-3 w-3" />
          {comment.author}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {timeAgo(comment.createdAt)}
        </span>
      </div>

      <p className="mt-1 text-[13px] leading-relaxed text-foreground/90">
        {comment.content}
      </p>

      {depth < 4 && (
        <button
          type="button"
          onClick={() => setReplying(!replying)}
          className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground transition-colors hover:text-primary"
        >
          <Reply className="h-3 w-3" />
          reply
        </button>
      )}

      {replying && (
        <div className="mt-2 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={replyAuthor}
              onChange={(e) => setReplyAuthor(e.target.value)}
              placeholder="your name"
              className="w-32 rounded border border-input bg-card px-2 py-1 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a reply..."
            rows={2}
            className="w-full resize-none rounded border border-input bg-card px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSubmitReply}
              disabled={!replyText.trim()}
              className="rounded bg-primary px-3 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40"
            >
              Reply
            </button>
            <button
              type="button"
              onClick={() => {
                setReplying(false)
                setReplyText("")
              }}
              className="rounded px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {comment.replies.length > 0 && (
        <CommentThread
          comments={comment.replies}
          onReply={onReply}
          depth={depth + 1}
        />
      )}
    </div>
  )
}
