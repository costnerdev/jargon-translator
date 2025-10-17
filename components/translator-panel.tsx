"use client"

import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Card } from "@/components/ui/card"
import { Sparkles, Trash2 } from "lucide-react"
import { LanguageDropdown } from "./language-dropdown"

interface TranslatorPanelProps {
  inputText: string
  setInputText: (text: string) => void
  selectedVibe: string
  setSelectedVibe: (vibe: string) => void
  selectedDocType: string
  setSelectedDocType: (type: string) => void
  toneValue: number
  setToneValue: (value: number) => void,
  targetLanguage: string,
  setTargetLanguage: (value: string) => void,
  onTranslate: () => void
  onClear: () => void
  isLoading: boolean
}

const MAX_CHARS = 5000

const VIBES = [
  { value: "corporate-to-casual", label: "Corporate Jargon → Casual" },
  { value: "casual-to-corporate", label: "Casual → Corporate Jargon" },
  { value: "aggressive-to-friendly", label: "Aggressive Corporate → Friendly" },
  { value: "buzzwords-to-clear", label: "Vague Buzzwords → Clear & Direct" },
  { value: "executive-to-plain", label: "Executive Summary → Plain English" },
  { value: "tech-to-human", label: "Tech Speak → Human Speak" },
]

const DOC_TYPES = [
  { value: "none", label: "Translation Only" },
  { value: "email-formal", label: "Email (Formal)" },
  { value: "email-casual", label: "Email (Casual)" },
  { value: "meeting-summary", label: "Meeting Summary" },
  { value: "project-proposal", label: "Project Proposal" },
  { value: "status-update", label: "Status Update" },
  { value: "slack-message", label: "Slack/Teams Message" },
  { value: "linkedin-post", label: "LinkedIn Post" },
]

const SAMPLE_TEXTS = [
  "Let's circle back on this and leverage our synergies to drive a paradigm shift in our go-to-market strategy.",
  "We need to touch base offline to align on the deliverables and ensure we're all on the same page moving forward.",
  "This is a game-changer that will help us move the needle and create value-add for our stakeholders.",
]

export function TranslatorPanel({
  inputText,
  setInputText,
  selectedVibe,
  setSelectedVibe,
  selectedDocType,
  setSelectedDocType,
  toneValue,
  setToneValue,
  targetLanguage,
  setTargetLanguage,
  onTranslate,
  onClear,
  isLoading,
}: TranslatorPanelProps) {
  const charCount = inputText.length
  const isOverLimit = charCount > MAX_CHARS

  return (
    <Card className="p-6 space-y-6 shadow-sm">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="input-text" className="text-base font-medium">
            Input Text
          </Label>
          <span className={`text-sm ${isOverLimit ? "text-destructive" : "text-muted-foreground"}`}>
            {charCount} / {MAX_CHARS}
          </span>
        </div>
        <Textarea
          id="input-text"
          placeholder="Paste your corporate jargon here..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="min-h-[200px] resize-none"
          disabled={isLoading}
        />
        <div className="flex flex-wrap gap-2">
          {SAMPLE_TEXTS.map((sample, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="sm"
              onClick={() => setInputText(sample)}
              className="text-xs"
              disabled={isLoading}
            >
              Sample {idx + 1}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="vibe-select" className="text-base font-medium">
          Translate into language
        </Label>
        <LanguageDropdown
          value={targetLanguage}
          onValueChange={setTargetLanguage}
          placeholder="Select target language"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="vibe-select" className="text-base font-medium">
          Translation Vibe
        </Label>
        <Select value={selectedVibe} onValueChange={setSelectedVibe} disabled={isLoading}>
          <SelectTrigger id="vibe-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {VIBES.map((vibe) => (
              <SelectItem key={vibe.value} value={vibe.value}>
                {vibe.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="doc-type-select" className="text-base font-medium">
          Document Type
        </Label>
        <Select value={selectedDocType} onValueChange={setSelectedDocType} disabled={isLoading}>
          <SelectTrigger id="doc-type-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DOC_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="tone-slider" className="text-base font-medium">
            Tone
          </Label>
          <span className="text-sm text-muted-foreground">
            {toneValue < 33 ? "Formal" : toneValue < 66 ? "Balanced" : "Casual"}
          </span>
        </div>
        <Slider
          id="tone-slider"
          value={[toneValue]}
          onValueChange={(values) => setToneValue(values[0])}
          max={100}
          step={1}
          disabled={isLoading}
          className="py-4"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Formal</span>
          <span>Casual</span>
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <Button
          onClick={onTranslate}
          disabled={!inputText.trim() || isOverLimit || isLoading}
          className="flex-1"
          size="lg"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? "Translating..." : "Translate"}
        </Button>
        <Button onClick={onClear} variant="outline" size="lg" disabled={!inputText || isLoading}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  )
}
