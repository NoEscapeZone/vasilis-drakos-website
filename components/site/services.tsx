const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=800`

const services = [
  { icon: 'fa-globe', title: 'Website', img: 'photo-1547658719-da2b51169166', text: 'Professional, responsive and SEO-optimized website development.', points: ['Modern responsive design', 'SEO & speed optimized'] },
  { icon: 'fa-cart-shopping', title: 'E-shop', img: 'photo-1557821552-17105176677c', text: 'Scalable e-commerce solutions with secure payments.', points: ['Secure checkout', 'Product & order management'] },
  { icon: 'fa-qrcode', title: 'QR Menu', img: 'photo-1621600411688-4be93cd68504', text: 'Contactless digital menus for restaurants and cafes.', points: ['Easy to update', 'Works on every phone'] },
  { icon: 'fa-calendar-check', title: 'Reservation', img: 'photo-1517248135467-4c7edcad34c4', text: 'Integrated booking systems to streamline scheduling.', points: ['Online bookings', 'Email notifications'] },
  { icon: 'fa-cloud', title: 'Cloud Services', img: 'photo-1451187580459-43490279c0fa', text: 'Reliable hosting and infrastructure management.', points: ['Hosting & domains', 'Backups & uptime'] },
  { icon: 'fa-laptop-code', title: 'Custom Project', img: 'photo-1498050108023-c5249f4df085', text: 'End-to-end bespoke web applications built from scratch.', points: ['Tailored to your needs', 'Full-stack development'] },
  { icon: 'fa-rocket', title: 'Landing Pages', img: 'photo-1460925895917-afdab827c52f', text: 'High-converting one-page sites for campaigns, launches and events.', points: ['Conversion focused', 'Delivered fast'], isNew: true },
  { icon: 'fa-chart-line', title: 'Web Apps & Dashboards', img: 'photo-1551288049-bebda4e38f71', text: 'Admin panels, dashboards and internal tools that save you time.', points: ['Auth & user roles', 'Database & API'], isNew: true },
  { icon: 'fa-pen-ruler', title: 'UI/UX Design', img: 'photo-1561070791-2526d30994b5', text: 'Clean, modern interfaces designed around your brand and your users.', points: ['Brand-consistent', 'Mobile-first'], isNew: true },
  { icon: 'fa-magnifying-glass-chart', title: 'SEO & Performance', img: 'photo-1432888498266-38ffec3eaf0a', text: 'Audits and optimizations to rank higher and load instantly.', points: ['Core Web Vitals', 'Google visibility'], isNew: true },
  { icon: 'fa-robot', title: 'AI & Automation', img: 'photo-1677442136019-21780ecad995', text: 'Chatbots, form automations and smart integrations for your business.', points: ['AI chat assistants', 'Workflow automation'], isNew: true },
  { icon: 'fa-screwdriver-wrench', title: 'Maintenance & Support', img: 'photo-1555066931-4365d14bab8c', text: 'Updates, bug fixes and ongoing care so your site is always running.', points: ['Monthly support', 'Quick fixes'], isNew: true },
]

export function Services() {
  return (
    <section className="section section-alt" id="services">
      <div className="section-head reveal">
        <span className="eyebrow">What I do</span>
        <h2 className="section-title">My <span className="grad-text">Services</span></h2>
        <p className="section-sub">From a simple business card site to complex custom applications - everything you need to get online and grow.</p>
      </div>
      <div className="grid-services">
        {services.map((s) => (
          <article key={s.title} className="card reveal">
            {s.isNew && <span className="tag-new">NEW</span>}
            <div className="card-img"><img src={u(s.img)} alt={s.title} loading="lazy" /></div>
            <div className="card-icon"><i className={`fa-solid ${s.icon}`} /></div>
            <div className="card-body">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="card-list">
                {s.points.map((p) => (<li key={p}><i className="fa-solid fa-check" />{p}</li>))}
              </ul>
              <a href="#contact" className="learn-more grad-text">Learn More <i className="fa-solid fa-arrow-right" /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
