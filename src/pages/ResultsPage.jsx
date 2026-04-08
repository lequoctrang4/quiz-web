import { useQuizStore } from '../store/quizStore'
import Leaderboard from '../components/Leaderboard'

function ResultsPage() {
  const { score, answers, startTime, leaderboard, resetGame, startGame, difficulty } = useQuizStore()

  const correctCount = answers.filter((a) => a.correct).length
  const totalQuestions = answers.length
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0
  const duration = startTime ? Math.round((Date.now() - startTime) / 1000) : 0
  const bonusPoints = answers.reduce((acc, a) => acc + (a.pointsEarned - (a.correct ? 100 : 0)), 0)
  const streakBonus = Math.max(0, bonusPoints)

  const mins = Math.floor(duration / 60)
  const secs = duration % 60
  const timeStr = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`

  const gradeEmoji = accuracy >= 90 ? '🏆' : accuracy >= 70 ? '🌟' : accuracy >= 50 ? '👍' : '💪'
  const gradeText = accuracy >= 90 ? 'Outstanding!' : accuracy >= 70 ? 'Great Job!' : accuracy >= 50 ? 'Not Bad!' : 'Keep Practicing!'

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex flex-col items-center justify-center p-6'>
      <div className='w-full max-w-lg'>
        {/* Result header */}
        <div className='text-center mb-8'>
          <div className='text-6xl mb-3'>{gradeEmoji}</div>
          <h1 className='text-4xl font-extrabold text-white mb-1'>{gradeText}</h1>
          <p className='text-slate-400'>Quiz complete!</p>
        </div>

        {/* Stats */}
        <div className='grid grid-cols-2 gap-3 mb-6'>
          <div className='bg-slate-900/80 border border-purple-700/50 rounded-xl p-4 text-center'>
            <div className='text-3xl font-extrabold text-purple-300'>{score.toLocaleString()}</div>
            <div className='text-xs text-slate-400 uppercase tracking-wide mt-1'>Final Score</div>
          </div>
          <div className='bg-slate-900/80 border border-indigo-700/50 rounded-xl p-4 text-center'>
            <div className='text-3xl font-extrabold text-indigo-300'>{accuracy}%</div>
            <div className='text-xs text-slate-400 uppercase tracking-wide mt-1'>Accuracy</div>
          </div>
          <div className='bg-slate-900/80 border border-slate-700 rounded-xl p-4 text-center'>
            <div className='text-3xl font-extrabold text-slate-300'>{timeStr}</div>
            <div className='text-xs text-slate-400 uppercase tracking-wide mt-1'>Time Taken</div>
          </div>
          <div className='bg-slate-900/80 border border-orange-700/50 rounded-xl p-4 text-center'>
            <div className='text-3xl font-extrabold text-orange-300'>
              {streakBonus > 0 ? `+${streakBonus}` : '0'}
            </div>
            <div className='text-xs text-slate-400 uppercase tracking-wide mt-1'>Streak Bonus</div>
          </div>
        </div>

        <div className='text-center text-slate-400 text-sm mb-6'>
          {correctCount} of {totalQuestions} correct
        </div>

        {/* Action buttons */}
        <div className='flex gap-3 mb-8'>
          <button
            onClick={() => startGame(difficulty)}
            className='flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold transition-all hover:scale-[1.02] cursor-pointer'
          >
            Play Again
          </button>
          <button
            onClick={resetGame}
            className='flex-1 py-3 rounded-xl border-2 border-slate-600 hover:border-purple-500 text-slate-300 hover:text-white font-bold transition-all hover:scale-[1.02] cursor-pointer'
          >
            Change Difficulty
          </button>
        </div>

        {/* Full leaderboard */}
        <div className='bg-slate-900/80 border border-slate-700 rounded-2xl p-5'>
          <h3 className='text-slate-300 font-semibold text-sm uppercase tracking-widest mb-4 text-center'>
            Leaderboard
          </h3>
          <Leaderboard scores={leaderboard} limit={10} currentScore={score} />
        </div>
      </div>
    </div>
  )
}

export default ResultsPage
