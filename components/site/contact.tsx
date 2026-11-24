const socials = [
  { href: 'https://instagram.com/vasilhs_drak', icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { href: 'https://facebook.com/vasilhs.drakos', icon: 'fa-brands fa-facebook-f', label: 'Facebook' },
  { href: 'https://linkedin.com/in/vasilis-drakos-6983a2256/', icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn' },
  { href: 'https://github.com/NoEscapeZone', icon: 'fa-brands fa-github', label: 'GitHub' },
]

export function Contact() {
  return (
    <section className="section section-alt" id="contact">
      <div className="cta reveal" style={{ marginBottom: '5rem' }}>
        <h2>Have a project in mind? <span className="grad-text">Let&apos;s build it.</span></h2>
        <p>Tell me about your idea and get a free, no-obligation quote.</p>
        <a href="#contact-form" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Start a project</a>
      </div>
      <div className="section-head reveal">
        <span className="eyebrow">Contact</span>
        <h2 className="section-title">Let&apos;s <span className="grad-text">Connect</span></h2>
      </div>
      <div className="contact">
        <form id="contact-form" className="contact-form reveal" action="https://formsubmit.co/bill-drakos@hotmail.com" method="POST">
          <label className="sr-only" htmlFor="name">Name</label>
          <input id="name" type="text" name="name" placeholder="Name" required />
          <label className="sr-only" htmlFor="email">Email</label>
          <input id="email" type="email" name="email" placeholder="Email" required />
          <label className="sr-only" htmlFor="service">Service</label>
          <select id="service" name="service" defaultValue="">
            <option value="" disabled>What do you need?</option>
            {['Website', 'E-shop', 'QR Menu', 'Reservation system', 'Cloud services', 'Landing page', 'Web app / Dashboard', 'UI/UX design', 'SEO & performance', 'AI & automation', 'Maintenance & support', 'Custom project'].map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} placeholder="Your message..." required />
          <button type="submit" className="btn btn-primary">Send Message <i className="fa-solid fa-arrow-right" /></button>
        </form>
        <div className="contact-side reveal">
          <div className="contact-item"><i className="fa-solid fa-location-dot grad-text" /><div><h4>Location</h4><p>Thessaloniki, Greece</p></div></div>
          <a className="contact-item" href="mailto:bill-drakos@hotmail.com"><i className="fa-solid fa-envelope grad-text" /><div><h4>Email</h4><p>bill-drakos@hotmail.com</p></div></a>
          <div className="contact-item">
            <i className="fa-solid fa-hashtag grad-text" />
            <div>
              <h4>Social Media</h4>
              <div className="socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-sq" aria-label={s.label}><i className={s.icon} /></a>
                ))}
              </div>
            </div>
          </div>
          <div className="map-wrap">
            <iframe title="Map of Thessaloniki" loading="lazy" allowFullScreen src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193946.0304603417!2d22.81232491640625!3d40.6389146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a838f41428e0ed%3A0x9bae715b8d574a9!2sThessaloniki!5e0!3m2!1sen!2sgr!4v1715850000000!5m2!1sen!2sgr" />
          </div>
        </div>
      </div>
    </section>
  )
}
