import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { useTyping } from '../hooks/useTyping'
import ModeSelector from '../components/typing/ModeSelector'
import TypingArea from '../components/typing/TypingArea'
import LiveStats from '../components/typing/LiveStats'
import ResultsScreen from '../components/typing/ResultsScreen'
import KeyboardHeatmap from '../components/keyboard/KeyboardHeatmap'

export default function HomePage() {
  const { typing, inputRef, handleKeyDown, focusInput, restart } = useTyping()
  const { status } = typing

  useEffect(() => {
    const timer = setTimeout(() => focusInput(), 200)
    return () => clearTimeout(timer)
  }, [])

  // Global tab key handler
  useEffect(() => {
    const handleGlobal = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault()
        restart()
      }
    }
    window.addEventListener('keydown', handleGlobal)
    return () => window.removeEventListener('keydown', handleGlobal)
  }, [restart])

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4 pb-8">
      <div className="w-full max-w-4xl">
        <AnimatePresence mode="wait">
          {status === 'finished' ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
            >
              <ResultsScreen onRestart={restart} />
            </motion.div>
          ) : (
            <motion.div
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Mode selector - hide when running */}
              <AnimatePresence>
                {status === 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ModeSelector onRestart={restart} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stats */}
              <LiveStats />

              {/* Typing area */}
              <motion.div
                className="glass-card p-8"
                onClick={focusInput}
                animate={{
                  boxShadow: status === 'running'
                    ? '0 0 40px rgba(0,245,255,0.08), inset 0 0 40px rgba(0,245,255,0.02)'
                    : 'none'
                }}
              >
                <TypingArea
                  onKeyDown={handleKeyDown}
                  inputRef={inputRef}
                  onFocus={focusInput}
                />
              </motion.div>

              {/* Restart hint */}
              <AnimatePresence>
                {status === 'idle' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <span className="font-mono text-xs tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      start typing · <kbd className="px-1.5 py-0.5 rounded text-xs" style={{ border: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>TAB</kbd> to restart
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Keyboard heatmap */}
        {status !== 'running' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 mt-8"
          >
            <div className="font-display text-xs tracking-widest mb-5" style={{ color: 'var(--text-muted)' }}>
              KEYBOARD HEATMAP
            </div>
            <KeyboardHeatmap />
          </motion.div>
        )}
      </div>
    </div>
  )
}
