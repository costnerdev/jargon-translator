"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Trash2, Clock } from "lucide-react"

interface HistoryItem {
  input: string
  output: string
  vibe: string
  timestamp: number
}

interface HistoryDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  history: HistoryItem[]
  onSelectHistory: (item: HistoryItem) => void
  onClearHistory: () => void
}

export function HistoryDialog({ open, onOpenChange, history, onSelectHistory, onClearHistory }: HistoryDialogProps) {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`
    return date.toLocaleDateString()
  }

  const getVibeLabel = (vibe: string) => {
    const labels: Record<string, string> = {
      "corporate-to-casual": "Corporate → Casual",
      "casual-to-corporate": "Casual → Corporate",
      "aggressive-to-friendly": "Aggressive → Friendly",
      "buzzwords-to-clear": "Buzzwords → Clear",
      "executive-to-plain": "Executive → Plain",
      "tech-to-human": "Tech → Human",
    }
    return labels[vibe] || vibe
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Translation History</DialogTitle>
              <DialogDescription>Your last {history.length} translations</DialogDescription>
            </div>
            {history.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearHistory}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>
        </DialogHeader>

        <ScrollArea className="h-[500px] pr-4">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Clock className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No translation history yet</p>
              <p className="text-sm text-muted-foreground mt-1">Your translations will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item, idx) => (
                <Card
                  key={idx}
                  className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => onSelectHistory(item)}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground font-medium">{getVibeLabel(item.vibe)}</span>
                      <span className="text-muted-foreground">{formatTime(item.timestamp)}</span>
                    </div>
                    <p className="text-sm line-clamp-2 text-foreground">{item.input}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">→ {item.output}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
