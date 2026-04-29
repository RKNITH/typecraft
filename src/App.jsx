import { useEffect, Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import Navbar from './components/ui/Navbar'
import ParticleBackground from './components/ui/ParticleBackground'

const HomePage = lazy(() => import('./pages/HomePage'))
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="font-display text-sm tracking-widest animate-pulse" style={{ color: 'var(--neon-cyan)' }}>
      LOADING...
    </div>
  </div>
)

export default function App() {
  const { theme } = useSelector(s => s.settings)
  const location = useLocation()

  // Apply theme class
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('theme-light', 'theme-dark', 'theme-amber')
    if (theme === 'light') root.classList.add('theme-light')
    else if (theme === 'amber') root.classList.add('theme-amber')
  }, [theme])

  return (
    <div className={`min-h-screen bg-gradient-aurora relative`}>
      {/* Particle background */}
      <ParticleBackground />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'linear-gradient(rgba(0,245,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div
        className="fixed pointer-events-none z-0 rounded-full animate-glow-pulse"
        style={{
          width: '600px',
          height: '600px',
          top: '-200px',
          left: '-200px',
          background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="fixed pointer-events-none z-0 rounded-full animate-glow-pulse"
        style={{
          width: '600px',
          height: '600px',
          bottom: '-200px',
          right: '-200px',
          background: 'radial-gradient(circle, rgba(191,0,255,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animationDelay: '1s',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <PageTransition>
                      <HomePage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/leaderboard"
                  element={
                    <PageTransition>
                      <LeaderboardPage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <PageTransition>
                      <ProfilePage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <PageTransition>
                      <SettingsPage />
                    </PageTransition>
                  }
                />
              </Routes>
            </Suspense>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="text-center py-6 mt-4">
          <span className="font-display text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
            TYPECRAFT · made for speed
          </span>
        </footer>
      </div>
    </div>
  )
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
