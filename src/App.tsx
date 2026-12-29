import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Countdown } from './components/Countdown'
import { Header } from './components/Header'
import { Register } from './components/Register'
import { Schedule } from './components/Schedule'
import { Section } from './components/Section'
import { days, event, reasons, steps } from './config'
import { parseStart } from './countdown'
import { useStartTime } from './useStartTime'

const tba = 'To be announced'
const formatDate = (t: number) => new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'full', timeStyle: 'short', timeZone: event.timeZone,
}).format(t) + ` (${event.timeZone})`

export default function App() {
  const [day, setDay] = useState(0)
  const timer = useStartTime()
  const start = timer.startedAt ?? parseStart(event.startsAt)
  const date = start === null ? tba : formatDate(start)
  // While the event is live, open on the current day.
  useEffect(() => {
    setDay(start === null ? 0 : Math.min(days.length - 1, Math.max(0, Math.floor((Date.now() - start) / 86_400_000))))
  }, [start])
  const openDay = (i: number) => { setDay(i); document.getElementById('schedule')?.scrollIntoView() }
  const info = [['Format', 'Virtual'], ['Duration', '3 days'], ['Organizer', 'ByteCraft Club'], ['Event date', date],
    ['Registration deadline', event.registrationDeadline || tba], ['Platform', event.platform || tba],
    ['Registration link', event.registrationUrl ? 'Available below' : tba]]
    return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <div id="top" className="hero">
          <div className="orbits" aria-hidden="true"><i /><i /><i /></div>
          <div className="wrap">
            {event.registrationOpen && <p className="badge">Registration is open</p>}
            <h1>Three days. One vision. Endless possibilities.</h1>
            <p className="lead">{event.name}: a fully online hackathon by ByteCraft Club where developers come together to build.</p>
            <Countdown timer={timer} active={day} onPick={openDay} />
            <div className="actions"><Register /><a className="btn" href="#overview">Explore the event</a></div>
          </div>
        </div>
        <Section id="overview" title="Event overview">
          <dl className="info">{info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </Section>
        <Section id="about" title="About ByteCraft Club">
          <div className="split">
            <p className="statement">Developers learn fastest when they build together.</p>
            <p className="prose">ByteCraft Club brings developers together to create projects. This hackathon gives that idea three focused days, open to you from wherever you are.</p>
          </div>
        </Section>
        <Section id="why" title="Why participate?">
          <div className="rows">{reasons.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        </Section>
        <Section id="how" title="How it works">
          <ol className="stepper">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </Section>
        <Schedule active={day} onPick={setDay} />
        <Section id="register" title="Ready to build?">
          <p className="prose">To register, wait for the official link, open it, and complete the form before the deadline.</p>
          <div className="actions"><Register /></div>
        </Section>
      </main>
      <footer className="wrap">
        <strong className="brand"><img src="/logo.png" alt="" />ByteCraft</strong>
        {event.socials.map(({ label, url, icon: Icon }) => (
          <a key={label} className="social" href={url} {...(url.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
            <Icon size={17} aria-hidden="true" />{label}
          </a>
        ))}
      </footer>
    </MotionConfig>
  )
}
