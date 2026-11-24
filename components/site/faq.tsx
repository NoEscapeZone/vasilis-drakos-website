'use client'

import { useLang, type Tr } from './lang'

const faqs: { q: Tr; a: Tr }[] = [
  { q: { en: 'How long does a website take?', el: 'Πόσο χρόνο παίρνει μια ιστοσελίδα;' }, a: { en: 'A simple website or landing page can be ready within a few days. Larger projects such as e-shops or custom apps take a few weeks, depending on the features.', el: 'Μια απλή ιστοσελίδα ή landing page μπορεί να είναι έτοιμη σε λίγες μέρες. Μεγαλύτερα έργα, όπως e-shops ή custom εφαρμογές, χρειάζονται μερικές εβδομάδες, ανάλογα με τις λειτουργίες.' } },
  { q: { en: 'How much does it cost?', el: 'Πόσο κοστίζει;' }, a: { en: 'Every project is different. Send me a message describing what you need and I will reply with a clear, fair quote.', el: 'Κάθε έργο είναι διαφορετικό. Στείλε μου μήνυμα με αυτό που χρειάζεσαι και θα σου απαντήσω με μια σαφή και δίκαιη προσφορά.' } },
  { q: { en: 'Will my website work on mobile?', el: 'Θα λειτουργεί η ιστοσελίδα μου σε κινητό;' }, a: { en: 'Yes. Everything I build is responsive and tested on phones, tablets and desktops.', el: 'Ναι. Ό,τι φτιάχνω είναι responsive και δοκιμασμένο σε κινητά, tablets και υπολογιστές.' } },
  { q: { en: 'Do you offer hosting and maintenance?', el: 'Προσφέρετε hosting και συντήρηση;' }, a: { en: 'Yes, I can set up hosting and your domain, and offer ongoing maintenance and support after launch.', el: 'Ναι, μπορώ να στήσω hosting και domain και να προσφέρω συνεχή συντήρηση και υποστήριξη μετά την παράδοση.' } },
  { q: { en: 'Can you redesign my existing website?', el: 'Μπορείτε να ανανεώσετε την υπάρχουσα ιστοσελίδα μου;' }, a: { en: 'Absolutely. I can modernize the design, improve its speed and SEO, and keep your content.', el: 'Φυσικά. Μπορώ να εκσυγχρονίσω το design, να βελτιώσω την ταχύτητα και το SEO και να κρατήσω το περιεχόμενό σου.' } },
]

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
            <summary>{t(f.q)}<i className="fa-solid fa-plus" /></summary>
            <p>{t(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
