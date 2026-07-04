'use client'

import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

type Message = {
  role: 'user' | 'ai'
  content: string
}

export default function FloatingAIChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      content: 'سلام 👋 من دستیار هوشمند سایت هستم. چطور می‌تونم کمکت کنم؟',
    },
  ])

  const fakeAIResponse = () =>
    'این یک نسخه دمو از گفتگوی هوش مصنوعی است 🤖\nبه‌زودی پاسخ‌های هوشمند فعال می‌شوند.'

  const sendMessage = () => {
    if (!input.trim()) return

    setMessages((prev) => [...prev, { role: 'user', content: input }])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: fakeAIResponse() },
      ])
      setLoading(false)
    }, 1200)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-10 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full 
        bg-red-500 text-white shadow-xl hover:bg-red-600 transition"
      >
        <MessageCircle />
      </button>

      {/* Chat Box */}
      {open && (
        <div
          className="fixed bottom-28 left-6 z-50 w-80 h-[420px]
          rounded-3xl bg-white/40 dark:bg-white/10
          backdrop-blur-md border border-white/30 dark:border-white/10
          shadow-2xl flex flex-col"
          dir="rtl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/30">
            <span className="font-bold text-sm">دستیار هوشمند </span>
            <button onClick={() => setOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] px-3 py-2 rounded-2xl leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-auto bg-red-500 text-white'
                    : 'mr-auto bg-white/70 dark:bg-white/20'
                }`}
              >
                {msg.content}
              </div>
            ))}

            {loading && (
              <div className="mr-auto bg-white/60 dark:bg-white/20 px-3 py-2 rounded-2xl text-xs">
                در حال تایپ...
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-2 border-t border-white/30 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="پیامت رو بنویس..."
              className="flex-1 rounded-xl px-3 py-2 text-sm bg-white/70 dark:bg-white/20 
              focus:outline-none"
            />
            <button
              onClick={sendMessage}
              className="bg-red-500 text-white px-4 rounded-xl hover:bg-red-600 transition"
            >
              ارسال
            </button>
          </div>
        </div>
      )}
    </>
  )
}
