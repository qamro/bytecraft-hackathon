import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

const nav = [['about', 'About'], ['schedule', 'Schedule'], ['how', 'How it works']]

export function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* storage blocked */ }
  }, [theme])
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCurrent(e.target.id)), { rootMargin: '-40% 0px -55%' })
    document.querySelectorAll('section[id], .hero').forEach(el => seen.observe(el))
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { seen.disconnect(); removeEventListener('keydown', esc) }
  }, [])
  return (
    <header>
      <div className="wrap bar">
        <a href="#top" className="brand"><img src="/logo.png" alt="" />ByteCraft</a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <button className="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon md:!hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  )
}
