import { useCallback, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import TypeText from '../UI/TypeText'
import { about } from '../../data/portfolio'
import './About.css'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [step, setStep] = useState(0) // which line is being typed

  const toIntro = useCallback(() => setStep((s) => Math.max(s, 1)), [])
  const toGoal = useCallback(() => setStep((s) => Math.max(s, 2)), [])

  return (
    <section id="about" className="about">
      <div ref={ref} className="about-text">
        <h2>
          <TypeText text={about.title} start={inView} speed={90} onDone={toIntro} />
        </h2>
        <p className="about-intro">
          <TypeText text={about.intro} start={step >= 1} speed={22} onDone={toGoal} />
        </p>
        <p className="about-goal">
          <TypeText text={about.goal} start={step >= 2} speed={18} keepCursor />
        </p>
      </div>
    </section>
  )
}