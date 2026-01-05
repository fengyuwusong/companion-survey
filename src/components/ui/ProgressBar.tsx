import { clsx } from 'clsx'

interface ProgressBarProps {
  value: number
  max?: number
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ProgressBar({
  value,
  max = 100,
  showLabel = false,
  size = 'md',
  className,
}: ProgressBarProps) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={clsx('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {value} / {max}
          </span>
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {Math.round(percent)}%
          </span>
        </div>
      )}
      <div
        className={clsx('w-full rounded-full overflow-hidden', {
          'h-1': size === 'sm',
          'h-2': size === 'md',
          'h-3': size === 'lg',
        })}
        style={{ backgroundColor: 'var(--progress-bg)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-300 ease-out"
          style={{
            width: `${percent}%`,
            backgroundColor: 'var(--progress-fill)',
          }}
        />
      </div>
    </div>
  )
}

interface StepProgressProps {
  current: number
  total: number
  className?: string
}

export function StepProgress({ current, total, className }: StepProgressProps) {
  return (
    <div className={clsx('flex items-center gap-1', className)}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={clsx('h-1.5 rounded-full transition-all duration-300', {
            'flex-1': i !== current,
            'flex-[2]': i === current,
          })}
          style={{
            backgroundColor:
              i < current
                ? 'var(--progress-fill)'
                : i === current
                  ? 'var(--accent-secondary)'
                  : 'var(--progress-bg)',
          }}
        />
      ))}
    </div>
  )
}
