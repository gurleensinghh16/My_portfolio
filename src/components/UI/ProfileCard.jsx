import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import photo from '../../assets/me.webp'
import { card, socials } from '../../data/portfolio'
import './ProfileCard.css'

const links = socials.filter((s) => s.label !== 'LeetCode')

export default function ProfileCard() {
  const [open, setOpen] = useState(false)
  const [used, setUsed] = useState(false) // no animation until first opened
  const cardRef = useRef(null)
  const pointer = useRef('') // 'mouse', 'touch' or 'pen'
  const [hidden, setHidden] = useState(0) // height of the part that hides when closed
  const details = useRef(null)

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => setHidden(details.current.offsetHeight))
    observer.observe(details.current)
    return () => observer.disconnect()
  }, [])

  // on phones, tapping anywhere outside closes the card
  useEffect(() => {
    if (!open) return
    const closeOutside = (e) => {
      if (!cardRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  const show = (value) => {
    setUsed(true)
    setOpen(value)
  }

  // tap (or keyboard on the button) switches between open and closed
  const handleClick = (e) => {
    const onButton = e.target.closest('button')
    const mouse = pointer.current === 'mouse'
    pointer.current = ''
    if (e.target.closest('a') || (mouse && !onButton)) return
    show(!open)
  }

  return (
    <article
      ref={cardRef}
      className="profile-card"
      onPointerEnter={(e) => e.pointerType === 'mouse' && show(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && show(false)}
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      onClick={handleClick}
    >
      <div className="profile-photo">
        <img src={photo} alt={`Portrait of ${card.name}`} />
      </div>

      {/* only moves up and down, so it stays smooth */}
      <motion.div
        className="profile-sheet"
        initial={false}
        animate={{ y: open ? 0 : hidden }}
        transition={used ? { type: 'spring', stiffness: 160, damping: 22 } : { duration: 0 }}
      >
        <div className="profile-head">
          <div>
            <h3>{card.name}</h3>
            <p>{card.role}</p>
          </div>
          <button type="button" aria-expanded={open} aria-label="Show or hide details">
            {open ? '−' : '+'}
          </button>
        </div>

        <div ref={details} className="profile-details" inert={!open}>
          <ul>
            {card.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <div className="profile-links">
            <a href={card.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
            <a href={`mailto:${card.email}`}>Email me</a>
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </article>
  )
}