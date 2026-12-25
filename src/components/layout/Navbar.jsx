import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks, profile } from '../../data/portfolio'
import './Navbar.css'

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [hovered, setHovered] = useState(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 20)

    // the active link is the last section that has reached the upper screen
    const current = navLinks.findLast(({ id }) => {
      const section = document.getElementById(id)
      return section && section.getBoundingClientRect().top < window.innerHeight * 0.35
    })
    setActive(current?.id ?? '')
  })

  return (
    <motion.header
      className={scrolled ? 'navbar scrolled' : 'navbar'}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
    >
      <div className="navbar-inner">
        <a href="#top" className="navbar-brand">{profile.name}</a>

        <nav onMouseLeave={() => setHovered(null)}>
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'navbar-link active' : 'navbar-link'}
              onMouseEnter={() => setHovered(id)}
            >
              {(hovered ?? active) === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="navbar-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>

      <motion.div className="navbar-progress" style={{ scaleX: scrollYProgress }} />
    </motion.header>
  )
}