import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import candidatosData from '@/data/candidatos.json'
import type { Candidato } from '@/types'

const PLANES_DIR = path.join(process.cwd(), '..', 'planes')

export function getCandidatos(): Candidato[] {
  // Orden alfabético por apellido (primer componente del slug)
  return [...candidatosData].sort((a, b) => {
    const apellidoA = a.slug.split('-').slice(-2).join(' ')
    const apellidoB = b.slug.split('-').slice(-2).join(' ')
    return apellidoA.localeCompare(apellidoB, 'es')
  })
}

export function getCandidatoBySlug(slug: string): Candidato | undefined {
  return candidatosData.find((c) => c.slug === slug)
}

export async function getPlanHtml(archivo: string): Promise<string> {
  try {
    const filePath = path.join(PLANES_DIR, archivo)
    const raw = fs.readFileSync(filePath, 'utf8')
    const { content } = matter(raw)

    // Limit to first 8000 chars to avoid huge pages (full plan is linked separately)
    const trimmed = content.slice(0, 12000)

    const processed = await remark().use(html).process(trimmed)
    return processed.toString()
  } catch {
    return '<p>Contenido no disponible.</p>'
  }
}

export function getPlanTexto(archivo: string): string {
  try {
    const filePath = path.join(PLANES_DIR, archivo)
    const raw = fs.readFileSync(filePath, 'utf8')
    const { content } = matter(raw)
    return content
  } catch {
    return ''
  }
}
