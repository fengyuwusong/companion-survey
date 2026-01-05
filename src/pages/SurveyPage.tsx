import { useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui'
import { QuestionCard, MiniProgress } from '@/components/survey'
import { useSurveyStore, useResultsStore, useConnectionStore } from '@/store'
import { questions } from '@/data/questions'
import { calculateResults, isAllAnswered } from '@/services/survey/ScoreCalculator'
import { createP2PMessage, type P2PMessage } from '@/services/webrtc/PeerConnection'
import type { Score, SurveyResults } from '@/types'

export default function SurveyPage() {
  const navigate = useNavigate()
  const {
    participant,
    currentIndex,
    answers,
    setAnswer,
    nextQuestion,
    prevQuestion,
  } = useSurveyStore()

  const { setResultsA, setResultsB, resultsA, resultsB } = useResultsStore()
  const { mode, peerConnection } = useConnectionStore()

  // 如果没有选择参与者身份，重定向
  useEffect(() => {
    if (!participant) {
      navigate('/mode')
    }
  }, [participant, navigate])

  // 处理 P2P 消息
  const handleP2PMessage = useCallback((data: unknown) => {
    const msg = data as P2PMessage
    console.log('SurveyPage 收到 P2P 消息:', msg)

    if (msg.type === 'SURVEY_COMPLETE') {
      const payload = msg.payload as { participant: 'A' | 'B'; results: SurveyResults }
      if (payload.participant === 'A') {
        setResultsA(payload.results)
      } else {
        setResultsB(payload.results)
      }
    }
  }, [setResultsA, setResultsB])

  // 监听 P2P 消息
  useEffect(() => {
    if (mode === 'lan' && peerConnection) {
      // 更新消息处理器
      const originalOnMessage = peerConnection['callbacks']?.onMessage
      peerConnection['callbacks'] = {
        ...peerConnection['callbacks'],
        onMessage: (data: unknown) => {
          originalOnMessage?.(data)
          handleP2PMessage(data)
        }
      }
    }
  }, [mode, peerConnection, handleP2PMessage])

  // 当双方都完成时自动跳转结果页
  useEffect(() => {
    if (resultsA && resultsB) {
      navigate('/results')
    }
  }, [resultsA, resultsB, navigate])

  const currentQuestion = questions[currentIndex]
  const currentAnswer = answers[currentQuestion?.id] as Score | undefined
  const isLastQuestion = currentIndex === questions.length - 1
  const canGoNext = currentAnswer !== undefined

  const handleSelectScore = (score: Score) => {
    setAnswer(currentQuestion.id, score)
  }

  const handleNext = () => {
    if (isLastQuestion) {
      handleComplete()
    } else {
      nextQuestion()
    }
  }

  const handleComplete = () => {
    if (!isAllAnswered(answers)) {
      // 找到第一个未回答的题目
      const firstUnanswered = questions.findIndex((q) => !answers[q.id])
      if (firstUnanswered !== -1) {
        useSurveyStore.getState().goToQuestion(firstUnanswered)
        return
      }
    }

    // 计算结果
    const results = calculateResults(answers)

    if (participant === 'A') {
      setResultsA(results)
    } else {
      setResultsB(results)
    }

    // P2P 模式：发送结果给对方
    if (mode === 'lan' && peerConnection) {
      console.log('发送答题结果给对方:', participant)
      peerConnection.sendMessage(createP2PMessage('SURVEY_COMPLETE', {
        participant,
        results
      }))
      // 跳转到等待页面
      navigate('/waiting')
    } else if (mode === 'local') {
      // 本地模式
      if (participant === 'A') {
        navigate('/local')
      } else {
        navigate('/results')
      }
    } else {
      // 其他情况直接跳转结果
      navigate('/results')
    }
  }

  if (!currentQuestion) {
    return null
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: 'linear-gradient(to bottom, var(--bg-gradient-from), var(--bg-gradient-to))' }}
    >
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* 顶部进度条 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {participant} 正在答题
            </span>
            <button
              onClick={() => navigate(mode === 'local' ? '/local' : '/mode')}
              className="text-sm transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              退出
            </button>
          </div>
          <MiniProgress
            currentIndex={currentIndex}
            total={questions.length}
          />
        </div>

        {/* 题目区域 */}
        <div className="mb-8">
          <AnimatePresence mode="wait">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              selectedScore={currentAnswer}
              onSelectScore={handleSelectScore}
            />
          </AnimatePresence>
        </div>

        {/* 导航按钮 */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={prevQuestion}
            disabled={currentIndex === 0}
            className="flex-1"
          >
            上一题
          </Button>
          <Button
            size="lg"
            onClick={handleNext}
            disabled={!canGoNext}
            className="flex-1"
          >
            {isLastQuestion ? '完成答题' : '下一题'}
          </Button>
        </div>

        {/* 快捷键提示 */}
        <p
          className="text-center text-xs mt-6"
          style={{ color: 'var(--text-muted)' }}
        >
          提示：按数字键 1-4 可快速选择评分
        </p>
      </div>
    </div>
  )
}
