# Phase 1 — Quiz Flow

Build a basic quiz application with the following requirements:

- Show one question at a time
- Each question has exactly 4 answer options
- Questions are stored in a local array (hardcode at least 5 questions)

Behavior:

- When user clicks an answer:
  - Highlight the selected answer
  - Wait 500ms
  - Move to next question
- After the last question:
  - Show a result screen (just text "Finished" for now)

UI:

- Center content on screen
- Show question text at top
- Show 4 buttons for answers

Constraints:

- Do NOT add scoring yet
- Do NOT add timer yet
- Do NOT add animations yet

Important:

- Keep logic simple
- Do not over-engineer

# Phase 2 — Scoring

Enhance the quiz app with scoring.

Requirements:

- Each correct answer gives 10 points
- Track score in state
- Show current score at the top of the screen
- Score persists across questions

Behavior:

- Only calculate score once per question
- Do not duplicate scoring on re-render

Constraints:

- Do NOT change quiz flow logic
- Do NOT add timer yet

Edge cases:

- Prevent score being added multiple times

# Phase 3 — Timer

Add a countdown timer for each question.

Requirements:

- Each question has 15 seconds
- Show countdown number on screen
- Reset timer when moving to next question

Behavior:

- If timer reaches 0:
  - Automatically move to next question
  - Treat as incorrect answer

CRITICAL:

- Prevent double trigger:
  - If user clicks answer AND timer hits 0 at same time
  - Only allow one transition

Technical:

- Use setInterval or requestAnimationFrame
- Clear timer when question changes

Constraints:

- Do NOT break scoring
- Do NOT break quiz flow

# Phase 4 — Results Screen

Improve the result screen.

Requirements:

- Show:
  - Final score
  - Accuracy (%) = correct answers / total questions
  - Total time taken (from start to finish)
- Add "Play Again" button

Behavior:

- Reset all state when replay
- Restart quiz from question 1

Constraints:

- Keep UI simple

# Phase 5 — Progress Bar

Add a progress bar.

Requirements:

- Show progress = current question / total questions
- Display as horizontal bar
- Animate width smoothly

UI:

- Place at top of screen

Constraints:

- Do NOT affect quiz logic

# Phase 6 — Streak Bonus

Add streak bonus system.

Requirements:

- Track consecutive correct answers
- If streak >= 3 → 2x points
- If streak >= 5 → 3x points
- Reset streak on wrong answer

UI:

- Show current streak on screen

Behavior:

- Apply multiplier only when answering correctly

Constraints:

- Do NOT break base scoring

# Phase 7 — Leaderboard

Add leaderboard using localStorage.

Requirements:

- Save score after each game
- Store top 10 scores
- Sort descending

UI:

- Show leaderboard on result screen

Behavior:

- Persist after refresh

Constraints:

- Do NOT use backend

# Phase 8 — Question Collection Builder

Add a feature for users to create and manage custom question sets.

Requirements:

- User can create a new question set with:
  - A name
  - A category (e.g. "Science", "History", "Claude Code" — user picks or types one)
  - 1 or more questions, each with:
    - Question text
    - 4 answer options
    - Correct answer index
- Saved question sets are stored in localStorage
- On the Home screen, show list of saved collections
- User can select a collection to play with it instead of the default questions
- User can delete a collection

UI:

- "Create Collection" button on Home screen → opens builder page/modal
- Builder: form to add questions one by one, preview list of added questions
- Each collection shows: name, category badge, question count

Behavior:

- Validate that each question has text, 4 options, and a correct answer selected before adding
- Validate collection has at least 1 question before saving
- When playing a custom collection, use the same quiz flow (timer, scoring, streak, leaderboard)

Category filter:

- On Home screen, show category filter buttons (All + each unique category)
- Filtering applies to both default and custom collections

Constraints:

- Do NOT break existing quiz flow
- Do NOT use backend

# Phase 9 — Custom Theme

Allow users to customize the app's visual theme.

Requirements:

- Provide at least 4 preset themes:
  - Dark Purple (default)
  - Midnight Blue
  - Forest Green
  - Sunset Orange
- Each theme defines: background color, accent color, button color, text color

UI:

- Theme picker accessible from Home screen (palette icon or "Theme" button)
- Show color swatches for each preset
- Selected theme is highlighted with a checkmark
- Changes apply instantly across the whole app

Behavior:

- Save selected theme to localStorage → persists on refresh
- Apply theme via CSS custom properties (--color-bg, --color-accent, etc.) on :root

Constraints:

- Do NOT hardcode colors in components — use CSS variables
- Do NOT break layout when switching themes

# When have bug

Bug:

- Timer triggers next question twice
- Happens when clicking answer at last second

Fix:

- Ensure only one transition happens
- Use a flag to prevent duplicate actions
