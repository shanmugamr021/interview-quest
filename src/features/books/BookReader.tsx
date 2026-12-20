import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { bookUrl, type Book } from '../../content/books'
import { useBackButton } from '../../lib/useBackButton'
import { PdfViewer } from './PdfViewer'
import { IN_CLAUDE } from '../../claude/runtime'

/** Shows one book inside the app. Full screen covers the whole window; Open and Download stay as a fallback. */
export function BookReader({ book, onBack }: { book: Book; onBack: () => void }) {
  const url = bookUrl(book)
  const [full, setFull] = useState(false)
  useBackButton(full, () => setFull(false))

  useEffect(() => {
    if (!full) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false) }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('no-scroll') }
  }, [full])

  const view = (
    <div className={full ? 'book-reader book-full' : 'stack book-reader'}>
      <div className="row-between book-bar">
        <button onClick={full ? () => setFull(false) : onBack}>{full ? '✕ Close' : '‹ All books'}</button>
        <h2 className="book-title">{book.icon} {book.title}</h2>
        {!full && !IN_CLAUDE && (
          <div className="btns">
            <a className="button" href={url} target="_blank" rel="noreferrer">Open ↗</a>
            <a className="button" href={url} download={`Shan ${book.title}.pdf`}>Download</a>
          </div>
        )}
      </div>
      <PdfViewer id={book.id} url={url} full={full} onFull={() => setFull(f => !f)} />
    </div>
  )
  // Full screen lives on document.body so no animated or clipped parent can shrink it.
  return full ? createPortal(view, document.body) : view
}
