export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="reveal">
        <span className="badge">
          <span className="dot-live" /> Available for new projects
        </span>
        <h1>
          Hi, I&apos;m <span className="grad-text">Vasilis Drakos</span>
          <br />
          I build the web.
        </h1>
        <p className="hero-lead">
          Web Developer based in Thessaloniki. Transforming complex ideas into high-performance, beautifully designed
          digital experiences for businesses and people.
        </p>
        <div className="hero-cta">
          <a href="#services" className="btn btn-primary">
            <i className="fa-solid fa-code" /> Explore Services
          </a>
          <a href="#contact" className="btn btn-outline">
            <i className="fa-solid fa-paper-plane" /> Get a free quote
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat"><strong className="grad-text">9+</strong><span>Service types</span></div>
          <div className="stat"><strong className="grad-text">100%</strong><span>Custom built</span></div>
          <div className="stat"><strong className="grad-text">24h</strong><span>Reply time</span></div>
        </div>
      </div>
      <div className="hero-visual reveal">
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
