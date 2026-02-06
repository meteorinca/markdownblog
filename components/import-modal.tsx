"use client"

import React from "react"

import { useState, useCallback, useRef } from "react"
import { FileText, Upload, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface ImportModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onImport: (markdown: string, author?: string) => void
}

export function ImportModal({ open, onOpenChange, onImport }: ImportModalProps) {
  const [markdown, setMarkdown] = useState("")
  const [author, setAuthor] = useState("")
  const [dragActive, setDragActive] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.name.endsWith(".md") && !file.name.endsWith(".mdx") && !file.name.endsWith(".txt") && file.type !== "text/plain" && file.type !== "text/markdown") {
      return
    }
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      setMarkdown(text)
    }
    reader.readAsText(file)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)
      if (e.dataTransfer.files?.[0]) {
        handleFile(e.dataTransfer.files[0])
      }
    },
    [handleFile],
  )

  const handleSubmit = () => {
    if (!markdown.trim()) return
    onImport(markdown, author || "anonymous")
    setMarkdown("")
    setAuthor("")
    setFileName(null)
    onOpenChange(false)
  }

  const reset = () => {
    setMarkdown("")
    setAuthor("")
    setFileName(null)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl font-semibold text-foreground">
            Import a Post
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Paste markdown content or drag and drop a .md file
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="paste" className="mt-2">
          <TabsList className="w-full">
            <TabsTrigger value="paste" className="flex-1 gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              Paste Markdown
            </TabsTrigger>
            <TabsTrigger value="upload" className="flex-1 gap-1.5">
              <Upload className="h-3.5 w-3.5" />
              Upload File
            </TabsTrigger>
          </TabsList>

          <TabsContent value="paste" className="mt-4">
            <Textarea
              placeholder={`# Your Blog Post Title\n\nPaste your markdown content here...`}
              value={markdown}
              onChange={(e) => {
                setMarkdown(e.target.value)
                setFileName(null)
              }}
              className="h-64 resize-none bg-card font-mono text-sm"
            />
          </TabsContent>

          <TabsContent value="upload" className="mt-4">
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragActive(true)
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  fileInputRef.current?.click()
                }
              }}
              role="button"
              tabIndex={0}
              className={cn(
                "flex h-64 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors",
                dragActive
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40 hover:bg-card",
              )}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".md,.mdx,.txt,text/plain,text/markdown"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFile(e.target.files[0])
                }}
                className="hidden"
              />

              {fileName ? (
                <div className="flex flex-col items-center gap-2">
                  <FileText className="h-8 w-8 text-primary" />
                  <p className="text-sm font-medium text-foreground">
                    {fileName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {markdown.length.toLocaleString()} characters loaded
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      reset()
                    }}
                    className="mt-1 flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">
                    Drop a .md file here or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    Supports .md, .mdx, and .txt files
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-2 flex items-end gap-3">
          <div className="flex-1">
            <label
              htmlFor="author-input"
              className="mb-1.5 block text-xs font-medium text-muted-foreground"
            >
              Author name (optional)
            </label>
            <input
              id="author-input"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="anonymous"
              className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!markdown.trim()}
            className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Publish
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
