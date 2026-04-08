import { useState, useEffect, useRef, useCallback } from 'react'
import { useQuizStore } from '../store/quizStore'
import Timer from '../components/Timer'
import ProgressBar from '../components/ProgressBar'
import AnswerButton from '../components/AnswerButton'
import ScoreDisplay from '../components/ScoreDisplay'

function QuizPage() {
  const { selectedQuestions, currentIndex, score, streak, difficulty, answerQuestion, skipQuestion } =
    useQuizStore()

  const timerMax = { easy: 20, medium: 15, hard: 10 }[difficulty] || 15
  const [timeLeft, setTimeLeft] = useState(timerMax)
  const [answered, setAnswered] = useState(null) // null | { chosen, correct }
  const intervalRef = useRef(null)
  const advanceRef = useRef(null)

  const question = selectedQuestions[currentIndex]

  const clearAll = useCallback(() => {
    clearInterval(intervalRef.current)
    clearTimeout(advanceRef.current)
  }, [])

  const advance = useCallback(
    (chosenIndex, tLeft) => {
      clearAll()
      if (chosenIndex === null) {
        skipQuestion()
      } else {
        answerQuestion(chosenIndex, tLeft)
      }
      setAnswered(null)
      setTimeLeft(timerMax)
    },
    [clearAll, skipQuestion, answerQuestion, timerMax]
  )

  // Reset timer on question change
  useEffect(() => {
    setTimeLeft(timerMax)
    setAnswered(null)
    clearAll()

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          setAnswered({ chosen: null, correct: question?.answer })
          advanceRef.current = setTimeout(() => advance(null, 0), 1000)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return clearAll
  }, [currentIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = (index) => {
    if (answered !== null) return
    clearAll()
    const tLeft = timeLeft
    setAnswered({ chosen: index, correct: question.answer })
    advanceRef.current = setTimeout(() => advance(index, tLeft), 1000)
  }

  if (!question) return null

  const getButtonState = (i) => {
    if (!answered) return 'default'
    if (i === answered.correct) return 'correct'
    if (i === answered.chosen && answered.chosen !== answered.correct) return 'wrong'
    return 'default'
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex flex-col items-center justify-center p-4'>
      <div className='w-full max-w-2xl'>
        {/* HUD */}
        <div className='flex items-center justify-between mb-6 bg-slate-900/70 border border-slate-700 rounded-2xl px-5 py-3'>
          <ScoreDisplay score={score} streak={streak} />
          <div className='text-center'>
            <div className='text-xs text-slate-400 uppercase tracking-wide mb-1'>{question.category}</div>
            <div
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                question.difficulty === 'easy'
                  ? 'bg-green-900/50 text-green-400'
                  : question.difficulty === 'medium'
                  ? 'bg-yellow-900/50 text-yellow-400'
                  : 'bg-red-900/50 text-red-400'
              }`}
            >
              {question.difficulty}
            </div>
          </div>
          <Timer timeLeft={timeLeft} maxTime={timerMax} />
        </div>

        {/* Progress */}
        <div className='mb-6'>
          <ProgressBar current={currentIndex + 1} total={selectedQuestions.length} />
        </div>

        {/* Question */}
        <div className='bg-slate-900/80 border border-slate-700 rounded-2xl p-6 mb-5 min-h-[100px] flex items-center'>
          <p className='text-white text-xl font-semibold leading-snug'>{question.question}</p>
        </div>

        {/* Streak indicator */}
        {streak >= 3 && (
          <div className='text-center mb-3 text-orange-400 font-bold text-sm animate-pulse'>
            🔥 {streak} streak! {streak >= 5 ? '3x' : '2x'} multiplier active!
          </div>
        )}

        {/* Answers */}
        <div className='grid gap-3'>
          {question.options.map((opt, i) => (
            <AnswerButton
              key={i}
              text={opt}
              onClick={() => handleAnswer(i)}
              disabled={answered !== null}
              state={getButtonState(i)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuizPage
