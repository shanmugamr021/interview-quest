// Coding problems loaded from src/programs/*.md. See CONTENT_GUIDE.md.
// Each file: "# Topic" line, then problems:  "## P: Title", "level: easy|medium|hard", "tags: a, b",
// optional file lines "order: N" and "part: Day N" (a sub-section shown as a picker),
// "## ~P: Title" marks a removed duplicate: it keeps its number so saved progress still matches,
// the problem statement, then "### Solution" followed by code and explanation (Markdown).
import type { Question } from './loader'

export interface Program extends Question {
  statement: string
  solution: string
  difficulty: 'easy' | 'medium' | 'hard'
  /** Optional sub-section inside a topic, e.g. "Day 12" in a book (file line "part: Day 12"). */
  part?: string
}

const files = import.meta.glob('../programs/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parseProgram(path: string, raw: string): Program[] {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const text = raw.replace(/\r\n/g, '\n')
  const order = Number(text.match(/^order:\s*(\d+)/m)?.[1] ?? 100)
  const rawTopic = text.match(/^# (.+)$/m)?.[1].trim() ?? 'Programs'
  const topic = slug.startsWith('book-dsa') || slug.startsWith('algodaily') ? 'DSA' : rawTopic
  const part = text.match(/^part:\s*(.+)$/m)?.[1].trim()
  const parts = text.split(/^## (~?)P: /m).slice(1) // [flag, block, flag, block, ...]
  return Array.from({ length: parts.length / 2 }, (_, i) => ({ removed: parts[i * 2] === '~', block: parts[i * 2 + 1], i })).filter(x => !x.removed).map(({ block, i }) => {
    const [head, ...rest] = block.split(/^### Solution\s*$/m)
    const solution = rest.join('### Solution').trim()
    const lines = head.split('\n')
    const title = lines[0].trim()
    const meta: Record<string, string> = {}
    const body: string[] = []
    for (const line of lines.slice(1)) {
      const kv = /^(level|tags):\s*(.+)$/.exec(line)
      if (kv) meta[kv[1]] = kv[2].trim()
      else body.push(line)
    }
    const statement = body.join('\n').trim()
    const difficulty = (['easy', 'medium', 'hard'].includes(meta.level) ? meta.level : 'medium') as Program['difficulty']
    return {
      id: `${slug}-${String(i + 1).padStart(2, '0')}`,
      track: slug.startsWith('book-dsa') || slug.startsWith('algodaily') ? 'dsa' : slug.startsWith('book-python') ? 'pyscaler' : slug.startsWith('book-sql') ? 'sqlscaler' : 'coding',
      topic,
      level: difficulty === 'hard' ? 'expert' : 'advanced',
      question: title,
      options: [],
      answer: -1,
      explanation: `**Problem:** ${statement}\n\n### Solution\n\n${solution}`,
      tags: ['program', ...(meta.tags ? meta.tags.split(',').map(t => t.trim()).filter(Boolean) : [])],
      hasDiagram: false,
      order,
      statement,
      solution,
      difficulty,
      part,
    }
  })
}

export const PROGRAMS: Program[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, raw]) => parseProgram(path, raw))
