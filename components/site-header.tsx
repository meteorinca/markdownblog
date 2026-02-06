"use client"

import { BookOpen } from "lucide-react"
import type { SortMode } from "@/lib/types"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  sortMode: SortMode
  onSortChange: (mode: SortMode) => void
  onImportClick: () => void
  articleCount: number
}

const sortOptions: { value: SortMode; label: string }[] = [
  { value: "top", label: "Top" },
  { value: "new", label: "New" },
  { value: "comments", label: "Discussed" },
]

export function SiteHeader({
  sortMode,
  onSortChange,
  onImportClick,
  articleCount,
}: SiteHeaderProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <BookOpen className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-semibold leading-tight text-foreground">
              Marginalia
            </h1>
            <p className="text-xs text-muted-foreground">
              {articleCount} {articleCount === 1 ? "post" : "posts"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-1" role="tablist" aria-label="Sort posts">
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={sortMode === opt.value}
                onClick={() => onSortChange(opt.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  sortMode === opt.value
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {opt.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onImportClick}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Import Post
          </button>
        </div>
      </div>
    </header>
  )
}
