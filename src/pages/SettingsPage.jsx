import { motion } from 'framer-motion'
import SettingsPanel from '../components/ui/SettingsPanel'

export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold tracking-widest" style={{ color: 'var(--neon-green)', textShadow: '0 0 20px var(--neon-green)' }}>
            CONFIG
          </h1>
          <p className="font-body text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
            Customize your TypeCraft experience
          </p>
        </div>
        <SettingsPanel />
      </motion.div>
    </div>
  )
}
