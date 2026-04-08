function Leaderboard({ scores, limit = 10, currentScore }) {
  const displayed = scores.slice(0, limit)

  if (displayed.length === 0) {
    return (
      <div className='text-center text-slate-500 py-6'>
        No scores yet. Be the first!
      </div>
    )
  }

  return (
    <div className='w-full'>
      <table className='w-full text-sm'>
        <thead>
          <tr className='text-slate-400 border-b border-slate-700'>
            <th className='pb-2 text-left w-10'>#</th>
            <th className='pb-2 text-left'>Score</th>
            <th className='pb-2 text-left'>Difficulty</th>
            <th className='pb-2 text-right'>Date</th>
          </tr>
        </thead>
        <tbody>
          {displayed.map((entry, i) => {
            const isHighlight = currentScore !== undefined && entry.score === currentScore
            return (
              <tr
                key={i}
                className={`border-b border-slate-800 ${isHighlight ? 'bg-purple-900/30' : ''}`}
              >
                <td className='py-2 text-slate-400'>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </td>
                <td className={`py-2 font-bold ${isHighlight ? 'text-purple-300' : 'text-white'}`}>
                  {entry.score.toLocaleString()}
                </td>
                <td className='py-2 capitalize text-slate-400'>{entry.difficulty}</td>
                <td className='py-2 text-right text-slate-500'>{entry.date}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default Leaderboard
