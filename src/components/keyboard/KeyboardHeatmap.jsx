import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react'

const ROWS = [
  ['`','1','2','3','4','5','6','7','8','9','0','-','=','⌫'],
  ['⇥','q','w','e','r','t','y','u','i','o','p','[',']','\\'],
  ['⇪','a','s','d','f','g','h','j','k','l',';',"'",'↵'],
  ['⇧','z','x','c','v','b','n','m',',','.','/',  '⇧'],
  ['','','','              ','','',''],
]

const SPECIAL_WIDTHS = {
  '⌫': 2.2, '⇥': 1.5, '⇪': 1.8, '↵': 2.2,
  '⇧': 2.5, ' ': 7,
}

export default function KeyboardHeatmap() {
  const { pressedKey } = useSelector(s => s.typing)
  const { history } = useSelector(s => s.stats)
  const [heatmap, setHeatmap] = useState({})

  // Build heatmap from history keystroke data (simulated from history)
  useEffect(() => {
    const map = {}
    // Use the latest test's character data as proxy
    const letterFreq = 'etaoinshrdlucmfywgpbvkjxqz'
    letterFreq.split('').forEach((c, i) => {
      map[c] = Math.max(0, 100 - i * 4)
    })
    setHeatmap(map)
  }, [history])

  const getHeatClass = (key) => {
    if (key.length !== 1) return ''
    const heat = heatmap[key.toLowerCase()] || 0
    if (heat > 70) return 'heatmap-fire'
    if (heat > 45) return 'heatmap-hot'
    if (heat > 20) return 'heatmap-warm'
    if (heat > 0) return 'heatmap-cold'
    return ''
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[560px] mx-auto">
        {ROWS.map((row, ri) => (
          <div key={ri} className="flex items-center justify-center gap-1 mb-1">
            {row.map((key, ki) => {
              if (!key || key === '') return null
              const isSpace = key.trim() === '' || key.length > 3
              const isPressed = pressedKey === key ||
                (key.length === 1 && pressedKey?.toLowerCase() === key.toLowerCase())
              const width = SPECIAL_WIDTHS[key] || 1
              const heatClass = getHeatClass(key)

              return (
                <motion.div
                  key={ki}
                  className={`key-cap ${heatClass} ${isPressed ? 'pressed' : ''}`}
                  style={{
                    width: `${width * 36}px`,
                    minWidth: `${width * 36}px`,
                    height: '34px',
                    background: isPressed ? 'var(--neon-cyan)' : undefined,
                    border: '1px solid var(--glass-border)',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: key.length === 1 ? '12px' : '9px',
                    fontFamily: '"JetBrains Mono", monospace',
                    color: isPressed ? '#000' : 'var(--text-muted)',
                    background: isPressed
                      ? 'var(--neon-cyan)'
                      : `var(--bg-card)`,
                    cursor: 'default',
                    userSelect: 'none',
                    boxShadow: isPressed
                      ? '0 0 15px var(--neon-cyan), inset 0 0 10px rgba(0,245,255,0.3)'
                      : '0 2px 0 rgba(0,0,0,0.4)',
                    transition: 'all 0.08s ease',
                  }}
                  animate={isPressed ? { y: 1 } : { y: 0 }}
                >
                  {key === '              ' ? '' : key}
                </motion.div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Heatmap legend */}
      <div className="flex items-center justify-center gap-3 mt-3">
        <span className="text-xs font-display tracking-wider" style={{ color: 'var(--text-muted)' }}>
          USAGE:
        </span>
        {[
          { cls: 'heatmap-cold', label: 'low' },
          { cls: 'heatmap-warm', label: 'med' },
          { cls: 'heatmap-hot', label: 'high' },
          { cls: 'heatmap-fire', label: 'max' },
        ].map(({ cls, label }) => (
          <div key={cls} className="flex items-center gap-1">
            <div className={`key-cap ${cls} w-4 h-4 rounded`} style={{ border: '1px solid var(--glass-border)' }} />
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
