import { cn } from '../lib/utils'
import type { Message } from '../types/message'

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
}

function formatTime(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <article
      className={cn(
        'flex w-full animate-[fadeSlideIn_0.35s_ease-out]',
        isOwn ? 'justify-end' : 'justify-start',
      )}
    >
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-sm sm:max-w-[70%]',
          isOwn
            ? 'rounded-br-md bg-bubble-own text-white'
            : 'rounded-bl-md border border-border bg-bubble-other text-ink',
        )}
      >
        {!isOwn && (
          <p className="mb-1 text-xs font-semibold tracking-tight text-accent">
            {message.username}
          </p>
        )}
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed sm:text-[15px]">
          {message.message}
        </p>
        <time
          dateTime={message.createdAt}
          className={cn(
            'mt-1 block text-right text-[10px] tabular-nums sm:text-xs',
            isOwn ? 'text-white/70' : 'text-ink-muted',
          )}
        >
          {formatTime(message.createdAt)}
        </time>
      </div>
    </article>
  )
}
