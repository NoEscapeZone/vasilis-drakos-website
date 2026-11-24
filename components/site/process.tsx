const steps = [
  { n: '01', t: 'Discovery', p: 'We talk about your goals, audience and budget so the project starts with a clear direction.' },
  { n: '02', t: 'Design', p: 'I craft a modern layout that matches your brand and works beautifully on every screen.' },
  { n: '03', t: 'Development', p: 'Clean, fast and secure code, with regular updates so you always see the progress.' },
  { n: '04', t: 'Launch & Support', p: 'Testing, deployment and ongoing support so your website keeps performing.' },
]

export function Process() {
  return (
    <section className="section" id="process">
      <div className="section-head reveal">
        <span className="eyebrow">How I work</span>
        <h2 className="section-title">My <span className="grad-text">Process</span></h2>
        <p className="section-sub">A simple, transparent workflow from the first idea to a live website.</p>
      </div>
      <div className="steps">
        {steps.map((s) => (
          <div key={s.n} className="step reveal">
            <span className="step-num grad-text">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
