"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import RetroNavigation from "@/components/RetroNavigation"
import Link from "next/link"

interface Message {
  id: number
  content: string
  sender: "user" | "bot"
  timestamp: Date
  isError?: boolean
}

const initialMessages: Message[] = [
  {
    id: 1,
    content:
      "Hello! I'm Cookie 🍪, your friendly AI mental health companion at Sri Krishna College of Technology. I'm here to provide support, instant coping strategies, and connect you with the right resources. Whether you're feeling stressed, anxious, or just need someone to talk to, I'm here 24/7. How can I support you today?",
    sender: "bot",
    timestamp: new Date(),
  },
]

// Quick action buttons for common mental health needs
const quickActions = [
  {
    symbol: "?",
    text: "feeling overwhelmed",
    message: "I'm feeling really overwhelmed with everything right now. Can you help me with some coping strategies?"
  },
  {
    symbol: "\"",
    text: "need someone to talk to",
    message: "I need someone to talk to about what I'm going through. I'm not sure where to start."
  },
  {
    symbol: "@",
    text: "connect with counselor",
    message: "I think I need to speak with a professional counselor. Can you help me connect with SKCT counseling services?"
  }
]

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessageToAI = async (messageContent: string) => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: messageContent }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error calling AI API:', error);
      return "I'm sorry, I'm having trouble connecting right now. Please try again, or feel free to reach out to SKCT counseling services directly for immediate support. Your mental health is important, and help is always available.";
    }
  };

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || inputValue;
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      content: content,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    try {
      const aiResponse = await sendMessageToAI(content);
      
      const botResponse: Message = {
        id: Date.now() + 1,
        content: aiResponse,
        sender: "bot",
        timestamp: new Date(),
      }
      
      setMessages((prev) => [...prev, botResponse])
    } catch (error) {
      const errorResponse: Message = {
        id: Date.now() + 1,
        content: "I apologize, but I'm experiencing technical difficulties. Please contact SKCT counseling services directly for immediate support. Your wellbeing is my priority.",
        sender: "bot",
        timestamp: new Date(),
        isError: true,
      }
      setMessages((prev) => [...prev, errorResponse])
    } finally {
      setIsTyping(false)
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await handleSendMessage()
  }

  const handleQuickAction = async (action: typeof quickActions[0]) => {
    await handleSendMessage(action.message)
  }

  const handleNewConversation = () => {
    setMessages(initialMessages)
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 border-dashed rounded-sm flex items-center justify-center">
                <span className="font-mono text-emerald-700 text-lg">∞</span>
              </div>
              <div>
                <h1 className="text-xl font-mono text-stone-800" style={{ letterSpacing: '-0.02em' }}>
                  cookie ai assistant
                </h1>
                <p className="text-stone-600 font-mono text-xs">
                  your 24/7 companion for mental wellness at skct
                </p>
              </div>
            </div>
            <button
              onClick={handleNewConversation}
              className="px-3 py-2 font-mono text-xs bg-stone-100 border border-stone-200 rounded-sm hover:bg-stone-200 transition-colors"
            >
              new chat
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm min-h-96 max-h-96 overflow-y-auto p-4 mb-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.sender === "bot" && (
                  <div className="w-8 h-8 bg-emerald-50 border border-emerald-200 border-dashed rounded-sm flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-emerald-700 text-sm">∞</span>
                  </div>
                )}

                <div
                  className={`max-w-lg p-3 border border-dotted rounded-sm ${
                    message.sender === "user"
                      ? "bg-stone-100 border-stone-300 text-stone-800"
                      : "bg-stone-50 border-stone-200 text-stone-700"
                  }`}
                >
                  <p className="font-mono text-xs leading-relaxed">{message.content}</p>
                  <p className={`font-mono text-xs mt-2 ${message.sender === "user" ? "text-stone-500" : "text-stone-400"}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>

                {message.sender === "user" && (
                  <div className="w-8 h-8 bg-stone-100 border border-stone-200 border-dashed rounded-sm flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-stone-600 text-sm">u</span>
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 bg-emerald-50 border border-emerald-200 border-dashed rounded-sm flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-emerald-700 text-sm">∞</span>
                </div>
                <div className="bg-stone-50 border border-stone-200 border-dotted p-3 rounded-sm">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-stone-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-1 h-1 bg-stone-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-1 h-1 bg-stone-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <span className="font-mono text-xs text-stone-500">thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Quick Action Buttons - Show only when no messages except initial */}
        {messages.length === 1 && !isTyping && (
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-4 mb-6">
            <p className="text-center text-stone-600 font-mono text-xs mb-4">quick ways i can help:</p>
            <div className="flex flex-wrap gap-3 justify-center mb-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="flex items-center gap-2 px-3 py-2 bg-stone-50 border border-stone-200 border-dotted rounded-sm hover:bg-white transition-colors"
                >
                  <span className="font-mono text-stone-600">{action.symbol}</span>
                  <span className="font-mono text-xs text-stone-700">{action.text}</span>
                </button>
              ))}
            </div>
            <div className="text-center">
              <Link href="/counselors" className="font-mono text-xs text-stone-600 hover:text-stone-800 underline decoration-dotted underline-offset-2 transition-colors">
                or browse skct counselors directly →
              </Link>
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-4">
          <form onSubmit={handleFormSubmit} className="flex gap-3 mb-4">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="share what's on your mind..."
              className="flex-1 p-3 font-mono text-xs bg-stone-50 border border-stone-200 border-dotted rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-400"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="px-4 py-3 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              send →
            </button>
          </form>

          {/* Disclaimer and Emergency Contacts */}
          <div className="space-y-2">
            <p className="font-mono text-xs text-stone-500 text-center">
              cookie provides ai-powered support. for urgent concerns, contact professional services immediately.
            </p>
            <div className="flex justify-center gap-4 font-mono text-xs">
              <span className="text-red-600">emergency: 112</span>
              <span className="text-emerald-600">skct counseling: 24/7</span>
              <span className="text-blue-600">crisis line: 022 2754 6669</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
