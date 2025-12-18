'use client'

import { useState, useMemo } from 'react'
import { Chat } from '@/app/page'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  chats: Chat[]
  currentChatId: string | null
  onNewChat: () => void
  onSelectChat: (chatId: string) => void
}

export default function Sidebar({ collapsed, onToggle, chats, currentChatId, onNewChat, onSelectChat }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredChats = useMemo(() => {
    if (!searchQuery.trim()) return chats
    return chats.filter(chat => 
      chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [chats, searchQuery])

  const sidebarContent = (
    <div className="flex flex-col h-full bg-chatgpt-dark">
      {/* Header with collapse button */}
      <div className="flex items-center justify-between p-3 border-b border-chatgpt-border">
        <button
          onClick={onToggle}
                className="p-2 hover:bg-chatgpt-light-gray rounded-lg transition-colors text-gray-700"
          aria-label="Toggle sidebar"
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
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        {!collapsed && (
          <button 
            onClick={onNewChat}
            className="px-3 py-1.5 bg-white hover:bg-gray-100 border border-chatgpt-border rounded-lg text-sm font-medium transition-colors text-gray-700"
          >
            + New chat
          </button>
        )}
      </div>

      {!collapsed && (
        <>
          {/* Search chats */}
          <div className="p-3 border-b border-chatgpt-border">
            <div className="relative">
              <input
                type="text"
                placeholder="Search chats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 pl-9 bg-white border border-chatgpt-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400"
              />
              <svg
                className="absolute left-3 top-2.5 w-4 h-4 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Main sections */}
          <div className="flex-1 overflow-y-auto">
            {/* Chief Marketing Officer GPT */}
            <div className="p-3">
              <div className="px-3 py-2 hover:bg-chatgpt-light-gray rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-700">Chief Marketing Officer GPT</span>
              </div>
            </div>

            {/* Doc to HTML */}
            <div className="p-3">
              <div className="px-3 py-2 hover:bg-chatgpt-light-gray rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-sm text-gray-700">Doc to HTML</span>
              </div>
            </div>

            {/* Explore GPTs */}
            <div className="p-3">
              <div className="px-3 py-2 hover:bg-chatgpt-light-gray rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-sm text-gray-700">Explore GPTs</span>
              </div>
            </div>

            {/* Your chats section */}
            {filteredChats.length > 0 && (
              <div className="p-3 border-t border-chatgpt-border mt-2">
                <h3 className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Your chats
                </h3>
                <div className="mt-2 space-y-1">
                  {filteredChats.map((chat) => (
                    <div
                      key={chat.id}
                      onClick={() => onSelectChat(chat.id)}
                      className={`px-3 py-2 rounded-lg cursor-pointer transition-colors flex items-center gap-3 group ${
                        currentChatId === chat.id
                          ? 'bg-chatgpt-light-gray'
                          : 'hover:bg-chatgpt-light-gray'
                      }`}
                    >
                      <svg className="w-4 h-4 text-gray-500 group-hover:text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span className="text-sm text-gray-600 truncate">
                        {chat.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-chatgpt-border">
            <div className="px-3 py-2 hover:bg-chatgpt-light-gray rounded-lg cursor-pointer transition-colors flex items-center gap-3">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-sm text-gray-700">User Settings</span>
            </div>
          </div>
        </>
      )}
    </div>
  )

  return (
    <div
      className={`transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      } flex-shrink-0`}
    >
      {sidebarContent}
    </div>
  )
}

