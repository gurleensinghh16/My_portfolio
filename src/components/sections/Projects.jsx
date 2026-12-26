import { useRef, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import ProjectCard from '../UI/ProjectCard'
import { projects } from '../../data/portfolio'
import './Projects.css'

// window size as "width x height", updated on resize
const subscribe = (update) => {
  window.addEventListener('resize', update)
  return () => window.removeEventListener('resize', update)
}
const readSize = () => `${window.innerWidth}x${window.innerHeight}`

const clamp = (n) => Math.min(Math.max(n, 0), 1)
const mix = (from, to, t) => from + (to - from) * t

// where one card is, for a scroll progress between 0 and 1
function place(p, i, screen) {
  const angle = (i / projects.length) * Math.PI * 2 + p * Math.PI * 2.4
  const depth = (Math.sin(angle) + 1) / 2 // 0 is far, 1 is near
  const land = clamp((p - 0.55) / 0.3)
  const t = land * land * (3 - 2 * land) // smooth start and stop

  const gridX = (i % 2 ? 1 : -1) * (screen.cardW / 2 + 12)
  const gridY = (i < 2 ? -1 : 1) * (screen.cardH / 2 + 12) + 30 // 30 keeps clear of the navbar

  return {
    x: mix(Math.cos(angle) * screen.w * 0.34, gridX, t),
    y: mix((depth - 0.5) * screen.h * 0.46 + 20, gridY, t),
    scale: mix(0.42 + depth * 0.5, 1, t),
    opacity: mix(Math.min(0.3 + depth, 1), 1, t), // near cards are solid
    zIndex: depth > 0.5 || t > 0.5 ? 3 : 1, // the title sits at 2
  }
}

function OrbitCard({ progress, index, screen, project }) {
  const x = useTransform(() => place(progress.get(), index, screen).x)
  const y = useTransform(() => place(progress.get(), index, screen).y)
  const scale = useTransform(() => place(progress.get(), index, screen).scale)
  const opacity = useTransform(() => place(progress.get(), index, screen).opacity)
  const zIndex = useTransform(() => place(progress.get(), index, screen).zIndex)

  return (
    <motion.div
      className="orbit-item"
      style={{ x, y, scale, opacity, zIndex, width: screen.cardW, height: screen.cardH, marginLeft: -screen.cardW / 2, marginTop: -screen.cardH / 2 }}
    >
    <ProjectCard project={project} number={String(index + 1).padStart(2, '0')} typing />
    </motion.div>
  )
}

function Orbit({ screen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const titleOpacity = useTransform(scrollYProgress, [0.55, 0.75], [1, 0])
  const hintOpacity = useTransform(scrollYProgress, [0.82, 0.9], [0, 1])
  const [landed, setLanded] = useState(false)
  useMotionValueEvent(scrollYProgress, 'change', (p) => setLanded(p > 0.83))

  return (
    <section id="projects" ref={ref} className={landed ? 'orbit landed' : 'orbit'}>
      <div className="orbit-stage">
        <motion.h2 style={{ opacity: titleOpacity }}>Projects.</motion.h2>
        <motion.p className="orbit-hint" style={{ opacity: hintOpacity }}>
  Hover a card for details
</motion.p>
        {projects.map((project, i) => (
          <OrbitCard key={project.slug} progress={scrollYProgress} index={i} screen={screen} project={project} />
        ))}
      </div>
    </section>
  )
}

export default function Projects() {
  const [w, h] = useSyncExternalStore(subscribe, readSize).split('x').map(Number)
  const reduceMotion = useReducedMotion()

  // phones, short windows and reduced motion get a simple list
  if (w < 900 || h < 560 || reduceMotion) {
    return (
      <section id="projects" className="project-list">
        <h2>Projects.</h2>
        <div>
          {projects.map((project) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>
    )
  }

  // two cards side by side, two rows, sized to fit the window
  const cardH = Math.min((h - 190) / 2, 320)
  const cardW = Math.min(cardH * 1.7, (w - 72) / 2, 540)
  return <Orbit screen={{ w, h, cardW, cardH }} />
}