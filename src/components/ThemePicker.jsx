import { useQuizStore } from '../store/quizStore'
import { themes } from '../utils/themes'

function ThemePicker() {
  const theme = useQuizStore((s) => s.theme)
  const setTheme = useQuizStore((s) => s.setTheme)

  return (
    <div className='flex items-center gap-3'>
      <span className='text-slate-400 text-sm font-medium'>Theme</span>
      <div className='flex gap-2'>
        {Object.entries(themes).map(([key, t]) => (
          <button
            key={key}
            onClick={() => setTheme(key)}
            title={t.name}
            className='cursor-pointer transition-transform hover:scale-110 active:scale-95'
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: t.swatch,
              boxShadow:
                theme === key
                  ? `0 0 0 2px #fff, 0 0 0 4px ${t.swatch}`
                  : '0 0 0 1px rgba(255,255,255,0.15)',
              border: 'none',
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default ThemePicker
