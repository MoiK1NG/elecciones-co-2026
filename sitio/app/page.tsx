import Link from 'next/link'
import { getCandidatos } from '@/lib/candidatos'
import { colorStyles } from '@/lib/colores'

export default function HomePage() {
  const candidatos = getCandidatos()

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      {/* Hero */}
      <section className="text-center mb-14">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 bg-gray-100 px-3 py-1 rounded-full">
          Elecciones presidenciales · Colombia
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
          Compara los planes<br className="hidden md:block" /> de gobierno 2026–2030
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-base md:text-lg mb-8 leading-relaxed">
          Herramienta ciudadana <strong className="text-gray-700">neutral y sin afiliación política</strong>.
          Toda la información proviene exclusivamente de los planes oficiales de cada candidato.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/test"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 transition-colors shadow-sm"
          >
            <span>🧭</span> Hacer el test de afinidad
          </Link>
          <Link
            href="/comparar"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors"
          >
            <span>📊</span> Comparar por tema
          </Link>
        </div>
      </section>

      {/* Leyenda de colores */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        <span className="text-xs text-gray-400 mr-1">Identificación visual:</span>
        {candidatos.map((c) => {
          const cs = colorStyles(c.slug)
          return (
            <span
              key={c.slug}
              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium"
              style={{ backgroundColor: c.color?.light, color: c.color?.primary, border: `1px solid ${c.color?.border}` }}
            >
              <span className="w-2 h-2 rounded-full inline-block" style={cs.badge} />
              {c.nombre.split(' ').slice(0, 2).join(' ')}
            </span>
          )
        })}
        <span className="text-xs text-gray-400 italic">(colores asignados alfabéticamente, sin valor político)</span>
      </div>

      {/* Candidatos */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-5">
          Candidatos — orden alfabético por apellido
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {candidatos.map((c) => {
            const cs = colorStyles(c.slug)
            const iniciales = c.nombre.split(' ').slice(0, 2).map((n) => n[0]).join('')
            return (
              <div
                key={c.slug}
                className="rounded-2xl flex flex-col overflow-hidden border border-gray-100 hover:shadow-md transition-shadow bg-white"
              >
                {/* Franja de color superior */}
                <div className="h-2 w-full" style={cs.bar} />

                <div className="p-5 flex flex-col flex-1">
                  {/* Avatar */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold mb-4"
                    style={cs.avatar}
                  >
                    {iniciales}
                  </div>

                  {/* Info */}
                  <h3 className="font-bold text-gray-900 text-base mb-0.5">{c.nombre}</h3>
                  <p className="text-xs mb-3 font-medium" style={cs.text}>{c.partido}</p>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{c.resumen}</p>

                  {/* Botones */}
                  <div className="mt-5 flex gap-2">
                    <Link
                      href={`/candidato/${c.slug}`}
                      className="flex-1 text-center text-sm py-2 rounded-lg font-semibold transition-colors text-white"
                      style={{ backgroundColor: c.color?.primary }}
                    >
                      Ver plan
                    </Link>
                    <Link
                      href="/comparar"
                      className="flex-1 text-center text-sm py-2 rounded-lg font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      Comparar
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { emoji: '📄', title: 'Lee los planes', desc: 'Resúmenes por eje temático, con citas textuales del plan oficial de cada candidato.' },
          { emoji: '📊', title: 'Compara', desc: 'Tabla lado a lado filtrable por tema: seguridad, salud, economía, energía y más.' },
          { emoji: '🧭', title: 'Descubre tu afinidad', desc: 'Test de 14 preguntas sin nombres. Al final, tu porcentaje de coincidencia con cada candidato.' },
        ].map((item) => (
          <div key={item.title} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
            <div className="text-2xl mb-2">{item.emoji}</div>
            <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Nota neutralidad */}
      <section className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800 flex gap-3">
        <span className="text-lg">⚠️</span>
        <p>
          <strong>Nota de neutralidad:</strong> Este sitio no recomienda candidatos ni expresa preferencias. Los colores son
          puramente identificativos, asignados en orden alfabético por apellido. El test es una orientación
          basada en una lectura simplificada de los planes. Verifique siempre en fuentes oficiales.
        </p>
      </section>

    </div>
  )
}
