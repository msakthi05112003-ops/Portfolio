import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  title: 'Sakthivel M - Full Stack & AI Automation Developer',
  description: 'Premium portfolio showcasing MCA student with expertise in Full Stack development, AI Automation, ReactJS, and enterprise solutions.',
  keywords: [
    'Sakthivel M',
    'Full Stack Developer',
    'AI Automation',
    'React Developer',
    'MCA Student',
    'Web Development',
    'Tamil Nadu',
  ],
  authors: [{ name: 'Sakthivel M', url: 'https://msakthi05112003@gmail.com' }],
  creator: 'Sakthivel M',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sakthivel-portfolio.com',
    title: 'Sakthivel M - Full Stack & AI Automation Developer',
    description: 'Premium portfolio showcasing MCA student with expertise in Full Stack development, AI Automation, ReactJS, and enterprise solutions.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sakthivel M Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sakthivel M - Full Stack & AI Automation Developer',
    description: 'Premium portfolio showcasing MCA student with expertise in Full Stack development, AI Automation, ReactJS, and enterprise solutions.',
    images: ['/og-image.png'],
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
  applicationName: 'Sakthivel Portfolio',
  category: 'Technology',
  alternates: {
    canonical: 'https://sakthivel-portfolio.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0f172a" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
