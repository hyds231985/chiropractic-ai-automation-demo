'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, RotateCcw, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getAIResponse, type ChatState } from '@/lib/mock-responses'
import { cn } from '@/lib/utils'

interface Message {
  id: number
  role: 'ai' | 'user'
  text: string
  time: string
}

const INITIAL_MESSAGE: Message = {
  id: 0,
  role: 'ai',
  text: "Hi there! 👋 Welcome to **ABC Chiropractic**.\n\nI'm your virtual receptionist. I can help you:\n• Schedule an appointment\n• Answer questions about our services\n• Tell you about pricing and insurance\n\nHow can I help you today?",
  time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
}

const INITIAL_STATE: ChatState = { phase: 'initial' }

const INITIAL_SUGGESTIONS = [
  'I have neck pain',
  'Schedule an appointment',
  'What are your hours?',
  'Do you accept insurance?',
]

export default function ReceptionistPage() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [chatState, setChatState] = useState<ChatState>(INITIAL_STATE)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const idRef = useRef(1)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || isTyping) return

    const userMsg: Message = {
      id: idRef.current++,
      role: 'user',
      text: trimmed,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setSuggestions([])
    setIsTyping(true)

    const delay = 800 + Math.random() * 800
    await new Promise((r) => setTimeout(r, delay))

    const { text: responseText, nextState, suggestions: newSuggestions } = getAIResponse(trimmed, chatState)

    const aiMsg: Message = {
      id: idRef.current++,
      role: 'ai',
      text: responseText,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, aiMsg])
    setChatState(nextState)
    setSuggestions(newSuggestions)
    setIsTyping(false)

    setTimeout(() => inputRef.current?.focus(), 100)
  }

  function handleReset() {
    setMessages([
      {
        ...INITIAL_MESSAGE,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      },
    ])
    setChatState(INITIAL_STATE)
    setSuggestions(INITIAL_SUGGESTIONS)
    setInput('')
    setIsTyping(false)
    idRef.current = 1
  }

  function formatText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g)
    return parts.map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : (
        <span key={i}>{part}</span>
      )
    )
  }

  return (
    <div className="h-[calc(100vh-57px)] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-border px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-md">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">ABC Chiropractic</h2>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              AI Receptionist · Online 24/7
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-xs text-gray-400 bg-gray-50 border border-gray-200 rounded-full px-3 py-1">
            Demo Mode — No real data collected
          </span>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-50 px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              'flex gap-2.5 animate-fade-in',
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            )}
          >
            {/* Avatar */}
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1',
                msg.role === 'ai'
                  ? 'bg-gradient-to-br from-blue-500 to-blue-700'
                  : 'bg-gradient-to-br from-gray-400 to-gray-600'
              )}
            >
              {msg.role === 'ai' ? (
                <Bot className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>

            {/* Bubble */}
            <div
              className={cn(
                'max-w-[75%] sm:max-w-[60%] rounded-2xl px-4 py-3 shadow-sm',
                msg.role === 'ai'
                  ? 'bg-white text-gray-800 rounded-tl-sm border border-gray-100'
                  : 'bg-blue-600 text-white rounded-tr-sm'
              )}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {formatText(msg.text)}
              </p>
              <p
                className={cn(
                  'text-[10px] mt-1.5',
                  msg.role === 'ai' ? 'text-gray-400' : 'text-blue-200'
                )}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-2.5 animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-gray-100">
              <div className="flex items-center gap-1.5 h-5">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion chips */}
      {suggestions.length > 0 && !isTyping && (
        <div className="bg-white border-t border-gray-100 px-4 py-2 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="text-xs px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors font-medium"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input bar */}
      <div className="bg-white border-t border-border px-4 py-3 flex gap-3 flex-shrink-0">
        <Input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              sendMessage(input)
            }
          }}
          disabled={isTyping}
          className="flex-1"
        />
        <Button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
          size="icon"
          className="flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
