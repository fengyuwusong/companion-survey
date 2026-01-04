import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ThemeId } from '@/types/theme'

interface ThemeState {
  currentTheme: ThemeId
  setTheme: (theme: ThemeId) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      currentTheme: 'minimal',
      setTheme: (theme) => set({ currentTheme: theme }),
    }),
    {
      name: 'companion-survey-theme',
    }
  )
)
