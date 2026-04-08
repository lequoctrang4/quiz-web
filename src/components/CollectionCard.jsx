function CollectionCard({ collection, difficulty, onPlay, onDelete }) {
  return (
    <div className='bg-slate-800/60 border border-slate-700 rounded-xl p-4 flex items-center justify-between gap-3'>
      <div className='flex-1 min-w-0'>
        <div className='flex items-center gap-2 flex-wrap'>
          <span className='text-white font-semibold truncate'>{collection.name}</span>
          <span
            className='text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0'
            style={{ background: 'var(--accent)', color: '#fff', opacity: 0.85 }}
          >
            {collection.category}
          </span>
        </div>
        <div className='text-slate-400 text-xs mt-1'>
          {collection.questions.length} question{collection.questions.length !== 1 ? 's' : ''}
        </div>
      </div>
      <div className='flex gap-2 flex-shrink-0'>
        <button
          onClick={() => onPlay(difficulty, collection.id)}
          className='px-3 py-1.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 cursor-pointer'
          style={{ background: 'var(--accent)' }}
        >
          Play
        </button>
        <button
          onClick={() => onDelete(collection.id)}
          className='px-3 py-1.5 rounded-lg text-sm font-bold bg-slate-700 hover:bg-red-900/60 text-slate-300 hover:text-red-300 transition-all cursor-pointer'
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default CollectionCard
