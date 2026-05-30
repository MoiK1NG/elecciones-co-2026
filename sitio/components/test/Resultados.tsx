'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import type { RespuestaUsuario, Afirmacion, ResultadoAfinidad } from '@/types'
import { calcularAfinidades } from '@/lib/afinidad'
import candidatosData from '@/data/candidatos.json'

interface Props {
  respuestas: RespuestaUsuario[]
  afirmaciones: Afirmacion[]
  onReiniciar: () => void
}

const MEDALLAS = ['1°', '2°', '3°', '4°', '5°']

function BarraAfinidad({ valor }: { valor: number }) {
  const color =
    valor >= 70 ? 'bg-emerald-500' : valor >= 50 ? 'bg-yellow-400' : 'bg-gray-400'
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700`}
          style={{ width: `${valor}%` }}
        />
      </div>
      <span className="font-bold text-gray-900 w-12 text-right">{valor}%</span>
    </div>
  )
}

export default function Resultados({ respuestas, afirmaciones, onReiniciar }: Props) {
  const resultados = useMemo(() => {
    const slugs = candidatosData.map((c) => c.slug)
    const raw = calcularAfinidades(respuestas, afirmaciones, slugs)
    // Enrich with nombres
    return raw
      .map((r) => {
        const candidato = candidatosData.find((c) => c.slug === r.slug)
        return { ...r, nombre: candidato?.nombre ?? r.slug, partido: candidato?.partido ?? '' }
      })
      .sort((a, b) => b.afinidad - a.afinidad)
  }, [respuestas, afirmaciones])

  const [primero] = resultados

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Tu resultado</h2>
        <p className="text-sm text-gray-600">
          Basado en {respuestas.length} de {afirmaciones.length} preguntas respondidas.
        </p>
      </div>

      {/* Ranking */}
      <div className="space-y-3 mb-10">
        {resultados.map((r, i) => (
          <div
            key={r.slug}
            className={`border rounded-xl p-4 ${i === 0 ? 'border-gray-800 bg-gray-50' : 'border-gray-200 bg-white'}`}
          >
            <div className="flex items-start gap-3 mb-2">
              <span className={`text-lg font-bold ${i === 0 ? 'text-gray-900' : 'text-gray-400'}`}>
                {MEDALLAS[i]}
              </span>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{r.nombre}</p>
                <p className="text-xs text-gray-500">{r.partido}</p>
              </div>
            </div>
            <BarraAfinidad valor={r.afinidad} />
          </div>
        ))}
      </div>

      {/* Desglose del candidato #1 */}
      {primero && (
        <div className="mb-10">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            Tus coincidencias con <span className="font-bold">{primero.nombre}</span>
          </h3>
          <div className="space-y-3">
            {primero.desglose
              .filter((d) => d.similitud !== null)
              .sort((a, b) => (b.similitud ?? 0) - (a.similitud ?? 0))
              .map((d) => {
                const pct = Math.round((d.similitud ?? 0) * 100)
                const coincide = pct >= 60
                return (
                  <div
                    key={d.afirmacionId}
                    className={`border rounded-lg p-3 text-sm ${
                      coincide
                        ? 'border-emerald-200 bg-emerald-50'
                        : 'border-red-100 bg-red-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-xs font-semibold ${coincide ? 'text-emerald-700' : 'text-red-600'}`}
                      >
                        {coincide ? '✓ Coincidencia' : '✗ Diferencia'} — {pct}%
                      </span>
                    </div>
                    <p className="text-gray-800 font-medium mb-1">{d.textoAfirmacion}</p>
                    <p className="text-xs text-gray-600 italic">{d.citaCandidato}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{d.fuenteCandidato}</p>
                  </div>
                )
              })}
          </div>

          <div className="mt-4">
            <Link
              href={`/candidato/${primero.slug}`}
              className="inline-block text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Ver plan completo de {primero.nombre.split(' ')[0]}
            </Link>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 mb-6">
        <strong>Importante:</strong> Este resultado es una orientación basada en una lectura
        simplificada de los planes de gobierno. No constituye una recomendación de voto. Te
        invitamos a leer los planes completos y a verificar la información en fuentes oficiales
        antes de tomar tu decisión.
      </div>

      {/* Acciones */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onReiniciar}
          className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors"
        >
          Rehacer el test
        </button>
        <Link
          href="/comparar"
          className="flex-1 py-3 bg-gray-900 text-white rounded-lg font-medium text-sm text-center hover:bg-gray-700 transition-colors"
        >
          Comparar todos los temas
        </Link>
      </div>
    </div>
  )
}
