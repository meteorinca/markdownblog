"use client"

import { useState } from "react"
import type { SortMode } from "@/lib/types"
import { useArticles } from "@/hooks/use-articles"
import { SiteHeader } from "@/components/site-header"
import { ArticleList } from "@/components/article-list"
import { ArticleDetail } from "@/components/article-detail"
import { ImportModal } from "@/components/import-modal"

export default function Home() {
  const {
    articles,
    addArticle,
    vote,
    addComment,
    getArticle,
    getSorted,
    deleteArticle,
  } = useArticles()

  const [sortMode, setSortMode] = useState<SortMode>("top")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [importOpen, setImportOpen] = useState(false)

  const sorted = getSorted(sortMode)
  const selectedArticle = selectedId ? getArticle(selectedId) : null

  const handleImport = (markdown: string, author?: string) => {
    const id = addArticle(markdown, author)
    setSortMode("new")
    setSelectedId(id)
  }

  return (
    <main className="min-h-screen bg-background">
      {selectedArticle ? (
        <div>
          <header className="border-b border-border bg-card">
            <div className="mx-auto max-w-3xl px-4">
              <div className="flex h-14 items-center">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="font-serif text-lg font-semibold text-foreground transition-colors hover:text-primary"
                >
                  Marginalia
                </button>
              </div>
            </div>
          </header>

          <ArticleDetail
            article={selectedArticle}
            onBack={() => setSelectedId(null)}
            onVote={vote}
            onComment={addComment}
          />
        </div>
      ) : (
        <div>
          <SiteHeader
            sortMode={sortMode}
            onSortChange={setSortMode}
            onImportClick={() => setImportOpen(true)}
            articleCount={articles.length}
          />

          <div className="mx-auto max-w-3xl">
            <ArticleList
              articles={sorted}
              onVote={vote}
              onSelect={setSelectedId}
              onDelete={deleteArticle}
            />

            <footer className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground/50">
              Marginalia - A minimal blog reader
            </footer>
          </div>
        </div>
      )}

      <ImportModal
        open={importOpen}
        onOpenChange={setImportOpen}
        onImport={handleImport}
      />
    </main>
  )
}
