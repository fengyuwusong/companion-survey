import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import type { Question, Score } from '@/types'
import { scoreLabels } from '@/data/questions'

interface QuestionCardProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  selectedScore: Score | undefined
  onSelectScore: (score: Score) => void
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedScore,
  onSelectScore,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {/* 题号 */}
      <div className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
        第 {questionNumber} 题 / 共 {totalQuestions} 题
      </div>

      {/* 题目内容 */}
      <h2
        className="text-xl md:text-2xl font-medium mb-8 leading-relaxed"
        style={{ color: 'var(--text-primary)' }}
      >
        {question.text}
      </h2>

      {/* 评分选项 */}
      <div className="space-y-3">
        {scoreLabels.map(({ score, label, description }) => (
          <button
            key={score}
            onClick={() => onSelectScore(score)}
            className={clsx(
              'w-full text-left p-4 rounded-xl border-2 transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-2'
            )}
            style={{
              backgroundColor: selectedScore === score ? 'var(--bg-secondary)' : 'var(--card-bg)',
              borderColor: selectedScore === score ? 'var(--border-active)' : 'var(--border-default)',
            }}
          >
            <div className="flex items-center gap-4">
              {/* 分数圆圈 */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-semibold transition-colors"
                style={{
                  backgroundColor: selectedScore === score ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                  color: selectedScore === score ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {score}
              </div>
              {/* 文字说明 */}
              <div>
                <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                  {label}
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
