// 主题类型定义

export type ThemeId = 'minimal' | 'romantic' | 'nature' | 'ocean' | 'sunset'

export interface ThemeColors {
  // 背景色
  bgPrimary: string
  bgSecondary: string
  bgGradientFrom: string
  bgGradientTo: string

  // 卡片
  cardBg: string
  cardBorder: string
  cardShadow: string

  // 文字
  textPrimary: string
  textSecondary: string
  textMuted: string

  // 按钮
  btnPrimary: string
  btnPrimaryHover: string
  btnPrimaryText: string
  btnSecondary: string
  btnSecondaryHover: string
  btnSecondaryText: string

  // 交互元素
  accentPrimary: string
  accentSecondary: string
  borderDefault: string
  borderActive: string

  // 进度条
  progressBg: string
  progressFill: string

  // 特殊区块（如评分标准深色块）
  blockDark: string
  blockDarkText: string
}

export interface Theme {
  id: ThemeId
  name: string
  description: string
  colors: ThemeColors
}

export interface ThemeState {
  currentTheme: ThemeId
  setTheme: (theme: ThemeId) => void
}
