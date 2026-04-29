import { motion } from 'framer-motion'
import StatsHistory from '../components/stats/StatsHistory'

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold tracking-widest" style={{ color: 'var(--neon-purple)', textShadow: '0 0 20px var(--neon-purple)' }}>
            YOUR STATS
          </h1>
          <p className="font-body text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
            Progress tracking · stored locally
          </p>
        </div>
        <StatsHistory />
      </motion.div>
    </div>
  )
}
