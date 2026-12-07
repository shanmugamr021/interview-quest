import { bookUrl, type Book } from '../../content/books'

/** Shows one PDF inside the app. Browsers without a built-in PDF viewer (most phones) get Open and Download buttons instead. */
export function BookReader({ book, onBack }: { book: Book; onBack: () => void }) {
  const url = bookUrl(book)
  const inline = navigator.pdfViewerEnabled !== false
  return (
    <div className="stack book-reader">
      <div className="row-between book-bar">
        <button onClick={onBack}>‹ All books</button>
        <h2 className="book-title">{book.icon} {book.title}</h2>
        <div className="btns">
          <a className="button" href={url} target="_blank" rel="noreferrer">Open ↗</a>
          <a className="button" href={url} download={`Shan ${book.title}.pdf`}>Download</a>
        </div>
      </div>
      {inline ? (
        <iframe className="book-frame card" src={`${url}#view=FitH`} title={book.title} />
      ) : (
        <div className="card center stack">
          <p>This browser cannot show PDFs inside the page.</p>
          <a className="button primary" href={url} target="_blank" rel="noreferrer">Open {book.title}</a>
        </div>
      )}
    </div>
  )
}
