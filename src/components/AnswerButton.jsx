import { useEffect, useRef } from 'react'

function AnswerButton({ text, onClick, disabled, state = 'default' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    if (state === 'correct') {
      ref.current.classList.add('correct-flash')
      const t = setTimeout(() => ref.current?.classList.remove('correct-flash'), 600)
      return () => clearTimeout(t)
    }
    if (state === 'wrong') {
      ref.current.classList.add('wrong-shake')
      const t = setTimeout(() => ref.current?.classList.remove('wrong-shake'), 600)
      return () => clearTimeout(t)
    }
  }, [state])

  let baseClass =
    'w-full text-left px-5 py-4 rounded-xl border-2 font-medium text-base transition-all duration-200 '

  if (state === 'correct') {
    baseClass += 'border-green-500 bg-green-500/20 text-green-300 '
  } else if (state === 'wrong') {
    baseClass += 'border-red-500 bg-red-500/20 text-red-300 '
  } else if (state === 'missed') {
    baseClass += 'border-green-700 bg-green-900/20 text-green-400 opacity-70 '
  } else {
    baseClass +=
      'border-slate-700 bg-slate-800/60 text-slate-200 hover:border-purple-500 hover:bg-purple-500/10 hover:text-white active:scale-98 '
  }

  if (disabled && state === 'default') {
    baseClass += 'opacity-50 cursor-not-allowed '
  } else if (!disabled) {
    baseClass += 'cursor-pointer '
  }

  return (
    <button
      ref={ref}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={baseClass}
    >
      {text}
    </button>
  )
}

export default AnswerButton
