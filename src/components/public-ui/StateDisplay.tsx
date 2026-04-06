import { cn } from '@/lib/utils'

interface StateDisplayProps {
  className?: string
}

interface ErrorStateProps extends StateDisplayProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'Terjadi kesalahan saat memuat data.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn('fd-state-display', className)}>
      <div className="fd-state-display__icon">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16" cy="22" r="1.25" fill="currentColor" />
        </svg>
      </div>
      <p className="fd-state-display__title">Gagal Memuat</p>
      <p className="fd-state-display__message">{message}</p>
      {onRetry && (
        <button className="fd-state-display__retry" onClick={onRetry}>
          Coba Lagi
        </button>
      )}
    </div>
  )
}

interface EmptyStateProps extends StateDisplayProps {
  title?: string
  message?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
}

export function EmptyState({
  title = 'Belum Ada Data',
  message = 'Belum ada konten tersedia saat ini.',
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('fd-state-display', className)}>
      <div className="fd-state-display__icon">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="8" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 13h24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 19h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 22.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <p className="fd-state-display__title">{title}</p>
      <p className="fd-state-display__message">{message}</p>
      {action && (
        action.href
          ? <a href={action.href} className="fd-state-display__action">{action.label}</a>
          : <button className="fd-state-display__action" onClick={action.onClick}>{action.label}</button>
      )}
    </div>
  )
}