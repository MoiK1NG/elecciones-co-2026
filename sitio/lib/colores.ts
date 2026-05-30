import candidatosData from '@/data/candidatos.json'

export interface ColorCandidato {
  primary: string
  light: string
  medium: string
  dark: string
  border: string
}

const DEFAULT_COLOR: ColorCandidato = {
  primary: '#4A5568',
  light:   '#F7FAFC',
  medium:  '#A0AEC0',
  dark:    '#2D3748',
  border:  '#CBD5E0',
}

export function getColor(slug: string): ColorCandidato {
  const c = candidatosData.find((x) => x.slug === slug)
  return (c?.color as ColorCandidato) ?? DEFAULT_COLOR
}

/** Returns inline style objects for common patterns */
export function colorStyles(slug: string) {
  const c = getColor(slug)
  return {
    /** Solid colored background, white text */
    badge: { backgroundColor: c.primary, color: '#fff' } as React.CSSProperties,
    /** Light tinted background */
    lightBg: { backgroundColor: c.light } as React.CSSProperties,
    /** Left border accent */
    leftBorder: { borderLeftColor: c.primary, borderLeftWidth: '4px', borderLeftStyle: 'solid' as const } as React.CSSProperties,
    /** Top border accent */
    topBorder: { borderTopColor: c.primary, borderTopWidth: '4px', borderTopStyle: 'solid' as const } as React.CSSProperties,
    /** Text color */
    text: { color: c.primary } as React.CSSProperties,
    /** Avatar bg + text */
    avatar: { backgroundColor: c.light, color: c.primary } as React.CSSProperties,
    /** Progress bar fill */
    bar: { backgroundColor: c.primary } as React.CSSProperties,
    /** Subtle border */
    border: { borderColor: c.border } as React.CSSProperties,
    /** Header gradient */
    header: { background: `linear-gradient(135deg, ${c.primary} 0%, ${c.dark} 100%)` } as React.CSSProperties,
  }
}
