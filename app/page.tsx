"use client"

import { useState, useEffect } from "react"
import { TranslatorPanel } from "@/components/translator-panel"
import { OutputPanel } from "@/components/output-panel"
import { SettingsDialog } from "@/components/settings-dialog"
import { HistoryDialog } from "@/components/history-dialog"
import { Button } from "@/components/ui/button"
import { Settings, History, Moon, Sun } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { translateText, translateTextWithAgent } from "@/lib/relevance/agent"

export default function Home() {
  const [inputText, setInputText] = useState("")
  const [outputText, setOutputText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [selectedVibe, setSelectedVibe] = useState("corporate-to-casual")
  const [selectedDocType, setSelectedDocType] = useState("none")
  const [targetLanguage, setTargetLanguage] = useState("en")
  const [toneValue, setToneValue] = useState(50)
  const [history, setHistory] = useState<
    Array<{
      input: string
      output: string
      vibe: string
      timestamp: number
    }>
  >([])
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("translation-history")
    if (saved) {
      setHistory(JSON.parse(saved))
    }
  }, [])

  // Save history to localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem("translation-history", JSON.stringify(history.slice(0, 10)))
    }
  }, [history])

  const handleTranslate = async () => {
    if (!inputText.trim()) return

    setIsLoading(true)

    // Simulate API call - replace with actual Relevance.AI integration
    // await new Promise((resolve) => setTimeout(resolve, 1500))

    const tone = toneValue < 33 ? "Formal" : toneValue < 66 ? "Balanced" : "Casual"
    // Mock translation logic
    const prompt = `Convert the given input text ${inputText} into a new version that is translated to ${targetLanguage} language code that reflects from ${selectedVibe} vibe and in a ${tone} tone. The translated output should be suitable for use in the context of the specified document type ${selectedDocType}.`
    console.log(prompt)

    const mockOutput = await translateTextWithAgent(prompt)
    setOutputText(mockOutput)

    // Add to history
    setHistory((prev) => [
      {
        input: inputText,
        output: mockOutput,
        vibe: selectedVibe,
        timestamp: Date.now(),
      },
      ...prev,
    ])

    setIsLoading(false)
  }

  const handleClear = () => {
    setInputText("")
    setOutputText("")
  }

  const handleRegenerate = () => {
    if (inputText.trim()) {
      handleTranslate()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Jargon Translator</h1>
            <p className="text-sm text-muted-foreground">Transform corporate speak into human language</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setHistoryOpen(true)} className="rounded-full">
              <History className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setSettingsOpen(true)} className="rounded-full">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <TranslatorPanel
            inputText={inputText}
            setInputText={setInputText}
            selectedVibe={selectedVibe}
            setSelectedVibe={setSelectedVibe}
            selectedDocType={selectedDocType}
            setSelectedDocType={setSelectedDocType}
            toneValue={toneValue}
            setToneValue={setToneValue}
            targetLanguage={targetLanguage}
            setTargetLanguage={setTargetLanguage}
            onTranslate={handleTranslate}
            onClear={handleClear}
            isLoading={isLoading}
          />
          <OutputPanel
            outputText={outputText}
            isLoading={isLoading}
            onRegenerate={handleRegenerate}
            onClear={() => setOutputText("")}
          />
        </div>
      </main>

      {/* Dialogs */}
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
      <HistoryDialog
        open={historyOpen}
        onOpenChange={setHistoryOpen}
        history={history}
        onSelectHistory={(item) => {
          setInputText(item.input)
          setOutputText(item.output)
          setSelectedVibe(item.vibe)
          setHistoryOpen(false)
        }}
        onClearHistory={() => {
          setHistory([])
          localStorage.removeItem("translation-history")
        }}
      />
    </div>
  )
}

// Mock translation function - replace with actual API call
function generateMockTranslation(input: string, vibe: string, docType: string): string {
  const translations: Record<string, string> = {
    "corporate-to-casual": `Here's what that actually means:\n\n${input
      .toLowerCase()
      .replace(/synergy|leverage|paradigm|circle back/gi, (match) => {
        const casual: Record<string, string> = {
          synergy: "working together",
          leverage: "use",
          paradigm: "way of thinking",
          "circle back": "talk later",
        }
        return casual[match.toLowerCase()] || match
      })}`,
    "casual-to-corporate": `Professional version:\n\n${input.replace(/use|work together|talk later/gi, (match) => {
      const corporate: Record<string, string> = {
        use: "leverage",
        "work together": "synergize",
        "talk later": "circle back",
      }
      return corporate[match.toLowerCase()] || match
    })}`,
    "aggressive-to-friendly": `Friendlier approach:\n\n${input.replace(/must|need to|required/gi, "would appreciate if we could")}`,
    "buzzwords-to-clear": `Clear version:\n\n${input.replace(
      /synergy|leverage|paradigm shift|disruptive/gi,
      (match) => {
        const clear: Record<string, string> = {
          synergy: "teamwork",
          leverage: "use",
          "paradigm shift": "big change",
          disruptive: "innovative",
        }
        return clear[match.toLowerCase()] || match
      },
    )}`,
    "executive-to-plain": `Plain English:\n\n${input.toLowerCase()}`,
    "tech-to-human": `Human-friendly version:\n\n${input.replace(/API|SDK|CI\/CD|DevOps/gi, (match) => {
      const human: Record<string, string> = {
        API: "connection point",
        SDK: "development toolkit",
        "CI/CD": "automated deployment",
        DevOps: "development operations",
      }
      return human[match.toUpperCase()] || match
    })}`,
  }

  return translations[vibe] || `Translated:\n\n${input}`
}
