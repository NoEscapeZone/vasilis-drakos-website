'use client'

import { useEffect, useState } from 'react'
import { LangSwitch, useLang, type Tr } from './lang'

const links: { href: string; label: Tr }[] = [
  { href: '#home', label: { en: 'Home', el: 'Αρχική' } },
  { href: '#about', label: { en: 'About', el: 'Σχετικά' } },
  { href: '#services', label: { en: 'Services', el: 'Υπηρεσίες' } },
  { href: '#process', label: { en: 'Process', el: 'Διαδικασία' } },
  { href: '#skills', label: { en: 'Skills', el: 'Δεξιότητες' } },
  { href: '#faq', label: { en: 'FAQ', el: 'Ερωτήσεις' } },
  { href: '#contact', label: { en: 'Contact', el: 'Επικοινωνία' } },
]

export function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    setLight(document.documentElement.classList.contains('light'))
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  function toggleTheme() {
    const next = !light
    setLight(next)
    document.documentElement.classList.toggle('light', next)
    localStorage.setItem('theme', next ? 'light' : 'dark')
  }

  return (
    <nav className="nav" aria-label="Main">
      <a href="#home" aria-label="Vasilis Drakos - Home">
        <img src="/logo-transparent.png" alt="Vasilis Drakos Software Solutions" className="nav-logo" />
      </a>
      <div className="nav-right">
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href ? 'active' : ''} onClick={() => setOpen(false)}>
                {t(l.label)}
              </a>
            </li>
          ))}
        </ul>
        <LangSwitch />
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          <i className={`fa-solid ${light ? 'fa-sun' : 'fa-moon'}`} style={{ color: light ? '#f59e0b' : undefined }} />
        </button>
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} />
        </button>
      </div>
    </nav>
  )
}
