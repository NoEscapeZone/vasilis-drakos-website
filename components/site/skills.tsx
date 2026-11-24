const timeline = [
  { date: '2021 - PRESENT', title: 'IHU Thessaloniki', text: 'Informatics and Electronic Systems Engineering.' },
  { date: 'ONGOING', title: 'Full Stack Developer', text: 'Self-taught mastery in modern JavaScript frameworks and web technologies.' },
  { date: 'FREELANCE', title: 'Web Developer', text: 'Websites, e-shops and custom applications for small businesses.' },
]

const skills = [
  { title: 'Front End', tags: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5/CSS3', 'Tailwind'] },
  { title: 'Back End', tags: ['Node', 'PHP', 'REST APIs', 'Authentication'] },
  { title: 'Tools & Databases', tags: ['Git', 'Docker', 'Linux', 'SQL', 'Postman', 'Vercel'] },
]

export function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="section-head reveal">
        <span className="eyebrow">Background</span>
        <h2 className="section-title">Education &amp; <span className="grad-text">Skills</span></h2>
      </div>
      <div className="timeline">
        {timeline.map((t) => (
          <div key={t.title} className="timeline-item reveal">
            <div className="timeline-dot" />
            <div className="timeline-card"><small>{t.date}</small><h3>{t.title}</h3><p>{t.text}</p></div>
          </div>
        ))}
      </div>
      <div className="skills-grid">
        {skills.map((s) => (
          <div key={s.title} className="skill-cat reveal">
            <h3>{s.title}</h3>
            <div className="skill-tags">{s.tags.map((t) => (<span key={t} className="tag">{t}</span>))}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
