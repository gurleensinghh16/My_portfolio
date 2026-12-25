import { MotionConfig } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import { navLinks } from './data/portfolio'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="top">
        <Hero />

        {/* temporary blocks, replaced in later steps */}
        {navLinks.map(({ id, label }) => (
          <section key={id} id={id} style={{ minHeight: '100vh', padding: '120px 24px' }}>
            <h2>{label}</h2>
          </section>
        ))}
      </main>
    </MotionConfig>
  )
}