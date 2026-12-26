import { icons } from './techIcons'
import './SkillCard.css'

// opens on hover (mouse), tap (phone) or keyboard focus
export default function SkillCard({ number, title, items, open, onToggle, onClose, copy }) {
  return (
    <div
      className={open ? 'skill-card open' : 'skill-card'}
      role="button"
      tabIndex={copy ? -1 : 0}
      aria-hidden={copy || undefined}
      aria-expanded={open}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onClose()}
    >
      <span className="skill-number">{number}</span>
      <h3>{title}</h3>
      <p className="skill-summary" aria-hidden="true">
        {items.join(' · ')}
      </p>
      <ul>
        {items.map((item, i) => {
          const Icon = icons[item]
          return (
            <li key={item} style={{ '--i': i }}>
              {Icon && <Icon aria-hidden="true" />}
              <span>{item}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}