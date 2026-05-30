'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Candidato, Eje, Afirmacion } from '@/types'

interface Props {
  candidatos: Candidato[]
  ejes: Eje[]
  afirmaciones: Afirmacion[]
}

function PosicionBar({ valor }: { valor: number | null }) {
  if (valor === null) return null
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-600 rounded-full"
          style={{ width: `${valor}%` }}
        />
      </div>
      <span className="text-xs text-gray-400 w-8 text-right">{valor}</span>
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
      {/* Filtro por eje */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setEjeActivo('todos')}
          className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
            ejeActivo === 'todos'
              ? 'bg-gray-900 text-white border-gray-900'
              : 'border-gray-300 text-gray-600 hover:bg-gray-50'
          }`}
        >
          Todos los temas
        </button>
        {ejes.map((eje) => (
          <button
            key={eje.id}
            onClick={() => setEjeActivo(eje.id)}
            className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
              ejeActivo === eje.id
                ? 'bg-gray-900 text-white border-gray-900'
                : 'border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {eje.nombre}
          </button>
        ))}
      </div>

      {/* Tabla responsive */}
      <div className="overflow-x-auto -mx-4 px-4">
        <table className="w-full min-w-[700px] border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 pr-4 font-semibold text-gray-700 w-48 sticky left-0 bg-white">
                Propuesta / Tema
              </th>
              {candidatos.map((c) => (
                <th
                  key={c.slug}
                  className="text-left py-3 px-3 font-semibold text-gray-700 min-w-[160px]"
                >
                  <Link
                    href={`/candidato/${c.slug}`}
                    className="hover:underline text-gray-900"
                  >
                    {c.nombre.split(' ').slice(0, 2).join(' ')}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {afirmacionesFiltradas.map((afirmacion) => {
              const eje = ejes.find((e) => e.id === afirmacion.eje)
              return (
                <tr
                  key={afirmacion.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors align-top"
                >
                  {/* Columna de afirmación */}
                  <td className="py-4 pr-4 sticky left-0 bg-white hover:bg-gray-50">
                    <span className="inline-block text-xs text-gray-400 mb-1 bg-gray-100 px-1.5 py-0.5 rounded">
                      {eje?.nombre}
                    </span>
                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                      {afirmacion.texto}
                    </p>
                  </td>

                  {/* Celdas por candidato */}
                  {candidatos.map((c) => {
                    const pos = afirmacion.posiciones[c.slug]
                    const esNE = pos?.cita?.toLowerCase().startsWith('no especificado')
                    return (
                      <td key={c.slug} className="py-4 px-3 align-top">
                        {esNE ? (
                          <span className="text-xs text-gray-400 italic">
                            No especificado en el plan
                          </span>
                        ) : (
                          <div>
                            <PosicionBar valor={pos?.valor ?? null} />
                            <p className="text-xs text-gray-600 mt-2 leading-relaxed line-clamp-4">
                              {pos?.cita}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">{pos?.fuente}</p>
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
        La barra de posición (0–100) indica qué tan de acuerdo está el candidato con la afirmación
        según su plan. Ver{' '}
        <Link href="/metodologia" className="underline">
          metodología completa
        </Link>
        .
      </p>
    </div>
  )
}
