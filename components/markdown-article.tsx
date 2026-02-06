"use client"

import { renderMarkdown } from "@/lib/markdown"
import { useMemo } from "react"

interface MarkdownArticleProps {
  content: string
}

export function MarkdownArticle({ content }: MarkdownArticleProps) {
  const html = useMemo(() => renderMarkdown(content), [content])

  return (
    <div
      className="md-content font-serif"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
