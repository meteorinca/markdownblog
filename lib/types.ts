export interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
  replies: Comment[]
}

export interface Article {
  id: string
  title: string
  url: string
  domain: string
  author: string
  content: string
  excerpt: string
  points: number
  commentCount: number
  comments: Comment[]
  createdAt: string
  userVote: 'up' | 'down' | null
  tags: string[]
}

export type SortMode = 'top' | 'new' | 'comments'
