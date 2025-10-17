"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Copy, RefreshCw, Download, Trash2, Check } from "lucide-react"
import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface OutputPanelProps {
  outputText: string
  isLoading: boolean
  onRegenerate: () => void
  onClear: () => void
}

export function OutputPanel({ outputText, isLoading, onRegenerate, onClear }: OutputPanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(outputText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([outputText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `translation-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="p-6 space-y-6 shadow-sm">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="output-text" className="text-base font-medium">
            Output
          </Label>
          {outputText && (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" onClick={handleCopy} className="h-8 w-8" title="Copy to clipboard">
                {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDownload}
                className="h-8 w-8"
                title="Download as text file"
              >
                <Download className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onRegenerate}
                className="h-8 w-8"
                title="Regenerate"
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
              </Button>
              <Button variant="ghost" size="icon" onClick={onClear} className="h-8 w-8" title="Clear output">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-3 p-4 border border-border rounded-lg min-h-[200px]">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/6" />
          </div>
        ) : outputText ? (
          <Textarea id="output-text" value={outputText} readOnly className="min-h-[200px] resize-none bg-muted/30" />
        ) : (
          <div className="border border-dashed border-border rounded-lg min-h-[200px] flex items-center justify-center">
            <div className="text-center space-y-2 p-8">
              <div className="text-4xl">✨</div>
              <p className="text-muted-foreground">Your translation will appear here</p>
              <p className="text-sm text-muted-foreground">Enter text and click translate to get started</p>
            </div>
          </div>
        )}
      </div>

      {outputText && !isLoading && (
        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {outputText.split(/\s+/).length} words • {outputText.length} characters
            </span>
            <span className="text-xs text-muted-foreground">Generated {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      )}
    </Card>
  )
}
