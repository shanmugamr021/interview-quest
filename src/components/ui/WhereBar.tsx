import type { Question } from '../../content/questions'
import { TRACK_META } from '../../content/questions'
import { bookPageFor, openInBook } from '../../lib/bookLink'
import { goTo } from '../../lib/navigate'
import { savePos, whereIs } from '../../lib/path'

/** "Azure · Chapter 3 of 22 · Compute services · 4 of 10", plus links to the chapter and to the book page. */
export function WhereBar({ q, links = true }: { q: Question; links?: boolean }) {
  const w = whereIs(q)
  const book = bookPageFor(q)
  if (!w) return null
  const openChapter = () => { savePos(w.chapter.id, Math.max(0, w.pos - 1)); goTo('learn') }
  return (
    <div className="where-bar">
      <span className="where-path">
        {TRACK_META[q.track]?.icon} {TRACK_META[q.track]?.title} · Chapter {w.chapter.n} of {w.total} · {w.chapter.title} · {w.pos} of {w.chapter.items.length}
      </span>
      {links && <span className="where-links">
        <button className="link-btn" onClick={openChapter}>Open chapter</button>
        {book && <button className="link-btn" onClick={() => openInBook(book.book, book.page)}>📖 Book p.{book.page}</button>}
      </span>}
    </div>
  )
}
