import { motion, useReducedMotion } from 'motion/react'
import { profile, socials } from '../../data/portfolio'
import AuraPortrait from '../UI/AuraPortrait'
import RevealText from '../UI/RevealText'
import photo from '../../assets/me.webp'
import HeroBackground from '../UI/HeroBackground'
import './Hero.css'

// reusable entrance: comes in from an offset after a small delay
const enter = (x, y, delay) => ({
  initial: { opacity: 0, x, y },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] },
})

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="hero">       <HeroBackground word="DEVELOPER" />
      <div className="hero-name">
        <motion.p className="hero-small" {...enter(-40, 0, 0.2)}>Hello, I’m</motion.p>
        <h1>
          <RevealText text={profile.firstName} delay={0.4} />
          <br />
          <RevealText text={profile.lastName} delay={0.75} />
        </h1>
        <motion.p className="hero-tagline" {...enter(0, 24, 1.3)}>{profile.tagline}</motion.p>
        <motion.div {...enter(0, 24, 1.5)}>
          <motion.a href="#projects" className="hero-cta" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
            View projects
          </motion.a>
        </motion.div>
      </div>

            <div className="hero-photo">
        <AuraPortrait src={photo} alt="Portrait of Gurleen Singh" />
      </div>

      <div className="hero-role">
        <motion.p className="hero-small" {...enter(40, 0, 0.8)}>Aspiring</motion.p>
        <h2>
          <span>
            <RevealText text="Full-Stack" delay={1} />
          </span>
          <br />
          <RevealText text="AI Engineer" delay={1.4} />
        </h2>
      </div>

      <ul className="hero-socials">
        {socials.map(({ label, href }, i) => (
          <motion.li key={label} {...enter(0, 30, 1.4 + i * 0.15)}>
            {/* the li handles the entrance, the link keeps floating */}
            <motion.a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="hero-social"
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 3, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.08 }}
            >
              {label}
            </motion.a>
          </motion.li>
        ))}
      </ul>

      <motion.a
        href="#contact"
        className="hero-button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
      >
        Contact me
      </motion.a>
    </section>
  )
}