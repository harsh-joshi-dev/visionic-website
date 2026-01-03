import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://visionictech.com'),
  title: {
    default: 'Visionic Technologies - Vision. Innovation. Reality.',
    template: '%s | Visionic Technologies',
  },
  description: 'Enterprise-grade technology company delivering scalable, secure, and future-ready digital solutions. Software Development, Cloud, AI, and IT Services.',
  keywords: ['Visionic Technologies', 'Software Development', 'Cloud Services', 'AI Solutions', 'IT Services', 'Enterprise Solutions'],
  authors: [{ name: 'Visionic Technologies' }],
  creator: 'Visionic Technologies',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://visionictech.com',
    siteName: 'Visionic Technologies',
    title: 'Visionic Technologies - Vision. Innovation. Reality.',
    description: 'Enterprise-grade technology company delivering scalable, secure, and future-ready digital solutions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Visionic Technologies - Vision. Innovation. Reality.',
    description: 'Enterprise-grade technology company delivering scalable, secure, and future-ready digital solutions.',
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased bg-white text-secondary-dark">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

