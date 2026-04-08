import { useState } from 'react'
import { useQuizStore } from '../store/quizStore'
import QuestionForm from '../components/QuestionForm'

const LABELS = ['A', 'B', 'C', 'D']

function CollectionBuilderPage() {
  const { closeBuilder, saveCollection } = useQuizStore()
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [addedQuestions, setAddedQuestions] = useState([])
  const [saveError, setSaveError] = useState('')

  const handleAddQuestion = (q) => {
    setAddedQuestions((prev) => [...prev, q])
  }

  const handleDeleteQuestion = (id) => {
    setAddedQuestions((prev) => prev.filter((q) => q.id !== id))
  }

  const handleSave = () => {
    if (!name.trim()) {
      setSaveError('Collection name is required.')
      return
    }
    if (addedQuestions.length === 0) {
      setSaveError('Add at least one question.')
      return
    }
    saveCollection({
      id: Date.now(),
      name: name.trim(),
      category: category.trim() || 'Custom',
      questions: addedQuestions,
    })
  }

  return (
    <div className='min-h-screen flex flex-col items-center justify-start p-6 py-10'>
      <div className='w-full max-w-lg space-y-5'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <h1 className='text-2xl font-extrabold text-white'>Create Question Set</h1>
          <button
            onClick={closeBuilder}
            className='text-slate-400 hover:text-white text-sm font-semibold px-3 py-1.5 rounded-lg border border-slate-600 hover:border-slate-400 transition-all cursor-pointer'
          >
            ← Back
          </button>
        </div>

        {/* Collection metadata */}
        <div className='bg-slate-800/60 border border-slate-700 rounded-xl p-4 space-y-3'>
          <div>
            <label className='text-slate-400 text-xs uppercase tracking-widest block mb-1'>Collection Name *</label>
            <input
              type='text'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='e.g. JavaScript Basics'
              className='w-full bg-slate-900/70 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-slate-400'
            />
          </div>
          <div>
            <label className='text-slate-400 text-xs uppercase tracking-widest block mb-1'>Category</label>
            <input
              type='text'
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder='e.g. Programming, Science...'
              className='w-full bg-slate-900/70 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-slate-400'
            />
          </div>
        </div>

        {/* Add question form */}
        <QuestionForm onAdd={handleAddQuestion} />

        {/* Added questions list */}
        {addedQuestions.length > 0 && (
          <div className='space-y-2'>
            <h3 className='text-slate-300 font-semibold text-sm uppercase tracking-widest'>
              Questions ({addedQuestions.length})
            </h3>
            {addedQuestions.map((q, idx) => (
              <div
                key={q.id}
                className='bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 flex items-center justify-between gap-3'
              >
                <div className='flex-1 min-w-0'>
                  <p className='text-white text-sm font-medium truncate'>
                    {idx + 1}. {q.question}
                  </p>
                  <p className='text-slate-400 text-xs mt-0.5'>
                    Correct: <span className='text-green-400 font-semibold'>{LABELS[q.answer]}</span> — {q.options[q.answer]}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteQuestion(q.id)}
                  className='text-slate-500 hover:text-red-400 text-xs font-bold transition-colors cursor-pointer flex-shrink-0'
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Save error */}
        {saveError && <p className='text-red-400 text-sm'>{saveError}</p>}

        {/* Save button */}
        <button
          onClick={handleSave}
          className='w-full py-3 rounded-xl font-bold text-white text-lg transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
          style={{ background: 'var(--accent)' }}
        >
          Save Collection
        </button>
      </div>
    </div>
  )
}

export default CollectionBuilderPage
