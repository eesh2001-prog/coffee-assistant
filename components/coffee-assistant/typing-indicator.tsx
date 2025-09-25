import { Card } from "../ui/card"

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <Card className="glass-effect purple-shadow p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          </div>
          Finding your perfect coffee spot...
        </div>
      </Card>
    </div>
  )
}

