import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import './site.css'

const font = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Vasilis Drakos | Web Developer in Thessaloniki',
  description: 'Websites, e-shops, QR menus, reservation systems, web apps and custom projects by Vasilis Drakos, web developer in Thessaloniki, Greece.',
  icons: { icon: '/mainlogo2.png' },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#080808',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`site antialiased ${font.className}`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
