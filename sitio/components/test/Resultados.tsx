'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { RespuestaUsuario, Afirmacion } from '@/types'
import { calcularAfinidades } from '@/lib/afinidad'
import { colorStyles } from '@/lib/colores'
import candidatosData from '@/data/candidatos.json'

interface Props {
  respuestas: RespuestaUsuario[]
  afirmaciones: Afirmacion[]
  onReiniciar: () => void
}

function BarraAfinidad({ valor, slug }: { valor: number; slug: string }) {
  const cs = colorStyles(slug)
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${valor}%`, ...cs.bar }}
        />
      </div>
      <span className="font-extrabold text-lg w-14 text-right" style={cs.text}>{valor}%</span>
    </div>
  )
}

export default function Resultados({ respuestas, afirmaciones, onReiniciar }: Props) {
  const [desgloseSlug, setDesgloseSlug] = useState<string | null>(null)

  const resultados = useMemo(() => {
    const slugs = candidatosData.map((c) => c.slug)
    const raw = calcularAfinidades(respuestas, afirmaciones, slugs)
    return raw
      .map((r) => {
        const candidato = candidatosData.find((c) => c.slug === r.slug)
        return {
          ...r,
          nombre: candidato?.nombre ?? r.slug,
          partido: candidato?.partido ?? '',
          color: candidato?.color,
        }
      })
      .sort((a, b) => b.afinidad - a.afinidad)
  }, [respuestas, afirmaciones])

  const desgloseActivo = resultados.find((r) => r.slug === (desgloseSlug ?? resultados[0]?.slug))

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Tu resultado</h2>
        <p className="text-sm text-gray-500">
          {respuestas.length} de {afirmaciones.length} preguntas respondidas
        </p>
      </div>

      {/* Ranking */}
      <div className="space-y-3 mb-10">
        {resultados.map((r, i) => {
          const cs = colorStyles(r.slug)
          const esPrimero = i === 0
          const iniciales = r.nombre.split(' ').slice(0, 2).map((n: string) => n[0]).join('')
          return (
            <div
              key={r.slug}
              className="rounded-2xl overflow-hidden border"
              style={{ borderColor: esPrimero ? r.color?.primary : '#E5E7EB' }}
            >
              {esPrimero && (
                <div
                  className="text-xs font-bold uppercase tracking-widest text-white text-center py-1"
                  style={cs.bar}
                >
                  Mayor afinidad
                </div>
              )}
              <div
                className="p-4"
                style={{ backgroundColor: esPrimero ? r.color?.light : '#fff' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-sm font-black text-gray-400 w-6 shrink-0"
                  >
                    {i + 1}°
                  </span>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={cs.badge}
                  >
                    {iniciales}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 truncate">{r.nombre}</p>
                    <p className="text-xs truncate" style={cs.text}>{r.partido}</p>
                  </div>
                  <button
                    onClick={() => setDesgloseSlug(r.slug)}
                    className="text-xs px-3 py-1 rounded-full font-semibold transition-colors shrink-0"
                    style={desgloseSlug === r.slug || (!desgloseSlug && esPrimero)
                      ? { backgroundColor: r.color?.primary, color: '#fff' }
                      : { backgroundColor: r.color?.light, color: r.color?.primary }
                    }
                  >
                    Ver detalle
                  </button>
                </div>
                <BarraAfinidad valor={r.afinidad} slug={r.slug} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Desglose del candidato seleccionado */}
      {desgloseActivo && (
        <div
          className="mb-10 rounded-2xl overflow-hidden border"
          style={{ borderColor: desgloseActivo.color?.border }}
        >
          {/* Header del desglose */}
          <div
            className="px-5 py-3 flex items-center gap-3"
            style={colorStyles(desgloseActivo.slug).header}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
            >
              {desgloseActivo.nombre.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold text-white text-sm">{desgloseActivo.nombre}</p>
              <p className="text-xs text-white opacity-75">Tus coincidencias y diferencias</p>
            </div>
          </div>

          {/* Items de desglose */}
          <div className="p-4 space-y-2">
            {desgloseActivo.desglose
              .filter((d) => d.similitud !== null)
              .sort((a, b) => (b.similitud ?? 0) - (a.similitud ?? 0))
              .map((d) => {
                const pct = Math.round((d.similitud ?? 0) * 100)
                const coincide = pct >= 60
                return (
                  <div
                    key={d.afirmacionId}
                    className="rounded-xl p-3 border"
                    style={coincide
                      ? { backgroundColor: '#F0FFF4', borderColor: '#9AE6B4' }
                      : { backgroundColor: '#FFF5F5', borderColor: '#FEB2B2' }
                    }
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className="text-xs font-bold"
                        style={{ color: coincide ? '#276749' : '#C53030' }}
                      >
                        {coincide ? '✓ Coincidencia' : '✗ Diferencia'} · {pct}%
                      </span>
                      <span className="text-xs text-gray-400">{d.eje}</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-800 mb-1">{d.textoAfirmacion}</p>
                    <p className="text-xs text-gray-600 leading-relaxed italic">
                      &ldquo;{d.citaCandidato}&rdquo;
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{d.fuenteCandidato}</p>
                  </div>
                )
              })}
          </div>

          <div className="px-5 pb-5">
            <Link
              href={`/candidato/${desgloseActivo.slug}`}
              className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl font-semibold text-white transition-opacity hover:opacity-80"
              style={colorStyles(desgloseActivo.slug).badge}
            >
              Ver plan completo →
            </Link>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 mb-6 flex gap-2">
        <span>⚠️</span>
        <p>
          <strong>Orientación, no recomendación de voto.</strong> Este resultado es una simplificación
          basada en los planes de gobierno. Lee los planes completos y verifica en fuentes
          oficiales antes de decidir tu voto.
        </p>
      </div>

      {/* Acciones */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onReiniciar}
          className="flex-1 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors"
        >
          ↺ Rehacer el test
        </button>
        <Link
          href="/comparar"
          className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm text-center hover:bg-gray-700 transition-colors"
        >
          Ver comparación completa →
        </Link>
      </div>
    </div>
  )
}
