import { useState } from 'react'
import SkillCard from '../UI/SkillCard'
import { skills } from '../../data/portfolio'
import './Skills.css'

// three copies of the cards, so the row can loop with no gap
const copies = [0, 1, 2]

export default function Skills() {
  const [openKey, setOpenKey] = useState(null)

  return (
    <section id="skills" className="skills">
      <h2>Skills.</h2>

      <div className="skills-row">
        <div className="skills-track">
          {copies.map((copy) =>
            skills.map((group, i) => {
              const key = `${copy}-${group.title}`
              return (
                <div key={key} className={copy ? 'skills-item copy' : 'skills-item'}>
                  <SkillCard
                    number={String(i + 1).padStart(2, '0')}
                    title={group.title}
                    items={group.items}
                    copy={copy > 0}
                    open={openKey === key}
                    onToggle={() => setOpenKey(openKey === key ? null : key)}
                    onClose={() => setOpenKey(null)}
                  />
                </div>
              )
            }),
          )}
        </div>
      </div>
    </section>
  )
}