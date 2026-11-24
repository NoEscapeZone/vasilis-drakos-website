const faqs = [
  { q: 'How long does a website take?', a: 'A simple website or landing page can be ready within a few days. Larger projects such as e-shops or custom apps take a few weeks, depending on the features.' },
  { q: 'How much does it cost?', a: 'Every project is different. Send me a message describing what you need and I will reply with a clear, fair quote.' },
  { q: 'Will my website work on mobile?', a: 'Yes. Everything I build is responsive and tested on phones, tablets and desktops.' },
  { q: 'Do you offer hosting and maintenance?', a: 'Yes, I can set up hosting and your domain, and offer ongoing maintenance and support after launch.' },
  { q: 'Can you redesign my existing website?', a: 'Absolutely. I can modernize the design, improve its speed and SEO, and keep your content.' },
]

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="section-head reveal">
        <span className="eyebrow">Questions</span>
        <h2 className="section-title">Frequently <span className="grad-text">Asked</span></h2>
      </div>
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q} className="reveal">
            <summary>{f.q}<i className="fa-solid fa-plus" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
