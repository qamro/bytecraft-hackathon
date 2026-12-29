import { useEffect, useState } from 'react'

export type Phase = 'tba' | 'upcoming' | 'live' | 'ended'

/** Requires an explicit offset, so the visitor's time zone never changes the instant. */
export function parseStart(iso: string | null) {
  if (!iso || !/(Z|[+-]\d{2}:\d{2})$/.test(iso)) return null
  const t = Date.parse(iso)
  return Number.isNaN(t) ? null : t
}

export function getState(start: number | null, hours: number, now: number) {
  let phase: Phase = 'tba'
  let left = hours * 3_600_000 // waiting: show the full duration
  if (start !== null) {
    const end = start + hours * 3_600_000
    phase = now < start ? 'upcoming' : now < end ? 'live' : 'ended'
    left = Math.max(0, (phase === 'upcoming' ? start : end) - now)
  }
  const s = Math.ceil(left / 1000)
  const parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
  return { phase, parts }
}

/** Recomputed from the clock on each tick, so it cannot drift after a sleeping tab. */
export function useCountdown(start: number | null, hours: number) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [])
  // max() keeps the display at 3 days if this device's clock is slightly behind the server.
  return getState(start, hours, start === null ? now : Math.max(now, start))
}
