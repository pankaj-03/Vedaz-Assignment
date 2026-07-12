import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ChatWindow from '../components/ChatWindow'
import ChatInput from '../components/ChatInput'
import { fetchMessages, sendMessage } from '../api'
import { useSocket } from '../hooks/useSocket'
import { useUsername } from '../hooks/useUsername'
import { appendUniqueMessage, mergeMessages } from '../lib/chat'
import type { Message } from '../types/message'

export default function ChatPage() {
  const navigate = useNavigate()
  const { username, logout } = useUsername()
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoadingHistory, setIsLoadingHistory] = useState(true)
  const [historyError, setHistoryError] = useState<string | null>(null)

  const loadHistory = useCallback(async () => {
    const history = await fetchMessages()
    setMessages((prev) => mergeMessages(prev, history))
    return history
  }, [])

  useEffect(() => {
    let cancelled = false

    const bootstrap = async () => {
      setIsLoadingHistory(true)
      setHistoryError(null)

      try {
        const history = await fetchMessages()
        if (cancelled) return
        setMessages(history)
      } catch (error) {
        if (cancelled) return
        const message =
          error instanceof Error ? error.message : 'Failed to load messages'
        setHistoryError(message)
      } finally {
        if (!cancelled) {
          setIsLoadingHistory(false)
        }
      }
    }

    void bootstrap()

    return () => {
      cancelled = true
    }
  }, [])

  const handleNewMessage = useCallback((message: Message) => {
    setMessages((prev) => appendUniqueMessage(prev, message))
  }, [])

  const handleReconnect = useCallback(() => {
    void loadHistory().catch(() => {
      // Keep existing messages if sync fails
    })
  }, [loadHistory])

  const { isConnected, isReconnecting } = useSocket({
    enabled: true,
    onNewMessage: handleNewMessage,
    onReconnect: handleReconnect,
  })

  const connectionStatus = isReconnecting
    ? 'reconnecting'
    : isConnected
      ? 'connected'
      : 'disconnected'

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const handleSend = async (text: string) => {
    if (!username) return
    const saved = await sendMessage({ username, message: text })
    setMessages((prev) => appendUniqueMessage(prev, saved))
  }

  if (!username) {
    return null
  }

  return (
    <div className="relative flex h-full min-h-dvh items-stretch justify-center p-0 sm:p-4 md:p-6">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(15,118,110,0.16), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 90%, rgba(13,148,136,0.12), transparent 50%), linear-gradient(160deg, #e8f0ec 0%, #dfeae4 45%, #eef4f1 100%)',
        }}
        aria-hidden
      />

      <main className="flex h-dvh w-full max-w-4xl flex-col overflow-hidden bg-surface shadow-none sm:h-[min(860px,calc(100dvh-3rem))] sm:rounded-3xl sm:border sm:border-border sm:shadow-[0_24px_60px_rgba(12,31,26,0.12)]">
        <Header
          title="general"
          username={username}
          connectionStatus={connectionStatus}
          onLogout={handleLogout}
        />
        <ChatWindow
          messages={messages}
          currentUsername={username}
          isLoading={isLoadingHistory}
          error={historyError}
        />
        <ChatInput onSend={handleSend} disabled={isLoadingHistory} />
      </main>
    </div>
  )
}
