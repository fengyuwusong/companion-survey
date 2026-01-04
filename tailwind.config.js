/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 主题变量 - 通过 CSS 变量动态切换
        theme: {
          'bg-primary': 'var(--bg-primary)',
          'bg-secondary': 'var(--bg-secondary)',
          'card-bg': 'var(--card-bg)',
          'card-border': 'var(--card-border)',
          'text-primary': 'var(--text-primary)',
          'text-secondary': 'var(--text-secondary)',
          'text-muted': 'var(--text-muted)',
          'btn-primary': 'var(--btn-primary)',
          'btn-primary-hover': 'var(--btn-primary-hover)',
          'btn-primary-text': 'var(--btn-primary-text)',
          'btn-secondary': 'var(--btn-secondary)',
          'btn-secondary-hover': 'var(--btn-secondary-hover)',
          'btn-secondary-text': 'var(--btn-secondary-text)',
          'accent-primary': 'var(--accent-primary)',
          'accent-secondary': 'var(--accent-secondary)',
          'border-default': 'var(--border-default)',
          'border-active': 'var(--border-active)',
          'progress-bg': 'var(--progress-bg)',
          'progress-fill': 'var(--progress-fill)',
          'block-dark': 'var(--block-dark)',
          'block-dark-text': 'var(--block-dark-text)',
        },
        // 保留原有颜色用于兼容
        primary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"Noto Sans SC"',
          'sans-serif',
        ],
      },
      boxShadow: {
        'theme': '0 4px 6px -1px var(--card-shadow), 0 2px 4px -2px var(--card-shadow)',
      },
      backgroundImage: {
        'theme-gradient': 'linear-gradient(to bottom, var(--bg-gradient-from), var(--bg-gradient-to))',
      },
    },
  },
  plugins: [],
}
