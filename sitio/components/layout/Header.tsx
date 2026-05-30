'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import candidatosData from '@/data/candidatos.json'

const NAV = [
  { href: '/',           label: 'Inicio' },
  { href: '/comparar',   label: 'Comparar' },
  { href: '/test',       label: 'Test de afinidad' },
  { href: '/metodologia', label: 'Metodología' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Franja de colores de candidatos en la parte superior */}
      <div className="flex h-1">
        {candidatosData.map((c) => (
          <div
            key={c.slug}
            className="flex-1"
            style={{ backgroundColor: c.color?.primary }}
            title={c.nombre}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-13 py-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-extrabold text-gray-900 text-base">Colombia Vota</span>
            <span className="text-xs text-white font-semibold px-2 py-0.5 rounded-full bg-gray-800">2026</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                  style={active
                    ? { backgroundColor: '#1a202c', color: '#fff' }
                    : { color: '#4a5568' }
                  }
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile nav */}
          <nav className="flex md:hidden gap-1 text-xs">
            {NAV.map((item) => {
              const active = pathname === item.href
              const shortLabel = item.label === 'Test de afinidad' ? 'Test'
                : item.label === 'Metodología' ? 'Info'
                : item.label
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-2.5 py-1.5 rounded-lg font-semibold transition-colors"
                  style={active
                    ? { backgroundColor: '#1a202c', color: '#fff' }
                    : { color: '#718096' }
                  }
                >
                  {shortLabel}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
