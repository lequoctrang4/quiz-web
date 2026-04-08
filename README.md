# Quiz Arena

A fast-paced quiz game built with React, Zustand, and TailwindCSS.

## Features

- **Quiz flow** — one question at a time, 4 answer choices, 1-second feedback before advancing
- **Timer** — countdown per question (20s / 15s / 10s based on difficulty), auto-skip on timeout
- **Scoring** — 100 points per correct answer with streak multipliers
- **Streak bonus** — 2x points at 3 correct in a row, 3x at 5
- **Progress bar** — visual indicator of questions remaining
- **Leaderboard** — top 10 scores saved in localStorage, shown on home and results screens
- **Custom question sets** — create your own question collections, assign a category, play them anytime
- **Category filter** — filter collections by category on the home screen
- **Custom themes** — 4 built-in themes (Dark Purple, Midnight Blue, Forest Green, Sunset Orange), persisted across sessions

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## How to Play

1. Pick a difficulty and theme on the home screen
2. Click **Start Quiz** to play the default questions, or **Play** on any collection to use custom questions
3. Answer before the timer runs out — wrong or skipped questions reset your streak
4. See your final score, accuracy, and time on the results screen

## Creating a Question Set

1. Click **Create Collection** on the home screen
2. Give your set a name and category
3. Add questions one by one — each needs a question, 4 options, and a correct answer marked
4. Click **Save Collection** — it will appear in the collection list and persist after refresh

## Project Structure

```
src/
  pages/
    HomePage.jsx               # Landing screen — difficulty, collections, theme picker
    QuizPage.jsx               # Active quiz — question, timer, score HUD
    ResultsPage.jsx            # Game over — score breakdown, leaderboard
    CollectionBuilderPage.jsx  # Create custom question sets
  components/
    AnswerButton.jsx           # Answer option with correct/wrong/missed animations
    Timer.jsx                  # Circular SVG countdown, color shifts green→yellow→red
    ProgressBar.jsx            # Question progress indicator
    ScoreDisplay.jsx           # Score + streak multiplier badge
    Leaderboard.jsx            # Ranked score table
    CollectionCard.jsx         # Collection list item with Play/Delete
    QuestionForm.jsx           # Add-question form inside the builder
    ThemePicker.jsx            # 4-swatch theme selector
  store/
    quizStore.js               # Zustand store — all game state and actions
  utils/
    questions.js               # 21 built-in questions across 3 categories
    themes.js                  # Theme color definitions
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
