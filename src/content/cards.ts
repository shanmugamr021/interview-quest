// Short flashcards (one line each) loaded from src/cards/*.md. See CONTENT_GUIDE.md.
// File format:  "# Topic" line, "track: dotnet" line (optional "tags: a, b" for every card), then one card per line:  Question :: Answer
// Optional lines right under a card, starting with "  > ": Simple: / Example: / Remember: (shown after the answer).
// A line starting with "~~" is a removed duplicate. It keeps the card's number so everyone's saved progress still matches.
import type { Question } from './loader'

const files = import.meta.glob('../cards/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parseCards(path: string, raw: string): Question[] {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const text = raw.replace(/\r\n/g, '\n')
  const order = Number(text.match(/^order:\s*(\d+)/m)?.[1] ?? 100)
  const topic = (text.match(/^# (.+)$/m)?.[1].trim() ?? 'General').replace(/^Book\s*·\s*/, '')
  const track = text.match(/^track:\s*(.+)$/m)?.[1].trim() ?? 'dotnet'
  const extraTags = (text.match(/^tags:\s*(.+)$/m)?.[1] ?? '').split(',').map(t => t.trim()).filter(Boolean)
  type Card = { front: string; back: string; extra: string[] }
  const cards: (Card | null)[] = [] // null = removed duplicate (keeps its number)
  for (const line of text.split('\n')) {
    const note = line.match(/^\s+>\s*(.+)$/)
    if (line.startsWith('~~')) cards.push(null)
    else if (note) cards[cards.length - 1]?.extra.push(decorate(note[1].trim()))
    else if (line.includes(' :: ')) {
      const [front, ...back] = line.split(' :: ')
      cards.push({ front: front.replace(/^[-*]\s*/, '').trim(), back: back.join(' :: ').trim(), extra: [] })
    }
  }
  return cards.flatMap((c, i) => (c ? [c] : []).map(c => ({
    id: `${slug}-${String(i + 1).padStart(3, '0')}`,
    track,
    topic,
    level: 'advanced' as const,
    question: c.front,
    options: [],
    answer: -1,
    explanation: [c.back, ...c.extra].join('\n\n'),
    tags: ['flashcard', ...extraTags],
    hasDiagram: false,
    order,
  })))
}

const LABELS: Record<string, string> = { simple: '🗣️ **In simple words:**', example: '🧩 **Example:**', remember: '💡 **Remember it like this:**' }
const decorate = (t: string) => t.replace(/^(simple|example|remember):\s*/i, (_, k: string) => `${LABELS[k.toLowerCase()]} `)

export const CARDS: Question[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, raw]) => parseCards(path, raw))
