import { useRef } from 'react'
import { Play, RotateCcw } from 'lucide-react'

type Props = { started: boolean; start: () => void; reset: () => void }

export function Organizer({ started, start, reset }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const label = started ? 'Reset countdown' : 'Start countdown'
  const confirm = () => {
    if (started) reset()
    else start()
    dialog.current?.close()
  }

  return (
    <>
      <button className={`organizer${started ? ' quiet' : ''}`} onClick={() => dialog.current?.showModal()}>
        {started ? <RotateCcw size={15} /> : <Play size={15} />}
        {started ? 'Reset countdown' : 'Start the hackathon'}
      </button>
      <dialog ref={dialog} aria-labelledby="organizer-title">
        <h3 id="organizer-title">{started ? 'Reset the countdown?' : 'Start the 3-day countdown?'}</h3>
        <p>{started ? 'The timer returns to 3 days and waits for a new start.' : 'Do this when the event begins. It starts only once until it is reset.'}</p>
        <div className="actions">
          <button className="btn" onClick={() => dialog.current?.close()}>Cancel</button>
          <button className="btn primary" onClick={confirm}>{label}</button>
        </div>
      </dialog>
    </>
  )
}
