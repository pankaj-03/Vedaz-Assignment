import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { useUsername } from '../hooks/useUsername'
import { USERNAME_MIN_LENGTH } from '../lib/username'

export default function LoginPage() {
  const navigate = useNavigate()
  const { username, login } = useUsername()
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (username) {
    return <Navigate to="/chat" replace />
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const result = login(value)

    if (!result.success) {
      setError(result.error)
      return
    }

    setError(null)
    navigate('/chat', { replace: true })
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center px-4 py-10">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(15,118,110,0.16), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 90%, rgba(13,148,136,0.12), transparent 50%), linear-gradient(160deg, #e8f0ec 0%, #dfeae4 45%, #eef4f1 100%)',
        }}
        aria-hidden
      />

      <div className="w-full max-w-md rounded-3xl border border-border bg-surface-elevated p-6 shadow-[0_24px_60px_rgba(12,31,26,0.12)] sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-sm">
            <MessageCircle className="h-7 w-7" strokeWidth={2.25} aria-hidden />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Vedaz Chat
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Choose a username to join the room. No password needed.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              autoFocus
              value={value}
              onChange={(event) => {
                setValue(event.target.value)
                if (error) setError(null)
              }}
              placeholder={`At least ${USERNAME_MIN_LENGTH} characters`}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'username-error' : undefined}
            />
            {error && (
              <p id="username-error" className="mt-2 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 active:scale-[0.99]"
          >
            Continue to chat
          </button>
        </form>
      </div>
    </div>
  )
}
