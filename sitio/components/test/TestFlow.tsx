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
    if (indice < afirmaciones.length - 1) {
      setIndice((i) => i + 1)
    } else {
      setFase('resultados')
    }
  }

  function handleSaltar() {
    if (indice < afirmaciones.length - 1) {
      setIndice((i) => i + 1)
    } else {
      setFase('resultados')
    }
  }

  function handleVolver() {
    if (indice > 0) setIndice((i) => i - 1)
  }

  function reiniciar() {
    setFase('intro')
    setIndice(0)
    setRespuestas([])
  }

  if (fase === 'intro') {
    return (
      <div className="text-center">
        <button
          onClick={() => setFase('test')}
          className="px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold text-lg hover:bg-gray-700 transition-colors"
        >
          Comenzar test
        </button>
        <p className="mt-4 text-xs text-gray-500">
          Aproximadamente 5 minutos · Sin registro · Sin datos personales
        </p>
      </div>
    )
  }

  if (fase === 'resultados') {
    return <Resultados respuestas={respuestas} afirmaciones={afirmaciones} onReiniciar={reiniciar} />
  }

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
