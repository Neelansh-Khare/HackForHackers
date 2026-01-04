import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HackerOS - AI Co-pilot for Hackathons',
  description: 'An AI co-pilot that helps hackers ideate, plan, and finish hackathon projects end-to-end',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

