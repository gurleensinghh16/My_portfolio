import { motion, useMotionValue, useSpring } from 'motion/react'

// pulls its content gently toward the mouse
export default function Magnetic({ children, strength = 0.25 }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 200, damping: 15 }
  const springX = useSpring(x, spring)
  const springY = useSpring(y, spring)

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - box.left - box.width / 2) * strength)
    y.set((e.clientY - box.top - box.height / 2) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  // the outer box stays still, so the pull does not jitter
  return (
    <div onPointerMove={move} onPointerLeave={reset}>
      <motion.div style={{ x: springX, y: springY }}>{children}</motion.div>
    </div>
  )
}