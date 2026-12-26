import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { navLinks } from '../../data/portfolio'
import './Navbar.css'

const PILL_HEIGHT = 36
const spring = { stiffness: 520, damping: 36 }

// draws the pill; "wave" bends the top and bottom edges while it moves
function pillPath(left, right, wave) {
  const r = PILL_HEIGHT / 2
  const a = left + r
  const b = Math.max(a, right - r)
  const third = (b - a) / 3
  return `M ${a} 0
    C ${a + third} ${wave}, ${b - third} ${-wave}, ${b} 0
    A ${r} ${r} 0 0 1 ${b} ${PILL_HEIGHT}
    C ${b - third} ${PILL_HEIGHT + wave}, ${a + third} ${PILL_HEIGHT - wave}, ${a} ${PILL_HEIGHT}
    A ${r} ${r} 0 0 1 ${a} 0 Z`
}

export default function Navbar() {
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState('home')
  const [hovered, setHovered] = useState(null)
  const [boxes, setBoxes] = useState({}) // where each link sits
  const listRef = useRef(null)
  const placed = useRef(false)
  const current = hovered ?? active

  // the two edges have their own springs, so the pill stretches as it travels
  const left = useSpring(0, spring)
  const right = useSpring(0, spring)
  const restWidth = useRef(0)
  const path = useTransform([left, right], ([l, r]) => {
    const stretch = r - l - restWidth.current
    const wave = Math.max(-7, Math.min(7, stretch * 0.14))
    return pillPath(l, r, wave)
  })

  useEffect(() => {
    const list = listRef.current
    const measure = () => {
      const next = {}
      list.querySelectorAll('a').forEach((a) => {
        next[a.dataset.id] = { x: a.offsetLeft, w: a.offsetWidth }
      })
      setBoxes(next)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    list.querySelectorAll('a').forEach((a) => observer.observe(a))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const box = boxes[current]
    if (!box) return
    const movingRight = box.x > left.get()
    restWidth.current = box.w

    if (!placed.current || reduceMotion) {
      left.jump(box.x)
      right.jump(box.x + box.w)
      placed.current = true
      return
    }
    // the front edge moves first and the back edge follows a moment later
    const ahead = movingRight ? [right, box.x + box.w] : [left, box.x]
    const behind = movingRight ? [left, box.x] : [right, box.x + box.w]
    ahead[0].set(ahead[1])
    const timer = setTimeout(() => behind[0].set(behind[1]), 90)
    return () => clearTimeout(timer)
  }, [current, boxes, reduceMotion, left, right])

  useMotionValueEvent(scrollY, 'change', () => {
    // the active link is the last section that has reached the upper screen
    const reached = navLinks.findLast(({ id }) => {
      const section = document.getElementById(id)
      return section && section.getBoundingClientRect().top < window.innerHeight * 0.35
    })
    setActive(reached?.id ?? 'home')
  })

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
    >
      <nav ref={listRef} className="navbar-capsule" aria-label="Main" onMouseLeave={() => setHovered(null)}>
        {/* faint mark on the current section while the pill is elsewhere */}
        {boxes[active] && current !== active && (
          <span className="navbar-ghost" style={{ left: boxes[active].x, width: boxes[active].w }} />
        )}

        <svg className="navbar-liquid" aria-hidden="true">
          <motion.path d={path} />
        </svg>

        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            data-id={id}
            href={`#${id}`}
            className={current === id ? 'navbar-link lit' : 'navbar-link'}
            aria-current={active === id ? 'true' : undefined}
            onMouseEnter={() => setHovered(id)}
            onFocus={() => setHovered(id)}
            onBlur={() => setHovered(null)}
          >
            {label}
          </a>
        ))}
      </nav>
    </motion.header>
  )
}