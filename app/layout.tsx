import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import Script from 'next/script'
import { LangProvider } from '@/components/site/lang'
import { site, siteUrl } from '@/lib/site'
import './globals.css'
import './site.css'

const font = Manrope({ subsets: ['latin', 'greek'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: '%s | Vasilis Drakos' },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  keywords: [
    'web developer Thessaloniki', 'website development', 'e-shop development', 'QR menu', 'reservation system',
    'landing page', 'web app development', 'SEO optimization', 'responsive web design', 'Next.js developer',
    'React developer', 'Vasilis Drakos', 'freelance web developer Greece',
    'κατασκευή ιστοσελίδων Θεσσαλονίκη', 'δημιουργία e-shop', 'ψηφιακός κατάλογος QR', 'σύστημα κρατήσεων',
    'web developer Θεσσαλονίκη', 'SEO βελτιστοποίηση',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.brand,
    title: site.title,
    description: site.description,
    locale: 'en_US',
    alternateLocale: ['el_GR'],
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  appleWebApp: { capable: true, title: 'V. Drakos', statusBarStyle: 'black-translucent' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48 96x96 192x192', type: 'image/x-icon' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark light',
  themeColor: '#080808',
}

const themeScript = `try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.add('light');document.querySelector('meta[name=theme-color]')?.setAttribute('content','#f5f5f7')}}catch(e){}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`site antialiased ${font.className}`}>
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
          <defs>
            <linearGradient id="brand-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d946ef" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <a href="#about" className="skip-link">Skip to content</a>
        <LangProvider>{children}</LangProvider>
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-MW5F5RQBE0');`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MW5F5RQBE0"
          strategy="afterInteractive"
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
