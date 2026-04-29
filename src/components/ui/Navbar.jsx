import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import { setTheme } from '../../store/slices/settingsSlice'

const NAV_LINKS = [
  { to: '/', label: 'TYPE' },
  { to: '/leaderboard', label: 'BOARD' },
  { to: '/profile', label: 'STATS' },
  { to: '/settings', label: 'CONFIG' },
]

const THEMES = [
  { key: 'dark', label: '◉', color: '#00f5ff' },
  { key: 'light', label: '◎', color: '#0066ff' },
  { key: 'amber', label: '◈', color: '#ffd700' },
]

export default function Navbar() {
  const dispatch = useDispatch()
  const { theme } = useSelector(s => s.settings)
  const location = useLocation()

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 flex items-center justify-between px-6 py-4"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="relative">
          <span
            className="font-display text-2xl font-bold tracking-widest"
            style={{ color: 'var(--neon-cyan)', textShadow: '0 0 20px var(--neon-cyan)' }}
          >
            TYPE
          </span>
          <span
            className="font-display text-2xl font-bold tracking-widest"
            style={{ color: 'var(--neon-purple)', textShadow: '0 0 20px var(--neon-purple)' }}
          >
            CRAFT
          </span>
        </div>
        <div
          className="w-1.5 h-1.5 rounded-full animate-pulse-neon"
          style={{ background: 'var(--neon-cyan)' }}
        />
      </Link>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-1">
        {NAV_LINKS.map(link => (
          <Link key={link.to} to={link.to}>
            <motion.div
              className="relative px-4 py-2 font-display text-xs tracking-widest cursor-pointer"
              style={{
                color: location.pathname === link.to ? 'var(--neon-cyan)' : 'var(--text-muted)',
              }}
              whileHover={{ color: 'var(--neon-cyan)' }}
              transition={{ duration: 0.15 }}
            >
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-md"
                  style={{
                    background: 'rgba(0,245,255,0.08)',
                    border: '1px solid rgba(0,245,255,0.2)',
                  }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Theme switcher */}
      <div className="flex items-center gap-2">
        {THEMES.map(t => (
          <motion.button
            key={t.key}
            onClick={() => dispatch(setTheme(t.key))}
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs transition-all"
            style={{
              color: t.color,
              background: theme === t.key ? `${t.color}20` : 'transparent',
              border: `1px solid ${theme === t.key ? t.color : 'transparent'}`,
              boxShadow: theme === t.key ? `0 0 10px ${t.color}40` : 'none',
            }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            title={`${t.key} theme`}
          >
            {t.label}
          </motion.button>
        ))}
      </div>
    </motion.nav>
  )
}
