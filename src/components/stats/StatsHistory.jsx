import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { clearHistory } from '../../store/slices/statsSlice'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function StatsHistory() {
  const dispatch = useDispatch()
  const { history, allTimeStats, streak } = useSelector(s => s.stats)

  const chartData = history
    .slice(0, 30)
    .reverse()
    .map((h, i) => ({ i: i + 1, wpm: h.wpm, acc: h.accuracy }))

  return (
    <div className="space-y-6">
      {/* All-time stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'TESTS', value: allTimeStats.testsCompleted, color: '#00f5ff' },
          { label: 'BEST WPM', value: allTimeStats.bestWPM, color: '#bf00ff' },
          { label: 'AVG WPM', value: allTimeStats.avgWPM, color: '#39ff14' },
          { label: 'STREAK', value: `${streak.current}d / ${streak.best}d`, color: '#ffd700' },
        ].map(stat => (
          <motion.div
            key={stat.label}
            className="glass-card p-4 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div className="font-display text-xs tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
              {stat.label}
            </div>
            <div className="font-display text-3xl font-bold" style={{ color: stat.color, textShadow: `0 0 15px ${stat.color}60` }}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* WPM trend chart */}
      {chartData.length > 1 && (
        <div className="glass-card p-5">
          <div className="font-display text-xs tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>
            WPM TREND (last {chartData.length} tests)
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="histWpm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="i" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--glass-border)', borderRadius: 8 }}
                labelStyle={{ color: 'var(--text-muted)' }}
                itemStyle={{ color: 'var(--neon-cyan)' }}
              />
              <Area type="monotone" dataKey="wpm" stroke="#00f5ff" fill="url(#histWpm)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* History table */}
      {history.length > 0 && (
        <div className="glass-card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--glass-border)' }}>
            <span className="font-display text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
              RECENT TESTS
            </span>
            <button
              onClick={() => dispatch(clearHistory())}
              className="font-display text-xs tracking-wider px-3 py-1 rounded"
              style={{ color: 'var(--neon-pink)', border: '1px solid rgba(255,0,110,0.3)' }}
            >
              CLEAR
            </button>
          </div>
          <div className="divide-y max-h-80 overflow-y-auto" style={{ borderColor: 'var(--glass-border)' }}>
            {history.slice(0, 20).map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="flex items-center justify-between px-6 py-3 hover:bg-white/[0.02]"
              >
                <div className="flex items-center gap-6">
                  <span className="font-display text-xl font-bold" style={{ color: 'var(--neon-cyan)', minWidth: 60 }}>
                    {h.wpm}
                  </span>
                  <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {h.accuracy}%
                  </span>
                  <span className="font-display text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(0,245,255,0.08)', color: 'var(--text-muted)', border: '1px solid var(--glass-border)' }}>
                    {h.mode} · {h.timeLimit}s
                  </span>
                </div>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  {new Date(h.date).toLocaleDateString()}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {history.length === 0 && (
        <div className="text-center py-16" style={{ color: 'var(--text-muted)' }}>
          <div className="font-display text-4xl mb-3">⌨</div>
          <div className="font-display text-sm tracking-widest">NO TESTS YET</div>
          <div className="font-body text-xs mt-2">Complete a typing test to see your stats</div>
        </div>
      )}
    </div>
  )
}
