'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/comparar', label: 'Comparar' },
  { href: '/test', label: 'Test de afinidad' },
  { href: '/metodologia', label: 'Metodología' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="font-bold text-gray-900 text-base leading-tight">
            Colombia Vota<br />
            <span className="font-normal text-xs text-gray-500">2026–2030</span>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`pb-0.5 ${
                  pathname === item.href
                    ? 'border-b-2 border-gray-800 font-medium text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {/* Mobile nav */}
          <nav className="flex md:hidden gap-3 text-xs">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${
                  pathname === item.href ? 'font-semibold text-gray-900' : 'text-gray-500'
                }`}
              >
                {item.label === 'Test de afinidad' ? 'Test' : item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
