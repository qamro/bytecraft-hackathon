import { motion } from 'motion/react'
import { days } from '../config'
import { Section } from './Section'

export function Schedule({ active, onPick }: { active: number; onPick: (day: number) => void }) {
  return (
    <Section id="schedule" title="Three-day schedule">
      <p className="muted mb-6">Proposed stages. The official program may change.</p>
      <div className="timeline">
        {days.map((d, i) => (
          <button key={d.title} aria-pressed={active === i} onClick={() => onPick(i)}>
            <span>Day {i + 1}</span>{d.title}
          </button>
        ))}
      </div>
      <motion.ul key={active} className="tasks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} aria-live="polite">
        {days[active].tasks.map(t => <li key={t}>{t}</li>)}
      </motion.ul>
    </Section>
  )
}
