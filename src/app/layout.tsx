import type { Metadata } from 'next'
import { Cinzel, Josefin_Sans } from 'next/font/google'
import './globals.css'

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const josefinSans = Josefin_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BAUHAUS ARCHITEKTEN | Räume die inspirieren',
  description: 'Architektur, Neubau, Umbau & Sanierung, Innenarchitektur - 25 Jahre Erfahrung',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${cinzel.variable} ${josefinSans.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
