import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import type { Message } from '../types/message'

interface ChatWindowProps {
  messages: Message[]
  currentUsername: string
  isLoading?: boolean
  error?: string | null
}

export default function ChatWindow({
  messages,
  currentUsername,
  isLoading = false,
  error = null,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <section
      aria-label="Messages"
      className="relative flex-1 overflow-y-auto px-3 py-4 sm:px-5 sm:py-5"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(15,118,110,0.18) 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-3xl flex-col gap-3">
        {isLoading ? (
          <div className="mx-auto mt-16 rounded-2xl border border-border bg-surface-elevated/90 px-6 py-8 text-center shadow-sm">
            <p className="text-sm font-semibold text-ink">Loading messages…</p>
          </div>
        ) : error ? (
          <div className="mx-auto mt-16 max-w-sm rounded-2xl border border-red-200 bg-red-50/90 px-6 py-8 text-center shadow-sm">
            <p className="text-sm font-semibold text-red-700">Could not load chat</p>
            <p className="mt-1.5 text-sm leading-relaxed text-red-600/80">{error}</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="mx-auto mt-16 max-w-sm rounded-2xl border border-border bg-surface-elevated/90 px-6 py-8 text-center shadow-sm backdrop-blur-sm">
            <p className="text-sm font-semibold text-ink">No messages yet</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Say hello — your message will appear here in the thread.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={String(msg._id)}
              message={msg}
              isOwn={msg.username === currentUsername}
            />
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </section>
  )
}
