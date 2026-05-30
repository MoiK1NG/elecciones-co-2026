import Link from 'next/link'
import { getCandidatos } from '@/lib/candidatos'

export default function HomePage() {
  const candidatos = getCandidatos()

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
          Elecciones presidenciales
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
          Compara los planes de gobierno<br />Colombia 2026–2030
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto text-base md:text-lg mb-6">
          Herramienta ciudadana neutral. Todos los resúmenes provienen exclusivamente de los
          planes oficiales de cada candidato. Ningún dato fue inventado ni editorializado.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/test"
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            Hacer el test de afinidad
          </Link>
          <Link
            href="/comparar"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Ver comparación por tema
          </Link>
        </div>
      </section>

      {/* Candidatos */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Candidatos — orden alfabético por apellido
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {candidatos.map((c) => (
            <div
              key={c.slug}
              className="border border-gray-200 rounded-xl p-5 flex flex-col justify-between hover:shadow-sm transition-shadow bg-white"
            >
              {/* Placeholder avatar */}
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-bold text-gray-400 mb-4">
                {c.nombre
                  .split(' ')
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-base mb-0.5">{c.nombre}</h3>
                <p className="text-xs text-gray-500 mb-2">{c.partido}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{c.resumen}</p>
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/candidato/${c.slug}`}
                  className="flex-1 text-center text-sm px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Ver plan
                </Link>
                <Link
                  href="/comparar"
                  className="flex-1 text-center text-sm px-3 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Comparar
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nota */}
      <section className="mt-10 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
        <strong>Nota de neutralidad:</strong> Este sitio no recomienda candidatos ni expresa
        preferencias. El test de afinidad es una herramienta de orientación basada en una lectura
        simplificada de los planes. Antes de votar, le invitamos a leer los planes completos y
        verificar la información en fuentes oficiales.
      </section>
    </div>
  )
}
