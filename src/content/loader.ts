// Loads every Markdown question pack under src/content/<track>/*.md at build time.
// See CONTENT_GUIDE.md for the authoring format.
import { CARDS } from './cards'
import { PROGRAMS } from './programs'

export type Level = 'advanced' | 'expert'

export interface Question {
  id: string
  track: string
  topic: string
  level: Level
  question: string
  options: string[]
  answer: number
  explanation: string
  tags: string[]
  hasDiagram: boolean
  /** Position of the source file in the book order (lower = earlier). Quiz questions have none. */
  order?: number
  /** Sub-section inside a topic, e.g. "Day 15: Time complexity" (programs from books). */
  part?: string
}

export interface Track {
  id: string
  title: string
  icon: string
  topics: string[]
  questions: Question[]
}

export const TRACK_META: Record<string, { title: string; icon: string; order: number }> = {
  dotnet: { title: '.NET 8 & C#', icon: '⚙️', order: 1 },
  react: { title: 'React', icon: '⚛️', order: 2 },
  azure: { title: 'Azure', icon: '☁️', order: 3 },
  angular: { title: 'Angular', icon: '🅰️', order: 4 },
  sql: { title: 'SQL Server', icon: '🗄️', order: 5 },
  'system-design': { title: 'System Design & Lead', icon: '🏗️', order: 6 },
  coding: { title: 'Coding Programs', icon: '💻', order: 7 },
  dsa: { title: 'DSA (Scaler)', icon: '🧩', order: 8 },
  pyscaler: { title: 'Python (Scaler)', icon: '🐍', order: 9 },
  sqlscaler: { title: 'SQL (Scaler)', icon: '🗃️', order: 10 },
  algodaily: { title: 'DSA (AlgoDaily)', icon: '📐', order: 11 },
}

const files = import.meta.glob('./**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parseFile(path: string, raw: string): Question[] {
  const track = path.split('/')[1]
  const text = raw.replace(/\r\n/g, '\n')
  const topicMatch = text.match(/^# (.+)$/m)
  const topic = topicMatch ? topicMatch[1].trim() : 'General'
  const blocks = text.split(/^## Q: /m).slice(1)

  return blocks.map((block, i) => {
    const [head, ...rest] = block.split(/^### Explanation\s*$/m)
    const explanation = rest.join('### Explanation').trim()
    const lines = head.split('\n')
    const question = lines[0].trim()
    const meta: Record<string, string> = {}
    const options: string[] = []
    let answer = -1
    for (const line of lines.slice(1)) {
      const opt = line.match(/^- \[( |x)\] (.+)$/)
      if (opt) {
        if (opt[1] === 'x') answer = options.length
        options.push(opt[2].trim())
        continue
      }
      const kv = line.match(/^(\w+):\s*(.+)$/)
      if (kv) meta[kv[1]] = kv[2].trim()
    }
    const id = meta.id ?? `${track}-${i + 1}`
    if (answer < 0 && import.meta.env.DEV) console.warn(`[content] ${id} has no correct option`)
    return {
      id,
      track,
      topic,
      level: (meta.level === 'expert' ? 'expert' : 'advanced') as Level,
      question,
      options,
      answer,
      explanation,
      tags: meta.tags ? meta.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      hasDiagram: explanation.includes('```mermaid'),
    }
  })
}

export const QUESTIONS: Question[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, raw]) => parseFile(path, raw))

/** Quiz questions plus study cards and coding programs: everything that counts toward completion. */
const kindRank = (q: Question) => (q.options.length ? 1 : q.tags.includes('program') ? 2 : 0)
const unsorted: Question[] = [...QUESTIONS, ...CARDS, ...PROGRAMS]

/** Study order: by track, then study cards (book order, easy to hard), then advanced quiz questions. Stable within a file. */
export const ITEMS: Question[] = unsorted
  .map((q, i) => ({ q, i }))
  .sort((a, b) =>
    (TRACK_META[a.q.track]?.order ?? 99) - (TRACK_META[b.q.track]?.order ?? 99) ||
    kindRank(a.q) - kindRank(b.q) ||
    (a.q.order ?? 0) - (b.q.order ?? 0) ||
    a.i - b.i)
  .map(x => x.q)

export const QUESTION_BY_ID = new Map(ITEMS.map(q => [q.id, q]))

export const TRACKS: Track[] = Object.values(
  ITEMS.reduce<Record<string, Track>>((acc, q) => {
    const meta = TRACK_META[q.track] ?? { title: q.track, icon: '📘', order: 99 }
    acc[q.track] ??= { id: q.track, title: meta.title, icon: meta.icon, topics: [], questions: [] }
    if (!acc[q.track].topics.includes(q.topic)) acc[q.track].topics.push(q.topic)
    acc[q.track].questions.push(q)
    return acc
  }, {}),
).sort((a, b) => (TRACK_META[a.id]?.order ?? 99) - (TRACK_META[b.id]?.order ?? 99))
