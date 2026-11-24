'use client'

import Image from 'next/image'
import { Icon } from './icon'
import { useLang, type Tr } from './lang'

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=800`

type Service = { icon: string; img: string; title: Tr; text: Tr; points: Tr[]; isNew?: boolean }

const services: Service[] = [
  { icon: 'fa-globe', img: 'photo-1547658719-da2b51169166', title: { en: 'Website', el: 'Ιστοσελίδα' },
    text: { en: 'Professional, responsive and SEO-optimized website development.', el: 'Επαγγελματική, responsive ιστοσελίδα βελτιστοποιημένη για SEO.' },
    points: [{ en: 'Modern responsive design', el: 'Μοντέρνο responsive design' }, { en: 'SEO & speed optimized', el: 'Βελτιστοποίηση SEO & ταχύτητας' }] },
  { icon: 'fa-cart-shopping', img: 'photo-1557821552-17105176677c', title: { en: 'E-shop', el: 'E-shop' },
    text: { en: 'Scalable e-commerce solutions with secure payments.', el: 'Επεκτάσιμες λύσεις ηλεκτρονικού εμπορίου με ασφαλείς πληρωμές.' },
    points: [{ en: 'Secure checkout', el: 'Ασφαλές checkout' }, { en: 'Product & order management', el: 'Διαχείριση προϊόντων & παραγγελιών' }] },
  { icon: 'fa-qrcode', img: 'photo-1621600411688-4be93cd68504', title: { en: 'QR Menu', el: 'QR Menu' },
    text: { en: 'Contactless digital menus for restaurants and cafes.', el: 'Ψηφιακοί κατάλογοι χωρίς επαφή για εστιατόρια και καφέ.' },
    points: [{ en: 'Easy to update', el: 'Εύκολη ενημέρωση' }, { en: 'Works on every phone', el: 'Λειτουργεί σε κάθε κινητό' }] },
  { icon: 'fa-calendar-check', img: 'photo-1517248135467-4c7edcad34c4', title: { en: 'Reservation', el: 'Κρατήσεις' },
    text: { en: 'Integrated booking systems to streamline scheduling.', el: 'Ολοκληρωμένα συστήματα κρατήσεων για απλό προγραμματισμό.' },
    points: [{ en: 'Online bookings', el: 'Online κρατήσεις' }, { en: 'Email notifications', el: 'Ειδοποιήσεις email' }] },
  { icon: 'fa-cloud', img: 'photo-1451187580459-43490279c0fa', title: { en: 'Cloud Services', el: 'Υπηρεσίες Cloud' },
    text: { en: 'Reliable hosting and infrastructure management.', el: 'Αξιόπιστο hosting και διαχείριση υποδομών.' },
    points: [{ en: 'Hosting & domains', el: 'Hosting & domains' }, { en: 'Backups & uptime', el: 'Backups & διαθεσιμότητα' }] },
  { icon: 'fa-laptop-code', img: 'photo-1498050108023-c5249f4df085', title: { en: 'Custom Project', el: 'Custom Project' },
    text: { en: 'End-to-end bespoke web applications built from scratch.', el: 'Εφαρμογές φτιαγμένες από το μηδέν, από την ιδέα μέχρι την παράδοση.' },
    points: [{ en: 'Tailored to your needs', el: 'Στα μέτρα των αναγκών σου' }, { en: 'Full-stack development', el: 'Full-stack ανάπτυξη' }] },
  { icon: 'fa-rocket', img: 'photo-1460925895917-afdab827c52f', isNew: true, title: { en: 'Landing Pages', el: 'Landing Pages' },
    text: { en: 'High-converting one-page sites for campaigns, launches and events.', el: 'Μονοσέλιδα sites υψηλής μετατροπής για καμπάνιες, λανσαρίσματα και εκδηλώσεις.' },
    points: [{ en: 'Conversion focused', el: 'Εστίαση στη μετατροπή' }, { en: 'Delivered fast', el: 'Γρήγορη παράδοση' }] },
  { icon: 'fa-chart-line', img: 'photo-1551288049-bebda4e38f71', isNew: true, title: { en: 'Web Apps & Dashboards', el: 'Web Apps & Dashboards' },
    text: { en: 'Admin panels, dashboards and internal tools that save you time.', el: 'Πάνελ διαχείρισης, dashboards και εσωτερικά εργαλεία που σου γλιτώνουν χρόνο.' },
    points: [{ en: 'Auth & user roles', el: 'Είσοδος & ρόλοι χρηστών' }, { en: 'Database & API', el: 'Βάση δεδομένων & API' }] },
  { icon: 'fa-pen-ruler', img: 'photo-1561070791-2526d30994b5', isNew: true, title: { en: 'UI/UX Design', el: 'UI/UX Design' },
    text: { en: 'Clean, modern interfaces designed around your brand and your users.', el: 'Καθαρά, μοντέρνα interfaces σχεδιασμένα γύρω από το brand και τους χρήστες σου.' },
    points: [{ en: 'Brand-consistent', el: 'Συνέπεια με το brand' }, { en: 'Mobile-first', el: 'Mobile-first' }] },
  { icon: 'fa-magnifying-glass-chart', img: 'photo-1432888498266-38ffec3eaf0a', isNew: true, title: { en: 'SEO & Performance', el: 'SEO & Απόδοση' },
    text: { en: 'Audits and optimizations to rank higher and load instantly.', el: 'Έλεγχοι και βελτιστοποιήσεις για καλύτερη κατάταξη και άμεση φόρτωση.' },
    points: [{ en: 'Core Web Vitals', el: 'Core Web Vitals' }, { en: 'Google visibility', el: 'Ορατότητα στο Google' }] },
  { icon: 'fa-robot', img: 'photo-1677442136019-21780ecad995', isNew: true, title: { en: 'AI & Automation', el: 'AI & Αυτοματισμοί' },
    text: { en: 'Chatbots, form automations and smart integrations for your business.', el: 'Chatbots, αυτοματισμοί φορμών και έξυπνες ενσωματώσεις για την επιχείρησή σου.' },
    points: [{ en: 'AI chat assistants', el: 'AI βοηθοί συνομιλίας' }, { en: 'Workflow automation', el: 'Αυτοματοποίηση διαδικασιών' }] },
  { icon: 'fa-screwdriver-wrench', img: 'photo-1555066931-4365d14bab8c', isNew: true, title: { en: 'Maintenance & Support', el: 'Συντήρηση & Υποστήριξη' },
    text: { en: 'Updates, bug fixes and ongoing care so your site is always running.', el: 'Ενημερώσεις, διορθώσεις και συνεχής φροντίδα ώστε το site σου να λειτουργεί πάντα.' },
    points: [{ en: 'Monthly support', el: 'Μηνιαία υποστήριξη' }, { en: 'Quick fixes', el: 'Γρήγορες διορθώσεις' }] },
]

export function Services() {
  const { t } = useLang()
  return (
    <section className="section section-alt" id="services">
      <div className="section-head reveal">
        <span className="eyebrow">{t({ en: 'What I do', el: 'Τι κάνω' })}</span>
        <h2 className="section-title">{t({ en: 'My', el: 'Οι' })} <span className="grad-text">{t({ en: 'Services', el: 'Υπηρεσίες μου' })}</span></h2>
        <p className="section-sub">{t({ en: 'From a simple business card site to complex custom applications - everything you need to get online and grow.', el: 'Από μια απλή ιστοσελίδα παρουσίασης μέχρι σύνθετες εφαρμογές - ό,τι χρειάζεσαι για να βγεις online και να μεγαλώσεις.' })}</p>
      </div>
      <div className="grid-services">
        {services.map((s) => (
          <article key={s.title.en} className="card reveal">
            {s.isNew && <span className="tag-new">{t({ en: 'NEW', el: 'ΝΕΟ' })}</span>}
            <div className="card-img"><Image src={u(s.img)} alt={t(s.title)} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div>
            <div className="card-icon"><i className={`fa-solid ${s.icon}`} /></div>
            <div className="card-body">
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
              <ul className="card-list">
                {s.points.map((p) => (<li key={p.en}><Icon c="fa-solid fa-check" />{t(p)}</li>))}
              </ul>
              <a href="#contact" className="learn-more grad-text">{t({ en: 'Learn More', el: 'Περισσότερα' })} <Icon c="fa-solid fa-arrow-right" /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
