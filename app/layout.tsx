import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'SLMX — Master Medicine. Exponentially.',
  description: 'AI-powered USMLE performance system. Transform how you learn, memorize, and dominate Step 1 and Step 2.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-void">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
