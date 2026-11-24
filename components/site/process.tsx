'use client'

import { useLang, type Tr } from './lang'

const steps: { n: string; t: Tr; p: Tr }[] = [
  { n: '01', t: { en: 'Discovery', el: 'Ανακάλυψη' }, p: { en: 'We talk about your goals, audience and budget so the project starts with a clear direction.', el: 'Συζητάμε τους στόχους, το κοινό και το budget σου ώστε το έργο να ξεκινά με καθαρή κατεύθυνση.' } },
  { n: '02', t: { en: 'Design', el: 'Σχεδιασμός' }, p: { en: 'I craft a modern layout that matches your brand and works beautifully on every screen.', el: 'Δημιουργώ ένα μοντέρνο layout που ταιριάζει στο brand σου και φαίνεται υπέροχο σε κάθε οθόνη.' } },
  { n: '03', t: { en: 'Development', el: 'Ανάπτυξη' }, p: { en: 'Clean, fast and secure code, with regular updates so you always see the progress.', el: 'Καθαρός, γρήγορος και ασφαλής κώδικας, με τακτικές ενημερώσεις ώστε να βλέπεις πάντα την πρόοδο.' } },
  { n: '04', t: { en: 'Launch & Support', el: 'Δημοσίευση & Υποστήριξη' }, p: { en: 'Testing, deployment and ongoing support so your website keeps performing.', el: 'Δοκιμές, δημοσίευση και συνεχής υποστήριξη ώστε το site σου να αποδίδει σταθερά.' } },
]

export function Process() {
  const { t } = useLang()
  return (
    <section className="section" id="process">
      <div className="section-head reveal">
        <span className="eyebrow">{t({ en: 'How I work', el: 'Πώς δουλεύω' })}</span>
        <h2 className="section-title">{t({ en: 'My', el: 'Η' })} <span className="grad-text">{t({ en: 'Process', el: 'Διαδικασία μου' })}</span></h2>
        <p className="section-sub">{t({ en: 'A simple, transparent workflow from the first idea to a live website.', el: 'Μια απλή και διαφανής διαδικασία, από την πρώτη ιδέα μέχρι το live website.' })}</p>
      </div>
      <div className="steps">
        {steps.map((s) => (
          <div key={s.n} className="step reveal">
            <span className="step-num grad-text">{s.n}</span>
            <h3>{t(s.t)}</h3>
            <p>{t(s.p)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
