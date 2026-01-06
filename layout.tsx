import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SW Physio - Patient Registration',
  description: 'Register for physical therapy services at SW Physio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
