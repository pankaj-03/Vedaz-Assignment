import type { Message } from '../types/message'

function messageId(message: Message): string {
  return String(message._id)
}

/** Append a message only if its id is not already in the list. */
export function appendUniqueMessage(
  messages: Message[],
  incoming: Message,
): Message[] {
  const id = messageId(incoming)
  if (messages.some((m) => messageId(m) === id)) {
    return messages
  }
  return [...messages, incoming]
}

/** Merge two lists by id and sort by createdAt ascending. */
export function mergeMessages(
  existing: Message[],
  incoming: Message[],
): Message[] {
  const map = new Map<string, Message>()

  for (const message of existing) {
    map.set(messageId(message), message)
  }
  for (const message of incoming) {
    map.set(messageId(message), message)
  }

  return Array.from(map.values()).sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  )
}
