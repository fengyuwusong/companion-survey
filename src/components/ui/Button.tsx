import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { clsx } from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      disabled,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      primary: {
        backgroundColor: 'var(--btn-primary)',
        color: 'var(--btn-primary-text)',
        '--hover-bg': 'var(--btn-primary-hover)',
      },
      secondary: {
        backgroundColor: 'var(--btn-secondary)',
        color: 'var(--btn-secondary-text)',
        '--hover-bg': 'var(--btn-secondary-hover)',
      },
      outline: {
        backgroundColor: 'transparent',
        color: 'var(--text-secondary)',
        borderColor: 'var(--border-default)',
        '--hover-bg': 'var(--bg-secondary)',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: 'var(--text-secondary)',
        '--hover-bg': 'var(--bg-secondary)',
      },
    }

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={clsx(
          // 基础样式
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'hover:opacity-90',
          // 尺寸
          {
            'px-3 py-1.5 text-sm rounded-md': size === 'sm',
            'px-4 py-2 text-base rounded-lg': size === 'md',
            'px-6 py-3 text-lg rounded-xl': size === 'lg',
          },
          // 边框
          variant === 'outline' && 'border-2',
          // 全宽
          fullWidth && 'w-full',
          className
        )}
        style={{
          ...variantStyles[variant],
          ...style,
        } as React.CSSProperties}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
