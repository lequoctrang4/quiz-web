import { useQuizStore } from '../store/quizStore'
import { questions } from '../utils/questions'
import Leaderboard from '../components/Leaderboard'
import ThemePicker from '../components/ThemePicker'
import CollectionCard from '../components/CollectionCard'

const difficulties = [
  { key: 'easy', label: 'Easy', desc: '20 sec / question', color: 'green' },
  { key: 'medium', label: 'Medium', desc: '15 sec / question', color: 'yellow' },
  { key: 'hard', label: 'Hard', desc: '10 sec / question', color: 'red' },
]

function HomePage() {
  const { difficulty, setDifficulty, startGame, leaderboard, collections, deleteCollection, categoryFilter, setCategoryFilter, openBuilder } =
    useQuizStore()

  const defaultCategories = [...new Set(questions.map((q) => q.category))]
  const collectionCategories = [...new Set(collections.map((c) => c.category))]
  const allCategories = [...new Set([...defaultCategories, ...collectionCategories])]

  const filteredCollections =
    categoryFilter === 'All' ? collections : collections.filter((c) => c.category === categoryFilter)

  const borderColor = (d, isSelected) =>
    ({
      green: isSelected ? 'border-green-400 bg-green-500/20' : 'border-slate-700 hover:border-green-700',
      yellow: isSelected ? 'border-yellow-400 bg-yellow-500/20' : 'border-slate-700 hover:border-yellow-700',
      red: isSelected ? 'border-red-400 bg-red-500/20' : 'border-slate-700 hover:border-red-700',
    })[d]

  const textColor = (color) =>
    ({ green: 'text-green-400', yellow: 'text-yellow-400', red: 'text-red-400' })[color]

  return (
    <div className='min-h-screen flex flex-col items-center justify-center p-6'>
      <div className='w-full max-w-lg'>
        {/* Header */}
        <div className='text-center mb-4'>
          <h1
            className='text-6xl font-extrabold mb-2'
            style={{ color: 'var(--accent)' }}
          >
            Quiz Arena
          </h1>
          <p className='text-slate-400 text-lg'>Test your knowledge. Beat the clock.</p>
        </div>

        {/* Theme picker */}
        <div className='flex justify-center mb-6'>
          <ThemePicker />
        </div>

        {/* Category filter */}
        <div className='mb-5'>
          <div className='flex flex-wrap gap-2 justify-center'>
            {['All', ...allCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className='px-3 py-1 rounded-full text-sm font-medium transition-all cursor-pointer border'
                style={
                  categoryFilter === cat
                    ? { background: 'var(--accent)', color: '#fff', borderColor: 'var(--accent)' }
                    : { background: 'transparent', color: '#94a3b8', borderColor: '#334155' }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Collections section */}
        <div className='mb-6'>
          <div className='flex items-center justify-between mb-3'>
            <h2 className='text-slate-300 font-semibold text-sm uppercase tracking-widest'>Play a Collection</h2>
            <button
              onClick={openBuilder}
              className='text-xs font-bold px-3 py-1 rounded-lg transition-all hover:opacity-90 cursor-pointer'
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              + Create Collection
            </button>
          </div>
          {filteredCollections.length === 0 ? (
            <p className='text-slate-500 text-sm text-center py-3'>No collections yet</p>
          ) : (
            <div className='space-y-2'>
              {filteredCollections.map((col) => (
                <CollectionCard
                  key={col.id}
                  collection={col}
                  difficulty={difficulty}
                  onPlay={startGame}
                  onDelete={deleteCollection}
                />
              ))}
            </div>
          )}
        </div>

        {/* Default Quiz section */}
        <div className='mb-6'>
          <h2 className='text-slate-300 font-semibold text-sm uppercase tracking-widest mb-3 text-center'>
            Default Quiz
          </h2>
          <div className='grid grid-cols-3 gap-3 mb-4'>
            {difficulties.map((d) => {
              const isSelected = difficulty === d.key
              return (
                <button
                  key={d.key}
                  onClick={() => setDifficulty(d.key)}
                  className={`border-2 rounded-xl p-4 text-center transition-all duration-200 ${borderColor(d.color, isSelected)} cursor-pointer`}
                >
                  <div className={`font-bold text-lg ${textColor(d.color)}`}>{d.label}</div>
                  <div className='text-slate-400 text-xs mt-1'>{d.desc}</div>
                </button>
              )
            })}
          </div>
          <button
            onClick={() => startGame(difficulty)}
            className='w-full py-4 rounded-xl text-white font-bold text-xl shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
            style={{ background: 'var(--accent)' }}
          >
            Start Quiz ⚡
          </button>
        </div>

        {/* Leaderboard preview */}
        {leaderboard.length > 0 && (
          <div className='bg-slate-900/80 border border-slate-700 rounded-2xl p-5'>
            <h3 className='text-slate-300 font-semibold text-sm uppercase tracking-widest mb-4 text-center'>
              Top Scores
            </h3>
            <Leaderboard scores={leaderboard} limit={5} />
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
