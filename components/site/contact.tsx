'use client'

import { useState, type FormEvent } from 'react'
import { Icon } from './icon'
import { useLang } from './lang'

const services = [
  { en: 'Website', el: 'Ιστοσελίδα' }, { en: 'E-shop', el: 'E-shop' }, { en: 'QR Menu', el: 'QR Menu' },
  { en: 'Reservation system', el: 'Σύστημα κρατήσεων' }, { en: 'Cloud services', el: 'Υπηρεσίες Cloud' },
  { en: 'Landing page', el: 'Landing page' }, { en: 'Web app / Dashboard', el: 'Web app / Dashboard' },
  { en: 'UI/UX design', el: 'UI/UX design' }, { en: 'SEO & performance', el: 'SEO & απόδοση' },
  { en: 'AI & automation', el: 'AI & αυτοματισμοί' }, { en: 'Maintenance & support', el: 'Συντήρηση & υποστήριξη' },
  { en: 'Custom project', el: 'Custom project' },
]

const socials = [
  { href: 'https://instagram.com/vasilhs_drak', icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { href: 'https://facebook.com/vasilhs.drakos', icon: 'fa-brands fa-facebook-f', label: 'Facebook' },
  { href: 'https://linkedin.com/in/vasilis-drakos-6983a2256/', icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn' },
  { href: 'https://github.com/NoEscapeZone', icon: 'fa-brands fa-github', label: 'GitHub' },
]

const FORM_ENDPOINT = 'https://formspree.io/f/mbgoezwr'

export function Contact() {
  const { t } = useLang()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Request failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section section-alt" id="contact">
      <div className="cta reveal" style={{ marginBottom: '5rem' }}>
        <h2>{t({ en: 'Have a project in mind?', el: 'Έχεις ένα έργο στο μυαλό σου;' })} <span className="grad-text">{t({ en: "Let's build it.", el: 'Ας το φτιάξουμε.' })}</span></h2>
        <p>{t({ en: 'Tell me about your idea and get a free, no-obligation quote.', el: 'Πες μου την ιδέα σου και πάρε δωρεάν προσφορά, χωρίς καμία δέσμευση.' })}</p>
        <a href="#contact-form" className="btn btn-primary"><Icon c="fa-solid fa-paper-plane" /> {t({ en: 'Start a project', el: 'Ξεκίνα ένα έργο' })}</a>
      </div>
      <div className="section-head reveal">
        <span className="eyebrow">{t({ en: 'Contact', el: 'Επικοινωνία' })}</span>
        <h2 className="section-title">{t({ en: "Let's", el: 'Ας' })} <span className="grad-text">{t({ en: 'Connect', el: 'Μιλήσουμε' })}</span></h2>
      </div>
      <div className="contact">
        <form id="contact-form" className="contact-form reveal" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="name">{t({ en: 'Name', el: 'Όνομα' })}</label>
          <input id="name" type="text" name="name" placeholder={t({ en: 'Name', el: 'Όνομα' })} required />
          <label className="sr-only" htmlFor="email">Email</label>
          <input id="email" type="email" name="email" placeholder="Email" required />
          <label className="sr-only" htmlFor="service">{t({ en: 'Service', el: 'Υπηρεσία' })}</label>
          <select id="service" name="service" defaultValue="">
            <option value="" disabled>{t({ en: 'What do you need?', el: 'Τι χρειάζεσαι;' })}</option>
            {services.map((o) => (
              <option key={o.en} value={o.en}>{t(o)}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="message">{t({ en: 'Message', el: 'Μήνυμα' })}</label>
          <textarea id="message" name="message" rows={5} placeholder={t({ en: 'Your message...', el: 'Το μήνυμά σου...' })} required />
          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? t({ en: 'Sending...', el: 'Αποστολή...' }) : t({ en: 'Send Message', el: 'Αποστολή' })} <Icon c="fa-solid fa-arrow-right" />
          </button>
          <p className={`form-status ${status}`} role="status" aria-live="polite">
            {status === 'success' && t({ en: 'Thank you! Your message was sent. I will reply within 24 hours.', el: 'Ευχαριστώ! Το μήνυμά σου στάλθηκε. Θα απαντήσω εντός 24 ωρών.' })}
            {status === 'error' && t({ en: 'Something went wrong. Please try again or email me directly.', el: 'Κάτι πήγε στραβά. Δοκίμασε ξανά ή στείλε μου email απευθείας.' })}
          </p>
        </form>
        <div className="contact-side reveal">
          <div className="contact-item"><Icon c="fa-solid fa-location-dot grad-text" /><div><h4>{t({ en: 'Location', el: 'Τοποθεσία' })}</h4><p>{t({ en: 'Thessaloniki, Greece', el: 'Θεσσαλονίκη, Ελλάδα' })}</p></div></div>
          <a className="contact-item" href="mailto:bill-drakos@hotmail.com"><Icon c="fa-solid fa-envelope grad-text" /><div><h4>Email</h4><p>bill-drakos@hotmail.com</p></div></a>
          <div className="contact-item">
            <Icon c="fa-solid fa-hashtag grad-text" />
            <div>
              <h4>Social Media</h4>
              <div className="socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-sq" aria-label={s.label}><Icon c={s.icon} /></a>
                ))}
              </div>
            </div>
          </div>
          <div className="map-wrap">
            <iframe
              title="Map of Thessaloniki"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193946.0304603417!2d22.81232491640625!3d40.6389146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a838f41428e0ed%3A0x9bae715b8d574a9!2sThessaloniki!5e0!3m2!1sen!2sgr!4v1715850000000!5m2!1sen!2sgr"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
