import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { setSetting, setMode } from '../../store/slices/settingsSlice'

const MODES = [
  { key: 'time', icon: '⏱', label: 'time' },
  { key: 'words', icon: '☰', label: 'words' },
  { key: 'quote', icon: '"', label: 'quote' },
  { key: 'code', icon: '</>', label: 'code' },
  { key: 'numbers', icon: '#', label: 'numbers' },
]

const TIME_OPTIONS = [15, 30, 60, 120]
const WORD_OPTIONS = [10, 25, 50, 100]
const QUOTE_OPTIONS = ['short', 'medium', 'long']

export default function ModeSelector({ onRestart }) {
  const dispatch = useDispatch()
  const { mode, timeLimit, wordCount, quoteLength, punctuation, numbers } = useSelector(s => s.settings)

  const handleMode = (m) => {
    dispatch(setMode(m))
    onRestart()
  }

  const handleTime = (t) => {
    dispatch(setSetting({ key: 'timeLimit', value: t }))
    onRestart()
  }

  const handleWordCount = (w) => {
    dispatch(setSetting({ key: 'wordCount', value: w }))
    onRestart()
  }

  const handleQuoteLength = (l) => {
    dispatch(setSetting({ key: 'quoteLength', value: l }))
    onRestart()
  }

  const togglePunctuation = () => {
    dispatch(setSetting({ key: 'punctuation', value: !punctuation }))
    onRestart()
  }

  const toggleNumbers = () => {
    dispatch(setSetting({ key: 'numbers', value: !numbers }))
    onRestart()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-3"
    >
      {/* Toggles */}
      <div className="flex items-center gap-1">
        {(mode === 'time' || mode === 'words') && (
          <>
            <button
              onClick={togglePunctuation}
              className={`btn-neon text-xs ${punctuation ? 'active' : ''}`}
              style={{ padding: '5px 12px', fontSize: '11px' }}
            >
              @ punctuation
            </button>
            <button
              onClick={toggleNumbers}
              className={`btn-neon text-xs ${numbers ? 'active' : ''}`}
              style={{ padding: '5px 12px', fontSize: '11px' }}
            >
              # numbers
            </button>
          </>
        )}
      </div>

      {/* Mode Selector */}
      <div
        className="glass-card flex items-center gap-1 p-1.5"
        style={{ border: '1px solid var(--glass-border)' }}
      >
        {MODES.map(m => (
          <motion.button
            key={m.key}
            onClick={() => handleMode(m.key)}
            className="relative px-4 py-2 rounded-lg font-display text-xs tracking-wider transition-all"
            style={{
              color: mode === m.key ? 'var(--neon-cyan)' : 'var(--text-muted)',
              background: mode === m.key ? 'rgba(0,245,255,0.1)' : 'transparent',
            }}
            whileHover={{ color: 'var(--text-primary)' }}
            whileTap={{ scale: 0.95 }}
          >
            {mode === m.key && (
              <motion.div
                layoutId="mode-bg"
                className="absolute inset-0 rounded-lg"
                style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.25)' }}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
              />
            )}
            <span className="relative z-10">{m.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Sub-options */}
      <div className="flex items-center gap-1">
        {mode === 'time' && TIME_OPTIONS.map(t => (
          <SubOption key={t} active={timeLimit === t} onClick={() => handleTime(t)}>
            {t}s
          </SubOption>
        ))}
        {mode === 'words' && WORD_OPTIONS.map(w => (
          <SubOption key={w} active={wordCount === w} onClick={() => handleWordCount(w)}>
            {w}
          </SubOption>
        ))}
        {mode === 'quote' && QUOTE_OPTIONS.map(l => (
          <SubOption key={l} active={quoteLength === l} onClick={() => handleQuoteLength(l)}>
            {l}
          </SubOption>
        ))}
      </div>
    </motion.div>
  )
}

function SubOption({ children, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="font-display text-xs tracking-widest px-3 py-1.5 rounded-md transition-all"
      style={{
        color: active ? 'var(--neon-cyan)' : 'var(--text-muted)',
        background: active ? 'rgba(0,245,255,0.1)' : 'transparent',
        border: `1px solid ${active ? 'rgba(0,245,255,0.3)' : 'transparent'}`,
        boxShadow: active ? '0 0 10px rgba(0,245,255,0.15)' : 'none',
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  )
}
