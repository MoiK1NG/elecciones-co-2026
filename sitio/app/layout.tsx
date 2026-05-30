import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Colombia Vota 2026 – Compara los planes de gobierno',
  description:
    'Compara los planes de gobierno de los candidatos a la presidencia de Colombia 2026–2030. Herramienta ciudadana neutral, basada exclusivamente en los documentos oficiales de cada candidato.',
  openGraph: {
    title: 'Colombia Vota 2026 – Compara los planes de gobierno',
    description:
      'Herramienta ciudadana neutral para comparar propuestas y descubrir tu afinidad con los candidatos presidenciales de Colombia 2026.',
    locale: 'es_CO',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-CO" className={geist.className}>
      <body className="bg-white text-gray-900 antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
