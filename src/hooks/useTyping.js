import { useEffect, useRef, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  startTest, tick, typeChar, typeSpace, backspace,
  finishTest, setPressedKey, resetTest, setWords, setTimeLeft
} from '../store/slices/typingSlice'
import { addResult } from '../store/slices/statsSlice'
import { addEntry } from '../store/slices/leaderboardSlice'
import { generateWords, getRandomQuote, getCodeSnippet } from '../utils/wordBank'

export function useTyping() {
  const dispatch = useDispatch()
  const typing = useSelector(s => s.typing)
  const settings = useSelector(s => s.settings)
  const inputRef = useRef(null)
  const timerRef = useRef(null)
  const prevStatusRef = useRef('idle')

  // Initialize words based on mode
  const initWords = useCallback(() => {
    let words = []
    if (settings.mode === 'time' || settings.mode === 'custom') {
      words = generateWords(120, {
        punctuation: settings.punctuation,
        numbers: settings.numbers,
      })
    } else if (settings.mode === 'words') {
      words = generateWords(settings.wordCount, {
        punctuation: settings.punctuation,
        numbers: settings.numbers,
      })
    } else if (settings.mode === 'quote') {
      words = getRandomQuote(settings.quoteLength)
    } else if (settings.mode === 'code') {
      words = getCodeSnippet()
    } else if (settings.mode === 'numbers') {
      words = generateWords(60, { numbers: true })
    }
    dispatch(setWords(words))
    dispatch(setTimeLeft(settings.timeLimit))
  }, [dispatch, settings])

  // Timer tick
  useEffect(() => {
    if (typing.status === 'running') {
      timerRef.current = setInterval(() => {
        dispatch(tick())
      }, 100)
    } else {
      clearInterval(timerRef.current)
    }
    return () => clearInterval(timerRef.current)
  }, [typing.status, dispatch])

  // Save result when finished
  useEffect(() => {
    if (typing.status === 'finished' && prevStatusRef.current === 'running') {
      const result = {
        wpm: typing.wpm,
        cpm: typing.cpm,
        accuracy: typing.accuracy,
        errors: typing.errors,
        correctChars: typing.correctChars,
        mode: settings.mode,
        timeLimit: settings.timeLimit,
        wpmHistory: typing.wpmHistory,
        keystrokeTimings: typing.keystrokeTimings,
      }
      dispatch(addResult(result))
    }
    prevStatusRef.current = typing.status
  }, [typing.status])

  // Focus input on mount
  useEffect(() => {
    initWords()
  }, [settings.mode, settings.timeLimit, settings.wordCount, settings.punctuation, settings.numbers, settings.quoteLength])

  const focusInput = useCallback(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = useCallback((e) => {
    const key = e.key

    // Prevent default for space
    if (key === ' ') e.preventDefault()

    // Restart with Tab or Ctrl+R
    if (key === 'Tab' || (e.ctrlKey && key === 'r')) {
      e.preventDefault()
      dispatch(resetTest())
      initWords()
      return
    }

    if (typing.status === 'finished') return

    // Start on first keypress
    if (typing.status === 'idle' && key.length === 1) {
      dispatch(startTest())
    }

    dispatch(setPressedKey(key))
    setTimeout(() => dispatch(setPressedKey(null)), 100)

    if (key === 'Backspace') {
      dispatch(backspace())
      return
    }

    if (key === ' ') {
      if (typing.currentCharIndex > 0) {
        dispatch(typeSpace())
      }
      return
    }

    if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      dispatch(typeChar({ char: key }))
    }
  }, [dispatch, typing.status, typing.currentCharIndex, initWords])

  const restart = useCallback(() => {
    dispatch(resetTest())
    initWords()
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [dispatch, initWords])

  return {
    typing,
    settings,
    inputRef,
    handleKeyDown,
    focusInput,
    restart,
  }
}
