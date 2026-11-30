/**
 * Scripts library data.
 *
 * Phase 1 uses clearly marked placeholder entries so the design can be reviewed.
 * Replace these with real scripts in the Scripts Library phase; keep the shape stable
 * so the cover, card, and reading-page components keep working.
 */

export type ScriptTone = 'burgundy' | 'deep' | 'rose' | 'champagne' | 'cream'

export type ScriptSummary = {
  slug: string
  title: string
  category: string
  description: string
  tone: ScriptTone
  /** Optional path to a cover image in /public, for example /covers/slug.png */
  coverImage?: string
}

// PLACEHOLDER entries: titles, categories, and descriptions are stand-ins, not real work.
export const featuredScripts: ScriptSummary[] = [
  {
    slug: 'placeholder-script-one',
    title: 'The First Script',
    category: 'Short Film',
    description:
      'A synopsis written in the studio voice will appear here, in two or three sentences.',
    tone: 'burgundy',
  },
  {
    slug: 'placeholder-script-two',
    title: 'The Second Script',
    category: 'Series',
    description:
      'A synopsis written in the studio voice will appear here, in two or three sentences.',
    tone: 'cream',
  },
  {
    slug: 'placeholder-script-three',
    title: 'The Third Script',
    category: 'Advertising',
    description:
      'A synopsis written in the studio voice will appear here, in two or three sentences.',
    tone: 'champagne',
  },
]
