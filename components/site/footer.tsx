'use client'

import Image from 'next/image'
import { useLang } from './lang'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="footer-top">
        <Image src="/logo.webp" alt="Vasilis Drakos" width={640} height={307} sizes="150px" className="footer-logo" />
        <nav className="footer-links" aria-label="Footer">
          <a href="#about">{t({ en: 'About', el: 'Σχετικά' })}</a>
          <a href="#services">{t({ en: 'Services', el: 'Υπηρεσίες' })}</a>
          <a href="#process">{t({ en: 'Process', el: 'Διαδικασία' })}</a>
          <a href="#skills">{t({ en: 'Skills', el: 'Δεξιότητες' })}</a>
          <a href="#faq">{t({ en: 'FAQ', el: 'Ερωτήσεις' })}</a>
          <a href="#contact">{t({ en: 'Contact', el: 'Επικοινωνία' })}</a>
        </nav>
      </div>
      <p className="footer-bottom">Copyright Vasilis Drakos {new Date().getFullYear()} &copy; - Software Solutions</p>
    </footer>
  )
}
