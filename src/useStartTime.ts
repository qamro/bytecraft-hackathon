import { useEffect, useState } from 'react'

const KEY = 'bytecraft-started-at'
const read = () => { try { return Number(localStorage.getItem(KEY)) || null } catch { return null } }

/** Start time saved in this browser. It survives reloads and stays in sync across tabs. */
export function useStartTime() {
  const [startedAt, setStartedAt] = useState(read)

  useEffect(() => {
    const sync = () => setStartedAt(read())
    addEventListener('storage', sync)
    return () => removeEventListener('storage', sync)
  }, [])

  function start() {
    const time = read() ?? Date.now() // an existing start is never overwritten
    try { localStorage.setItem(KEY, String(time)) } catch { /* storage blocked */ }
    setStartedAt(time)
  }

  function reset() {
    try { localStorage.removeItem(KEY) } catch { /* storage blocked */ }
    setStartedAt(null)
  }

  return { startedAt, start, reset }
}
