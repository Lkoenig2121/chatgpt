'use client'

import { useState, useEffect } from 'react'
import { Chat, Message } from '@/app/page'
import { generateResponse } from '@/utils/chatResponse'

interface ChatInterfaceProps {
  chat: Chat | null
  onSendMessage: (message: Message) => void
  onAssistantResponse: (response: Message) => void
}

export default function ChatInterface({ chat, onSendMessage, onAssistantResponse }: ChatInterfaceProps) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (chat) {
      setMessages(chat.messages)
    } else {
      setMessages([])
    }
  }, [chat])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userMessage: Message = { role: 'user', content: input }
    const tempMessages = [...messages, userMessage]
    setMessages(tempMessages)
    onSendMessage(userMessage)
    setInput('')
    
    // Show typing indicator
    setIsTyping(true)
    
    try {
      // Try to call API first, but fallback to client-side if server is unavailable
      const conversationHistory = tempMessages.map(m => ({
        role: m.role,
        content: m.content
      }))
      
      let responseText: string;
      
      try {
        const response = await fetch('http://localhost:3001/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: userMessage.content,
            conversationHistory: conversationHistory.slice(-10) // Last 10 messages for context
          }),
          signal: AbortSignal.timeout(3000) // 3 second timeout
        })
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        
        if (!data.response) {
          throw new Error('Invalid response from server')
        }
        
        responseText = data.response
      } catch (apiError) {
        // Server unavailable, use client-side generation
        console.log('Server unavailable, using client-side response generation')
        responseText = generateResponse(userMessage.content, conversationHistory.slice(-10))
      }
      
      // Simulate typing effect
      const assistantMessage: Message = { role: 'assistant', content: responseText }
      await typeMessage(assistantMessage.content, tempMessages)
      
      setIsTyping(false)
      onAssistantResponse(assistantMessage)
    } catch (error) {
      console.error('Error generating response:', error)
      // Final fallback - use client-side generation
      const conversationHistory = tempMessages.map(m => ({
        role: m.role,
        content: m.content
      }))
      const fallbackResponse = generateResponse(userMessage.content, conversationHistory.slice(-10))
      const fallbackMessage: Message = { 
        role: 'assistant', 
        content: fallbackResponse
      }
      await typeMessage(fallbackMessage.content, tempMessages)
      setIsTyping(false)
      onAssistantResponse(fallbackMessage)
    }
  }

  const typeMessage = async (fullText: string, currentMessages: Message[]) => {
    const words = fullText.split(' ')
    let displayedText = ''
    
    for (let i = 0; i < words.length; i++) {
      displayedText += (i > 0 ? ' ' : '') + words[i]
      const typingMessage: Message = { role: 'assistant', content: displayedText }
      setMessages([...currentMessages, typingMessage])
      
      // Variable delay for more natural typing
      await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 50))
    }
  }

  return (
    <div className="flex-1 flex flex-col h-screen">
      {/* Main chat area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h1 className="text-4xl font-semibold mb-4 text-gray-800">ChatGPT</h1>
              <p className="text-gray-500">Start a conversation to begin</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-4 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                )}
                <div
                  className={`max-w-3xl rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-gray-100'
                      : 'bg-transparent'
                  }`}
                >
                  <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-4 justify-start">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="bg-transparent rounded-lg p-4">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-chatgpt-border p-4">
        <form onSubmit={handleSend} className="max-w-3xl mx-auto">
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend(e)
                }
              }}
              placeholder="Message ChatGPT..."
              rows={1}
              className="w-full px-4 py-3 pr-12 bg-white border border-chatgpt-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-2 p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            ChatGPT can make mistakes. Check important info.
          </p>
        </form>
      </div>
    </div>
  )
}

