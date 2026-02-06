"use client"

import { useCallback, useSyncExternalStore } from "react"
import type { Article, Comment, SortMode } from "@/lib/types"
import {
  generateId,
  extractTitle,
  extractExcerpt,
  extractTags,
  SAMPLE_ARTICLES,
} from "@/lib/store"

// Simple in-memory store with external store pattern for React
let articles: Article[] = [...SAMPLE_ARTICLES]
let listeners: Array<() => void> = []

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners = [...listeners, listener]
  return () => {
    listeners = listeners.filter((l) => l !== listener)
  }
}

function getSnapshot() {
  return articles
}

export function useArticles() {
  const data = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  const addArticle = useCallback(
    (markdown: string, author: string = "anonymous") => {
      const title = extractTitle(markdown)
      const excerpt = extractExcerpt(markdown)
      const tags = extractTags(markdown)

      const article: Article = {
        id: generateId(),
        title,
        url: "",
        domain: "self",
        author,
        content: markdown,
        excerpt,
        points: 1,
        commentCount: 0,
        comments: [],
        createdAt: new Date().toISOString(),
        userVote: "up",
        tags,
      }

      articles = [article, ...articles]
      emitChange()
      return article.id
    },
    [],
  )

  const vote = useCallback((id: string, direction: "up" | "down") => {
    articles = articles.map((a) => {
      if (a.id !== id) return a
      let pointsDelta = 0
      let newVote: "up" | "down" | null = direction

      if (a.userVote === direction) {
        // Undo vote
        newVote = null
        pointsDelta = direction === "up" ? -1 : 1
      } else if (a.userVote === null) {
        pointsDelta = direction === "up" ? 1 : -1
      } else {
        // Switch vote
        pointsDelta = direction === "up" ? 2 : -2
      }

      return {
        ...a,
        userVote: newVote,
        points: Math.max(0, a.points + pointsDelta),
      }
    })
    emitChange()
  }, [])

  const addComment = useCallback(
    (
      articleId: string,
      content: string,
      author: string = "anonymous",
      parentCommentId?: string,
    ) => {
      const newComment: Comment = {
        id: generateId(),
        author,
        content,
        createdAt: new Date().toISOString(),
        replies: [],
      }

      articles = articles.map((a) => {
        if (a.id !== articleId) return a

        if (parentCommentId) {
          return {
            ...a,
            comments: addReplyToComments(a.comments, parentCommentId, newComment),
            commentCount: a.commentCount + 1,
          }
        }

        return {
          ...a,
          comments: [...a.comments, newComment],
          commentCount: a.commentCount + 1,
        }
      })
      emitChange()
    },
    [],
  )

  const getArticle = useCallback(
    (id: string) => {
      return data.find((a) => a.id === id) || null
    },
    [data],
  )

  const getSorted = useCallback(
    (mode: SortMode) => {
      const sorted = [...data]
      switch (mode) {
        case "top":
          sorted.sort((a, b) => b.points - a.points)
          break
        case "new":
          sorted.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          )
          break
        case "comments":
          sorted.sort((a, b) => b.commentCount - a.commentCount)
          break
      }
      return sorted
    },
    [data],
  )

  const deleteArticle = useCallback((id: string) => {
    articles = articles.filter((a) => a.id !== id)
    emitChange()
  }, [])

  return {
    articles: data,
    addArticle,
    vote,
    addComment,
    getArticle,
    getSorted,
    deleteArticle,
  }
}

function addReplyToComments(
  comments: Comment[],
  parentId: string,
  reply: Comment,
): Comment[] {
  return comments.map((c) => {
    if (c.id === parentId) {
      return { ...c, replies: [...c.replies, reply] }
    }
    return { ...c, replies: addReplyToComments(c.replies, parentId, reply) }
  })
}
