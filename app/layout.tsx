import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'URL Import Editor',
  description: 'Import and edit content from URLs',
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
