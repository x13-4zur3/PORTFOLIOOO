import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import '@fontsource-variable/jetbrains-mono'
import { profile } from '../src/data/portfolio'
import { defaultTheme, themes } from '../src/data/themes'
import './globals.css'

export const metadata: Metadata = {
  title: `${profile.name} | Software & IT Systems · ${profile.location}`,
  description: `${profile.name} is based in ${profile.location}. ${profile.description}`,
}

const themeScript = `try {
  const root = document.documentElement;
  const saved = localStorage.getItem('portfolio-theme');
  const theme = saved === 'light' ? 'studio-daylight' : saved;
  root.dataset.theme = ${JSON.stringify(themes.map(theme => theme.id))}.includes(theme) ? theme : '${defaultTheme}';
  root.dataset.scanlines = localStorage.getItem('portfolio-scanlines') === 'on' ? 'on' : 'off';
} catch {}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  )
}
