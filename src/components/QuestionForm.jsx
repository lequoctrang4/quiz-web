import { useState } from 'react'

const LABELS = ['A', 'B', 'C', 'D']

function QuestionForm({ onAdd }) {
  const [questionText, setQuestionText] = useState('')
  const [options, setOptions] = useState(['', '', '', ''])
  const [correctAnswer, setCorrectAnswer] = useState(null)
  const [error, setError] = useState('')

  const handleOptionChange = (i, val) => {
    const updated = [...options]
    updated[i] = val
    setOptions(updated)
  }

  const handleAdd = () => {
    if (!questionText.trim()) {
      setError('Question text is required.')
      return
    }
    if (options.some((o) => !o.trim())) {
      setError('All four options must be filled in.')
      return
    }
    if (correctAnswer === null) {
      setError('Select the correct answer.')
      return
    }

    onAdd({
      id: Date.now(),
      question: questionText.trim(),
      options: options.map((o) => o.trim()),
      answer: correctAnswer,
      points: 100,
    })

    setQuestionText('')
    setOptions(['', '', '', ''])
    setCorrectAnswer(null)
    setError('')
  }

  return (
    <div className='bg-slate-800/60 border border-slate-700 rounded-xl p-4 space-y-3'>
      <h3 className='text-slate-300 font-semibold text-sm uppercase tracking-widest'>Add Question</h3>

      <textarea
        value={questionText}
        onChange={(e) => setQuestionText(e.target.value)}
        placeholder='Question text...'
        rows={2}
        className='w-full bg-slate-900/70 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm resize-none focus:outline-none focus:border-slate-400'
      />

      <div className='grid grid-cols-2 gap-2'>
        {options.map((opt, i) => (
          <div key={i} className='flex items-center gap-2'>
            <span className='text-slate-400 text-xs font-bold w-4'>{LABELS[i]}</span>
            <input
              type='text'
              value={opt}
              onChange={(e) => handleOptionChange(i, e.target.value)}
              placeholder={`Option ${LABELS[i]}`}
              className='flex-1 bg-slate-900/70 border border-slate-600 rounded-lg px-2 py-1.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-slate-400'
            />
          </div>
        ))}
      </div>

      <div className='flex items-center gap-4 flex-wrap'>
        <span className='text-slate-400 text-sm'>Correct Answer:</span>
        {LABELS.map((label, i) => (
          <label key={i} className='flex items-center gap-1.5 cursor-pointer'>
            <input
              type='radio'
              name='correctAnswer'
              checked={correctAnswer === i}
              onChange={() => setCorrectAnswer(i)}
              className='accent-purple-500'
            />
            <span className='text-slate-300 text-sm font-semibold'>{label}</span>
          </label>
        ))}
      </div>

      {error && <p className='text-red-400 text-xs'>{error}</p>}

      <button
        onClick={handleAdd}
        className='w-full py-2 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 cursor-pointer'
        style={{ background: 'var(--accent)' }}
      >
        Add Question
      </button>
    </div>
  )
}

export default QuestionForm
