'use client'

import { Icon } from './icon'
import { useLang } from './lang'

export function Hero() {
  const { t } = useLang()
  return (
    <section className="hero" id="home">
      <div className="hero-in">
        <span className="badge">
          <span className="dot-live" /> {t({ en: 'Available for new projects', el: 'Διαθέσιμος για νέα έργα' })}
        </span>
        <h1>
          {t({ en: "Hi, I'm", el: 'Γεια, είμαι ο' })} <span className="grad-text">Vasilis Drakos</span>
          <br />
          {t({ en: 'I build the web.', el: 'Χτίζω το διαδίκτυο.' })}
        </h1>
        <p className="hero-lead">
          {t({
            en: 'Web Developer based in Thessaloniki. Transforming complex ideas into high-performance, beautifully designed digital experiences for businesses and people.',
            el: 'Web Developer από τη Θεσσαλονίκη. Μετατρέπω σύνθετες ιδέες σε γρήγορες και όμορφα σχεδιασμένες ψηφιακές εμπειρίες για επιχειρήσεις και ανθρώπους.',
          })}
        </p>
        <div className="hero-cta">
          <a href="#services" className="btn btn-primary">
            <Icon c="fa-solid fa-code" /> {t({ en: 'Explore Services', el: 'Δες τις Υπηρεσίες' })}
          </a>
          <a href="#contact" className="btn btn-outline">
            <Icon c="fa-solid fa-paper-plane" /> {t({ en: 'Get a free quote', el: 'Ζήτα δωρεάν προσφορά' })}
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat"><strong className="grad-text">9+</strong><span>{t({ en: 'Service types', el: 'Είδη υπηρεσιών' })}</span></div>
          <div className="stat"><strong className="grad-text">100%</strong><span>{t({ en: 'Custom built', el: 'Φτιαγμένο στα μέτρα σου' })}</span></div>
          <div className="stat"><strong className="grad-text">24h</strong><span>{t({ en: 'Reply time', el: 'Χρόνος απάντησης' })}</span></div>
        </div>
      </div>
      <div className="hero-visual hero-in hero-in-2">
        <div className="code-card" aria-hidden="true">
          <div className="code-bar"><i /><i /><i /><span>vasilis.config.ts</span></div>
          <pre className="code-body" style={{ margin: 0 }}>
{`const `}<span className="f">developer</span>{` = {
  name: `}<span className="s">&quot;Vasilis Drakos&quot;</span>{`,
  location: `}<span className="s">&quot;Thessaloniki&quot;</span>{`,
  stack: [`}<span className="s">&quot;React&quot;</span>{`, `}<span className="s">&quot;Next.js&quot;</span>{`,
          `}<span className="s">&quot;Node&quot;</span>{`, `}<span className="s">&quot;SQL&quot;</span>{`],
  passion: `}<span className="s">&quot;Clean, fast web&quot;</span>{`,
  `}<span className="k">available</span>{`: true,
}`}
          </pre>
        </div>
      </div>
    </section>
  )
}
