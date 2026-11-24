'use client'

import Image from 'next/image'
import { Icon } from './icon'
import { useLang } from './lang'

const platforms = [
  { href: 'https://vendora.gr/user/items', icon: 'fa-solid fa-shop', label: 'Vendora' },
  { href: 'https://metabook.gr/vasilisdrak', icon: 'fa-solid fa-book', label: 'Metabook' },
  { href: 'https://linktr.ee/VasilisDrak', icon: 'fa-solid fa-link', label: 'Linktree' },
  { href: 'https://github.com/NoEscapeZone', icon: 'fa-brands fa-github', label: 'GitHub' },
]

export function About() {
  const { t } = useLang()
  return (
    <section className="section" id="about">
      <div className="section-head reveal">
        <span className="eyebrow">{t({ en: 'Who I am', el: 'Ποιος είμαι' })}</span>
        <h2 className="section-title">{t({ en: 'About', el: 'Σχετικά με' })} <span className="grad-text">{t({ en: 'Me', el: 'εμένα' })}</span></h2>
      </div>
      <div className="about">
        <div className="about-photo reveal">
          <Image src="/profile.webp" alt={t({ en: 'Portrait of Vasilis Drakos, web developer in Thessaloniki', el: 'Πορτρέτο του Βασίλη Δράκου, web developer στη Θεσσαλονίκη' })} width={900} height={989} sizes="(max-width: 900px) 80vw, 380px" />
        </div>
        <div className="about-text reveal">
          <p>
            {t({
              en: "My name is Vasilis Drakos and I'm a student at the International Hellenic University, in the Informatics and Electronic Systems Engineering department in Thessaloniki, Greece. My interests focus on web development, especially the front-end side.",
              el: 'Με λένε Βασίλη Δράκο και είμαι φοιτητής στο Διεθνές Πανεπιστήμιο της Ελλάδος, στο τμήμα Μηχανικών Πληροφορικής και Ηλεκτρονικών Συστημάτων στη Θεσσαλονίκη. Τα ενδιαφέροντά μου επικεντρώνονται στην ανάπτυξη ιστοσελίδων, ιδιαίτερα στο front-end.',
            })}
          </p>
          <p>
            {t({
              en: 'I build websites, e-shops, portfolios, digital menus, reservation platforms, cloud services and custom projects for businesses, and generally a wide range of web applications. You can see some of my work on my GitHub. I also sell used items such as books, clothes and appliances on Vendora and Metabook. If you want to work with me, head to the contact section and send me a message.',
              el: 'Φτιάχνω ιστοσελίδες, e-shops, portfolio, ψηφιακούς κατάλογους, πλατφόρμες κρατήσεων, υπηρεσίες cloud και προσαρμοσμένα έργα για επιχειρήσεις, και γενικά ένα ευρύ φάσμα web εφαρμογών. Μπορείς να δεις δουλειές μου στο GitHub. Πουλάω επίσης μεταχειρισμένα αντικείμενα, όπως βιβλία, ρούχα και συσκευές, στα Vendora και Metabook. Αν θέλεις να συνεργαστούμε, πήγαινε στην ενότητα επικοινωνίας και στείλε μου μήνυμα.',
            })}
          </p>
          <div className="chips">
            <span className="chip"><Icon c="fa-solid fa-location-dot" /> {t({ en: 'Thessaloniki, GR', el: 'Θεσσαλονίκη, GR' })}</span>
            <span className="chip"><Icon c="fa-solid fa-graduation-cap" /> {t({ en: 'IHU Student', el: 'Φοιτητής ΔΙΠΑΕ' })}</span>
            <span className="chip"><Icon c="fa-solid fa-language" /> {t({ en: 'Greek / English', el: 'Ελληνικά / Αγγλικά' })}</span>
            <span className="chip"><Icon c="fa-solid fa-bolt" /> {t({ en: 'Fast delivery', el: 'Γρήγορη παράδοση' })}</span>
          </div>
          <div className="platform-grid">
            {platforms.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="platform-card">
                <i className={`${p.icon} grad-text`} />
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
