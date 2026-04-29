import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card px-3 py-2 text-xs font-mono">
      <div style={{ color: 'var(--neon-cyan)' }}>{payload[0]?.value} wpm</div>
      {payload[1] && <div style={{ color: 'var(--neon-purple)' }}>{payload[1]?.value}% acc</div>}
    </div>
  )
}

export default function ResultsScreen({ onRestart }) {
  const { wpm, cpm, accuracy, errors, correctChars, wpmHistory, keystrokeTimings } = useSelector(s => s.typing)
  const { streak } = useSelector(s => s.stats)

  const chartData = wpmHistory.map((d, i) => ({
    time: `${d.time}s`,
    wpm: d.wpm,
    acc: d.accuracy,
  }))

  // Rhythm: calculate consistency from keystroke timings
  const avgTiming = keystrokeTimings.length
    ? keystrokeTimings.reduce((a, b) => a + b, 0) / keystrokeTimings.length
    : 0
  const variance = keystrokeTimings.length
    ? Math.sqrt(keystrokeTimings.reduce((a, b) => a + (b - avgTiming) ** 2, 0) / keystrokeTimings.length)
    : 0
  const consistency = Math.max(0, Math.round(100 - (variance / Math.max(avgTiming, 1)) * 30))

  const stats = [
    { label: 'WPM', value: wpm, accent: '#00f5ff', glow: 'rgba(0,245,255,0.4)' },
    { label: 'CPM', value: cpm, accent: '#bf00ff', glow: 'rgba(191,0,255,0.4)' },
    { label: 'ACCURACY', value: `${accuracy}%`, accent: '#39ff14', glow: 'rgba(57,255,20,0.4)' },
    { label: 'ERRORS', value: errors, accent: '#ff006e', glow: 'rgba(255,0,110,0.4)' },
    { label: 'CONSISTENCY', value: `${consistency}%`, accent: '#ffd700', glow: 'rgba(255,215,0,0.4)' },
    { label: 'STREAK', value: `${streak.current}d`, accent: '#ff6600', glow: 'rgba(255,102,0,0.4)' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Main stats grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card p-4 flex flex-col items-center gap-1"
            style={{ borderColor: `${stat.accent}30` }}
          >
            <span className="font-display text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
              {stat.label}
            </span>
            <span
              className="font-display text-3xl font-bold tabular-nums"
              style={{ color: stat.accent, textShadow: `0 0 20px ${stat.glow}` }}
            >
              {stat.value}
            </span>
          </motion.div>
        ))}
      </div>

      {/* WPM Chart */}
      {chartData.length > 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5 mb-4"
        >
          <div className="font-display text-xs tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>
            WPM / ACCURACY OVER TIME
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="wpmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#bf00ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#bf00ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="wpm" stroke="#00f5ff" strokeWidth={2} fill="url(#wpmGrad)" dot={false} />
              <Area type="monotone" dataKey="acc" stroke="#bf00ff" strokeWidth={2} fill="url(#accGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center justify-center gap-4 mt-4"
      >
        <motion.button
          onClick={onRestart}
          className="btn-neon-filled flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>↺ RETRY</span>
          <span className="text-xs opacity-70">[TAB]</span>
        </motion.button>
        <motion.button
          onClick={onRestart}
          className="btn-neon"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          NEW TEST
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
