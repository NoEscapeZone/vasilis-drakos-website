'use client'

import { Icon } from './icon'
import { faqs } from '@/lib/faq-data'
import { useLang } from './lang'


export function Faq() {
  const { t } = useLang()
  return (
    <section className="section" id="faq">
      <div className="section-head reveal">
        <span className="eyebrow">{t({ en: 'Questions', el: 'Απορίες' })}</span>
        <h2 className="section-title">{t({ en: 'Frequently', el: 'Συχνές' })} <span className="grad-text">{t({ en: 'Asked', el: 'Ερωτήσεις' })}</span></h2>
      </div>
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q.en} className="reveal">
            <summary>{t(f.q)}<Icon c="fa-solid fa-plus" /></summary>
            <p>{t(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
