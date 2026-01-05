import { useEffect, type ReactNode } from 'react'
import { useThemeStore } from '@/store'
import { getTheme } from '@/data/themes'
import type { ThemeColors } from '@/types/theme'

interface ThemeProviderProps {
  children: ReactNode
}

function applyThemeToDocument(colors: ThemeColors) {
  const root = document.documentElement

  // 背景色
  root.style.setProperty('--bg-primary', colors.bgPrimary)
  root.style.setProperty('--bg-secondary', colors.bgSecondary)
  root.style.setProperty('--bg-gradient-from', colors.bgGradientFrom)
  root.style.setProperty('--bg-gradient-to', colors.bgGradientTo)

  // 卡片
  root.style.setProperty('--card-bg', colors.cardBg)
  root.style.setProperty('--card-border', colors.cardBorder)
  root.style.setProperty('--card-shadow', colors.cardShadow)

  // 文字
  root.style.setProperty('--text-primary', colors.textPrimary)
  root.style.setProperty('--text-secondary', colors.textSecondary)
  root.style.setProperty('--text-muted', colors.textMuted)

  // 按钮
  root.style.setProperty('--btn-primary', colors.btnPrimary)
  root.style.setProperty('--btn-primary-hover', colors.btnPrimaryHover)
  root.style.setProperty('--btn-primary-text', colors.btnPrimaryText)
  root.style.setProperty('--btn-secondary', colors.btnSecondary)
  root.style.setProperty('--btn-secondary-hover', colors.btnSecondaryHover)
  root.style.setProperty('--btn-secondary-text', colors.btnSecondaryText)

  // 交互元素
  root.style.setProperty('--accent-primary', colors.accentPrimary)
  root.style.setProperty('--accent-secondary', colors.accentSecondary)
  root.style.setProperty('--border-default', colors.borderDefault)
  root.style.setProperty('--border-active', colors.borderActive)

  // 进度条
  root.style.setProperty('--progress-bg', colors.progressBg)
  root.style.setProperty('--progress-fill', colors.progressFill)

  // 特殊区块
  root.style.setProperty('--block-dark', colors.blockDark)
  root.style.setProperty('--block-dark-text', colors.blockDarkText)
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const currentTheme = useThemeStore((state) => state.currentTheme)

  useEffect(() => {
    const theme = getTheme(currentTheme)
    applyThemeToDocument(theme.colors)
  }, [currentTheme])

  return <>{children}</>
}
