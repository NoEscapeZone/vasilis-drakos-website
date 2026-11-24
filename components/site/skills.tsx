'use client'

import { useLang, type Tr } from './lang'

const timeline: { date: Tr; title: Tr; text: Tr }[] = [
  { date: { en: '2021 - PRESENT', el: '2021 - ΣΗΜΕΡΑ' }, title: { en: 'IHU Thessaloniki', el: 'ΔΙΠΑΕ Θεσσαλονίκης' }, text: { en: 'Informatics and Electronic Systems Engineering.', el: 'Μηχανικών Πληροφορικής και Ηλεκτρονικών Συστημάτων.' } },
  { date: { en: 'ONGOING', el: 'ΣΥΝΕΧΙΖΕΤΑΙ' }, title: { en: 'Full Stack Developer', el: 'Full Stack Developer' }, text: { en: 'Self-taught mastery in modern JavaScript frameworks and web technologies.', el: 'Αυτοδίδακτη εξειδίκευση σε σύγχρονα JavaScript frameworks και web τεχνολογίες.' } },
  { date: { en: 'FREELANCE', el: 'FREELANCE' }, title: { en: 'Web Developer', el: 'Web Developer' }, text: { en: 'Websites, e-shops and custom applications for small businesses.', el: 'Ιστοσελίδες, e-shops και προσαρμοσμένες εφαρμογές για μικρές επιχειρήσεις.' } },
]

const skills: { title: Tr; tags: string[] }[] = [
  { title: { en: 'Front End', el: 'Front End' }, tags: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5/CSS3', 'Tailwind'] },
  { title: { en: 'Back End', el: 'Back End' }, tags: ['Node', 'PHP', 'REST APIs', 'Authentication'] },
  { title: { en: 'Tools & Databases', el: 'Εργαλεία & Βάσεις Δεδομένων' }, tags: ['Git', 'Docker', 'Linux', 'SQL', 'Postman', 'Vercel'] },
]

export function Skills() {
  const { t } = useLang()
  return (
    <section className="section section-alt" id="skills">
      <div className="section-head reveal">
        <span className="eyebrow">{t({ en: 'Background', el: 'Υπόβαθρο' })}</span>
        <h2 className="section-title">{t({ en: 'Education &', el: 'Εκπαίδευση &' })} <span className="grad-text">{t({ en: 'Skills', el: 'Δεξιότητες' })}</span></h2>
      </div>
      <div className="timeline">
        {timeline.map((i) => (
          <div key={i.title.en} className="timeline-item reveal">
            <div className="timeline-dot" />
            <div className="timeline-card"><small>{t(i.date)}</small><h3>{t(i.title)}</h3><p>{t(i.text)}</p></div>
          </div>
        ))}
      </div>
      <div className="skills-grid">
        {skills.map((s) => (
          <div key={s.title.en} className="skill-cat reveal">
            <h3>{t(s.title)}</h3>
            <div className="skill-tags">{s.tags.map((g) => (<span key={g} className="tag">{g}</span>))}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
