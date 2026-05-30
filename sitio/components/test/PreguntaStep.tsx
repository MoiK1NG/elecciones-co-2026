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

const IMPORTANCIAS = [
  { valor: 0.5, label: 'Poco importante', emoji: '○' },
  { valor: 1,   label: 'Importante',      emoji: '◑' },
  { valor: 2,   label: 'Muy importante',  emoji: '●' },
]

// Mapa posición (0-100) → etiqueta + color de fondo
function etiquetaDeAcuerdo(v: number): { label: string; bg: string; text: string } {
  if (v <= 15)  return { label: 'Totalmente en desacuerdo', bg: '#FFF5F5', text: '#C53030' }
  if (v <= 35)  return { label: 'En desacuerdo',            bg: '#FFFAF0', text: '#C05621' }
  if (v <= 65)  return { label: 'Neutro / sin opinión',     bg: '#F7FAFC', text: '#4A5568' }
  if (v <= 85)  return { label: 'De acuerdo',               bg: '#F0FFF4', text: '#276749' }
  return              { label: 'Totalmente de acuerdo',     bg: '#F0FFF4', text: '#1C4532' }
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
  const [posicion,   setPosicion]   = useState(respuestaActual?.posicion   ?? 50)
  const [importancia, setImportancia] = useState(respuestaActual?.importancia ?? 1)
  const [tocado,      setTocado]      = useState(respuestaActual !== undefined)

  useEffect(() => {
    setPosicion(respuestaActual?.posicion   ?? 50)
    setImportancia(respuestaActual?.importancia ?? 1)
    setTocado(respuestaActual !== undefined)
  }, [afirmacion.id, respuestaActual])

  const progreso = ((numero - 1) / total) * 100
  const etiqueta = etiquetaDeAcuerdo(posicion)

  function handleSlider(v: number) {
    setPosicion(v)
    setTocado(true)
  }

  function handleConfirmar() {
    onResponder({ afirmacionId: afirmacion.id, posicion, importancia })
  }

  return (
    <div>
      {/* Barra de progreso */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span className="font-semibold text-gray-600">Pregunta {numero} de {total}</span>
          <span>{Math.round(progreso)}% completado</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progreso}%`, backgroundColor: '#1a202c' }}
          />
        </div>
        {/* Puntos de progreso */}
        <div className="flex justify-between mt-1.5">
          {Array.from({ length: total }, (_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full transition-colors"
              style={{ backgroundColor: i < numero ? '#1a202c' : '#E2E8F0' }}
            />
          ))}
        </div>
      </div>

      {/* Eje temático */}
      {eje && (
        <div className="mb-5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-gray-100 text-gray-500">
            {eje.nombre}
          </span>
        </div>
      )}

      {/* Afirmación */}
      <div className="bg-gray-50 rounded-2xl p-5 mb-8 border border-gray-200">
        <p className="text-lg md:text-xl font-bold text-gray-900 leading-snug">
          {afirmacion.texto}
        </p>
      </div>

      {/* Slider */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-4">
          ¿Qué tan de acuerdo estás con esta propuesta?
        </label>

        {/* Etiqueta dinámica */}
        <div
          className="text-center rounded-xl py-2 px-4 mb-4 transition-all duration-200"
          style={{ backgroundColor: etiqueta.bg }}
        >
          <span
            className="text-sm font-bold transition-colors"
            style={{ color: tocado ? etiqueta.text : '#A0AEC0' }}
          >
            {tocado ? etiqueta.label : 'Mueve la barra para indicar tu posición'}
          </span>
        </div>

        <div className="px-1">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={posicion}
            onChange={(e) => handleSlider(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{ accentColor: '#1a202c' }}
          />
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>← Totalmente en desacuerdo</span>
            <span>Totalmente de acuerdo →</span>
          </div>
        </div>
      </div>

      {/* Importancia */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          ¿Qué tan importante es este tema para ti?
          <span className="ml-2 text-xs font-normal text-gray-400">(pesa más en tu resultado)</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {IMPORTANCIAS.map((imp) => (
            <button
              key={imp.valor}
              onClick={() => setImportancia(imp.valor)}
              className="py-3 px-2 text-xs rounded-xl border-2 font-semibold transition-all text-center"
              style={importancia === imp.valor
                ? { backgroundColor: '#1a202c', color: '#fff', borderColor: '#1a202c' }
                : { backgroundColor: '#fff', color: '#4a5568', borderColor: '#E2E8F0' }
              }
            >
              <div className="text-base mb-0.5">{imp.emoji}</div>
              {imp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Acciones */}
      <div className="flex gap-2">
        {onVolver && (
          <button
            onClick={onVolver}
            className="px-4 py-3.5 border-2 border-gray-200 text-gray-500 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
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
          className="flex-1 py-3.5 rounded-xl font-bold text-sm text-white transition-colors hover:opacity-90"
          style={{ backgroundColor: '#1a202c' }}
        >
          {numero === total ? '🏁 Ver mis resultados' : 'Siguiente →'}
        </button>
      </div>
    </div>
  )
}
