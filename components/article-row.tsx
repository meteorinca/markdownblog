"use client"

import { MessageSquare, Clock, User, Trash2 } from "lucide-react"
import type { Article } from "@/lib/types"
import { timeAgo } from "@/lib/store"
import { VoteButtons } from "./vote-buttons"
import { cn } from "@/lib/utils"

interface ArticleRowProps {
  article: Article
  index: number
  onVote: (id: string, direction: "up" | "down") => void
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

export function ArticleRow({
  article,
  index,
  onVote,
  onSelect,
  onDelete,
}: ArticleRowProps) {
  return (
    <article
      className={cn(
        "group flex items-start gap-3 border-b border-border/60 px-4 py-3.5 transition-colors hover:bg-card",
      )}
    >
      <span className="mt-1 w-5 flex-shrink-0 text-right text-xs tabular-nums text-muted-foreground/40">
        {index}
      </span>

      <VoteButtons
        points={article.points}
        userVote={article.userVote}
        onVote={(dir) => onVote(article.id, dir)}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <button
            type="button"
            onClick={() => onSelect(article.id)}
            className="text-left"
          >
            <h2 className="font-serif text-[15px] font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
              {article.title}
            </h2>
          </button>

          {article.domain && article.domain !== "self" && (
            <span className="mt-0.5 flex-shrink-0 text-[11px] text-muted-foreground">
              ({article.domain})
            </span>
          )}
        </div>

        {article.excerpt && (
          <p className="mt-0.5 line-clamp-1 text-[13px] leading-relaxed text-muted-foreground/70">
            {article.excerpt}
          </p>
        )}

        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {article.author}
          </span>

          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {timeAgo(article.createdAt)}
          </span>

          <button
            type="button"
            onClick={() => onSelect(article.id)}
            className="flex items-center gap-1 transition-colors hover:text-primary"
          >
            <MessageSquare className="h-3 w-3" />
            {article.commentCount}{" "}
            {article.commentCount === 1 ? "comment" : "comments"}
          </button>

          {article.tags.length > 0 && (
            <div className="flex items-center gap-1">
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

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onDelete(article.id)
            }}
            className="ml-auto flex items-center gap-1 text-muted-foreground/0 transition-colors hover:text-destructive group-hover:text-muted-foreground/40"
            aria-label="Delete post"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>
    </article>
  )
}
