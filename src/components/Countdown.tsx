import { AnimatePresence, motion } from 'motion/react'
import { event } from '../config'
import { parseStart, useCountdown } from '../countdown'
import type { useStartTime } from '../useStartTime'
import { Organizer } from './Organizer'
import { HourTrack } from './HourTrack'

export function Countdown({ active, onPick, timer }: { active: number; onPick: (day: number) => void; timer: ReturnType<typeof useStartTime> }) {
  const { phase, parts } = useCountdown(parseStart(event.startsAt) ?? timer.startedAt, event.durationHours)
  const title = { tba: 'Three days on the clock, waiting for kickoff', upcoming: 'Kickoff in', live: 'The hackathon is live. Time left to build', ended: 'The hackathon has ended. Thank you for building with us.' }[phase]
  const hoursLeft = Math.ceil(parts[0] * 24 + parts[1] + (parts[2] * 60 + parts[3]) / 3600)
  const elapsed = phase === 'ended' ? event.durationHours : phase === 'live' ? event.durationHours - hoursLeft : 0
  return (
    <div className="clock">
      <p role="status">{title}</p>
      {phase !== 'ended' && (
        <div className="digits" role="timer">
          {['Days', 'Hours', 'Minutes', 'Seconds'].map((label, i) => {
            const v = String(parts[i]).padStart(2, '0')
            return (
              <div key={label}>
                <span className="num">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.b key={v} initial={{ y: '80%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-80%', opacity: 0 }}>{v}</motion.b>
                  </AnimatePresence>
                </span>
                <small>{label}</small>
              </div>
            )
          })}
        </div>
      )}
      {!event.startsAt && <Organizer started={timer.startedAt !== null} start={timer.start} reset={timer.reset} />}
      <HourTrack elapsed={elapsed} active={active} onPick={onPick} />
    </div>
  )
}
