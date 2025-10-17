"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import { Save } from "lucide-react"

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [apiKey, setApiKey] = useState("")
  const [apiEndpoint, setApiEndpoint] = useState("https://api.relevance.ai/v1")
  const [defaultVibe, setDefaultVibe] = useState("corporate-to-casual")
  const [defaultDocType, setDefaultDocType] = useState("none")

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem("app-settings")
    if (savedSettings) {
      const settings = JSON.parse(savedSettings)
      setApiKey(settings.apiKey || process.env.RELEVANCE_API_KEY)
      setApiEndpoint(settings.apiEndpoint || "https://api.relevance.ai/v1")
      setDefaultVibe(settings.defaultVibe || "corporate-to-casual")
      setDefaultDocType(settings.defaultDocType || "none")
    }
  }, [open])

  const handleSave = () => {
    const settings = {
      apiKey,
      apiEndpoint,
      defaultVibe,
      defaultDocType,
    }
    localStorage.setItem("app-settings", JSON.stringify(settings))
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Configure your Relevance.AI integration and default preferences</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">Relevance.AI API Key</Label>
            <Input
              id="api-key"
              type="password"
              placeholder="Enter your API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Your API key is stored locally and never sent to our servers
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="api-endpoint">API Endpoint</Label>
            <Input
              id="api-endpoint"
              type="url"
              placeholder="https://api.relevance.ai/v1"
              value={apiEndpoint}
              onChange={(e) => setApiEndpoint(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="default-vibe">Default Translation Vibe</Label>
            <Select value={defaultVibe} onValueChange={setDefaultVibe}>
              <SelectTrigger id="default-vibe">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="corporate-to-casual">Corporate Jargon → Casual</SelectItem>
                <SelectItem value="casual-to-corporate">Casual → Corporate Jargon</SelectItem>
                <SelectItem value="aggressive-to-friendly">Aggressive Corporate → Friendly</SelectItem>
                <SelectItem value="buzzwords-to-clear">Vague Buzzwords → Clear & Direct</SelectItem>
                <SelectItem value="executive-to-plain">Executive Summary → Plain English</SelectItem>
                <SelectItem value="tech-to-human">Tech Speak → Human Speak</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="default-doc-type">Default Document Type</Label>
            <Select value={defaultDocType} onValueChange={setDefaultDocType}>
              <SelectTrigger id="default-doc-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Translation Only</SelectItem>
                <SelectItem value="email-formal">Email (Formal)</SelectItem>
                <SelectItem value="email-casual">Email (Casual)</SelectItem>
                <SelectItem value="meeting-summary">Meeting Summary</SelectItem>
                <SelectItem value="project-proposal">Project Proposal</SelectItem>
                <SelectItem value="status-update">Status Update</SelectItem>
                <SelectItem value="slack-message">Slack/Teams Message</SelectItem>
                <SelectItem value="linkedin-post">LinkedIn Post</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
