import { useState } from 'react'
import { PageTitle } from '../../components/ui/PageTitle'
import { BOOK_GROUPS, BOOKS, type Book } from '../../content/books'
import { useBackButton } from '../../lib/useBackButton'
import { BookReader } from './BookReader'

/** Shan's study books as PDFs, grouped into interview books and Scaler course books. */
export function BooksView() {
  const [open, setOpen] = useState<Book | null>(() => {
    try {
      const id = localStorage.getItem('iq-open-book')
      localStorage.removeItem('iq-open-book')
      return BOOKS.find(b => b.id === id) ?? null
    } catch { return null }
  })
  useBackButton(open !== null, () => setOpen(null))
  if (open) return <BookReader book={open} onBack={() => setOpen(null)} />
  return (
    <div className="stack">
      <PageTitle tip="books">Books</PageTitle>
      <p className="muted">Read your own books here. Their questions are also in Flashcards, Programs and Notes.</p>
      {(Object.keys(BOOK_GROUPS) as Book['group'][]).map(g => (
        <section key={g} className="stack">
          <h2>{BOOK_GROUPS[g]}</h2>
          <div className="grid3">
            {BOOKS.filter(b => b.group === g).map(b => (
              <button key={b.id} className="card book-card" onClick={() => setOpen(b)}>
                <span className="book-icon" aria-hidden="true">{b.icon}</span>
                <strong>{b.title}</strong>
                <span className="muted small">{b.blurb}</span>
                <span className="book-open">Read ›</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
