import type { Metadata } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import { InstituteProvider } from '@/features/certificates/institute-state'
import './globals.css'

const poppins = Poppins({
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  subsets: ['latin'],
})

const playfair = Playfair_Display({
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'FSudoLab Institute · OJT Certificate Registry',
    template: '%s | FSudoLab Institute',
  },
  description:
    'Verify completion certificates issued by FSudoLab for company-supervised OJT interns.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${playfair.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <InstituteProvider>{children}</InstituteProvider>
      </body>
    </html>
  )
}
