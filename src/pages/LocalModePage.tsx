import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'
import { useSurveyStore, useResultsStore } from '@/store'

export default function LocalModePage() {
  const navigate = useNavigate()
  const { setParticipant, reset, fullReset } = useSurveyStore()
  const resultsReset = useResultsStore((s) => s.reset)
  const resultsA = useResultsStore((s) => s.resultsA)

  const handleStartA = () => {
    fullReset()
    resultsReset()
    setParticipant('A')
    navigate('/survey')
  }

  const handleStartB = () => {
    reset()
    setParticipant('B')
    navigate('/survey')
  }

  const handleRestart = () => {
    fullReset()
    resultsReset()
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
          onClick={() => navigate('/mode')}
          className="flex items-center gap-2 mb-8 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回选择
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
            本地同屏模式
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            两人轮流使用同一设备答题
          </p>
        </motion.div>

        {/* 流程说明 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl p-6 mb-8"
          style={{
            backgroundColor: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
          }}
        >
          <h2
            className="font-semibold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            答题流程
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-medium shrink-0"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                }}
              >
                1
              </div>
              <div>
                <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                  第一位（A）先答题
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  完成全部25题后，设备交给对方
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-medium shrink-0"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                }}
              >
                2
              </div>
              <div>
                <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                  第二位（B）答题
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  接过设备后独立完成答题
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-medium shrink-0"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                }}
              >
                3
              </div>
              <div>
                <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                  查看对比结果
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  系统自动分析并展示双方答案差异
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 开始按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          {!resultsA ? (
            // A 还没有完成
            <Button size="lg" fullWidth onClick={handleStartA}>
              A 开始答题
            </Button>
          ) : (
            // A 已完成，等待 B
            <>
              <div
                className="rounded-xl p-4 text-center"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--card-border)',
                }}
              >
                <div
                  className="font-medium mb-1"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  ✓ A 已完成答题
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  请将设备交给 B，让 B 独立完成答题
                </p>
              </div>
              <Button size="lg" fullWidth onClick={handleStartB}>
                B 开始答题
              </Button>
              <Button
                size="lg"
                fullWidth
                variant="outline"
                onClick={handleRestart}
              >
                重新开始（两人都重来）
              </Button>
            </>
          )}
        </motion.div>

        {/* 隐私提示 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-sm mt-8"
          style={{ color: 'var(--text-muted)' }}
        >
          请确保在对方答题时不要偷看答案
        </motion.p>
      </div>
    </div>
  )
}
