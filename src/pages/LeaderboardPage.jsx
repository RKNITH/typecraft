import { motion } from 'framer-motion'
import LeaderboardTable from '../components/leaderboard/LeaderboardTable'

export default function LeaderboardPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold tracking-widest" style={{ color: 'var(--neon-cyan)', textShadow: '0 0 20px var(--neon-cyan)' }}>
            LEADERBOARD
          </h1>
          <p className="font-body text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
            Top typists of all time · no login required
          </p>
        </div>
        <LeaderboardTable />
      </motion.div>
    </div>
  )
}
