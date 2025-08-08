import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ScrollAnimation } from '@/components/scroll-animation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pakistan Travel Blog - Discover Pakistan',
  description: 'Your ultimate travel guide to Pakistan\'s beauty, food, and culture. Explore Northern Areas, Punjab, Sindh, Balochistan, and Khyber Pakhtunkhwa.',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ScrollAnimation />
      </body>
    </html>
  )
}
