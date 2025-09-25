import type React from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Send } from "lucide-react"

interface ChatInputProps {
  input: string
  setInput: (value: string) => void
  onSubmit: (e: React.FormEvent) => void
  isLoading: boolean
}

export function ChatInput({ input, setInput, onSubmit, isLoading }: ChatInputProps) {
  return (
    <div className="p-6 border-t border-border glass-effect purple-shadow">
      <form onSubmit={onSubmit} className="flex gap-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your ideal coffee shop experience..."
          className="flex-1 bg-input border-purple-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-300 transition-all duration-200"
          disabled={isLoading}
        />
        <Button 
          type="submit" 
          disabled={!input.trim() || isLoading} 
          className="px-6 purple-gradient hover:shadow-lg transition-all duration-200 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  )
}
