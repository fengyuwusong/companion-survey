import type { HTMLAttributes, ReactNode } from 'react'
import { clsx } from 'clsx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'default' | 'bordered' | 'elevated'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({
  children,
  className,
  variant = 'default',
  padding = 'md',
  style,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-2xl',
        // 内边距
        {
          'p-0': padding === 'none',
          'p-4': padding === 'sm',
          'p-6': padding === 'md',
          'p-8': padding === 'lg',
        },
        className
      )}
      style={{
        backgroundColor: 'var(--card-bg)',
        border:
          variant === 'bordered'
            ? '2px solid var(--border-active)'
            : '1px solid var(--card-border)',
        boxShadow:
          variant === 'elevated'
            ? '0 10px 15px -3px var(--card-shadow), 0 4px 6px -4px var(--card-shadow)'
            : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function CardHeader({ children, className, ...props }: CardHeaderProps) {
  return (
    <div className={clsx('mb-4', className)} {...props}>
      {children}
    </div>
  )
}

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'h4'
}

export function CardTitle({
  children,
  className,
  as: Component = 'h3',
  style,
  ...props
}: CardTitleProps) {
  return (
    <Component
      className={clsx('text-xl font-semibold', className)}
      style={{ color: 'var(--text-primary)', ...style }}
      {...props}
    >
      {children}
    </Component>
  )
}

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode
}

export function CardDescription({
  children,
  className,
  style,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      className={clsx('text-sm mt-1', className)}
      style={{ color: 'var(--text-muted)', ...style }}
      {...props}
    >
      {children}
    </p>
  )
}

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function CardContent({ children, className, ...props }: CardContentProps) {
  return (
    <div className={clsx(className)} {...props}>
      {children}
    </div>
  )
}

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function CardFooter({ children, className, style, ...props }: CardFooterProps) {
  return (
    <div
      className={clsx('mt-4 pt-4', className)}
      style={{ borderTop: '1px solid var(--border-default)', ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
