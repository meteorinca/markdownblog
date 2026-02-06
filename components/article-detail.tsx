"use client"

import { useState } from "react"
import { ArrowLeft, User, Clock, MessageSquare } from "lucide-react"
import type { Article } from "@/lib/types"
import { timeAgo } from "@/lib/store"
import { VoteButtons } from "./vote-buttons"
import { MarkdownArticle } from "./markdown-article"
import { CommentThread } from "./comment-thread"

interface ArticleDetailProps {
  article: Article
  onBack: () => void
  onVote: (id: string, direction: "up" | "down") => void
  onComment: (
    articleId: string,
    content: string,
    author: string,
    parentCommentId?: string,
  ) => void
}

export function ArticleDetail({
  article,
  onBack,
  onVote,
  onComment,
}: ArticleDetailProps) {
  const [commentText, setCommentText] = useState("")
  const [commentAuthor, setCommentAuthor] = useState("")

  const handleSubmitComment = () => {
    if (!commentText.trim()) return
    onComment(article.id, commentText, commentAuthor || "anonymous")
    setCommentText("")
    setCommentAuthor("")
  }

  const handleReply = (
    content: string,
    author: string,
    parentId?: string,
  ) => {
    onComment(article.id, content, author, parentId)
  }

  return (
    <div className="mx-auto max-w-3xl px-4">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 py-4 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to posts
      </button>

      {/* Article header */}
      <div className="flex items-start gap-4 border-b border-border pb-6">
        <VoteButtons
          points={article.points}
          userVote={article.userVote}
          onVote={(dir) => onVote(article.id, dir)}
          size="md"
        />

        <div>
          <h1 className="font-serif text-2xl font-semibold leading-tight text-foreground text-balance">
            {article.title}
          </h1>

          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {timeAgo(article.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {article.commentCount}{" "}
              {article.commentCount === 1 ? "comment" : "comments"}
            </span>
          </div>

          {article.tags.length > 0 && (
            <div className="mt-2 flex items-center gap-1">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Article body */}
      <div className="py-8">
        <MarkdownArticle content={article.content} />
      </div>

      {/* Comments section */}
      <div className="border-t border-border pt-6 pb-12">
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Comments ({article.commentCount})
        </h2>

        {/* New comment form */}
        <div className="mt-4 rounded-lg border border-border bg-card p-4">
          <div className="mb-3">
            <input
              type="text"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              placeholder="Your name (optional)"
              className="w-48 rounded border border-input bg-background px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            rows={3}
            className="w-full resize-none rounded border border-input bg-background px-2.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSubmitComment}
              disabled={!commentText.trim()}
              className="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Comment
            </button>
          </div>
        </div>

        {/* Existing comments */}
        {article.comments.length > 0 ? (
          <div className="mt-4">
            <CommentThread comments={article.comments} onReply={handleReply} />
          </div>
        ) : (
          <p className="mt-6 text-center text-sm text-muted-foreground/60">
            No comments yet. Be the first to share your thoughts.
          </p>
        )}
      </div>
    </div>
  )
}
