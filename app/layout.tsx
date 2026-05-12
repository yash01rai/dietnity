import type { Metadata } from 'next'
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Nav, SoundProvider } from '@/components/shared/Nav'
import { Footer } from '@/components/shared/Footer'
import { CoolBackground } from '@/components/shared/CoolBackground'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'block',
  weight: ['500', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'block',
  weight: ['500'],
})

export const metadata: Metadata = {
  title: 'Dietnity — What Kind of Diet Coke Person Are You?',
  description: 'Take the Diet Coke personality quiz. 15 questions. 16 archetypes. Find your Diet-nity.',
  openGraph: {
    title: 'Dietnity — What Kind of Diet Coke Person Are You?',
    description: 'Take the Diet Coke personality quiz. 15 questions. 16 archetypes. Find your Diet-nity.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-frost font-body">
        <CoolBackground />
        <SoundProvider>
          <Nav />
          <div className="flex-1">{children}</div>
          <Footer />
        </SoundProvider>
      </body>
    </html>
  )
}
