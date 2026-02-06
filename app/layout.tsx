import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Newsreader } from 'next/font/google'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
})

export const metadata: Metadata = {
  title: 'Marginalia - A Minimal Blog Reader',
  description: 'Import, read, and discuss markdown blog posts in a clean, Hacker News-inspired interface.',
}

export const viewport: Viewport = {
  themeColor: '#c0612b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${newsreader.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
