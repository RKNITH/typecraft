import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { setSetting } from '../../store/slices/settingsSlice'

const SETTING_GROUPS = [
  {
    title: 'APPEARANCE',
    settings: [
      {
        key: 'font',
        label: 'Font',
        type: 'select',
        options: [
          { value: 'jetbrains', label: 'JetBrains Mono' },
          { value: 'fira', label: 'Fira Code' },
          { value: 'mono', label: 'System Mono' },
        ],
      },
      {
        key: 'caretStyle',
        label: 'Caret Style',
        type: 'select',
        options: [
          { value: 'line', label: 'Line' },
          { value: 'block', label: 'Block' },
          { value: 'underline', label: 'Underline' },
          { value: 'off', label: 'Off' },
        ],
      },
    ],
  },
  {
    title: 'BEHAVIOR',
    settings: [
      { key: 'smoothCaret', label: 'Smooth Caret', type: 'toggle' },
      { key: 'showLiveWPM', label: 'Live WPM', type: 'toggle' },
      { key: 'showProgress', label: 'Progress Bar', type: 'toggle' },
      { key: 'soundEnabled', label: 'Sound Feedback', type: 'toggle' },
    ],
  },
  {
    title: 'ACCESSIBILITY',
    settings: [
      { key: 'colorBlindMode', label: 'Color Blind Mode', type: 'toggle' },
    ],
  },
]

export default function SettingsPanel() {
  const dispatch = useDispatch()
  const settings = useSelector(s => s.settings)

  const handleChange = (key, value) => {
    dispatch(setSetting({ key, value }))
  }

  return (
    <div className="space-y-6">
      {SETTING_GROUPS.map((group, gi) => (
        <motion.div
          key={group.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: gi * 0.1 }}
          className="glass-card p-5"
        >
          <div className="font-display text-xs tracking-widest mb-4 pb-3 border-b" style={{ color: 'var(--neon-cyan)', borderColor: 'var(--glass-border)' }}>
            {group.title}
          </div>
          <div className="space-y-4">
            {group.settings.map(setting => (
              <div key={setting.key} className="flex items-center justify-between">
                <span className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {setting.label}
                </span>

                {setting.type === 'toggle' && (
                  <ToggleSwitch
                    value={settings[setting.key]}
                    onChange={v => handleChange(setting.key, v)}
                  />
                )}

                {setting.type === 'select' && (
                  <select
                    value={settings[setting.key]}
                    onChange={e => handleChange(setting.key, e.target.value)}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg outline-none cursor-pointer"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {setting.options.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Keyboard shortcut reference */}
      <div className="glass-card p-5">
        <div className="font-display text-xs tracking-widest mb-4" style={{ color: 'var(--neon-cyan)' }}>
          SHORTCUTS
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            ['Tab', 'Restart test'],
            ['Esc', 'Focus input'],
            ['Space', 'Next word'],
            ['Backspace', 'Delete char'],
          ].map(([key, desc]) => (
            <div key={key} className="flex items-center gap-3">
              <kbd
                className="font-mono text-xs px-2 py-1 rounded"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--neon-cyan)',
                }}
              >
                {key}
              </kbd>
              <span className="font-body text-xs" style={{ color: 'var(--text-muted)' }}>{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ToggleSwitch({ value, onChange }) {
  return (
    <motion.button
      onClick={() => onChange(!value)}
      className="relative w-11 h-6 rounded-full transition-colors"
      style={{
        background: value ? 'var(--neon-cyan)' : 'var(--bg-card)',
        border: `1px solid ${value ? 'var(--neon-cyan)' : 'var(--glass-border)'}`,
        boxShadow: value ? '0 0 10px rgba(0,245,255,0.3)' : 'none',
      }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full"
        style={{ background: value ? '#000' : 'var(--text-muted)' }}
        animate={{ x: value ? 20 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </motion.button>
  )
}
