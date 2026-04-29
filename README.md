# TypeCraft ⌨️

> A futuristic, immersive typing speed test application built with React + Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Multiple Modes**: Time (15/30/60/120s), Word Count, Quote, Code, Numbers
- **Real-time Analytics**: Live WPM, CPM, Accuracy, Error tracking
- **Animated Results**: WPM/Accuracy charts with smooth animations
- **Keyboard Heatmap**: Visualize which keys you press most
- **Leaderboard**: Local leaderboard — no login required
- **Streak System**: Daily practice streak tracking
- **History**: Last 100 test results stored locally
- **3 Themes**: Dark (neon), Light, Amber
- **Smooth Caret**: Spring-animated caret with multiple styles
- **Particle Background**: Interactive canvas particles
- **Glassmorphism UI**: Premium frosted glass aesthetic
- **Responsive**: Mobile-first layout

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎮 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Restart test |
| `Space` | Next word |
| `Backspace` | Delete character |

## 🗂 Folder Structure

```
src/
  components/
    ui/          # Navbar, ParticleBackground, SettingsPanel
    typing/      # ModeSelector, TypingArea, LiveStats, ResultsScreen
    keyboard/    # KeyboardHeatmap
    stats/       # StatsHistory
    leaderboard/ # LeaderboardTable
  hooks/         # useTyping (core game logic)
  pages/         # HomePage, LeaderboardPage, ProfilePage, SettingsPage
  store/
    slices/      # typingSlice, settingsSlice, statsSlice, leaderboardSlice
  utils/         # wordBank (word lists, quotes, code snippets)
```

## 🔧 Tech Stack

- **React 18** + Vite
- **Redux Toolkit** — state management
- **Framer Motion** — animations
- **Tailwind CSS v3** — styling
- **Recharts** — analytics graphs
- **React Router v6** — navigation
- **LocalStorage** — persistence (no backend needed)

## 📱 Browser Support

Chrome, Firefox, Safari, Edge (modern versions)
