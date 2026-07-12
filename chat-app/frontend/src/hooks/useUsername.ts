import { useCallback, useState } from 'react'
import {
  clearUsername,
  getStoredUsername,
  saveUsername,
  validateUsername,
} from '../lib/username'

export function useUsername() {
  const [username, setUsernameState] = useState<string | null>(() =>
    getStoredUsername(),
  )

  const login = useCallback((value: string) => {
    const error = validateUsername(value)
    if (error) {
      return { success: false as const, error }
    }

    const trimmed = value.trim()
    saveUsername(trimmed)
    setUsernameState(trimmed)
    return { success: true as const, username: trimmed }
  }, [])

  const logout = useCallback(() => {
    clearUsername()
    setUsernameState(null)
  }, [])

  return {
    username,
    isAuthenticated: Boolean(username),
    login,
    logout,
  }
}
