import { createSlice } from '@reduxjs/toolkit'

const loadHistory = () => {
  try {
    const h = localStorage.getItem('typecraft_history')
    return h ? JSON.parse(h) : []
  } catch { return [] }
}

const loadStreak = () => {
  try {
    const s = localStorage.getItem('typecraft_streak')
    return s ? JSON.parse(s) : { current: 0, best: 0, lastDate: null }
  } catch { return { current: 0, best: 0, lastDate: null } }
}

const initialState = {
  history: loadHistory(),
  streak: loadStreak(),
  allTimeStats: {
    testsCompleted: 0,
    totalTypedChars: 0,
    bestWPM: 0,
    avgWPM: 0,
  },
}

// Recalculate all-time stats from history
const calcAllTimeStats = (history) => {
  if (!history.length) return initialState.allTimeStats
  const wpmList = history.map(h => h.wpm).filter(Boolean)
  return {
    testsCompleted: history.length,
    totalTypedChars: history.reduce((sum, h) => sum + (h.correctChars || 0), 0),
    bestWPM: Math.max(...wpmList, 0),
    avgWPM: wpmList.length ? Math.round(wpmList.reduce((a, b) => a + b, 0) / wpmList.length) : 0,
  }
}

initialState.allTimeStats = calcAllTimeStats(initialState.history)

const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    addResult: (state, action) => {
      const result = {
        ...action.payload,
        id: Date.now(),
        date: new Date().toISOString(),
      }
      state.history.unshift(result)
      if (state.history.length > 100) state.history = state.history.slice(0, 100)
      localStorage.setItem('typecraft_history', JSON.stringify(state.history))
      state.allTimeStats = calcAllTimeStats(state.history)

      // Update streak
      const today = new Date().toDateString()
      const lastDate = state.streak.lastDate
      if (lastDate === today) {
        // Already updated today
      } else if (lastDate === new Date(Date.now() - 86400000).toDateString()) {
        state.streak.current++
        state.streak.lastDate = today
      } else {
        state.streak.current = 1
        state.streak.lastDate = today
      }
      state.streak.best = Math.max(state.streak.best, state.streak.current)
      localStorage.setItem('typecraft_streak', JSON.stringify(state.streak))
    },
    clearHistory: (state) => {
      state.history = []
      state.allTimeStats = calcAllTimeStats([])
      localStorage.removeItem('typecraft_history')
    },
  },
})

export const { addResult, clearHistory } = statsSlice.actions
export default statsSlice.reducer
