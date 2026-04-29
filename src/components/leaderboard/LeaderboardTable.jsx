import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { addEntry } from '../../store/slices/leaderboardSlice'

export default function LeaderboardTable() {
  const { entries } = useSelector(s => s.leaderboard)
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const dispatch = useDispatch()
  const latestResult = useSelector(s => s.stats.history[0])

  const handleSubmit = () => {
    if (!name.trim() || !latestResult) return
    dispatch(addEntry({
      name: name.trim().slice(0, 20),
      wpm: latestResult.wpm,
      accuracy: latestResult.accuracy,
      mode: `${latestResult.timeLimit}s`,
    }))
    setSubmitted(true)
    setName('')
  }

  const getMedal = (i) => {
    if (i === 0) return '🥇'
    if (i === 1) return '🥈'
    if (i === 2) return '🥉'
    return `#${i + 1}`
  }

  return (
    <div className="w-full">
      {/* Submit section */}
      {latestResult && !submitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 mb-6 flex items-center gap-3"
          style={{ borderColor: 'rgba(0,245,255,0.3)' }}
        >
          <div style={{ color: 'var(--neon-cyan)' }} className="font-display text-sm">
            {latestResult.wpm} WPM · {latestResult.accuracy}%
          </div>
          <input
            type="text"
            placeholder="your name..."
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            maxLength={20}
            className="flex-1 bg-transparent border-b outline-none font-mono text-sm px-2 py-1"
            style={{
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
              caretColor: 'var(--neon-cyan)',
            }}
          />
          <motion.button
            onClick={handleSubmit}
            className="btn-neon-filled text-xs px-4 py-2"
            whileTap={{ scale: 0.95 }}
          >
            SUBMIT
          </motion.button>
        </motion.div>
      )}

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="grid grid-cols-5 px-6 py-3 border-b" style={{ borderColor: 'var(--glass-border)' }}>
          {['RANK', 'NAME', 'WPM', 'ACC', 'MODE'].map(h => (
            <span key={h} className="font-display text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
              {h}
            </span>
          ))}
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--glass-border)' }}>
          <AnimatePresence>
            {entries.slice(0, 20).map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="grid grid-cols-5 px-6 py-3.5 hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-display text-sm" style={{ color: i < 3 ? 'var(--neon-cyan)' : 'var(--text-muted)' }}>
                  {getMedal(i)}
                </span>
                <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
                  {entry.name}
                </span>
                <span
                  className="font-display text-sm font-bold"
                  style={{
                    color: entry.wpm >= 100 ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                    textShadow: entry.wpm >= 100 ? '0 0 10px var(--neon-cyan)' : 'none',
                  }}
                >
                  {entry.wpm}
                </span>
                <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {entry.accuracy}%
                </span>
                <span
                  className="font-display text-xs px-2 py-0.5 rounded w-fit"
                  style={{ background: 'rgba(0,245,255,0.08)', color: 'var(--neon-cyan)', border: '1px solid rgba(0,245,255,0.2)' }}
                >
                  {entry.mode}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
