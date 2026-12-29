import type { ReactNode } from 'react'
import { motion } from 'motion/react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <motion.section id={id} className="wrap" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}>
      <h2>{title}</h2>
      {children}
    </motion.section>
  )
}
