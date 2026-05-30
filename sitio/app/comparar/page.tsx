import type { Metadata } from 'next'
import TablaComparativa from '@/components/comparar/TablaComparativa'
import ejesData from '@/data/ejes.json'
import posicionesData from '@/data/posiciones.json'
import candidatosData from '@/data/candidatos.json'

export const metadata: Metadata = {
  title: 'Comparar planes de gobierno — Colombia Vota 2026',
  description:
    'Compara las propuestas de los 5 candidatos presidenciales de Colombia 2026 por tema: seguridad, salud, economía, educación y más.',
}

export default function CompararPage() {
  // Orden alfabético
  const candidatos = [...candidatosData].sort((a, b) =>
    a.nombre.localeCompare(b.nombre, 'es')
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
        Comparación por tema
      </h1>
      <p className="text-gray-600 mb-2 text-sm md:text-base">
        Cada celda muestra la posición del candidato según su plan de gobierno, con la cita textual
        que la sustenta. Usa el filtro para ver un eje temático a la vez.
      </p>
      <p className="text-xs text-gray-400 mb-8">
        Candidatos en orden alfabético · &ldquo;No especificado&rdquo; indica que el tema no
        aparece explícitamente en el plan.
      </p>

      <TablaComparativa
        candidatos={candidatos}
        ejes={ejesData}
        afirmaciones={posicionesData.afirmaciones}
      />
    </div>
  )
}
