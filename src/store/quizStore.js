import { create } from 'zustand'
import { questions } from '../utils/questions'

const LEADERBOARD_KEY = 'quiz-arena-leaderboard'

const TIMER_MAP = {
  easy: 20,
  medium: 15,
  hard: 10,
}

function fisherYatesShuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function getStreakMultiplier(streak) {
  if (streak >= 5) return 3
  if (streak >= 3) return 2
  return 1
}

function readLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeLeaderboard(entries) {
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries))
  } catch {
    // ignore storage errors
  }
}

export const useQuizStore = create((set, get) => ({
  questions, currentIndex: 0, selectedQuestions: [], score: 0, streak: 0,
  answers: [], gameStatus: 'idle', startTime: null, difficulty: 'medium',
  timerSeconds: 15, leaderboard: readLeaderboard(),
  collections: JSON.parse(localStorage.getItem('quiz-arena-collections') || '[]'),
  isBuilding: false, categoryFilter: 'All',
  theme: localStorage.getItem('quiz-arena-theme') || 'dark-purple',

  startGame: (difficulty, collectionId = null) => {
    const timerSeconds = TIMER_MAP[difficulty] || 15
    let selected

    if (collectionId !== null) {
      const collection = get().collections.find((c) => c.id === collectionId)
      if (collection && collection.questions.length > 0) {
        selected = fisherYatesShuffle(collection.questions)
      } else {
        const shuffled = fisherYatesShuffle(questions)
        selected = shuffled.slice(0, 10)
      }
    } else {
      const shuffled = fisherYatesShuffle(questions)
      selected = shuffled.slice(0, 10)
    }

    set({
      selectedQuestions: selected,
      currentIndex: 0,
      score: 0,
      streak: 0,
      answers: [],
      gameStatus: 'playing',
      startTime: Date.now(),
      difficulty,
      timerSeconds,
    })
  },

  answerQuestion: (optionIndex, timeLeft) => {
    const { selectedQuestions, currentIndex, score, streak, answers } = get()
    const question = selectedQuestions[currentIndex]
    const isCorrect = optionIndex === question.answer
    const newStreak = isCorrect ? streak + 1 : 0
    const multiplier = isCorrect ? getStreakMultiplier(newStreak) : 1
    const pointsEarned = isCorrect ? question.points * multiplier : 0
    const newScore = score + pointsEarned

    const newAnswer = {
      questionId: question.id,
      correct: isCorrect,
      timeLeft,
      pointsEarned,
    }

    const newAnswers = [...answers, newAnswer]
    const nextIndex = currentIndex + 1
    const isLast = nextIndex >= selectedQuestions.length

    if (isLast) {
      set({
        score: newScore,
        streak: newStreak,
        answers: newAnswers,
        currentIndex: nextIndex,
        gameStatus: 'finished',
      })
      get().finishGame(newScore)
    } else {
      set({
        score: newScore,
        streak: newStreak,
        answers: newAnswers,
        currentIndex: nextIndex,
      })
    }
  },

  skipQuestion: () => {
    const { selectedQuestions, currentIndex, answers, score } = get()
    const question = selectedQuestions[currentIndex]

    const newAnswer = {
      questionId: question.id,
      correct: false,
      timeLeft: 0,
      pointsEarned: 0,
    }

    const newAnswers = [...answers, newAnswer]
    const nextIndex = currentIndex + 1
    const isLast = nextIndex >= selectedQuestions.length

    if (isLast) {
      set({
        answers: newAnswers,
        streak: 0,
        currentIndex: nextIndex,
        gameStatus: 'finished',
      })
      get().finishGame(score)
    } else {
      set({
        answers: newAnswers,
        streak: 0,
        currentIndex: nextIndex,
      })
    }
  },

  finishGame: (finalScore) => {
    const { difficulty, startTime } = get()
    const existing = readLeaderboard()
    const entry = {
      score: finalScore ?? get().score,
      difficulty,
      date: new Date().toLocaleDateString(),
      duration: Math.round((Date.now() - startTime) / 1000),
    }
    const updated = [...existing, entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
    writeLeaderboard(updated)
    set({ leaderboard: updated, gameStatus: 'finished' })
  },

  resetGame: () => {
    set({
      currentIndex: 0,
      selectedQuestions: [],
      score: 0,
      streak: 0,
      answers: [],
      gameStatus: 'idle',
      startTime: null,
    })
  },

  setDifficulty: (difficulty) => set({ difficulty }),
  openBuilder: () => set({ isBuilding: true }),
  closeBuilder: () => set({ isBuilding: false }),
  setCategoryFilter: (cat) => set({ categoryFilter: cat }),

  saveCollection: (collection) => {
    const updated = [...get().collections, collection]
    localStorage.setItem('quiz-arena-collections', JSON.stringify(updated))
    set({ collections: updated, isBuilding: false })
  },

  deleteCollection: (id) => {
    const updated = get().collections.filter((c) => c.id !== id)
    localStorage.setItem('quiz-arena-collections', JSON.stringify(updated))
    set({ collections: updated })
  },

  setTheme: (themeKey) => {
    localStorage.setItem('quiz-arena-theme', themeKey)
    set({ theme: themeKey })
  },
}))
