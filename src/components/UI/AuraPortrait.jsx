import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import './AuraPortrait.css'

const soft = { stiffness: 90, damping: 18 }

export default function AuraPortrait({ src, alt }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  // where the cursor is (in % of the photo) and how close it is (0 to 1)
  const pointerX = useMotionValue(50)
  const pointerY = useMotionValue(30)
  const closeness = useMotionValue(0)

  // springs make the aura glide instead of jumping
  const x = useSpring(pointerX, soft)
  const y = useSpring(pointerY, soft)
  const power = useSpring(closeness, soft)

  const hotX = useTransform(x, (v) => `${v}%`)
  const hotY = useTransform(y, (v) => `${v}%`)
  const shiftX = useTransform(x, [-20, 120], [-30, 30])
  const shiftY = useTransform(y, [-20, 120], [-24, 24])
  const scale = useTransform(power, [0, 1], [1.03, 1.09])
  const opacity = useTransform(power, [0, 1], [0.65, 1])

  useEffect(() => {
    if (reduceMotion) return

    function follow(event) {
      const box = ref.current.getBoundingClientRect()
      const px = ((event.clientX - box.left) / box.width) * 100
      const py = ((event.clientY - box.top) / box.height) * 100
      pointerX.set(Math.min(120, Math.max(-20, px)))
      pointerY.set(Math.min(120, Math.max(-20, py)))
      closeness.set(Math.max(0, 1 - Math.hypot(px - 50, py - 45) / 100))
    }

    window.addEventListener('pointermove', follow)
    return () => window.removeEventListener('pointermove', follow)
  }, [reduceMotion, pointerX, pointerY, closeness])

  // the aura is cut out in the exact shape of the photo, then blurred
  const shape = {
    maskImage: `url("${src}"), linear-gradient(#000 60%, transparent 92%)`,
  }

  return (
    <motion.div
      ref={ref}
      className="portrait"
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <motion.div
        className="aura aura-wide"
        style={{ x: shiftX, y: shiftY, scale, opacity, '--hot-x': hotX, '--hot-y': hotY }}
        aria-hidden="true"
      >
        <div className="aura-shape" style={shape} />
      </motion.div>

      <motion.div
        className="aura aura-edge"
        style={{ opacity, '--hot-x': hotX, '--hot-y': hotY }}
        aria-hidden="true"
      >
        <div className="aura-shape" style={shape} />
      </motion.div>

      <img src={src} alt={alt} />
    </motion.div>
  )
}