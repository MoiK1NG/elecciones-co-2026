export interface ColorCandidato {
  primary: string
  light: string
  medium: string
  dark: string
  border: string
}

export interface Candidato {
  slug: string
  nombre: string
  partido: string
  resumen: string
  archivo: string
  color?: ColorCandidato
}

export interface Eje {
  id: string
  nombre: string
  descripcion: string
}

export interface PosicionCandidato {
  valor: number | null
  cita: string
  fuente: string
}

export interface Afirmacion {
  id: string
  eje: string
  texto: string
  posiciones: Record<string, PosicionCandidato>
}

export interface PosicionesData {
  afirmaciones: Afirmacion[]
}

// Test types
export interface RespuestaUsuario {
  afirmacionId: string
  posicion: number     // 0–100, posición del usuario
  importancia: number  // 0.5 | 1 | 2 (baja/media/alta)
}

export interface ResultadoAfinidad {
  slug: string
  nombre: string
  afinidad: number  // 0–100 (porcentaje)
  desglose: DesgloseTema[]
}

export interface DesgloseTema {
  afirmacionId: string
  eje: string
  textoAfirmacion: string
  posicionUsuario: number
  posicionCandidato: number | null
  similitud: number | null
  importancia: number
  citaCandidato: string
  fuenteCandidato: string
}

// Candidate profile types (parsed from .md)
export interface SeccionPlan {
  eje: string
  propuestas: string[]
}
