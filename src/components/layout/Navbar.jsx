import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks, profile } from '../../data/portfolio'
import ParticleCanvas from './ParticleCanvas'
import './Navbar.css'

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [hovered, setHovered] = useState(null)
  const [open, setOpen] = useState(false)

  // Contact becomes the button on the right, the others stay in the middle
  const links = navLinks.filter(({ id }) => id !== 'contact')
  const current = hovered ?? active

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 20)

    // the active link is the last section that has reached the upper screen
    const reached = navLinks.findLast(({ id }) => {
      const section = document.getElementById(id)
      return section && section.getBoundingClientRect().top < window.innerHeight * 0.35
    })
    setActive(reached?.id ?? '')
  })

  return (
    <motion.header
      className={scrolled || open ? 'navbar scrolled' : 'navbar'}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="navbar-inner">
        <ParticleCanvas />

        <a href="#top" className="navbar-brand" onClick={() => setOpen(false)}>
          {profile.name}
          <span>.</span>
        </a>

        <nav className="navbar-links" aria-label="Main" onMouseLeave={() => setHovered(null)}>
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={current === id ? 'navbar-link lit' : 'navbar-link'}
              aria-current={active === id ? 'true' : undefined}
              data-swarm={current === id ? '' : undefined}
              onMouseEnter={() => setHovered(id)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered(null)}
            >
              {label}
            </a>
          ))}
        </nav>

        <motion.a href="#contact" className="navbar-cta" data-cta whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          Let’s talk
        </motion.a>

        {/* shown only on phones; the two lines turn into a cross */}
        <button
          type="button"
          className="navbar-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <motion.span animate={open ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }} />
          <motion.span animate={open ? { y: -4, rotate: -45 } : { y: 0, rotate: 0 }} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="navbar-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {navLinks.map(({ id, label }, i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                initial={{ x: -24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.08 + i * 0.06 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div className="navbar-progress" style={{ scaleX: scrollYProgress }} />
    </motion.header>
  )
}