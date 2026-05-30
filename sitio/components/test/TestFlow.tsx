'use client'

import { useState } from 'react'
import type { Afirmacion, Eje, RespuestaUsuario } from '@/types'
import PreguntaStep from './PreguntaStep'
import Resultados from './Resultados'

interface Props {
  afirmaciones: Afirmacion[]
  ejes: Eje[]
}

type Fase = 'intro' | 'test' | 'resultados'

export default function TestFlow({ afirmaciones, ejes }: Props) {
  const [fase, setFase] = useState<Fase>('intro')
  const [indice, setIndice] = useState(0)
  const [respuestas, setRespuestas] = useState<RespuestaUsuario[]>([])

  function handleRespuesta(r: RespuestaUsuario) {
    setRespuestas((prev) => [...prev.filter((x) => x.afirmacionId !== r.afirmacionId), r])
    avanzar()
  }

  function avanzar() {
    if (indice < afirmaciones.length - 1) {
      setIndice((i) => i + 1)
    } else {
      setFase('resultados')
    }
  }

  function handleSaltar() {
    avanzar()
  }

  function handleVolver() {
    if (indice > 0) setIndice((i) => i - 1)
  }

  function reiniciar() {
    setFase('intro')
    setIndice(0)
    setRespuestas([])
  }

  // ── Pantalla de intro ──────────────────────────────────────────────────────
  if (fase === 'intro') {
    return (
      <div>
        {/* Cómo funciona */}
        <div className="space-y-3 mb-8">
          {[
            {
              n: '1',
              titulo: 'Opina sobre propuestas concretas',
              desc: 'Te mostramos 14 afirmaciones de política pública. Para cada una, dices si estás de acuerdo o no.',
              color: '#2B6CB0',
            },
            {
              n: '2',
              titulo: 'Sin nombres de candidatos',
              desc: 'Durante todo el test no verás nombres ni fotos. Así respondes sin sesgos.',
              color: '#276749',
            },
            {
              n: '3',
              titulo: 'Indica qué temas importan más',
              desc: 'Los temas que marques como "Muy importante" pesan más en tu resultado final.',
              color: '#744210',
            },
            {
              n: '4',
              titulo: 'Recibe tu mapa de afinidad',
              desc: 'Al terminar, verás tu % de coincidencia con cada candidato y un desglose por tema.',
              color: '#6B46C1',
            },
          ].map((paso) => (
            <div key={paso.n} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold text-white shrink-0 mt-0.5"
                style={{ backgroundColor: paso.color }}
              >
                {paso.n}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">{paso.titulo}</p>
                <p className="text-xs text-gray-500 mt-0.5">{paso.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setFase('test')}
          className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-base hover:bg-gray-700 transition-colors"
        >
          🧭 Comenzar test
        </button>
        <p className="mt-3 text-xs text-gray-400 text-center">
          ~5 minutos · Sin registro · Sin datos personales · Puedes saltar preguntas
        </p>
      </div>
    )
  }

  // ── Resultados ─────────────────────────────────────────────────────────────
  if (fase === 'resultados') {
    return (
      <Resultados
        respuestas={respuestas}
        afirmaciones={afirmaciones}
        onReiniciar={reiniciar}
      />
    )
  }

  // ── Test en curso ──────────────────────────────────────────────────────────
  const afirmacion = afirmaciones[indice]
  const eje = ejes.find((e) => e.id === afirmacion.eje)
  const respuestaActual = respuestas.find((r) => r.afirmacionId === afirmacion.id)

  return (
    <PreguntaStep
      afirmacion={afirmacion}
      eje={eje}
      numero={indice + 1}
      total={afirmaciones.length}
      respuestaActual={respuestaActual}
      onResponder={handleRespuesta}
      onSaltar={handleSaltar}
      onVolver={indice > 0 ? handleVolver : undefined}
    />
  )
}
