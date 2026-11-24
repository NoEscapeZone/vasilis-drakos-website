const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')
).replace(/\/$/, '')

export const site = {
  name: 'Vasilis Drakos',
  brand: 'Vasilis Drakos Software Solutions',
  title: 'Vasilis Drakos | Web Developer in Thessaloniki - Websites, E-shops & Web Apps',
  description:
    'Web developer in Thessaloniki, Greece. Fast, mobile-friendly websites, e-shops, QR menus, reservation systems, landing pages, web apps and SEO. Ιστοσελίδες, e-shop και web εφαρμογές στη Θεσσαλονίκη.',
  email: 'bill-drakos@hotmail.com',
  sameAs: [
    'https://github.com/NoEscapeZone',
    'https://linkedin.com/in/vasilis-drakos-6983a2256/',
    'https://instagram.com/vasilhs_drak',
    'https://facebook.com/vasilhs.drakos',
    'https://linktr.ee/VasilisDrak',
  ],
}
