import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Azure (x13) | Software Developer',
  description: 'Azure (x13) is an Ottawa-based software developer building web apps, backend services, and Python tools.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
