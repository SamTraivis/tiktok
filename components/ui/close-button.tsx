"use client"

import { useRouter } from "next/navigation"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface CloseButtonProps {
  className?: string
  onClose?: () => void
}

export function CloseButton({ className, onClose }: CloseButtonProps) {
  const router = useRouter()

  const handleClose = () => {
    if (onClose) {
      onClose()
    } else {
      router.back()
    }
  }

  return (
    <button
      onClick={handleClose}
      className={cn(
        "fixed top-4 right-4 p-2 rounded-full hover:bg-background/80 transition-colors z-50 group",
        className
      )}
      aria-label="Close"
    >
      <X className="h-6 w-6 text-muted-foreground group-hover:text-foreground transition-colors" />
    </button>
  )
}
