const platforms = [
  { href: 'https://vendora.gr/user/items', icon: 'fa-shop', label: 'Vendora' },
  { href: 'https://metabook.gr/vasilisdrak', icon: 'fa-book', label: 'Metabook' },
  { href: 'https://linktr.ee/VasilisDrak', icon: 'fa-link', label: 'Linktree' },
  { href: 'https://github.com/NoEscapeZone', icon: 'fa-brands fa-github', label: 'GitHub' },
]

export function About() {
  return (
    <section className="section" id="about">
      <div className="section-head reveal">
        <span className="eyebrow">Who I am</span>
        <h2 className="section-title">About <span className="grad-text">Me</span></h2>
      </div>
      <div className="about">
        <div className="about-photo reveal">
          <img src="/profile.png" alt="Portrait of Vasilis Drakos" />
        </div>
        <div className="about-text reveal">
          <p>
            My name is Vasilis Drakos and I&apos;m a student at the International Hellenic University, in the
            Informatics and Electronic Systems Engineering department in Thessaloniki, Greece. My interests focus on web
            development, especially the front-end side.
          </p>
          <p>
            I build websites, e-shops, portfolios, digital menus, reservation platforms, cloud services and custom
            projects for businesses, and generally a wide range of web applications. You can see some of my work on my
            GitHub. I also sell used items such as books, clothes and appliances on Vendora and Metabook. If you want to
            work with me, head to the contact section and send me a message.
          </p>
          <div className="chips">
            <span className="chip"><i className="fa-solid fa-location-dot" /> Thessaloniki, GR</span>
            <span className="chip"><i className="fa-solid fa-graduation-cap" /> IHU Student</span>
            <span className="chip"><i className="fa-solid fa-language" /> Greek / English</span>
            <span className="chip"><i className="fa-solid fa-bolt" /> Fast delivery</span>
          </div>
          <div className="platform-grid">
            {platforms.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="platform-card">
                <i className={`${p.icon.includes('brands') ? '' : 'fa-solid '}${p.icon} grad-text`} />
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
