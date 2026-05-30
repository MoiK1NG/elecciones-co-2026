import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Metodología — Colombia Vota 2026',
  description:
    'Explicación de la fórmula de afinidad, las fuentes de información y las limitaciones del sitio Colombia Vota 2026.',
}

export default function MetodologiaPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block">
        ← Volver al inicio
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        Metodología y transparencia
      </h1>

      <div className="prose prose-gray max-w-none text-sm leading-relaxed space-y-8">

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">¿Qué es este sitio?</h2>
          <p className="text-gray-700">
            Colombia Vota 2026 es una herramienta ciudadana sin ánimo de lucro, sin afiliación
            política y sin financiamiento partidista. Su propósito es facilitar la lectura
            comparada de los planes de gobierno de los candidatos a la presidencia de Colombia
            para el período 2026–2030.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Fuentes de información</h2>
          <p className="text-gray-700 mb-2">
            Toda la información proviene de los documentos de propuestas publicados por cada
            candidato. Los archivos utilizados son:
          </p>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Propuestas Iván Cepeda Castro (Pacto Histórico)</li>
            <li>Primeras 13 propuestas — Abelardo De La Espriella</li>
            <li>111 puntos del plan de gobierno — Paloma Valencia y Juan Daniel Oviedo</li>
            <li>Programa de gobierno — Sergio Fajardo Valderrama</li>
            <li>Programa de gobierno — Claudia López</li>
          </ul>
          <p className="text-gray-700 mt-2">
            <strong>No se inventó ni se editó ningún dato.</strong> Si algo no aparece en el
            plan de un candidato, se indica explícitamente como &ldquo;No especificado en el
            plan&rdquo;.
          </p>
          <p className="text-gray-700 mt-2">
            Fecha de corte de los documentos analizados: <strong>mayo de 2026</strong>. Las
            propuestas de los candidatos pueden evolucionar. Verifique en las fuentes oficiales
            de cada campaña.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Escala de posición (0–100)
          </h2>
          <p className="text-gray-700 mb-2">
            Cada afirmación del test tiene asignada una posición de 0 a 100 para cada candidato:
          </p>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>
              <strong>0</strong> — El candidato se opone claramente a la afirmación según su plan.
            </li>
            <li>
              <strong>50</strong> — Posición intermedia o no pronunciada explícitamente.
            </li>
            <li>
              <strong>100</strong> — El candidato apoya claramente la afirmación según su plan.
            </li>
          </ul>
          <p className="text-gray-700 mt-2">
            Estas posiciones fueron asignadas a partir de lectura directa de los planes, con
            citas textuales que las justifican. No reflejan juicios de valor sobre las propuestas.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Fórmula de afinidad
          </h2>
          <p className="text-gray-700 mb-3">
            Por cada afirmación respondida por el usuario:
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-xs text-gray-700 space-y-1">
            <p>distancia_i  = |posicion_usuario - posicion_candidato| / 100</p>
            <p>similitud_i  = 1 - distancia_i</p>
            <p>peso_i       = importancia asignada por el usuario (0.5 | 1 | 2)</p>
            <p className="mt-2">
              afinidad = Σ(similitud_i × peso_i) / Σ(peso_i) × 100
            </p>
          </div>
          <p className="text-gray-700 mt-3">
            El cálculo se realiza solo sobre las afirmaciones que el usuario respondió y en las
            que el candidato tiene posición definida. Si un candidato no especifica su posición
            en un tema, esa pregunta se excluye de su cálculo (no penaliza ni infla su afinidad).
          </p>
          <p className="text-gray-700 mt-2">
            Si el usuario saltó todas las preguntas, la afinidad resultante es 0% para todos.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Ejes temáticos</h2>
          <p className="text-gray-700 mb-2">
            Se identificaron 10 ejes presentes con cobertura comparable en los 5 planes:
            seguridad, salud, economía y empleo, educación, energía y medio ambiente,
            anticorrupción, campo y desarrollo rural, política social, política exterior y
            narcotráfico, y mujer y género.
          </p>
          <p className="text-gray-700">
            Temas con cobertura muy dispar entre candidatos (cultura, bienestar animal,
            infraestructura) se incluyen en los perfiles individuales pero no en el comparador ni
            en el test, para garantizar simetría.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Limitaciones importantes</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              Los planes de gobierno son documentos de campaña, no compromisos legalmente
              vinculantes.
            </li>
            <li>
              La simplificación a una escala de 0–100 inevitablemente reduce la complejidad de
              cada propuesta.
            </li>
            <li>
              El plan de Iván Cepeda está redactado principalmente en formato de discursos
              políticos, lo que limita la especificidad programática en algunos temas.
            </li>
            <li>
              Las posiciones asignadas reflejan la interpretación ciudadana de los planes en un
              momento dado; pueden existir interpretaciones alternativas.
            </li>
            <li>
              El test de afinidad no reemplaza la lectura de los planes completos ni el juicio
              electoral del ciudadano.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Verificación oficial</h2>
          <p className="text-gray-700">
            Consulte las candidaturas inscritas, fechas electorales y resultados en:{' '}
            <a
              href="https://www.registraduria.gov.co"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-gray-900"
            >
              Registraduría Nacional del Estado Civil
            </a>{' '}
            y el{' '}
            <a
              href="https://www.cne.gov.co"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-gray-900"
            >
              Consejo Nacional Electoral (CNE)
            </a>
            .
          </p>
        </section>

      </div>
    </div>
  )
}
