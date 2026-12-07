import { useEffect, useState, type ReactNode } from 'react'

interface Props { page: number; pages: number; onGo: (n: number) => void; zoom: number; zooms: number; onZoom: (d: 1 | -1) => void; full: boolean; onFull: () => void; extra?: ReactNode }

/** Page box, zoom and full screen buttons for the book reader. */
export function PdfToolbar({ page, pages, onGo, zoom, zooms, onZoom, full, onFull, extra }: Props) {
  const [text, setText] = useState(String(page))
  useEffect(() => setText(String(page)), [page])
  const jump = () => { const n = Number(text); if (n >= 1 && n <= pages) onGo(n); else setText(String(page)) }
  return (
    <div className="pdf-toolbar">
      <div className="pdf-pager">
        <button aria-label="Previous page" disabled={page <= 1} onClick={() => onGo(page - 1)}>‹</button>
        <input aria-label="Page number" inputMode="numeric" value={text} onChange={e => setText(e.target.value.replace(/\D/g, ''))}
          onBlur={jump} onKeyDown={e => e.key === 'Enter' && (e.target as HTMLInputElement).blur()} />
        <span className="muted small">/ {pages || '–'}</span>
        <button aria-label="Next page" disabled={!pages || page >= pages} onClick={() => onGo(page + 1)}>›</button>
      </div>
      <div className="pdf-zoom">
        <button aria-label="Zoom out" disabled={zoom <= 0} onClick={() => onZoom(-1)}>−</button>
        <button aria-label="Zoom in" disabled={zoom >= zooms - 1} onClick={() => onZoom(1)}>+</button>
        <button className={full ? 'primary' : ''} aria-pressed={full} onClick={onFull}>{full ? '✕ Exit full screen' : '⛶ Full screen'}</button>
        {extra}
      </div>
    </div>
  )
}
