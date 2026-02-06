"use client"

import type { Article } from "@/lib/types"
import { ArticleRow } from "./article-row"

interface ArticleListProps {
  articles: Article[]
  onVote: (id: string, direction: "up" | "down") => void
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

export function ArticleList({
  articles,
  onVote,
  onSelect,
  onDelete,
}: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-4xl text-muted-foreground/20">~</div>
        <h2 className="mt-4 font-serif text-lg font-medium text-foreground">
          Nothing here yet
        </h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Import your first markdown blog post to get started. Click the
          &quot;Import Post&quot; button above.
        </p>
      </div>
    )
  }

  return (
    <div className="divide-y-0">
      {articles.map((article, idx) => (
        <ArticleRow
          key={article.id}
          article={article}
          index={idx + 1}
          onVote={onVote}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
