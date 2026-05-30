'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Candidato, Eje, Afirmacion } from '@/types'
import { colorStyles } from '@/lib/colores'

interface Props {
  candidatos: Candidato[]
  ejes: Eje[]
  afirmaciones: Afirmacion[]
}

function PosicionBar({ valor, slug }: { valor: number | null; slug: string }) {
  const cs = colorStyles(slug)
  if (valor === null) return null
  return (
    <div className="flex items-center gap-2 mb-2">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${valor}%`, ...cs.bar }}
        />
      </div>
      <span className="text-xs font-bold w-8 text-right" style={cs.text}>{valor}</span>
    </div>
  )
}

export default function TablaComparativa({ candidatos, ejes, afirmaciones }: Props) {
  const [ejeActivo, setEjeActivo] = useState<string>('todos')

  const afirmacionesFiltradas =
    ejeActivo === 'todos'
      ? afirmaciones
      : afirmaciones.filter((a) => a.eje === ejeActivo)

  return (
    <div>
      {/* Filtros por eje */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setEjeActivo('todos')}
          className="text-sm px-4 py-2 rounded-full border-2 font-medium transition-all"
          style={ejeActivo === 'todos'
            ? { backgroundColor: '#1a202c', color: '#fff', borderColor: '#1a202c' }
            : { backgroundColor: '#fff', color: '#4a5568', borderColor: '#e2e8f0' }
          }
        >
          Todos los temas
        </button>
        {ejes.map((eje) => (
          <button
            key={eje.id}
            onClick={() => setEjeActivo(eje.id)}
            className="text-sm px-4 py-2 rounded-full border-2 font-medium transition-all"
            style={ejeActivo === eje.id
              ? { backgroundColor: '#1a202c', color: '#fff', borderColor: '#1a202c' }
              : { backgroundColor: '#fff', color: '#4a5568', borderColor: '#e2e8f0' }
            }
          >
            {eje.nombre}
          </button>
        ))}
      </div>

      {/* Leyenda visual de candidatos */}
      <div className="flex flex-wrap gap-3 mb-6">
        {candidatos.map((c) => {
          const cs = colorStyles(c.slug)
          return (
            <Link
              key={c.slug}
              href={`/candidato/${c.slug}`}
              className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              style={{ backgroundColor: c.color?.light, color: c.color?.primary, border: `1.5px solid ${c.color?.border}` }}
            >
              <span className="w-2 h-2 rounded-full" style={cs.badge} />
              {c.nombre.split(' ').slice(0, 2).join(' ')}
            </Link>
          )
        })}
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto -mx-4 px-4 pb-4">
        <table className="w-full min-w-[750px] border-collapse text-sm">
          <thead>
            <tr>
              {/* Columna de tema */}
              <th className="text-left py-3 pr-4 w-44 sticky left-0 bg-white z-10">
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Tema</span>
              </th>
              {/* Columna por candidato */}
              {candidatos.map((c) => {
                const cs = colorStyles(c.slug)
                return (
                  <th
                    key={c.slug}
                    className="py-3 px-3 min-w-[170px] text-left"
                  >
                    <Link
                      href={`/candidato/${c.slug}`}
                      className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
                    >
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={cs.badge}
                      >
                        {c.nombre.split(' ').slice(0, 2).map((n) => n[0]).join('')}
                      </span>
                      <span className="font-semibold text-gray-900 text-xs leading-tight">
                        {c.nombre.split(' ').slice(0, 2).join(' ')}
                      </span>
                    </Link>
                  </th>
                )
              })}
            </tr>
            {/* Línea separadora con colores */}
            <tr>
              <td className="pb-0 pr-4 sticky left-0 bg-white z-10" />
              {candidatos.map((c) => (
                <td key={c.slug} className="pb-0 px-3">
                  <div className="h-1 rounded-full" style={{ backgroundColor: c.color?.primary }} />
                </td>
              ))}
            </tr>
          </thead>

          <tbody>
            {afirmacionesFiltradas.map((afirmacion, rowIdx) => {
              const eje = ejes.find((e) => e.id === afirmacion.eje)
              return (
                <tr
                  key={afirmacion.id}
                  className={`border-b border-gray-100 align-top ${rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                >
                  {/* Tema */}
                  <td className="py-4 pr-4 sticky left-0 z-10" style={{ backgroundColor: rowIdx % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <span className="inline-block text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded mb-1">
                      {eje?.nombre}
                    </span>
                    <p className="text-xs font-semibold text-gray-800 leading-relaxed">
                      {afirmacion.texto}
                    </p>
                  </td>

                  {/* Celda por candidato */}
                  {candidatos.map((c) => {
                    const cs = colorStyles(c.slug)
                    const pos = (afirmacion.posiciones as Record<string, { valor: number; cita: string; fuente: string }>)[c.slug]
                    const esNE = pos?.cita?.toLowerCase().startsWith('no especificado')
                    return (
                      <td key={c.slug} className="py-4 px-3 align-top">
                        {esNE ? (
                          <span className="text-xs text-gray-300 italic">
                            No especificado
                          </span>
                        ) : (
                          <div
                            className="rounded-lg p-2.5"
                            style={{ backgroundColor: c.color?.light, border: `1px solid ${c.color?.border}` }}
                          >
                            <PosicionBar valor={pos?.valor ?? null} slug={c.slug} />
                            <p className="text-xs text-gray-700 leading-relaxed line-clamp-5">
                              {pos?.cita}
                            </p>
                            <p className="text-xs mt-1.5 font-medium" style={cs.text}>
                              {pos?.fuente}
                            </p>
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        La barra (0–100) refleja el grado de acuerdo con la afirmación según el plan del candidato. ·{' '}
        <Link href="/metodologia" className="underline">
          Ver metodología completa
        </Link>
      </p>
    </div>
  )
}
