import { Card } from "../ui/card"
import { WelcomeScreen } from "./welcome-screen"
import { TypingIndicator } from "./typing-indicator"
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatMessagesProps {
  messages: Message[]
  status: string
  onQuickPrompt: (prompt: string, vibe: string) => void
}

export function ChatMessages({ messages, status, onQuickPrompt }: ChatMessagesProps) {
  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto p-6">
        <WelcomeScreen onQuickPrompt={onQuickPrompt} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((message) => (
        <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
          <Card
            className={`max-w-[80%] p-4 transition-all duration-200 ${
              message.role === "user" 
                ? "purple-gradient text-white purple-shadow-lg border-purple-300" 
                : "glass-effect purple-shadow border-purple-200"
            }`}
          >
            <div className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </div>
            <div className="text-xs opacity-70 mt-2">
              {message.timestamp.toLocaleTimeString()}
            </div>
          </Card>
        </div>
      ))}

      {status === "in_progress" && <TypingIndicator />}
    </div>
  )
}

