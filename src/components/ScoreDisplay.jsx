function ScoreDisplay({ score, streak }) {
  const multiplier = streak >= 5 ? 3 : streak >= 3 ? 2 : 1
  const showMultiplier = streak >= 3

  return (
    <div className='flex items-center gap-3'>
      <div className='text-center'>
        <div className='text-2xl font-bold text-white'>{score.toLocaleString()}</div>
        <div className='text-xs text-slate-400 uppercase tracking-wide'>Score</div>
      </div>
      {showMultiplier && (
        <div className='flex flex-col items-center'>
          <div className='bg-gradient-to-br from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg animate-pulse'>
            {multiplier}x
          </div>
          <div className='text-xs text-orange-400 mt-0.5'>{streak} 🔥</div>
        </div>
      )}
    </div>
  )
}

export default ScoreDisplay
