const USERNAME_STORAGE_KEY = 'vedaz_username'

export const USERNAME_MIN_LENGTH = 3

export function getStoredUsername(): string | null {
  const value = localStorage.getItem(USERNAME_STORAGE_KEY)
  const trimmed = value?.trim() ?? ''
  return trimmed.length > 0 ? trimmed : null
}

export function saveUsername(username: string): void {
  localStorage.setItem(USERNAME_STORAGE_KEY, username.trim())
}

export function clearUsername(): void {
  localStorage.removeItem(USERNAME_STORAGE_KEY)
}

export function validateUsername(username: string): string | null {
  const trimmed = username.trim()

  if (!trimmed) {
    return 'Username is required'
  }

  if (trimmed.length < USERNAME_MIN_LENGTH) {
    return `Username must be at least ${USERNAME_MIN_LENGTH} characters`
  }

  return null
}
