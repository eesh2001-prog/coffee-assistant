"use client"

import { Button } from "../ui/button"
import { Coffee, Cat } from "lucide-react"
import { useState } from "react"

interface WelcomeScreenProps {
  onQuickPrompt: (prompt: string, vibe: string) => void
}

export function WelcomeScreen({ onQuickPrompt }: WelcomeScreenProps) {
  const [selectedVibe, setSelectedVibe] = useState<string>("")

  const vibes = [
    { id: "cozy", label: "Cozy & Intimate", emoji: "🕯️", description: "Warm, quiet, perfect for reading or work" },
    { id: "trendy", label: "Trendy & Instagram-worthy", emoji: "📸", description: "Modern, aesthetic, great for photos" },
    { id: "social", label: "Social & Lively", emoji: "💬", description: "Bustling, great for meeting friends" },
    { id: "quiet", label: "Quiet & Peaceful", emoji: "🤫", description: "Serene, minimal noise, focused atmosphere" },
    { id: "romantic", label: "First date vibes", emoji: "💕", description: "Perfect for getting to know someone" },
    { id: "work", label: "Work-friendly", emoji: "💻", description: "Good WiFi, outlets, business meetings" },
  ]

  const quickPrompts = [
    "I need a cozy spot to work",
    "Looking for something trendy and Instagram-worthy", 
    "Want a quiet place to read",
    "Need a coffee shop for a first date",
  ]

  const handleQuickPrompt = (prompt: string) => {
    if (selectedVibe) {
      onQuickPrompt(prompt, selectedVibe)
    } else {
      // If no vibe selected, use the prompt as vibe
      onQuickPrompt(prompt, prompt.toLowerCase())
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6 p-6 relative overflow-hidden">

      <div className="text-center space-y-4 relative z-10">
        <div className="p-4 rounded-2xl purple-gradient purple-shadow-lg mx-auto w-fit">
          <Cat className="w-12 h-12 text-white stroke-2" />
        </div>
        <h2 className="text-2xl font-semibold text-balance bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
          Welcome to your personal coffee guide!
        </h2>
        <p className="text-muted-foreground max-w-md text-pretty">
          Tell me about your mood, budget, or the vibe you're looking for, and I'll recommend the perfect coffee
          shop for you.
        </p>
      </div>

      {/* Vibe Selection */}
      <div className="w-full max-w-4xl relative z-10">
        <h3 className="text-lg font-medium mb-6 text-center text-purple-700">What vibe are you looking for?</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {vibes.map((vibe) => (
            <Button
              key={vibe.id}
              variant={selectedVibe === vibe.id ? "default" : "outline"}
              className={`h-auto p-4 text-left justify-start flex-col items-start transition-all duration-200 ${
                selectedVibe === vibe.id 
                  ? "purple-gradient text-white purple-shadow-lg border-purple-300" 
                  : "bg-transparent border-purple-200 hover:border-purple-300 hover:bg-purple-50 hover:purple-shadow"
              }`}
              onClick={() => setSelectedVibe(vibe.id)}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{vibe.emoji}</span>
                <span className="font-medium text-sm">{vibe.label}</span>
              </div>
              <span className="text-xs opacity-80">{vibe.description}</span>
            </Button>
          ))}
        </div>
      </div>


      {/* Quick Prompts */}
      <div className="w-full max-w-2xl relative z-10">
        <h3 className="text-lg font-medium mb-6 text-center text-purple-700">Or try these quick prompts:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickPrompts.map((prompt, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-4 text-left justify-start text-wrap bg-transparent border-purple-200 hover:border-purple-300 hover:bg-purple-50 hover:purple-shadow transition-all duration-200"
              onClick={() => handleQuickPrompt(prompt)}
            >
              <Coffee className="w-4 h-4 mr-2 text-purple-600" />
              {prompt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
