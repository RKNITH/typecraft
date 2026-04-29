import { motion, AnimatePresence } from 'framer-motion'
import { useSelector } from 'react-redux'

export default function LiveStats() {
  const { wpm, cpm, accuracy, errors, timeLeft, timeDuration, status } = useSelector(s => s.typing)
  const { mode, showLiveWPM, showProgress } = useSelector(s => s.settings)

  const progress = mode === 'time' ? ((timeDuration - timeLeft) / timeDuration) * 100 : 0

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Stats row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* WPM */}
          {showLiveWPM && (
            <StatBubble label="wpm" value={wpm} accent="cyan" active={status === 'running'} />
          )}
          {/* Accuracy */}
          <StatBubble label="acc" value={`${accuracy}%`} accent="purple" active={status === 'running'} />
          {/* Errors */}
          <StatBubble label="err" value={errors} accent="pink" active={errors > 0} />
        </div>

        {/* Timer */}
        {mode === 'time' && (
          <motion.div
            className="font-display text-5xl font-bold tabular-nums"
            style={{
              color: timeLeft <= 10 && status === 'running' ? 'var(--incorrect)' : 'var(--neon-cyan)',
              textShadow: `0 0 20px ${timeLeft <= 10 && status === 'running' ? 'var(--neon-pink)' : 'var(--neon-cyan)'}`,
            }}
            animate={timeLeft <= 5 && status === 'running' ? { scale: [1, 1.05, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            {Math.ceil(timeLeft)}
          </motion.div>
        )}
      </div>

      {/* Progress bar */}
      {showProgress && mode === 'time' && (
        <div
          className="w-full rounded-full overflow-hidden"
          style={{ height: '3px', background: 'rgba(255,255,255,0.05)' }}
        >
          <motion.div
            className="progress-bar h-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      )}
    </div>
  )
}

function StatBubble({ label, value, accent, active }) {
  const colors = {
    cyan: 'var(--neon-cyan)',
    purple: 'var(--neon-purple)',
    pink: 'var(--neon-pink)',
    green: 'var(--neon-green)',
  }
  const color = colors[accent] || colors.cyan

  return (
    <div className="flex flex-col items-start">
      <span className="font-display text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
        {label}
      </span>
      <motion.span
        className="font-display text-2xl font-bold tabular-nums"
        style={{
          color: active ? color : 'var(--text-secondary)',
          textShadow: active ? `0 0 15px ${color}60` : 'none',
        }}
        key={value}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1 }}
      >
        {value}
      </motion.span>
    </div>
  )
}
