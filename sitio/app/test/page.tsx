import type { Metadata } from 'next'
import TestFlow from '@/components/test/TestFlow'
import posicionesData from '@/data/posiciones.json'
import ejesData from '@/data/ejes.json'

export const metadata: Metadata = {
  title: 'Test de afinidad — Colombia Vota 2026',
  description:
    'Descubre qué candidato presidencial de Colombia 2026 comparte más tus opiniones. Test anónimo, sin nombres durante el proceso.',
}

export default function TestPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
          Test de afinidad
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          ¿Con quién coincides más?
        </h1>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          Responde {posicionesData.afirmaciones.length} preguntas sobre política pública. Durante
          el test <strong>no verás nombres ni fotos de candidatos</strong>. Al final recibirás tu
          porcentaje de afinidad con cada uno, basado en sus planes de gobierno.
        </p>
        <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
          Esta herramienta es orientativa y no reemplaza la lectura de los planes completos. No
          constituye una recomendación de voto.
        </div>
      </div>

      <TestFlow afirmaciones={posicionesData.afirmaciones} ejes={ejesData} />
    </div>
  )
}
