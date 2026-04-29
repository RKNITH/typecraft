import { createSlice } from '@reduxjs/toolkit'

const loadLeaderboard = () => {
  try {
    const l = localStorage.getItem('typecraft_leaderboard')
    return l ? JSON.parse(l) : getDefaultLeaderboard()
  } catch { return getDefaultLeaderboard() }
}

function getDefaultLeaderboard() {
  return [
    { id: 1, name: 'NightOwl', wpm: 187, accuracy: 99, mode: '60s', date: '2025-01-10' },
    { id: 2, name: 'KeyboardWizard', wpm: 175, accuracy: 98, mode: '60s', date: '2025-01-09' },
    { id: 3, name: 'TypingGod', wpm: 162, accuracy: 97, mode: '60s', date: '2025-01-08' },
    { id: 4, name: 'Speedster99', wpm: 155, accuracy: 96, mode: '30s', date: '2025-01-07' },
    { id: 5, name: 'CodeMonkey', wpm: 148, accuracy: 95, mode: '60s', date: '2025-01-06' },
    { id: 6, name: 'CaffeineTypist', wpm: 143, accuracy: 97, mode: '60s', date: '2025-01-05' },
    { id: 7, name: 'ZenTyper', wpm: 138, accuracy: 99, mode: '120s', date: '2025-01-04' },
    { id: 8, name: 'MechKeeb', wpm: 131, accuracy: 94, mode: '60s', date: '2025-01-03' },
    { id: 9, name: 'FingerFlash', wpm: 127, accuracy: 96, mode: '30s', date: '2025-01-02' },
    { id: 10, name: 'TurboFingers', wpm: 124, accuracy: 95, mode: '60s', date: '2025-01-01' },
  ]
}

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState: {
    entries: loadLeaderboard(),
  },
  reducers: {
    addEntry: (state, action) => {
      const entry = {
        ...action.payload,
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
      }
      state.entries.push(entry)
      state.entries.sort((a, b) => b.wpm - a.wpm)
      state.entries = state.entries.slice(0, 50)
      localStorage.setItem('typecraft_leaderboard', JSON.stringify(state.entries))
    },
  },
})

export const { addEntry } = leaderboardSlice.actions
export default leaderboardSlice.reducer
