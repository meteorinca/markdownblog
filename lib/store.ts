import type { Article, Comment, SortMode } from './types'

function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36)
}

function extractTitle(markdown: string): string {
  const lines = markdown.trim().split('\n')
  for (const line of lines) {
    const match = line.match(/^#{1,2}\s+(.+)/)
    if (match) return match[1].trim()
  }
  return lines[0]?.substring(0, 80) || 'Untitled Post'
}

function extractExcerpt(markdown: string): string {
  const lines = markdown.trim().split('\n')
  for (const line of lines) {
    const trimmed = line.trim()
    if (
      trimmed &&
      !trimmed.startsWith('#') &&
      !trimmed.startsWith('!') &&
      !trimmed.startsWith('---') &&
      !trimmed.startsWith('```')
    ) {
      return trimmed
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/\[(.*?)\]\(.*?\)/g, '$1')
        .replace(/`(.*?)`/g, '$1')
        .substring(0, 200)
    }
  }
  return ''
}

function extractTags(markdown: string): string[] {
  const tags: string[] = []
  const headings = markdown.match(/^#{2,3}\s+(.+)/gm)
  if (headings) {
    for (const h of headings.slice(0, 3)) {
      const tag = h.replace(/^#{2,3}\s+/, '').trim()
      if (tag.length < 30) tags.push(tag)
    }
  }
  if (markdown.includes('```')) tags.push('code')
  return tags.slice(0, 3)
}

function timeAgo(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 30) return `${diffDays}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const SAMPLE_ARTICLES: Article[] = [
  {
    id: 'sample-1',
    title: 'Why Markdown is the Best Format for Writing',
    url: '',
    domain: 'self',
    author: 'editor',
    content: `# Why Markdown is the Best Format for Writing

Markdown has become the de facto standard for writing on the web. Its simplicity and readability make it the perfect choice for everything from blog posts to documentation.

## The Beauty of Simplicity

When you write in Markdown, your content is **human-readable** even before it's rendered. Unlike HTML, you don't need to wade through a sea of angle brackets to understand the text.

\`\`\`markdown
# This is a heading
This is a paragraph with **bold** and *italic* text.
- A bullet point
- Another bullet point
\`\`\`

## Portability

Your Markdown files can go anywhere. They work on GitHub, GitLab, your blog, your notes app, and anywhere else that supports plain text. The format is truly portable.

## Focus on Content

The minimal syntax of Markdown means you spend more time thinking about *what* to write rather than *how* to format it. The constraints become liberating.

> "Simplicity is the ultimate sophistication." - Leonardo da Vinci

Markdown forces you to think in structure, not style. And that's a good thing.`,
    excerpt: 'Markdown has become the de facto standard for writing on the web. Its simplicity and readability make it the perfect choice for everything from blog posts to documentation.',
    points: 42,
    commentCount: 3,
    comments: [
      {
        id: 'c1',
        author: 'typographer',
        content: 'Markdown is great, but I wish it had better support for footnotes natively.',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        replies: [
          {
            id: 'c1r1',
            author: 'editor',
            content: 'Some flavors like Pandoc Markdown support footnotes. Have you tried that?',
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            replies: [],
          },
        ],
      },
      {
        id: 'c2',
        author: 'webdev',
        content: 'I use Markdown for everything now - notes, docs, even emails when I can get away with it.',
        createdAt: new Date(Date.now() - 7200000).toISOString(),
        replies: [],
      },
    ],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    userVote: null,
    tags: ['writing', 'code'],
  },
  {
    id: 'sample-2',
    title: 'Building a Minimal Blog with Next.js',
    url: '',
    domain: 'self',
    author: 'developer',
    content: `# Building a Minimal Blog with Next.js

Next.js makes it remarkably easy to build a fast, SEO-friendly blog. Here's how to create one with minimal overhead.

## Why Next.js?

The App Router in Next.js gives you server components by default, which means your blog loads fast and ranks well. Combined with Markdown rendering, you have everything you need.

## The Stack

- **Next.js 16** for the framework
- **Markdown** for content
- **Tailwind CSS** for styling
- **Vercel** for deployment

## Getting Started

The key insight is that you don't need a CMS for a simple blog. Markdown files are your database, and Git is your content management system.

\`\`\`tsx
export default async function BlogPost({ params }) {
  const post = await getPost(params.slug)
  return <article>{renderMarkdown(post.content)}</article>
}
\`\`\`

## The Result

A blog that loads in under 100ms, costs nothing to host, and is a joy to write for. Sometimes the simplest solution is the best one.`,
    excerpt: 'Next.js makes it remarkably easy to build a fast, SEO-friendly blog. Here is how to create one with minimal overhead.',
    points: 38,
    commentCount: 1,
    comments: [
      {
        id: 'c3',
        author: 'reader',
        content: 'This is exactly the approach I took for my personal site. Markdown + Next.js is the sweet spot.',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        replies: [],
      },
    ],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    userVote: null,
    tags: ['Next.js', 'code'],
  },
  {
    id: 'sample-3',
    title: 'The Art of Reading Well in a Digital Age',
    url: '',
    domain: 'self',
    author: 'bibliophile',
    content: `# The Art of Reading Well in a Digital Age

We are drowning in content but starving for wisdom. The average person consumes more words per day than ever before, yet deep reading is in decline.

## The Paradox of Abundance

More content is published in a single day than a person could read in a lifetime. This abundance has paradoxically made it harder, not easier, to find what's worth reading.

## Strategies for Deep Reading

1. **Curate ruthlessly** - Follow fewer sources, but better ones
2. **Read long-form** - Resist the pull of infinite scrolling
3. **Take notes** - Writing about what you read deepens understanding
4. **Re-read** - The best books reveal new layers each time

## The Quiet Joy of Focus

There's a particular kind of joy that comes from spending an uninterrupted hour with a well-written piece. It's the joy of a mind fully engaged, free from the anxiety of what might be happening elsewhere.

> "A reader lives a thousand lives before he dies. The man who never reads lives only one." - George R.R. Martin

In an age of infinite distraction, the ability to read deeply is becoming a superpower.`,
    excerpt: 'We are drowning in content but starving for wisdom. The average person consumes more words per day than ever before, yet deep reading is in decline.',
    points: 67,
    commentCount: 2,
    comments: [
      {
        id: 'c4',
        author: 'minimalist',
        content: 'I deleted social media and replaced it with an RSS reader. Best decision I made this year.',
        createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
        replies: [
          {
            id: 'c4r1',
            author: 'bibliophile',
            content: 'RSS is the underrated hero of the internet. Highly recommend this approach.',
            createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
            replies: [],
          },
        ],
      },
    ],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    userVote: null,
    tags: ['reading', 'culture'],
  },
]

export {
  generateId,
  extractTitle,
  extractExcerpt,
  extractTags,
  timeAgo,
  SAMPLE_ARTICLES,
}
export type { SortMode }
