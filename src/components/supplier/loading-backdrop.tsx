"use client"

import { Loader2 } from "lucide-react"

interface LoadingBackdropProps {
  isVisible: boolean
}

export function LoadingBackdrop({ isVisible }: LoadingBackdropProps) {
  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Fetching supplier information...</p>
      </div>
    </div>
  )
}
