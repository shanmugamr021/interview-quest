import type { Question } from '../../content/types'

/** Markdown turned into text that sounds right read aloud: code and diagrams are named, not read symbol by symbol. */
export function spoken(md: string): string {
  return md
    .replace(/```mermaid[\s\S]*?```/g, ' (A diagram is shown on screen.) ')
    .replace(/```[\s\S]*?```/g, ' (A code example is shown on screen.) ')
    .replace(/^\s*\|?\s*:?-{2,}.*$/gm, '') // table separator rows
    .replace(/\|/g, ', ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#{1,6}\s*(.*)$/gm, '$1.')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/(\*\*|__|\*|_|~~)(\S[^*_~]*?)\1/g, '$2')
    .replace(/\*\*|__|~~/g, '') // leftovers from uneven emphasis
    .replace(/(^|\s)\*(?=\s|$)/g, '$1 star ')
    .replace(/(^|\s)[*_](?=\S)|(?<=\S)[*_](?=\s|$|[.,:;!?])/g, '$1')
    .replace(/=>/g, ' arrow ')
    .replace(/\n{2,}/g, '. ')
    .replace(/\n/g, ' ')
    .replace(/\s*\.\s*\.(\s*\.)*/g, '. ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** What to read for a question card: the question, then (once shown) the answer and its explanation. */
export function questionSpeech(q: Question, withAnswer = true): string {
  const parts = [`Question. ${spoken(q.question)}`]
  if (!withAnswer) return parts.join(' ')
  if (q.statement) parts.push(`Problem. ${spoken(q.statement)}`)
  if (q.options.length > 0 && q.options[q.answer] !== undefined) parts.push(`Answer. ${spoken(q.options[q.answer])}`)
  if (q.explanation) parts.push(`Explanation. ${spoken(q.explanation)}`)
  if (q.solution) parts.push(`Solution. ${spoken(q.solution)}`)
  return parts.join(' ')
}
