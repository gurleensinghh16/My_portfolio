import { motion } from 'motion/react'
import './RevealText.css'

// shows text one letter at a time, then sends a colour flash across it
export default function RevealText({ text, delay = 0 }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="reveal" aria-hidden="true">
        {[...text].map((char, i) => (
          <span className="reveal-mask" key={i}>
            <motion.span
              className="reveal-char"
              style={{ animationDelay: `${delay + 1.2 + i * 0.06}s` }}
              initial={{ y: '115%', rotate: 12 }}
              animate={{ y: '0%', rotate: 0 }}
              transition={{ delay: delay + i * 0.05, type: 'spring', stiffness: 160, damping: 16 }}
            >
              {char === ' ' ? '\u00a0' : char}
            </motion.span>
          </span>
        ))}
      </span>
    </>
  )
}