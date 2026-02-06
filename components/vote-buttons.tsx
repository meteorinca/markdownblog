"use client"

import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoteButtonsProps {
  points: number
  userVote: "up" | "down" | null
  onVote: (direction: "up" | "down") => void
  size?: "sm" | "md"
}

export function VoteButtons({
  points,
  userVote,
  onVote,
  size = "sm",
}: VoteButtonsProps) {
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"

  return (
    <div className="flex flex-col items-center gap-0">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          onVote("up")
        }}
        className={cn(
          "flex items-center justify-center rounded p-0.5 transition-colors",
          userVote === "up"
            ? "text-primary"
            : "text-muted-foreground/50 hover:text-primary",
        )}
        aria-label="Upvote"
      >
        <ChevronUp className={iconSize} strokeWidth={2.5} />
      </button>

      <span
        className={cn(
          "min-w-[1.5rem] text-center tabular-nums leading-none",
          size === "sm" ? "text-xs" : "text-sm",
          userVote === "up"
            ? "font-semibold text-primary"
            : userVote === "down"
              ? "font-semibold text-muted-foreground"
              : "font-medium text-muted-foreground",
        )}
      >
        {points}
      </span>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          onVote("down")
        }}
        className={cn(
          "flex items-center justify-center rounded p-0.5 transition-colors",
          userVote === "down"
            ? "text-muted-foreground"
            : "text-muted-foreground/50 hover:text-muted-foreground",
        )}
        aria-label="Downvote"
      >
        <ChevronDown className={iconSize} strokeWidth={2.5} />
      </button>
    </div>
  )
}
