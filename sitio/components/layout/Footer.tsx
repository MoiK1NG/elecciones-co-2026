export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-gray-600">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <p className="font-semibold text-gray-800 mb-1">Neutralidad</p>
            <p>
              Este sitio es una herramienta de orientación ciudadana, sin afiliación política,
              financiamiento partidista ni opinión editorial.
            </p>
          </div>
          <div>
            <p className="font-semibold text-gray-800 mb-1">Fuentes</p>
            <p>
              Toda la información proviene exclusivamente de los planes de gobierno publicados por
              cada candidato. Los resúmenes son simplificaciones; lea los planes completos antes de votar.
            </p>
          </div>
          <div>
            <p className="font-semibold text-gray-800 mb-1">Verificación oficial</p>
            <p>
              Consulte candidaturas inscritas y fechas en{' '}
              <a
                href="https://www.registraduria.gov.co"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Registraduría Nacional
              </a>{' '}
              y el{' '}
              <a
                href="https://www.cne.gov.co"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                CNE
              </a>
              .
            </p>
          </div>
        </div>
        <p className="text-center text-gray-400 text-xs">
          Elecciones Colombia 2026–2030 · Sitio ciudadano sin ánimo de lucro ·{' '}
          <a href="/metodologia" className="underline">
            Metodología y limitaciones
          </a>
        </p>
      </div>
    </footer>
  )
}
