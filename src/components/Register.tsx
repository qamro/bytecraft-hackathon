import { event } from '../config'

export function Register() {
  return event.registrationOpen && event.registrationUrl
    ? <a className="btn primary" href={event.registrationUrl} target="_blank" rel="noreferrer">Register now</a>
    : <span className="btn pending">Registration not open yet</span>
}
