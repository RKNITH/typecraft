import { useEffect, useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { startTest } from '../../store/slices/typingSlice'

export default function TypingArea({ onKeyDown, inputRef, onFocus }) {
  const dispatch = useDispatch()
  const { words, currentWordIndex, currentCharIndex, typedWords, status } = useSelector(s => s.typing)
  const { caretStyle, smoothCaret, font } = useSelector(s => s.settings)
  const containerRef = useRef(null)
  const caretRef = useRef(null)
  const wordRefs = useRef([])
  const [focused, setFocused] = useState(true)
  const [caretPos, setCaretPos] = useState({ top: 0, left: 0 })
  const [visibleLine, setVisibleLine] = useState(0)

  const fontFamilies = {
    jetbrains: '"JetBrains Mono", monospace',
    fira: '"Fira Code", monospace',
    mono: 'monospace',
  }

  // Update caret position
  const updateCaret = useCallback(() => {
    if (!containerRef.current) return
    const wordEl = wordRefs.current[currentWordIndex]
    if (!wordEl) return

    const chars = wordEl.querySelectorAll('.char')
    let targetEl = chars[currentCharIndex] || chars[chars.length - 1]

    if (!targetEl) return

    const containerRect = containerRef.current.getBoundingClientRect()
    const targetRect = targetEl.getBoundingClientRect()

    let left = targetRect.left - containerRect.left
    if (currentCharIndex >= chars.length) {
      left = targetRect.right - containerRect.left
    }
    const top = targetRect.top - containerRect.top

    setCaretPos({ top, left })

    // Scroll lines
    const wordTop = targetRect.top - containerRect.top
    if (wordTop > containerRect.height * 0.45) {
      setVisibleLine(prev => prev + 1)
    }
  }, [currentWordIndex, currentCharIndex])

  useEffect(() => {
    updateCaret()
  }, [currentWordIndex, currentCharIndex, updateCaret])

  // Scroll behavior
  useEffect(() => {
    if (!containerRef.current || !wordRefs.current[currentWordIndex]) return
    const wordEl = wordRefs.current[currentWordIndex]
    const containerRect = containerRef.current.getBoundingClientRect()
    const wordRect = wordEl.getBoundingClientRect()
    const relativeTop = wordRect.top - containerRect.top

    if (relativeTop > containerRect.height * 0.55) {
      wordEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [currentWordIndex])

  if (!words.length) return null

  return (
    <div
      className={`relative cursor-text ${caretStyle === 'block' ? 'caret-block' : ''} ${caretStyle === 'underline' ? 'caret-underline' : ''}`}
      onClick={() => {
        inputRef.current?.focus()
        setFocused(true)
      }}
    >
      {/* Unfocused overlay */}
      <AnimatePresence>
        {!focused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center z-20 rounded-xl"
            style={{ background: 'rgba(3,7,18,0.7)', backdropFilter: 'blur(4px)' }}
            onClick={() => {
              inputRef.current?.focus()
              setFocused(true)
            }}
          >
            <div className="text-center">
              <div className="font-display text-sm tracking-widest" style={{ color: 'var(--neon-cyan)' }}>
                CLICK TO FOCUS
              </div>
              <div className="font-body text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                TAB to restart · SPACE to advance
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden input */}
      <input
        ref={inputRef}
        className="typing-input-hidden"
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        readOnly
        aria-label="Typing input"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
      />

      {/* Words */}
      <div
        ref={containerRef}
        className="typing-area relative overflow-hidden select-none"
        style={{
          fontFamily: fontFamilies[font] || fontFamilies.jetbrains,
          maxHeight: '7.5em',
          lineHeight: '2.5em',
        }}
      >
        <div className="flex flex-wrap gap-x-3 gap-y-0">
          {words.map((word, wi) => (
            <span
              key={wi}
              ref={el => wordRefs.current[wi] = el}
              className={`word inline-flex ${
                wi < currentWordIndex && typedWords[wi]?.some(c => c === 'incorrect' || c === 'skipped')
                  ? 'incorrect-word'
                  : ''
              }`}
            >
              {word.split('').map((char, ci) => {
                const charState = typedWords[wi]?.[ci]
                let className = 'char'
                if (charState === 'correct') className += ' correct'
                else if (charState === 'incorrect') className += ' incorrect'
                else if (wi === currentWordIndex && ci === currentCharIndex) className += ' current'
                return (
                  <span key={ci} className={className} data-char={char}>
                    {char}
                  </span>
                )
              })}
            </span>
          ))}
        </div>

        {/* Caret */}
        {caretStyle !== 'off' && (
          <motion.div
            ref={caretRef}
            className="typing-caret"
            style={{
              top: caretPos.top,
              left: caretPos.left,
            }}
            animate={smoothCaret ? {
              top: caretPos.top,
              left: caretPos.left,
            } : {}}
            transition={smoothCaret ? {
              type: 'spring',
              stiffness: 500,
              damping: 35,
              mass: 0.5,
            } : { duration: 0 }}
          />
        )}
      </div>
    </div>
  )
}
