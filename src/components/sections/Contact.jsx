import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import Magnetic from '../UI/Magnetic'
import TypeText from '../UI/TypeText'
import { card, contact, socials } from '../../data/portfolio'
import './Contact.css'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduceMotion = useReducedMotion()
  const [status, setStatus] = useState('Copy')

  // put the button text back after a moment
  useEffect(() => {
    if (status === 'Copy') return
    const timer = setTimeout(() => setStatus('Copy'), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(card.email)
      setStatus('Copied')
    } catch {
      setStatus('Select it')
    }
  }

  return (
    <section id="contact" className="contact">
      <h2 ref={ref}>
        <TypeText text={contact.title} start={inView} speed={60} keepCursor />
      </h2>
      <p>{contact.text}</p>

      <div className="contact-actions">
        <Magnetic>
          <div className="contact-email">
            <a href={`mailto:${card.email}`}>{card.email}</a>
            <button type="button" onClick={copyEmail} aria-live="polite">
              {status}
            </button>
          </div>
        </Magnetic>
        <a className="contact-resume" href={card.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </div>

      <ul className="contact-socials">
        {socials.map(({ label, href }, i) => (
          <li key={label}>
            <motion.a
              href={href}
              target="_blank"
              rel="noreferrer"
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 3, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.08 }}
            >
              {label}
            </motion.a>
          </li>
        ))}
      </ul>
    </section>
  )
}