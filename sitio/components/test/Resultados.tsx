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

// ── Interpretación textual del % de afinidad ────────────────────────────────
function interpretarAfinidad(pct: number): { label: string; desc: string; color: string } {
  if (pct >= 80) return { label: 'Coincidencia muy alta',  desc: 'Comparten la mayoría de posiciones',   color: '#1C4532' }
  if (pct >= 65) return { label: 'Buena coincidencia',     desc: 'Coinciden en muchos temas',             color: '#276749' }
  if (pct >= 50) return { label: 'Coincidencia moderada',  desc: 'Coinciden en algunos temas clave',      color: '#744210' }
  if (pct >= 35) return { label: 'Coincidencia baja',      desc: 'Pocas posiciones en común',             color: '#C05621' }
  return               { label: 'Poca coincidencia',       desc: 'Visiones bastante distintas',           color: '#C53030' }
}

// ── Marcador circular SVG ────────────────────────────────────────────────────
function CirculoPct({ valor, color }: { valor: number; color: string }) {
  // r=45 → circunferencia ≈ 283
  const circ = 2 * Math.PI * 45
  const fill  = (valor / 100) * circ
  return (
    <svg viewBox="0 0 100 100" className="w-36 h-36" role="img" aria-label={`${valor}% de afinidad`}>
      {/* Pista de fondo */}
      <circle cx="50" cy="50" r="45" fill="none" stroke="#E2E8F0" strokeWidth="9" />
      {/* Arco de valor */}
      <circle
        cx="50" cy="50" r="45"
        fill="none"
        stroke={color}
        strokeWidth="9"
        strokeDasharray={`${fill} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
        style={{ transition: 'stroke-dasharray 0.8s ease' }}
      />
      {/* Porcentaje central */}
      <text
        x="50" y="44"
        textAnchor="middle"
        fontSize="22"
        fontWeight="800"
        fill={color}
        fontFamily="system-ui, sans-serif"
      >
        {valor}%
      </text>
      {/* Etiqueta secundaria */}
      <text
        x="50" y="60"
        textAnchor="middle"
        fontSize="8"
        fill="#718096"
        fontFamily="system-ui, sans-serif"
        fontWeight="600"
      >
        de afinidad
      </text>
    </svg>
  )
}

// ── Barra horizontal del ranking ─────────────────────────────────────────────
function BarraRanking({ valor, slug, max }: { valor: number; slug: string; max: number }) {
  const cs = colorStyles(slug)
  // Normalizar respecto al máximo para que la barra del #1 llegue al 100% visual
  const anchoPct = max > 0 ? (valor / max) * 100 : valor
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${anchoPct}%`, ...cs.bar }}
        />
      </div>
      <span className="font-extrabold text-sm w-10 text-right shrink-0" style={cs.text}>
        {valor}%
      </span>
    </div>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function Resultados({ respuestas, afirmaciones, onReiniciar }: Props) {
  const [desgloseSlug, setDesgloseSlug] = useState<string | null>(null)

  const resultados = useMemo(() => {
    const slugs = candidatosData.map((c) => c.slug)
    const raw = calcularAfinidades(respuestas, afirmaciones, slugs)
    return raw
      .map((r) => {
        const candidato = candidatosData.find((c) => c.slug === r.slug)
        return { ...r, nombre: candidato?.nombre ?? r.slug, partido: candidato?.partido ?? '', color: candidato?.color }
      })
      .sort((a, b) => b.afinidad - a.afinidad)
  }, [respuestas, afirmaciones])

  const primero = resultados[0]
  const maxAfinidad = primero?.afinidad ?? 100
  const desgloseActivo = resultados.find((r) => r.slug === (desgloseSlug ?? primero?.slug))

  // Calcular coincidencias reales del candidato en desglose
  const coincidencias = desgloseActivo?.desglose.filter(
    (d) => d.similitud !== null && Math.round((d.similitud ?? 0) * 100) >= 60
  ).length ?? 0
  const totalRespondidas = desgloseActivo?.desglose.filter((d) => d.similitud !== null).length ?? 0

  return (
    <div>

      {/* ── Encabezado ── */}
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Resultado del test</p>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Tu mapa de afinidad</h2>
        <p className="text-sm text-gray-500">
          Basado en <strong>{respuestas.length}</strong> de <strong>{afirmaciones.length}</strong> preguntas respondidas
        </p>
      </div>

      {/* ── Tarjeta principal del #1 ── */}
      {primero && (() => {
        const cs = colorStyles(primero.slug)
        const interp = interpretarAfinidad(primero.afinidad)
        const iniciales = primero.nombre.split(' ').slice(0, 2).map((n: string) => n[0]).join('')
        return (
          <div
            className="rounded-3xl overflow-hidden mb-6 border-2"
            style={{ borderColor: primero.color?.primary }}
          >
            {/* Banner superior */}
            <div
              className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-center text-white"
              style={cs.bar}
            >
              🥇 Mayor afinidad con tus respuestas
            </div>

            <div
              className="p-5"
              style={{ backgroundColor: primero.color?.light }}
            >
              <div className="flex items-center gap-5">
                {/* Círculo de porcentaje */}
                <div className="shrink-0">
                  <CirculoPct valor={primero.afinidad} color={primero.color?.primary ?? '#1a202c'} />
                </div>

                {/* Info del candidato */}
                <div className="flex-1 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white mb-2"
                    style={cs.badge}
                  >
                    {iniciales}
                  </div>
                  <p className="font-extrabold text-gray-900 text-base leading-tight mb-0.5">
                    {primero.nombre}
                  </p>
                  <p className="text-xs mb-3" style={cs.text}>{primero.partido}</p>

                  {/* Interpretación */}
                  <div
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: interp.color, color: '#fff' }}
                  >
                    {interp.label}
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">{interp.desc}</p>
                </div>
              </div>

              {/* Enlace al plan */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setDesgloseSlug(primero.slug)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold text-center transition-opacity hover:opacity-80"
                  style={{ backgroundColor: primero.color?.primary, color: '#fff' }}
                >
                  Ver mis coincidencias →
                </button>
                <Link
                  href={`/candidato/${primero.slug}`}
                  className="flex-1 py-2 rounded-xl text-xs font-bold text-center border-2 transition-opacity hover:opacity-80"
                  style={{ borderColor: primero.color?.primary, color: primero.color?.primary }}
                >
                  Ver plan completo
                </Link>
              </div>
            </div>
          </div>
        )
      })()}

      {/* ── Ranking completo ── */}
      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">
        Ranking completo
      </h3>
      <div className="space-y-2 mb-8">
        {resultados.map((r, i) => {
          const cs = colorStyles(r.slug)
          const interp = interpretarAfinidad(r.afinidad)
          const iniciales = r.nombre.split(' ').slice(0, 2).map((n: string) => n[0]).join('')
          const activo = desgloseSlug === r.slug || (!desgloseSlug && i === 0)

          return (
            <div
              key={r.slug}
              className="rounded-2xl border-2 overflow-hidden cursor-pointer transition-all duration-200"
              style={{
                borderColor: activo ? (r.color?.primary ?? '#E5E7EB') : '#E5E7EB',
                backgroundColor: activo ? (r.color?.light ?? '#fff') : '#fff',
              }}
              onClick={() => setDesgloseSlug(r.slug)}
            >
              <div className="flex items-center gap-3 px-4 py-3">
                {/* Posición */}
                <span className="text-sm font-black text-gray-400 w-5 shrink-0 text-center">
                  {i + 1}
                </span>

                {/* Avatar */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={cs.badge}
                >
                  {iniciales}
                </div>

                {/* Nombre + barra */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-bold text-gray-900 text-sm truncate">{r.nombre.split(' ').slice(0, 2).join(' ')}</p>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full ml-2 shrink-0"
                      style={{ backgroundColor: interp.color + '20', color: interp.color }}
                    >
                      {interp.label}
                    </span>
                  </div>
                  <BarraRanking valor={r.afinidad} slug={r.slug} max={maxAfinidad} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Guía de lectura del % ── */}
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 mb-7">
        <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
          Cómo leer el porcentaje
        </p>
        <div className="space-y-1">
          {[
            { rango: '80–100%', label: 'Coincidencia muy alta',  color: '#1C4532' },
            { rango: '65–79%',  label: 'Buena coincidencia',     color: '#276749' },
            { rango: '50–64%',  label: 'Coincidencia moderada',  color: '#744210' },
            { rango: '35–49%',  label: 'Coincidencia baja',      color: '#C05621' },
            { rango: '0–34%',   label: 'Poca coincidencia',      color: '#C53030' },
          ].map((fila) => (
            <div key={fila.rango} className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: fila.color }}
              />
              <span className="text-xs font-bold text-gray-600 w-14">{fila.rango}</span>
              <span className="text-xs text-gray-500">{fila.label}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3">
          El % mide qué tan cerca está tu posición en cada tema de la del candidato, ponderado
          por la importancia que le diste a cada tema. Ver{' '}
          <Link href="/metodologia" className="underline">metodología</Link>.
        </p>
      </div>

      {/* ── Desglose del candidato activo ── */}
      {desgloseActivo && (
        <div
          className="rounded-2xl overflow-hidden border-2 mb-7"
          style={{ borderColor: desgloseActivo.color?.border ?? '#E5E7EB' }}
        >
          {/* Header */}
          <div
            className="px-5 py-3 flex items-center justify-between"
            style={colorStyles(desgloseActivo.slug).header}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
              >
                {desgloseActivo.nombre.split(' ').slice(0, 2).map((n: string) => n[0]).join('')}
              </div>
              <div>
                <p className="font-bold text-white text-sm">{desgloseActivo.nombre}</p>
                <p className="text-xs text-white opacity-75">
                  Coincidiste en <strong>{coincidencias}</strong> de <strong>{totalRespondidas}</strong> temas respondidos
                </p>
              </div>
            </div>
          </div>

          {/* Items */}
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
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span
                        className="text-xs font-bold shrink-0"
                        style={{ color: coincide ? '#276749' : '#C53030' }}
                      >
                        {coincide ? '✓ Coinciden' : '✗ Difieren'}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {/* Mini barra de similitud */}
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: coincide ? '#276749' : '#C53030',
                            }}
                          />
                        </div>
                        <span className="text-xs font-bold" style={{ color: coincide ? '#276749' : '#C53030' }}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-gray-800 mb-1.5">{d.textoAfirmacion}</p>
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
              className="inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded-xl font-bold text-white transition-opacity hover:opacity-80"
              style={colorStyles(desgloseActivo.slug).badge}
            >
              Ver plan completo de {desgloseActivo.nombre.split(' ')[0]} →
            </Link>
          </div>
        </div>
      )}

      {/* ── Disclaimer ── */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-800 mb-6 flex gap-2">
        <span className="text-base shrink-0">⚠️</span>
        <p>
          <strong>Orientación, no recomendación de voto.</strong> Este test compara tus respuestas con
          resúmenes simplificados de los planes. Lee los planes completos y verifica en fuentes
          oficiales (<a href="https://www.registraduria.gov.co" target="_blank" rel="noopener noreferrer" className="underline">Registraduría</a>)
          antes de decidir tu voto.
        </p>
      </div>

      {/* ── Acciones finales ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onReiniciar}
          className="flex-1 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
        >
          ↺ Rehacer el test
        </button>
        <Link
          href="/comparar"
          className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm text-center hover:bg-gray-700 transition-colors"
        >
          Comparar todos los temas →
        </Link>
      </div>
    </div>
  )
}
