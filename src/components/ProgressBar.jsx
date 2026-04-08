function ProgressBar({ current, total }) {
  const pct = total > 0 ? (current / total) * 100 : 0

  return (
    <div className='w-full'>
      <div className='flex justify-between text-sm text-slate-400 mb-2'>
        <span>Question {current} of {total}</span>
        <span>{Math.round(pct)}% complete</span>
      </div>
      <div className='w-full h-2 bg-slate-800 rounded-full overflow-hidden'>
        <div
          className='h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500'
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
