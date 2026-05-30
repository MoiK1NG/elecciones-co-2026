import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCandidatos, getCandidatoBySlug } from '@/lib/candidatos'
import ejesData from '@/data/ejes.json'
import posicionesData from '@/data/posiciones.json'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const candidatos = getCandidatos()
  return candidatos.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const candidato = getCandidatoBySlug(slug)
  if (!candidato) return {}
  return {
    title: `${candidato.nombre} — Plan de gobierno 2026 | Colombia Vota`,
    description: candidato.resumen,
  }
}

export default async function CandidatoPage({ params }: Props) {
  const { slug } = await params
  const candidato = getCandidatoBySlug(slug)
  if (!candidato) notFound()

  // Build per-eje summaries from posiciones data
  const ejesConPropuestas = ejesData.map((eje) => {
    const afirmacionesEje = posicionesData.afirmaciones.filter((a) => a.eje === eje.id)
    const posicionesEje = afirmacionesEje.map((a) => {
      const pos = (a.posiciones as Record<string, { valor: number; cita: string; fuente: string }>)[slug]
      return { afirmacion: a.texto, ...pos }
    })
    return { eje, posiciones: posicionesEje }
  })

  const otrosCandidatos = getCandidatos().filter((c) => c.slug !== slug)

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Back */}
      <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block">
        ← Volver al inicio
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-bold text-gray-400 mb-4">
          {candidato.nombre
            .split(' ')
            .slice(0, 2)
            .map((n) => n[0])
            .join('')}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{candidato.nombre}</h1>
        <p className="text-gray-500 text-sm mb-3">{candidato.partido}</p>
        <p className="text-gray-700 leading-relaxed">{candidato.resumen}</p>
      </div>

      {/* Disclaimer */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-800 mb-8">
        Los resúmenes de cada eje temático se basan en las posiciones registradas en el archivo de
        propuestas del candidato. Toda la información proviene del plan oficial. Si algo no aparece
        en el plan, se indica como &ldquo;No especificado en el plan&rdquo;.
      </div>

      {/* Ejes temáticos */}
      <div className="space-y-8">
        {ejesConPropuestas.map(({ eje, posiciones }) => (
          <section key={eje.id} id={eje.id} className="scroll-mt-20">
            <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4">
              {eje.nombre}
            </h2>
            <p className="text-sm text-gray-500 mb-4">{eje.descripcion}</p>
            <div className="space-y-4">
              {posiciones.map((p, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">
                    Sobre: {p.afirmacion}
                  </p>
                  <p className="text-sm text-gray-800 leading-relaxed">{p.cita}</p>
                  <p className="text-xs text-gray-400 mt-2">Fuente: {p.fuente}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Navegación a otros candidatos */}
      <section className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Ver otros candidatos</h3>
        <div className="flex flex-wrap gap-2">
          {otrosCandidatos.map((c) => (
            <Link
              key={c.slug}
              href={`/candidato/${c.slug}`}
              className="text-sm px-3 py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
              {c.nombre}
            </Link>
          ))}
        </div>
        <div className="mt-4 flex gap-3">
          <Link
            href="/comparar"
            className="text-sm px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Comparar todos los candidatos
          </Link>
          <Link
            href="/test"
            className="text-sm px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Hacer el test de afinidad
          </Link>
        </div>
      </section>
    </div>
  )
}
