'use client'

import { useState, useEffect } from 'react'
import type { Afirmacion, Eje, RespuestaUsuario } from '@/types'

interface Props {
  afirmacion: Afirmacion
  eje: Eje | undefined
  numero: number
  total: number
  respuestaActual: RespuestaUsuario | undefined
  onResponder: (r: RespuestaUsuario) => void
  onSaltar: () => void
  onVolver?: () => void
}

// ── 5 opciones de acuerdo ───────────────────────────────────────────────────
const OPCIONES_ACUERDO = [
  {
    valor: 10,
    label: 'Muy en\ndesacuerdo',
    icon: '✕',
    iconBig: '✕✕',
    activeBg: '#C53030',
    activeText: '#fff',
    idleBg: '#FFF5F5',
    idleBorder: '#FEB2B2',
    idleText: '#C53030',
  },
  {
    valor: 30,
    label: 'En\ndesacuerdo',
    icon: '−',
    iconBig: '✕',
    activeBg: '#C05621',
    activeText: '#fff',
    idleBg: '#FFFAF0',
    idleBorder: '#FBD38D',
    idleText: '#C05621',
  },
  {
    valor: 50,
    label: 'Sin\nopinión',
    icon: '○',
    iconBig: '—',
    activeBg: '#4A5568',
    activeText: '#fff',
    idleBg: '#F7FAFC',
    idleBorder: '#CBD5E0',
    idleText: '#4A5568',
  },
  {
    valor: 70,
    label: 'De\nacuerdo',
    icon: '✓',
    iconBig: '✓',
    activeBg: '#276749',
    activeText: '#fff',
    idleBg: '#F0FFF4',
    idleBorder: '#9AE6B4',
    idleText: '#276749',
  },
  {
    valor: 90,
    label: 'Muy de\nacuerdo',
    icon: '✓✓',
    iconBig: '✓✓',
    activeBg: '#1C4532',
    activeText: '#fff',
    idleBg: '#EBFFF3',
    idleBorder: '#68D391',
    idleText: '#1C4532',
  },
]

// ── 3 niveles de importancia ────────────────────────────────────────────────
const IMPORTANCIAS = [
  { valor: 0.5, label: 'Poco importante' },
  { valor: 1,   label: 'Importante' },
  { valor: 2,   label: 'Muy importante' },
]

// ── Escala visual del desacuerdo → acuerdo ──────────────────────────────────
function EscalaVisual() {
  return (
    <div className="flex items-center gap-0.5 mb-4">
      {['#C53030','#C05621','#718096','#276749','#1C4532'].map((color, i) => (
        <div key={i} className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: color, opacity: 0.35 }} />
      ))}
    </div>
  )
}

export default function PreguntaStep({
  afirmacion,
  eje,
  numero,
  total,
  respuestaActual,
  onResponder,
  onSaltar,
  onVolver,
}: Props) {
  const [posicion,    setPosicion]    = useState<number | null>(respuestaActual?.posicion ?? null)
  const [importancia, setImportancia] = useState(respuestaActual?.importancia ?? 1)

  useEffect(() => {
    setPosicion(respuestaActual?.posicion ?? null)
    setImportancia(respuestaActual?.importancia ?? 1)
  }, [afirmacion.id, respuestaActual])

  const progreso = ((numero - 1) / total) * 100
  const opcionActiva = OPCIONES_ACUERDO.find((o) => o.valor === posicion)

  function handleSeleccion(v: number) {
    setPosicion(v)
  }

  function handleConfirmar() {
    if (posicion === null) return
    onResponder({ afirmacionId: afirmacion.id, posicion, importancia })
  }

  return (
    <div>
      {/* ── Barra de progreso ── */}
      <div className="mb-7">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="font-bold text-gray-700">Pregunta {numero} de {total}</span>
          <span className="text-gray-400">{Math.round(progreso)}% completado</span>
        </div>
        <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
            style={{ width: `${progreso}%`, backgroundColor: '#1a202c' }}
          />
        </div>
        {/* Puntos de etapas */}
        <div className="flex justify-between mt-1.5 px-0.5">
          {Array.from({ length: total }, (_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: i < numero ? '#1a202c' : '#E2E8F0' }}
            />
          ))}
        </div>
      </div>

      {/* ── Etiqueta de eje ── */}
      {eje && (
        <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-gray-100 text-gray-500 mb-4">
          {eje.nombre}
        </span>
      )}

      {/* ── Afirmación ── */}
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 mb-7">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
          ¿Qué opinas sobre esta propuesta?
        </p>
        <p className="text-lg md:text-xl font-bold text-gray-900 leading-snug">
          {afirmacion.texto}
        </p>
      </div>

      {/* ── Instrucción del selector ── */}
      <div className="mb-3">
        <p className="text-sm font-semibold text-gray-700 mb-1">
          Elige una opción:
        </p>
        <p className="text-xs text-gray-400">
          Toca o haz clic en la casilla que mejor refleje tu posición
        </p>
      </div>

      {/* ── Escala de color (referencia visual) ── */}
      <EscalaVisual />

      {/* ── 5 botones de opción ── */}
      <div className="grid grid-cols-5 gap-1.5 mb-6">
        {OPCIONES_ACUERDO.map((op) => {
          const activo = posicion === op.valor
          return (
            <button
              key={op.valor}
              onClick={() => handleSeleccion(op.valor)}
              className="flex flex-col items-center justify-between rounded-2xl border-2 py-3 px-1 transition-all duration-150 select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
              style={{
                backgroundColor: activo ? op.activeBg : op.idleBg,
                borderColor:     activo ? op.activeBg : op.idleBorder,
                color:           activo ? op.activeText : op.idleText,
                transform:       activo ? 'scale(1.05)' : 'scale(1)',
                boxShadow:       activo ? '0 4px 12px rgba(0,0,0,0.18)' : 'none',
              }}
              aria-pressed={activo}
            >
              {/* Icono */}
              <span className="text-lg font-black leading-none mb-1.5">
                {op.iconBig}
              </span>
              {/* Etiqueta en dos líneas */}
              <span className="text-center font-semibold leading-tight" style={{ fontSize: '0.65rem' }}>
                {op.label.split('\n').map((l, i) => (
                  <span key={i} className="block">{l}</span>
                ))}
              </span>
            </button>
          )
        })}
      </div>

      {/* Etiquetas de los extremos */}
      <div className="flex justify-between text-xs text-gray-400 -mt-3 mb-6 px-1">
        <span>← En contra</span>
        <span>A favor →</span>
      </div>

      {/* Feedback de opción seleccionada */}
      {opcionActiva && (
        <div
          className="rounded-xl py-2.5 px-4 mb-6 text-center transition-all duration-200"
          style={{ backgroundColor: opcionActiva.idleBg, border: `1.5px solid ${opcionActiva.idleBorder}` }}
        >
          <span className="text-sm font-bold" style={{ color: opcionActiva.activeBg }}>
            Seleccionaste: {opcionActiva.label.replace('\n', ' ')}
          </span>
        </div>
      )}

      {/* ── Importancia ── */}
      <div className="mb-7">
        <p className="text-sm font-semibold text-gray-700 mb-1">
          ¿Qué tan importante es este tema para ti?
        </p>
        <p className="text-xs text-gray-400 mb-3">
          Los temas que marcas como más importantes pesan más en tu resultado final
        </p>
        <div className="flex gap-2">
          {IMPORTANCIAS.map((imp) => (
            <button
              key={imp.valor}
              onClick={() => setImportancia(imp.valor)}
              className="flex-1 py-2.5 px-2 text-xs rounded-xl border-2 font-semibold transition-all"
              style={importancia === imp.valor
                ? { backgroundColor: '#1a202c', color: '#fff', borderColor: '#1a202c' }
                : { backgroundColor: '#fff',    color: '#4a5568', borderColor: '#E2E8F0' }
              }
            >
              {imp.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Acciones ── */}
      <div className="flex gap-2">
        {onVolver && (
          <button
            onClick={onVolver}
            className="px-4 py-3.5 border-2 border-gray-200 text-gray-500 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
            title="Volver a la pregunta anterior"
          >
            ←
          </button>
        )}
        <button
          onClick={onSaltar}
          className="px-4 py-3.5 border-2 border-gray-200 text-gray-400 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
        >
          Saltar
        </button>
        <button
          onClick={handleConfirmar}
          disabled={posicion === null}
          className="flex-1 py-3.5 rounded-xl font-bold text-sm text-white transition-all"
          style={{
            backgroundColor: posicion !== null ? '#1a202c' : '#CBD5E0',
            cursor: posicion !== null ? 'pointer' : 'not-allowed',
          }}
        >
          {posicion === null
            ? 'Elige una opción para continuar'
            : numero === total
            ? '🏁 Ver mis resultados'
            : 'Siguiente →'}
        </button>
      </div>
    </div>
  )
}
