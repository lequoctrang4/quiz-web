import { useQuizStore } from './store/quizStore'
import { themes } from './utils/themes'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import ResultsPage from './pages/ResultsPage'
import CollectionBuilderPage from './pages/CollectionBuilderPage'

function App() {
  const gameStatus = useQuizStore((s) => s.gameStatus)
  const isBuilding = useQuizStore((s) => s.isBuilding)
  const themeKey = useQuizStore((s) => s.theme)
  const t = themes[themeKey] || themes['dark-purple']

  const wrapperStyle = {
    '--accent': t.accent,
    '--accent-dark': t.accentDark,
    '--card-bg': t.cardBg,
    background: `linear-gradient(135deg, ${t.bgFrom}, ${t.bgVia}, ${t.bgTo})`,
    minHeight: '100vh',
  }

  let page
  if (isBuilding) {
    page = <CollectionBuilderPage />
  } else if (gameStatus === 'playing') {
    page = <QuizPage />
  } else if (gameStatus === 'finished') {
    page = <ResultsPage />
  } else {
    page = <HomePage />
  }

  return <div style={wrapperStyle}>{page}</div>
}

export default App
