import { useCallback, useEffect, useRef, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import type { Message } from '../types/message'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

/** Matches backend: io.emit('new_message', message) */
const NEW_MESSAGE_EVENT = 'new_message'

/** Shared across Strict Mode remounts — created once per page load */
let sharedSocket: Socket | null = null
let subscriberCount = 0
let releaseTimer: ReturnType<typeof setTimeout> | null = null

function getSharedSocket(): Socket {
  if (releaseTimer) {
    clearTimeout(releaseTimer)
    releaseTimer = null
  }

  if (!sharedSocket) {
    sharedSocket = io(SOCKET_URL, {
      autoConnect: true,
      withCredentials: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 10000,
    })
  } else if (!sharedSocket.connected) {
    sharedSocket.connect()
  }

  return sharedSocket
}

function releaseSharedSocket() {
  subscriberCount = Math.max(0, subscriberCount - 1)

  if (subscriberCount > 0 || !sharedSocket) return

  // Defer teardown so React Strict Mode remount can reclaim the same socket
  releaseTimer = setTimeout(() => {
    releaseTimer = null
    if (subscriberCount === 0 && sharedSocket) {
      sharedSocket.removeAllListeners()
      sharedSocket.io.removeAllListeners()
      sharedSocket.disconnect()
      sharedSocket = null
    }
  }, 0)
}

export interface UseSocketOptions {
  onNewMessage?: (message: Message) => void
  /** Fired after Socket.io successfully reconnects */
  onReconnect?: () => void
  enabled?: boolean
}

export interface UseSocketResult {
  socket: Socket | null
  isConnected: boolean
  isReconnecting: boolean
  connect: () => Socket
  disconnect: () => void
}

export function useSocket({
  onNewMessage,
  onReconnect,
  enabled = true,
}: UseSocketOptions = {}): UseSocketResult {
  const onNewMessageRef = useRef(onNewMessage)
  const onReconnectRef = useRef(onReconnect)
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isReconnecting, setIsReconnecting] = useState(false)

  useEffect(() => {
    onNewMessageRef.current = onNewMessage
  }, [onNewMessage])

  useEffect(() => {
    onReconnectRef.current = onReconnect
  }, [onReconnect])

  const connect = useCallback(() => {
    const instance = getSharedSocket()
    setSocket(instance)
    setIsConnected(instance.connected)
    return instance
  }, [])

  const disconnect = useCallback(() => {
    releaseSharedSocket()
    setSocket(sharedSocket)
    if (!sharedSocket) {
      setIsConnected(false)
      setIsReconnecting(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      return
    }

    subscriberCount += 1
    const instance = getSharedSocket()
    setSocket(instance)

    const handleConnect = () => {
      setIsConnected(true)
      setIsReconnecting(false)
    }

    const handleDisconnect = () => {
      setIsConnected(false)
    }

    const handleReconnectAttempt = () => {
      setIsReconnecting(true)
      setIsConnected(false)
    }

    const handleReconnect = () => {
      setIsConnected(true)
      setIsReconnecting(false)
      onReconnectRef.current?.()
    }

    const handleReconnectFailed = () => {
      setIsReconnecting(false)
      setIsConnected(false)
    }

    const handleNewMessage = (message: Message) => {
      onNewMessageRef.current?.(message)
    }

    instance.on('connect', handleConnect)
    instance.on('disconnect', handleDisconnect)
    instance.on(NEW_MESSAGE_EVENT, handleNewMessage)

    instance.io.on('reconnect_attempt', handleReconnectAttempt)
    instance.io.on('reconnect', handleReconnect)
    instance.io.on('reconnect_failed', handleReconnectFailed)

    if (instance.connected) {
      setIsConnected(true)
      setIsReconnecting(false)
    }

    return () => {
      instance.off('connect', handleConnect)
      instance.off('disconnect', handleDisconnect)
      instance.off(NEW_MESSAGE_EVENT, handleNewMessage)
      instance.io.off('reconnect_attempt', handleReconnectAttempt)
      instance.io.off('reconnect', handleReconnect)
      instance.io.off('reconnect_failed', handleReconnectFailed)
      releaseSharedSocket()
    }
  }, [enabled])

  return {
    socket,
    isConnected,
    isReconnecting,
    connect,
    disconnect,
  }
}

export default useSocket
