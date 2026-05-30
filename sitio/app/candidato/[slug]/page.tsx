import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCandidatos, getCandidatoBySlug } from '@/lib/candidatos'
import { colorStyles } from '@/lib/colores'
import ejesData from '@/data/ejes.json'
import posicionesData from '@/data/posiciones.json'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getCandidatos().map((c) => ({ slug: c.slug }))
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

  const cs = colorStyles(slug)
  const iniciales = candidato.nombre.split(' ').slice(0, 2).map((n: string) => n[0]).join('')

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
    <div>
      {/* Hero con gradiente de color del candidato */}
      <div className="text-white py-10 px-4" style={cs.header}>
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="text-sm opacity-70 hover:opacity-100 mb-6 inline-block">
            ← Volver al inicio
          </Link>
          <div className="flex items-center gap-5">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold shrink-0"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff' }}
            >
              {iniciales}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold leading-tight">{candidato.nombre}</h1>
              <p className="text-sm opacity-80 mt-1">{candidato.partido}</p>
            </div>
          </div>
          <p className="mt-4 opacity-90 text-sm md:text-base leading-relaxed max-w-xl">
            {candidato.resumen}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/comparar"
              className="text-xs px-4 py-2 rounded-lg font-semibold transition-opacity hover:opacity-80"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff' }}
            >
              Comparar con otros
            </Link>
            <Link
              href="/test"
              className="text-xs px-4 py-2 rounded-lg font-semibold transition-opacity hover:opacity-80"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff' }}
            >
              Hacer test de afinidad
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* Disclaimer */}
        <div className="rounded-lg p-3 text-xs mb-8 flex gap-2" style={{ backgroundColor: candidato.color?.light, color: candidato.color?.dark, border: `1px solid ${candidato.color?.border}` }}>
          <span>ℹ️</span>
          <span>
            Los resúmenes por eje se basan en las posiciones del plan oficial del candidato, con citas textuales.
            Si algo no aparece en el plan, se indica como &ldquo;No especificado&rdquo;.
          </span>
        </div>

        {/* Índice de ejes */}
        <div className="mb-8 flex flex-wrap gap-2">
          {ejesData.map((eje) => (
            <a
              key={eje.id}
              href={`#${eje.id}`}
              className="text-xs px-3 py-1.5 rounded-full border font-medium transition-colors hover:opacity-80"
              style={{ borderColor: candidato.color?.border, color: candidato.color?.primary, backgroundColor: candidato.color?.light }}
            >
              {eje.nombre}
            </a>
          ))}
        </div>

        {/* Ejes temáticos */}
        <div className="space-y-10">
          {ejesConPropuestas.map(({ eje, posiciones }) => (
            <section key={eje.id} id={eje.id} className="scroll-mt-20">
              {/* Encabezado de eje con acento de color */}
              <div
                className="flex items-center gap-3 border-l-4 pl-3 mb-4"
                style={{ borderLeftColor: candidato.color?.primary }}
              >
                <div>
                  <h2 className="text-base font-bold text-gray-900">{eje.nombre}</h2>
                  <p className="text-xs text-gray-500">{eje.descripcion}</p>
                </div>
              </div>

              <div className="space-y-3">
                {posiciones.map((p, i) => {
                  const esNE = p?.cita?.toLowerCase().startsWith('no especificado')
                  return (
                    <div
                      key={i}
                      className="rounded-xl p-4"
                      style={esNE
                        ? { backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB' }
                        : { backgroundColor: candidato.color?.light, border: `1px solid ${candidato.color?.border}` }
                      }
                    >
                      {/* Afirmación */}
                      <p className="text-xs font-semibold uppercase tracking-wide mb-2"
                        style={{ color: esNE ? '#9CA3AF' : candidato.color?.dark }}>
                        {p.afirmacion}
                      </p>

                      {esNE ? (
                        <p className="text-sm text-gray-400 italic">No especificado en el plan</p>
                      ) : (
                        <>
                          {/* Barra de posición */}
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{ width: `${p.valor ?? 0}%`, backgroundColor: candidato.color?.primary }}
                              />
                            </div>
                            <span className="text-xs font-bold w-12 text-right" style={{ color: candidato.color?.primary }}>
                              {p.valor}/100
                            </span>
                          </div>

                          <p className="text-sm text-gray-700 leading-relaxed">{p.cita}</p>
                          <p className="text-xs mt-2 font-medium" style={{ color: candidato.color?.primary }}>
                            {p.fuente}
                          </p>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Navegación a otros candidatos */}
        <section className="mt-14 pt-8 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-600 mb-4">Otros candidatos</h3>
          <div className="flex flex-wrap gap-2">
            {otrosCandidatos.map((c) => (
              <Link
                key={c.slug}
                href={`/candidato/${c.slug}`}
                className="text-sm px-4 py-2 rounded-full font-medium transition-colors hover:opacity-80 text-white"
                style={{ backgroundColor: c.color?.primary }}
              >
                {c.nombre.split(' ').slice(0, 2).join(' ')}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
