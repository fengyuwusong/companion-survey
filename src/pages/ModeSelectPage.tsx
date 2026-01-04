import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useConnectionStore } from '@/store'

export default function ModeSelectPage() {
  const navigate = useNavigate()
  const setMode = useConnectionStore((s) => s.setMode)

  const handleLocalMode = () => {
    setMode('local')
    navigate('/local')
  }

  const handleLANMode = () => {
    setMode('lan')
    navigate('/lan')
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: 'linear-gradient(to bottom, var(--bg-gradient-from), var(--bg-gradient-to))' }}
    >
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        {/* 返回按钮 */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-8 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回首页
        </motion.button>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            选择测评模式
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            选择你们方便的答题方式
          </p>
        </motion.div>

        {/* 模式选项 */}
        <div className="space-y-4">
          {/* 本地同屏模式 */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            onClick={handleLocalMode}
            className="w-full text-left rounded-2xl border-2 p-6 transition-all group"
            style={{
              backgroundColor: 'var(--card-bg)',
              borderColor: 'var(--border-default)',
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-colors"
                style={{ backgroundColor: 'var(--bg-secondary)' }}
              >
                📱
              </div>
              <div className="flex-1">
                <h2
                  className="text-xl font-semibold mb-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  本地同屏模式
                </h2>
                <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>
                  两人共用一台设备，轮流答题。无需网络连接，适合面对面场景。
                </p>
                <div className="flex flex-wrap gap-2">
                  <span
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ backgroundColor: 'var(--accent-secondary)', color: 'var(--btn-primary-text)' }}
                  >
                    推荐
                  </span>
                  <span
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                  >
                    无需联网
                  </span>
                  <span
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                  >
                    简单快捷
                  </span>
                </div>
              </div>
              <svg
                className="w-6 h-6 transition-all"
                style={{ color: 'var(--text-muted)' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.button>

          {/* 面对面 P2P 模式 */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            onClick={handleLANMode}
            className="w-full text-left rounded-2xl border-2 p-6 transition-all group"
            style={{
              backgroundColor: 'var(--card-bg)',
              borderColor: 'var(--border-default)',
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-colors"
                style={{ backgroundColor: 'var(--bg-secondary)' }}
              >
                📡
              </div>
              <div className="flex-1">
                <h2
                  className="text-xl font-semibold mb-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  面对面 P2P 模式
                </h2>
                <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>
                  两人各用自己的设备，通过扫描二维码或交换连接码建立直连，数据不经过服务器。
                </p>
                <div className="flex flex-wrap gap-2">
                  <span
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--btn-primary-text)' }}
                  >
                    无需服务器
                  </span>
                  <span
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                  >
                    各自设备
                  </span>
                  <span
                    className="px-2 py-1 text-xs rounded-full"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                  >
                    数据安全
                  </span>
                </div>
              </div>
              <svg
                className="w-6 h-6 transition-all"
                style={{ color: 'var(--text-muted)' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.button>
        </div>

        {/* 说明 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-center text-sm mt-8"
          style={{ color: 'var(--text-muted)' }}
        >
          两种模式最终都会展示相同的对比分析结果
        </motion.p>
      </div>
    </div>
  )
}
