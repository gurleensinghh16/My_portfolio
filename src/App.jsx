import { MotionConfig } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'


const upcoming = ['skills', 'projects', 'contact']

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        {/* temporary blocks, replaced in later steps */}
        {upcoming.map((id) => (
          <section key={id} id={id} style={{ minHeight: '100vh', padding: '120px 24px' }}>
            <h2 style={{ textTransform: 'capitalize' }}>{id}</h2>
          </section>
        ))}
      </main>
    </MotionConfig>
  )
}