function Timer({ timeLeft, maxTime }) {
  const pct = maxTime > 0 ? timeLeft / maxTime : 0
  const isUrgent = pct <= 0.3

  let colorClass = 'text-green-400'
  let barColor = 'bg-green-500'
  if (pct <= 0.3) {
    colorClass = 'text-red-400'
    barColor = 'bg-red-500'
  } else if (pct <= 0.6) {
    colorClass = 'text-yellow-400'
    barColor = 'bg-yellow-500'
  }

  const radius = 28
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - pct)

  return (
    <div className='flex flex-col items-center gap-1'>
      <div className='relative w-20 h-20'>
        <svg className='w-full h-full -rotate-90' viewBox='0 0 72 72'>
          <circle
            cx='36'
            cy='36'
            r={radius}
            fill='none'
            stroke='#1e1b2e'
            strokeWidth='6'
          />
          <circle
            cx='36'
            cy='36'
            r={radius}
            fill='none'
            stroke={pct <= 0.3 ? '#ef4444' : pct <= 0.6 ? '#eab308' : '#22c55e'}
            strokeWidth='6'
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap='round'
            style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }}
          />
        </svg>
        <div
          className={`absolute inset-0 flex items-center justify-center font-bold text-xl ${colorClass} ${isUrgent ? 'timer-urgent' : ''}`}
        >
          {timeLeft}
        </div>
      </div>
      <span className='text-xs text-slate-400'>seconds</span>
    </div>
  )
}

export default Timer
