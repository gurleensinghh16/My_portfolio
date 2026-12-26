import { useState } from 'react'
import { icons } from './techIcons'
import TypeText from './TypeText'
import './ProjectCard.css'

// picks up any screenshot you drop into assets/projects
const shots = import.meta.glob('../../assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
const findShot = (slug) => Object.entries(shots).find(([path]) => path.split('/').pop().split('.')[0] === slug)?.[1]

export default function ProjectCard({ project, number , typing }) {
  const [open, setOpen] = useState(false) // for tapping on tablets
  const [seen, setSeen] = useState(false) // start typing when first opened
  const shot = findShot(project.slug)
// tells the CSS where the mouse is, for the border light
const moveLight = (e) => {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
}

  return (
    
    <article
      className={open ? 'project-card open' : 'project-card'}
      onClick={(e) => !e.target.closest('a') && setOpen(!open)}
      onPointerMove={moveLight}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
    >
      <div className="project-cover" onTransitionStart={() => setSeen(true)}>
        {shot ? <img src={shot} alt={`${project.title} screenshot`} /> : <span>{project.title}</span>}
      </div>

      <div className="project-info">
        <div className="project-head">
          <span>{number}</span>
          <h3>{project.title}</h3>
        </div>

        {/* tech on the left, explanation on the right */}
        <div className="project-body">
          {project.tech.length > 0 && (
            <ul aria-label="Tech stack">
              {project.tech.map((item) => {
                const Icon = icons[item]
                return (
                  <li key={item}>
                    {Icon && <Icon aria-hidden="true" />}
                    {item}
                  </li>
                )
              })}
            </ul>
          )}
          <p className="project-text">
  {typing ? <TypeText text={project.text} start={seen} speed={12} /> : project.text}
</p>
        </div>

        <div className="project-links">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              Visit link →
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {!project.live && !project.github && <span>Link coming soon</span>}
        </div>
      </div>
    </article>
  )
}