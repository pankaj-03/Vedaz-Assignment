import { Hash, LogOut, Wifi, WifiOff, LoaderCircle } from 'lucide-react'
import { cn } from '../lib/utils'

type ConnectionStatus = 'connected' | 'reconnecting' | 'disconnected'

interface HeaderProps {
  title: string
  username: string
  connectionStatus?: ConnectionStatus
  onLogout: () => void
}

const statusConfig: Record<
  ConnectionStatus,
  { label: string; className: string; Icon: typeof Wifi }
> = {
  connected: {
    label: 'Connected',
    className: 'bg-accent-soft text-accent',
    Icon: Wifi,
  },
  reconnecting: {
    label: 'Reconnecting…',
    className: 'bg-amber-50 text-amber-700',
    Icon: LoaderCircle,
  },
  disconnected: {
    label: 'Offline',
    className: 'bg-red-50 text-red-600',
    Icon: WifiOff,
  },
}

export default function Header({
  title,
  username,
  connectionStatus = 'disconnected',
  onLogout,
}: HeaderProps) {
  const status = statusConfig[connectionStatus]
  const StatusIcon = status.Icon

  return (
    <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface-elevated/90 px-4 py-3 backdrop-blur-md sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
          <Hash className="h-5 w-5" strokeWidth={2.25} aria-hidden />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-ink sm:text-lg">
            {title}
          </h1>
          <p className="truncate text-xs text-ink-muted sm:text-sm">
            Signed in as <span className="font-medium text-ink">{username}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div
          className={cn(
            'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium',
            status.className,
          )}
        >
          <StatusIcon
            className={cn(
              'h-3.5 w-3.5',
              connectionStatus === 'reconnecting' && 'animate-spin',
              connectionStatus === 'connected' && 'animate-pulse',
            )}
            strokeWidth={2.25}
            aria-hidden
          />
          <span className="hidden sm:inline">{status.label}</span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="flex h-10 items-center gap-1.5 rounded-xl border border-border px-3 text-sm font-medium text-ink-muted transition hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <LogOut className="h-4 w-4" strokeWidth={2} aria-hidden />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}
