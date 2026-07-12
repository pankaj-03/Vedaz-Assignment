import apiClient from './client'
import type { Message } from '../types/message'

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface SendMessagePayload {
  username: string
  message: string
}

export async function fetchMessages(): Promise<Message[]> {
  const { data } = await apiClient.get<ApiResponse<Message[]>>('/messages')
  return data.data
}

export async function sendMessage(
  payload: SendMessagePayload,
): Promise<Message> {
  const { data } = await apiClient.post<ApiResponse<Message>>(
    '/messages',
    payload,
  )
  return data.data
}
