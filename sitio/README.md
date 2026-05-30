# Colombia Vota 2026

Sitio web ciudadano neutral que resume y compara los planes de gobierno de los candidatos a la presidencia de Colombia (2026–2030).

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio con tarjetas de los 5 candidatos |
| `/candidato/[slug]` | Perfil de cada candidato organizado por ejes temáticos |
| `/comparar` | Tabla lado a lado con filtro por eje |
| `/test` | Test de afinidad (sin nombres durante el proceso) |
| `/metodologia` | Transparencia: fórmula, fuentes y limitaciones |

## Desarrollo local

```bash
cd sitio
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Archivos de datos

| Archivo | Descripción |
|---------|-------------|
| `data/candidatos.json` | Metadatos de los 5 candidatos |
| `data/ejes.json` | Los 10 ejes temáticos comunes |
| `data/posiciones.json` | 14 afirmaciones × 5 candidatos con posición (0–100) y cita |
| `planes/*.md` | Documentos originales de cada candidato (no modificados) |

## Despliegue en Vercel

### 1. Inicializar repositorio Git

```bash
# (desde la raíz del proyecto, carpeta elecciones-co-2026)
cd ..
git init
git add sitio/
git commit -m "Primer commit — sitio Colombia Vota 2026"
```

### 2. Subir a GitHub

```bash
# Crea un repo en github.com/new (nombre sugerido: colombia-vota-2026), luego:
git remote add origin https://github.com/TU_USUARIO/colombia-vota-2026.git
git branch -M main
git push -u origin main
```

### 3. Conectar a Vercel

1. Ve a [vercel.com/new](https://vercel.com/new)
2. Importa el repositorio `colombia-vota-2026`
3. En **Root Directory** escribe: `sitio`
4. Framework: Next.js (se detecta automáticamente)
5. Clic en **Deploy**

No requiere variables de entorno ni base de datos. Todo es generación estática (SSG).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- gray-matter + remark (parseo de markdown)
- Sin base de datos

## Neutralidad

Este sitio no recomienda candidatos. Trato idéntico a los 5: misma plantilla, mismos ejes,
citas textuales de los planes. Ver `/metodologia` para la fórmula de afinidad y las limitaciones.
