import { createSlice } from '@reduxjs/toolkit'

const loadSettings = () => {
  try {
    const s = localStorage.getItem('typecraft_settings')
    return s ? JSON.parse(s) : null
  } catch { return null }
}

const defaults = {
  theme: 'dark',
  mode: 'time',       // time | words | quote | code | custom
  timeLimit: 60,
  wordCount: 25,
  punctuation: false,
  numbers: false,
  language: 'english',
  quoteLength: 'medium',
  font: 'jetbrains',
  fontSize: 'medium',
  caretStyle: 'line',  // line | block | underline | off
  soundEnabled: false,
  smoothCaret: true,
  showLiveWPM: true,
  showProgress: true,
  colorBlindMode: false,
  accentColor: 'cyan',
}

const savedSettings = loadSettings()

const initialState = savedSettings ? { ...defaults, ...savedSettings } : defaults

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSetting: (state, action) => {
      const { key, value } = action.payload
      state[key] = value
      const toSave = { ...state }
      localStorage.setItem('typecraft_settings', JSON.stringify(toSave))
    },
    setTheme: (state, action) => {
      state.theme = action.payload
      localStorage.setItem('typecraft_settings', JSON.stringify({ ...state }))
    },
    setMode: (state, action) => {
      state.mode = action.payload
      localStorage.setItem('typecraft_settings', JSON.stringify({ ...state }))
    },
  },
})

export const { setSetting, setTheme, setMode } = settingsSlice.actions
export default settingsSlice.reducer
