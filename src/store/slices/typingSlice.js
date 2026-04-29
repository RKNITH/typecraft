import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  status: 'idle', // idle | countdown | running | finished
  words: [],
  currentWordIndex: 0,
  currentCharIndex: 0,
  typedWords: [],
  correctChars: 0,
  incorrectChars: 0,
  totalTyped: 0,
  startTime: null,
  endTime: null,
  timeLeft: 60,
  timeDuration: 60,
  wpm: 0,
  cpm: 0,
  accuracy: 100,
  errors: 0,
  wpmHistory: [],
  keystrokeTimings: [],
  lastKeystrokeTime: null,
  pressedKey: null,
  extraChars: {},
}

const typingSlice = createSlice({
  name: 'typing',
  initialState,
  reducers: {
    setWords: (state, action) => {
      state.words = action.payload
      state.typedWords = action.payload.map(() => [])
      state.status = 'idle'
      state.currentWordIndex = 0
      state.currentCharIndex = 0
      state.correctChars = 0
      state.incorrectChars = 0
      state.totalTyped = 0
      state.startTime = null
      state.endTime = null
      state.wpm = 0
      state.cpm = 0
      state.accuracy = 100
      state.errors = 0
      state.wpmHistory = []
      state.keystrokeTimings = []
      state.lastKeystrokeTime = null
      state.extraChars = {}
    },
    startTest: (state) => {
      state.status = 'running'
      state.startTime = Date.now()
    },
    tick: (state) => {
      if (state.status !== 'running') return
      const elapsed = (Date.now() - state.startTime) / 1000
      state.timeLeft = Math.max(0, state.timeDuration - elapsed)

      // Calculate live WPM
      const minutes = elapsed / 60
      if (minutes > 0) {
        state.wpm = Math.round((state.correctChars / 5) / minutes)
        state.cpm = Math.round(state.correctChars / minutes)
      }

      // Record WPM history every second
      const elapsedInt = Math.floor(elapsed)
      if (state.wpmHistory.length < elapsedInt) {
        state.wpmHistory.push({ time: elapsedInt, wpm: state.wpm, accuracy: state.accuracy })
      }

      if (state.timeLeft <= 0) {
        state.status = 'finished'
        state.endTime = Date.now()
      }
    },
    typeChar: (state, action) => {
      const { char } = action.payload
      const now = Date.now()

      if (state.lastKeystrokeTime) {
        state.keystrokeTimings.push(now - state.lastKeystrokeTime)
      }
      state.lastKeystrokeTime = now

      const word = state.words[state.currentWordIndex]
      if (!word) return

      state.totalTyped++

      if (char === word[state.currentCharIndex]) {
        state.correctChars++
        if (!state.typedWords[state.currentWordIndex]) {
          state.typedWords[state.currentWordIndex] = []
        }
        state.typedWords[state.currentWordIndex][state.currentCharIndex] = 'correct'
        state.currentCharIndex++
      } else {
        state.incorrectChars++
        state.errors++
        if (!state.typedWords[state.currentWordIndex]) {
          state.typedWords[state.currentWordIndex] = []
        }
        state.typedWords[state.currentWordIndex][state.currentCharIndex] = 'incorrect'
        state.currentCharIndex++
      }

      // Update accuracy
      state.accuracy = state.totalTyped > 0
        ? Math.round((state.correctChars / state.totalTyped) * 100)
        : 100
    },
    typeSpace: (state) => {
      const word = state.words[state.currentWordIndex]
      if (!word) return

      // Mark remaining chars as incorrect if word not complete
      if (state.currentCharIndex < word.length) {
        for (let i = state.currentCharIndex; i < word.length; i++) {
          if (!state.typedWords[state.currentWordIndex]) {
            state.typedWords[state.currentWordIndex] = []
          }
          if (!state.typedWords[state.currentWordIndex][i]) {
            state.typedWords[state.currentWordIndex][i] = 'skipped'
            state.errors++
          }
        }
      }

      state.currentWordIndex++
      state.currentCharIndex = 0

      if (state.currentWordIndex >= state.words.length) {
        state.status = 'finished'
        state.endTime = Date.now()
      }
    },
    backspace: (state) => {
      if (state.currentCharIndex > 0) {
        state.currentCharIndex--
        const prev = state.typedWords[state.currentWordIndex]?.[state.currentCharIndex]
        if (prev === 'correct') {
          state.correctChars = Math.max(0, state.correctChars - 1)
          state.totalTyped = Math.max(0, state.totalTyped - 1)
        } else if (prev === 'incorrect') {
          state.incorrectChars = Math.max(0, state.incorrectChars - 1)
          state.errors = Math.max(0, state.errors - 1)
          state.totalTyped = Math.max(0, state.totalTyped - 1)
        }
        if (state.typedWords[state.currentWordIndex]) {
          state.typedWords[state.currentWordIndex][state.currentCharIndex] = null
        }
        state.accuracy = state.totalTyped > 0
          ? Math.round((state.correctChars / state.totalTyped) * 100)
          : 100
      }
    },
    finishTest: (state) => {
      state.status = 'finished'
      state.endTime = Date.now()
      const elapsed = (state.endTime - state.startTime) / 1000 / 60
      if (elapsed > 0) {
        state.wpm = Math.round((state.correctChars / 5) / elapsed)
        state.cpm = Math.round(state.correctChars / elapsed)
      }
    },
    setTimeLeft: (state, action) => {
      state.timeLeft = action.payload
      state.timeDuration = action.payload
    },
    setPressedKey: (state, action) => {
      state.pressedKey = action.payload
    },
    resetTest: (state) => {
      return {
        ...initialState,
        timeDuration: state.timeDuration,
        timeLeft: state.timeDuration,
      }
    },
  },
})

export const {
  setWords, startTest, tick, typeChar, typeSpace, backspace,
  finishTest, setTimeLeft, setPressedKey, resetTest
} = typingSlice.actions

export default typingSlice.reducer
