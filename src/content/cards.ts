// Short flashcards (one line each) loaded from src/cards/*.md. See CONTENT_GUIDE.md.
// File format:  "# Topic" line, "track: dotnet" line, then one card per line:  Question :: Answer
import type { Question } from './loader'

const files = import.meta.glob('../cards/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parseCards(path: string, raw: string): Question[] {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const text = raw.replace(/\r\n/g, '\n')
  const order = Number(text.match(/^order:\s*(\d+)/m)?.[1] ?? 100)
  const topic = text.match(/^# (.+)$/m)?.[1].trim() ?? 'General'
  const track = text.match(/^track:\s*(.+)$/m)?.[1].trim() ?? 'dotnet'
  return text
    .split('\n')
    .filter(l => l.includes(' :: '))
    .map((line, i) => {
      const [front, ...back] = line.split(' :: ')
      return {
        id: `${slug}-${String(i + 1).padStart(3, '0')}`,
        track,
        topic,
        level: 'advanced' as const,
        question: front.replace(/^[-*]\s*/, '').trim(),
        options: [],
        answer: -1,
        explanation: back.join(' :: ').trim(),
        tags: ['flashcard'],
        hasDiagram: false,
        order,
      }
    })
}

export const CARDS: Question[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, raw]) => parseCards(path, raw))
