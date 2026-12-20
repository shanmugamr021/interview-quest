import type { PDFDocumentProxy } from 'pdfjs-dist'
import { useCallback, useEffect, useRef, useState } from 'react'
import { openPdf } from './pdfjs'
import { PdfPage } from './PdfPage'
import { PdfToolbar } from './PdfToolbar'
import { PageListen } from './PageListen'

const ZOOMS = [1, 1.25, 1.5, 2]
const pageKey = (id: string) => `iq-book-page:${id}`

/** Scrollable PDF reader: fit-to-width pages, page jump, zoom and a remembered position. */
export function PdfViewer({ id, url, full, onFull, extra }: { id: string; url: string; full: boolean; onFull: () => void; extra?: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement | null>(null)
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [error, setError] = useState('')
  const [ratio, setRatio] = useState(1.414)
  const [avail, setAvail] = useState(0)
  const [zoom, setZoom] = useState(0)
  const [page, setPage] = useState(1)

  useEffect(() => {
    let dead = false
    openPdf(url).then(async d => {
      if (dead) return
      const p = await d.getPage(1)
      const v = p.getViewport({ scale: 1 })
      setRatio(v.height / v.width)
      setDoc(d)
    }).catch(() => setError('This book could not be loaded. Check your connection and try again.'))
    return () => { dead = true }
  }, [url])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    // clientWidth includes the box's padding, so take it off or pages overflow sideways on phones.
    const measure = () => {
      const s = getComputedStyle(el)
      setAvail(Math.floor(el.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 1))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const width = Math.max(200, Math.floor(avail * ZOOMS[zoom]))
  const goTo = useCallback((n: number) => {
    const el = scroller.current?.querySelector<HTMLElement>(`[data-page="${n}"]`)
    if (el) scroller.current!.scrollTo({ top: el.offsetTop - 8 })
  }, [])

  // Restore the last page once the document is ready.
  useEffect(() => {
    if (!doc || !avail) return
    let n = 1
    try { n = Number(localStorage.getItem(pageKey(id))) || 1 } catch { /* ignore */ }
    requestAnimationFrame(() => goTo(Math.min(n, doc.numPages)))
  }, [doc, avail > 0]) // eslint-disable-line react-hooks/exhaustive-deps

  const onScroll = () => {
    const el = scroller.current
    if (!el || !doc) return
    const n = Math.min(doc.numPages, Math.max(1, Math.floor((el.scrollTop + el.clientHeight / 3) / (width * ratio + 12)) + 1))
    if (n !== page) {
      setPage(n)
      try { localStorage.setItem(pageKey(id), String(n)) } catch { /* ignore */ }
    }
  }

  return (
    <div className="pdf-viewer">
      <PdfToolbar page={page} pages={doc?.numPages ?? 0} onGo={goTo} zoom={zoom} zooms={ZOOMS.length}
        onZoom={d => setZoom(z => Math.min(ZOOMS.length - 1, Math.max(0, z + d)))} full={full} onFull={onFull} extra={<>{extra}<PageListen id={id} doc={doc} page={page} /></>} />
      <div ref={el => { scroller.current = el; setRoot(el) }} className="pdf-scroll" onScroll={onScroll}>
        {error && <p className="card center">{error}</p>}
        {!doc && !error && <p className="card center muted">Opening book…</p>}
        {doc && avail > 0 && (
          <div className="pdf-pages" style={{ width }}>
            {Array.from({ length: doc.numPages }, (_, i) => <PdfPage key={i} doc={doc} num={i + 1} width={width} ratio={ratio} root={root} />)}
          </div>
        )}
      </div>
    </div>
  )
}
