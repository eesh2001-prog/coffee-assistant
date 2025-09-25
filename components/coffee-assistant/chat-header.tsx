import { Button } from "../ui/button"
import { Coffee, RotateCcw } from "lucide-react"

interface ChatHeaderProps {
  hasMessages: boolean
  onReset: () => void
}

export function ChatHeader({ hasMessages, onReset }: ChatHeaderProps) {
  return (
    <header className="flex items-center justify-between p-6 border-b border-border glass-effect purple-shadow">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl purple-gradient">
          <Coffee className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-balance bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
            Coffee Shop Assistant
          </h1>
          <p className="text-sm text-muted-foreground">Find your perfect coffee spot based on mood, budget & vibe</p>
        </div>
      </div>

      {hasMessages && (
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground bg-transparent border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      )}
    </header>
  )
}


