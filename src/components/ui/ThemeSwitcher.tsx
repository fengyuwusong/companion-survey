import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import { useThemeStore } from '@/store'
import { themeList, getTheme } from '@/data/themes'
import type { ThemeId } from '@/types/theme'

export function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false)
  const { currentTheme, setTheme } = useThemeStore()
  const current = getTheme(currentTheme)

  const handleSelectTheme = (themeId: ThemeId) => {
    setTheme(themeId)
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-20 right-4 z-50">
      {/* 主题切换按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          'w-12 h-12 rounded-full shadow-lg flex items-center justify-center',
          'bg-theme-card-bg border-2 border-theme-card-border',
          'hover:shadow-xl transition-shadow'
        )}
        style={{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--border-default)',
        }}
        aria-label="切换主题"
      >
        <svg
          className="w-5 h-5"
          style={{ color: 'var(--text-primary)' }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      </motion.button>

      {/* 主题选择面板 */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* 背景遮罩 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* 面板 */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={clsx(
                'absolute bottom-16 right-0 z-50',
                'w-72 rounded-2xl shadow-xl overflow-hidden'
              )}
              style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-default)',
              }}
            >
              {/* 标题 */}
              <div
                className="px-4 py-3 border-b"
                style={{ borderColor: 'var(--border-default)' }}
              >
                <h3
                  className="font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  选择主题
                </h3>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  当前: {current.name}
                </p>
              </div>

              {/* 主题列表 */}
              <div className="p-2 space-y-1 max-h-80 overflow-y-auto">
                {themeList.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleSelectTheme(theme.id)}
                    className={clsx(
                      'w-full px-3 py-3 rounded-xl flex items-center gap-3',
                      'transition-all duration-200',
                      currentTheme === theme.id
                        ? 'ring-2'
                        : 'hover:bg-black/5'
                    )}
                    style={{
                      backgroundColor:
                        currentTheme === theme.id
                          ? theme.colors.bgSecondary
                          : 'transparent',
                      outlineColor:
                        currentTheme === theme.id
                          ? theme.colors.accentPrimary
                          : undefined,
                      outlineWidth: currentTheme === theme.id ? '2px' : undefined,
                      outlineStyle: currentTheme === theme.id ? 'solid' : undefined,
                    }}
                  >
                    {/* 颜色预览 */}
                    <div className="flex -space-x-1">
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: theme.colors.bgPrimary }}
                      />
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: theme.colors.accentPrimary }}
                      />
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: theme.colors.blockDark }}
                      />
                    </div>

                    {/* 主题信息 */}
                    <div className="flex-1 text-left">
                      <div
                        className="font-medium text-sm"
                        style={{ color: theme.colors.textPrimary }}
                      >
                        {theme.name}
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: theme.colors.textMuted }}
                      >
                        {theme.description}
                      </div>
                    </div>

                    {/* 选中标记 */}
                    {currentTheme === theme.id && (
                      <svg
                        className="w-5 h-5"
                        style={{ color: theme.colors.accentPrimary }}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
