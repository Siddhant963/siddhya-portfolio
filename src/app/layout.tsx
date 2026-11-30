import type { Metadata } from 'next'
import { Sora, Inter } from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://siddhyatechnology.in'),
  title: {
    default: 'Siddhya Technology | IT Staffing, Automation & Software Development',
    template: '%s | Siddhya Technology',
  },
  description:
    'Global IT staffing and outsourcing services, business process automation, ERPNext solutions, and custom software development for startups and enterprises worldwide.',
  keywords: [
    'IT staffing',
    'global IT staffing',
    'IT outsourcing',
    'software development company',
    'custom software development',
    'business process automation',
    'workflow automation',
    'automation services',
    'ERPNext implementation',
    'web development',
    'mobile app development',
    'SaaS development',
    'BPO services',
    'Siddhya Technology',
  ],
  authors: [{ name: 'Siddhya Technology' }],
  creator: 'Siddhya Technology',
  publisher: 'Siddhya Technology',
  category: 'Technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://siddhyatechnology.in',
    siteName: 'Siddhya Technology',
    title: 'Siddhya Technology | Global IT Staffing & Software Development',
    description:
      'Custom software, automation, ERPNext, web and mobile applications, and vetted IT professionals for businesses worldwide.',
    images: [
      {
        url: '/screen.png',
        width: 1200,
        height: 630,
        alt: 'Siddhya Technology - IT Staffing, Automation and Software Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Siddhya Technology | Global IT Services',
    description:
      'IT staffing, automation, ERPNext, and custom software development for global businesses.',
    images: ['/screen.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://siddhyatechnology.in/#organization',
        name: 'Siddhya Technology',
        url: 'https://siddhyatechnology.in',
        logo: 'https://siddhyatechnology.in/screen.png',
        email: 'support@siddhyatechnology.in',
        telephone: '+91-7746941877',
        areaServed: 'Worldwide',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Jabalpur',
          addressRegion: 'Madhya Pradesh',
          postalCode: '483001',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://siddhyatechnology.in/#business',
        name: 'Siddhya Technology',
        url: 'https://siddhyatechnology.in',
        image: 'https://siddhyatechnology.in/screen.png',
        telephone: '+91-7746941877',
        email: 'support@siddhyatechnology.in',
        areaServed: 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'IT Services',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IT Staffing and Outsourcing' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Process Automation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Software Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'ERPNext Implementation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web and Mobile App Development' } },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://siddhyatechnology.in/#website',
        url: 'https://siddhyatechnology.in',
        name: 'Siddhya Technology',
        publisher: { '@id': 'https://siddhyatechnology.in/#organization' },
        inLanguage: 'en',
      },
    ],
  }

  return (
    <html lang="en" className={`dark scroll-smooth ${sora.variable} ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
