import { configureStore } from '@reduxjs/toolkit'
import typingReducer from './slices/typingSlice'
import settingsReducer from './slices/settingsSlice'
import statsReducer from './slices/statsSlice'
import leaderboardReducer from './slices/leaderboardSlice'

export const store = configureStore({
  reducer: {
    typing: typingReducer,
    settings: settingsReducer,
    stats: statsReducer,
    leaderboard: leaderboardReducer,
  },
})
