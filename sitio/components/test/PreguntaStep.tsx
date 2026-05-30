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
  { valor: 0.5, label: 'Poco importante' },
  { valor: 1, label: 'Importante' },
  { valor: 2, label: 'Muy importante' },
]

const ETIQUETAS_SLIDER = [
  'Totalmente en desacuerdo',
  'En desacuerdo',
  'Neutro',
  'De acuerdo',
  'Totalmente de acuerdo',
]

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
  const [posicion, setPosicion] = useState(respuestaActual?.posicion ?? 50)
  const [importancia, setImportancia] = useState(respuestaActual?.importancia ?? 1)
  const [tocado, setTocado] = useState(respuestaActual !== undefined)

  useEffect(() => {
    setPosicion(respuestaActual?.posicion ?? 50)
    setImportancia(respuestaActual?.importancia ?? 1)
    setTocado(respuestaActual !== undefined)
  }, [afirmacion.id, respuestaActual])

  const progreso = ((numero - 1) / total) * 100

  // Map 0-100 to label
  const etiquetaIndex = Math.round((posicion / 100) * 4)
  const etiqueta = ETIQUETAS_SLIDER[Math.min(etiquetaIndex, 4)]

  function handleSliderChange(v: number) {
    setPosicion(v)
    setTocado(true)
  }

  function handleConfirmar() {
    onResponder({ afirmacionId: afirmacion.id, posicion, importancia })
  }

  return (
    <div>
      {/* Barra de progreso */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Pregunta {numero} de {total}</span>
          <span>{Math.round(progreso)}% completado</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gray-800 rounded-full transition-all duration-300"
            style={{ width: `${progreso}%` }}
          />
        </div>
      </div>

      {/* Eje */}
      {eje && (
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gray-500 bg-gray-100 px-2 py-1 rounded mb-4">
          {eje.nombre}
        </span>
      )}

      {/* Pregunta */}
      <h2 className="text-lg md:text-xl font-semibold text-gray-900 leading-snug mb-8">
        {afirmacion.texto}
      </h2>

      {/* Slider de acuerdo */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Qué tan de acuerdo estás?
        </label>
        <div className="px-1">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={posicion}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-gray-800"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>En desacuerdo</span>
            <span>De acuerdo</span>
          </div>
        </div>
        <p
          className={`text-center text-sm font-medium mt-3 transition-opacity ${tocado ? 'opacity-100 text-gray-800' : 'opacity-40 text-gray-500'}`}
        >
          {etiqueta}
        </p>
      </div>

      {/* Importancia */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ¿Qué tan importante es este tema para ti?
        </label>
        <div className="flex gap-2">
          {IMPORTANCIAS.map((imp) => (
            <button
              key={imp.valor}
              onClick={() => setImportancia(imp.valor)}
              className={`flex-1 py-2 px-2 text-xs rounded-lg border transition-colors ${
                importancia === imp.valor
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {imp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Acciones */}
      <div className="flex gap-3">
        {onVolver && (
          <button
            onClick={onVolver}
            className="px-4 py-3 border border-gray-300 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition-colors"
          >
            ← Anterior
          </button>
        )}
        <button
          onClick={onSaltar}
          className="px-4 py-3 border border-gray-300 text-gray-500 rounded-lg text-sm hover:bg-gray-50 transition-colors"
        >
          Saltar
        </button>
        <button
          onClick={handleConfirmar}
          className="flex-1 py-3 bg-gray-900 text-white rounded-lg font-semibold text-sm hover:bg-gray-700 transition-colors"
        >
          {numero === total ? 'Ver resultados' : 'Siguiente →'}
        </button>
      </div>
    </div>
  )
}
