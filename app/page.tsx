'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import ChatInterface from '@/components/ChatInterface'
import LoginScreen from '@/components/LoginScreen'

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

export interface Chat {
  id: string
  name: string
  messages: Message[]
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [chats, setChats] = useState<Chat[]>([])
  const [currentChatId, setCurrentChatId] = useState<string | null>(null)

  const createNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      name: 'New Chat',
      messages: []
    }
    setChats([newChat, ...chats])
    setCurrentChatId(newChat.id)
  }

  const selectChat = (chatId: string) => {
    setCurrentChatId(chatId)
  }

  const updateChatMessages = (chatId: string, messages: Message[]) => {
    setChats(prevChats => prevChats.map(chat => 
      chat.id === chatId ? { ...chat, messages } : chat
    ))
  }

  const updateChatName = (chatId: string, name: string) => {
    setChats(prevChats => prevChats.map(chat => 
      chat.id === chatId ? { ...chat, name } : chat
    ))
  }

  const getCurrentChat = () => {
    return chats.find(chat => chat.id === currentChatId) || null
  }

  const handleSendMessage = (message: Message) => {
    if (!currentChatId) {
      // Create new chat if none exists
      const newChatId = Date.now().toString()
      const chatName = message.content.split(' ').slice(0, 5).join(' ') || 'New Chat'
      const newChat: Chat = {
        id: newChatId,
        name: chatName,
        messages: [message]
      }
      setChats(prevChats => [newChat, ...prevChats])
      setCurrentChatId(newChatId)
    } else {
      // Add message to existing chat
      const currentChat = chats.find(c => c.id === currentChatId)
      if (currentChat) {
        const updatedMessages = [...currentChat.messages, message]
        updateChatMessages(currentChatId, updatedMessages)
        
        // Update chat name from first message if it's still "New Chat"
        if (currentChat.messages.length === 0 && currentChat.name === 'New Chat') {
          const chatName = message.content.split(' ').slice(0, 5).join(' ') || 'New Chat'
          updateChatName(currentChatId, chatName)
        }
      }
    }
  }

  const handleAssistantResponse = (response: Message) => {
    if (currentChatId) {
      const currentChat = chats.find(c => c.id === currentChatId)
      if (currentChat) {
        const updatedMessages = [...currentChat.messages, response]
        updateChatMessages(currentChatId, updatedMessages)
      }
    }
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="flex h-screen bg-chatgpt-gray">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        chats={chats}
        currentChatId={currentChatId}
        onNewChat={createNewChat}
        onSelectChat={selectChat}
      />
      <ChatInterface 
        chat={getCurrentChat()}
        onSendMessage={handleSendMessage}
        onAssistantResponse={handleAssistantResponse}
      />
    </div>
  )
}

