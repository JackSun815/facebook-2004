import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Cadre',
  description: 'A minimal social network',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-cadre-bg text-cadre-text antialiased">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-10">
          {children}
        </main>
      </body>
    </html>
  )
}
