import { days, event } from '../config'

type Props = { elapsed: number; active: number; onPick: (day: number) => void }

/** One tick per hackathon hour. Ticks fill as the event runs; a day opens its schedule. */
export function HourTrack({ elapsed, active, onPick }: Props) {
  const perDay = event.durationHours / days.length
  return (
    <div className="track">
      {days.map((d, i) => (
        <button key={d.title} aria-pressed={active === i} aria-label={`Show day ${i + 1}: ${d.title}`} onClick={() => onPick(i)}>
          <span className="ticks" aria-hidden="true">
            {Array.from({ length: perDay }, (_, h) => <i key={h} className={i * perDay + h < elapsed ? 'done' : ''} />)}
          </span>
          <b>Day {i + 1}</b> <span>{d.title}</span>
        </button>
      ))}
    </div>
  )
}
