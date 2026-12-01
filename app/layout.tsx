import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Mthiya LaunchKit — your launch, in motion',
    template: '%s · Mthiya LaunchKit',
  },
  description:
    'Bring your launch plan, milestones, and next steps into one clear workspace. Mthiya LaunchKit keeps your big idea moving toward launch day.',
  applicationName: 'Mthiya LaunchKit',
  generator: 'Mthiya LaunchKit',
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f4ed' },
    { media: '(prefers-color-scheme: dark)', color: '#211f1b' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
