import { useState, type FormEvent } from 'react'
import { SendHorizontal } from 'lucide-react'
import { cn } from '../lib/utils'

interface ChatInputProps {
  onSend: (message: string) => void | Promise<void>
  disabled?: boolean
}

export default function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [value, setValue] = useState('')
  const [isSending, setIsSending] = useState(false)

  const trimmed = value.trim()
  const canSend = trimmed.length > 0 && !disabled && !isSending

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return

    setIsSending(true)
    try {
      await onSend(trimmed)
      setValue('')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <footer className="shrink-0 border-t border-border bg-surface-elevated/95 px-3 py-3 backdrop-blur-md sm:px-5 sm:py-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border border-border bg-surface p-2 shadow-sm sm:gap-3 sm:p-2.5"
      >
        <label htmlFor="chat-message" className="sr-only">
          Type a message
        </label>
        <textarea
          id="chat-message"
          rows={1}
          value={value}
          disabled={disabled || isSending}
          placeholder={disabled ? 'Connecting…' : 'Type a message…'}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              void handleSubmit(event)
            }
          }}
          className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:outline-none disabled:opacity-60 sm:text-[15px]"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40',
            canSend
              ? 'bg-accent text-white shadow-sm hover:bg-accent-hover active:scale-95'
              : 'cursor-not-allowed bg-border text-ink-muted',
          )}
        >
          <SendHorizontal className="h-5 w-5" strokeWidth={2.25} />
        </button>
      </form>
    </footer>
  )
}
