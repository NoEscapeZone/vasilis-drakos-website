import { faqs } from '@/lib/faq-data'
import { site, siteUrl } from '@/lib/site'
import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Effects } from '@/components/site/effects'
import { Faq } from '@/components/site/faq'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Marquee } from '@/components/site/marquee'
import { Navbar } from '@/components/site/navbar'
import { Process } from '@/components/site/process'
import { Services } from '@/components/site/services'
import { Skills } from '@/components/site/skills'

const services = [
  'Website development', 'E-shop development', 'QR digital menu', 'Reservation system', 'Cloud services & hosting',
  'Custom web application', 'Landing pages', 'Web apps & dashboards', 'UI/UX design', 'SEO & performance optimization',
  'AI & automation', 'Maintenance & support',
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: site.brand,
      inLanguage: ['en', 'el'],
      publisher: { '@id': `${siteUrl}/#business` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: site.name,
      jobTitle: 'Web Developer',
      email: site.email,
      url: siteUrl,
      image: `${siteUrl}/profile.webp`,
      sameAs: site.sameAs,
      address: { '@type': 'PostalAddress', addressLocality: 'Thessaloniki', addressCountry: 'GR' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'International Hellenic University' },
      knowsAbout: ['React', 'Next.js', 'JavaScript', 'Node.js', 'PHP', 'SQL', 'SEO', 'Web design'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#business`,
      name: site.brand,
      url: siteUrl,
      image: `${siteUrl}/icon-512.png`,
      logo: `${siteUrl}/icon-512.png`,
      description: site.description,
      email: site.email,
      founder: { '@id': `${siteUrl}/#person` },
      areaServed: [{ '@type': 'City', name: 'Thessaloniki' }, { '@type': 'Country', name: 'Greece' }],
      address: { '@type': 'PostalAddress', addressLocality: 'Thessaloniki', addressCountry: 'GR' },
      sameAs: site.sameAs,
      makesOffer: services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q.en,
        acceptedAnswer: { '@type': 'Answer', text: f.a.en },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Skills />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  )
}
