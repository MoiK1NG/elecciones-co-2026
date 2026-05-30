import type { RespuestaUsuario, ResultadoAfinidad, DesgloseTema } from '@/types'
import type { Afirmacion } from '@/types'

/**
 * Calcula la afinidad entre el usuario y cada candidato.
 *
 * Fórmula por afirmación respondida:
 *   distancia_i  = |posicion_usuario_i − posicion_candidato_i| / 100
 *   similitud_i  = 1 − distancia_i
 *   peso_i       = importancia asignada por el usuario
 *
 * Afinidad_candidato = Σ(similitud_i × peso_i) / Σ(peso_i)
 *   (solo sobre las afirmaciones respondidas donde el candidato tiene posición definida)
 *
 * Si un candidato no especifica posición en una afirmación (valor null o 50 por "no especificado"),
 * esa afirmación se excluye de su cálculo.
 */
export function calcularAfinidades(
  respuestas: RespuestaUsuario[],
  afirmaciones: Afirmacion[],
  slugsCandidatos: string[]
): ResultadoAfinidad[] {
  return slugsCandidatos.map((slug) => {
    let sumaPonderada = 0
    let sumaPesos = 0
    const desglose: DesgloseTema[] = []

    for (const respuesta of respuestas) {
      const afirmacion = afirmaciones.find((a) => a.id === respuesta.afirmacionId)
      if (!afirmacion) continue

      const posicionCandidato = afirmacion.posiciones[slug]
      if (!posicionCandidato) continue

      // Si el plan no especifica posición (marcado con valor 50 en texto "No especificado"),
      // lo excluimos del cálculo. Detectamos "No especificado" en la cita.
      const esNoEspecificado = posicionCandidato.cita.toLowerCase().startsWith('no especificado')
      if (esNoEspecificado) {
        desglose.push({
          afirmacionId: afirmacion.id,
          eje: afirmacion.eje,
          textoAfirmacion: afirmacion.texto,
          posicionUsuario: respuesta.posicion,
          posicionCandidato: null,
          similitud: null,
          importancia: respuesta.importancia,
          citaCandidato: posicionCandidato.cita,
          fuenteCandidato: posicionCandidato.fuente,
        })
        continue
      }

      const distancia = Math.abs(respuesta.posicion - (posicionCandidato.valor ?? 50)) / 100
      const similitud = 1 - distancia

      sumaPonderada += similitud * respuesta.importancia
      sumaPesos += respuesta.importancia

      desglose.push({
        afirmacionId: afirmacion.id,
        eje: afirmacion.eje,
        textoAfirmacion: afirmacion.texto,
        posicionUsuario: respuesta.posicion,
        posicionCandidato: posicionCandidato.valor,
        similitud,
        importancia: respuesta.importancia,
        citaCandidato: posicionCandidato.cita,
        fuenteCandidato: posicionCandidato.fuente,
      })
    }

    const afinidad = sumaPesos > 0 ? (sumaPonderada / sumaPesos) * 100 : 0

    return { slug, nombre: slug, afinidad: Math.round(afinidad), desglose }
  })
}
