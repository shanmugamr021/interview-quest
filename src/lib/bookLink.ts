import pages from '../content/bookPages.json'
import type { Question } from '../content/questions'
import { goTo } from './navigate'

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const BOOK_OF_TRACK: Record<string, string> = { dotnet: 'dotnet', angular: 'angular', react: 'react', azure: 'azure' }
const MAP = pages as Record<string, number>

/** Page of this question in Shan's book, or null when the book has no matching topic. */
export function bookPageFor(q: Pick<Question, 'track' | 'question'>): { book: string; page: number } | null {
  const book = BOOK_OF_TRACK[q.track]
  if (!book) return null
  const page = MAP[`${book}|${norm(q.question)}`]
  return page ? { book, page } : null
}

/** Opens the Books page straight at that book page, where the code and diagrams are. */
export function openInBook(book: string, page: number) {
  try {
    localStorage.setItem(`iq-book-page:${book}`, String(page))
    localStorage.setItem('iq-open-book', book)
  } catch { /* storage blocked: the Books page still opens */ }
  goTo('books')
}
