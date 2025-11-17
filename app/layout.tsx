import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn Post Generator ? SMM Essentials',
  description: 'Generate a LinkedIn-ready graphic from your social media marketing post.',
  metadataBase: new URL('https://agentic-0443eafc.vercel.app')
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  )
}
