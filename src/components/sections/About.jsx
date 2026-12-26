import { useRef, useState } from 'react'
import { useInView } from 'motion/react'
import ProfileCard from '../UI/ProfileCard'
import TypeText from '../UI/TypeText'
import { about } from '../../data/portfolio'
import './About.css'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [step, setStep] = useState(0) // 0 title, 1 intro, 2 points
  const next = (n) => setStep((s) => Math.max(s, n))

  return (
    <section id="about" className="about">
      <ProfileCard />

      <div ref={ref} className="about-text">
        <h2>
          <TypeText text={about.title} start={inView} speed={70} onDone={() => next(1)} />
        </h2>
        <p className="about-intro">
          <TypeText text={about.intro} start={step >= 1} speed={18} keepCursor onDone={() => next(2)} />
        </p>
        <h3 className={step >= 2 ? 'about-sub show' : 'about-sub'}>{about.pointsTitle}</h3>
        <ul className={step >= 2 ? 'about-points show' : 'about-points'}>
          {about.points.map((point) => (
            <li key={point.lead}>
              <strong>{point.lead}</strong> {point.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}