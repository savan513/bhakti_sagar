import './globals.css'
import type { Metadata } from 'next'
import { Inter, Merriweather, Hind } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { AuthProvider } from '@/contexts/AuthContext'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-merriweather',
  display: 'swap',
})

const hind = Hind({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'भक्ति सागर - Hindu Devotional Content | Your Daily Dose of Devotion',
  description: 'हिंदू धर्म की पवित्र भक्ति सामग्री का संग्रह। भजन, आरती, मंत्र और श्लोक के माध्यम से आध्यात्मिक यात्रा। Immerse yourself in divine Hindu devotional content.',
  keywords: ['भजन', 'आरती', 'मंत्र', 'श्लोक', 'हिंदू धर्म', 'भक्ति', 'आध्यात्म', 'kirtan', 'bhajan', 'aarti', 'mantra', 'shloka', 'hindu', 'devotional', 'spiritual'],
  authors: [{ name: 'भक्ति सागर' }],
  creator: 'भक्ति सागर',
  publisher: 'भक्ति सागर',
  robots: 'index, follow',
  openGraph: {
    title: 'भक्ति सागर - Hindu Devotional Content',
    description: 'हिंदू धर्म की पवित्र भक्ति सामग्री का संग्रह। आध्यात्मिक यात्रा के लिए भजन, आरती, मंत्र और श्लोक।',
    type: 'website',
    locale: 'hi_IN',
    siteName: 'भक्ति सागर',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'भक्ति सागर - Hindu Devotional Content',
    description: 'हिंदू धर्म की पवित्र भक्ति सामग्री का संग्रह। आध्यात्मिक यात्रा के लिए भजन, आरती, मंत्र और श्लोक।',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#f97316',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi" dir="ltr" className={`${inter.variable} ${merriweather.variable} ${hind.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <AuthProvider>
          <LanguageProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  )
} 