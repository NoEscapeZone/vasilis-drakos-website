'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Icon } from './icon'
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

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  function toggleTheme() {
    const next = !light
    setLight(next)
    document.documentElement.classList.toggle('light', next)
    localStorage.setItem('theme', next ? 'light' : 'dark')
  }

  return (
    <nav className="nav" aria-label="Main">
      <a href="#home" aria-label="Vasilis Drakos - Home">
        <Image src="/logo.webp" alt="Vasilis Drakos Software Solutions" width={640} height={307} priority sizes="120px" className="nav-logo" />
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
          <Icon c={light ? 'fa-sun' : 'fa-moon'} className={light ? 'sun' : ''} />
        </button>
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <Icon c={open ? 'fa-xmark' : 'fa-bars'} />
        </button>
      </div>
    </nav>
  )
}
