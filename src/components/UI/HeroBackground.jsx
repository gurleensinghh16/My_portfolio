import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import './HeroBackground.css'

export default function HeroBackground({ word }) {
  const ref = useRef(null)

  // store the cursor position as CSS variables; CSS draws the spotlight there
  useEffect(() => {
    function follow(event) {
      const box = ref.current.getBoundingClientRect()
      ref.current.style.setProperty('--x', `${event.clientX - box.left}px`)
      ref.current.style.setProperty('--y', `${event.clientY - box.top}px`)
    }

    window.addEventListener('pointermove', follow)
    return () => window.removeEventListener('pointermove', follow)
  }, [])

  return (
    <div ref={ref} className="hero-bg" aria-hidden="true">
      <div className="hero-grid" />
      <div className="hero-grid hero-grid-lit" />
      <motion.span
        className="hero-word"
        initial={{ opacity: 0, x: '-50%' }}
        animate={{ opacity: 1, x: ['-53%', '-47%', '-53%'] }}
        transition={{
          opacity: { duration: 1.5, delay: 0.5 },
          x: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {word}
      </motion.span>
    </div>
  )
}