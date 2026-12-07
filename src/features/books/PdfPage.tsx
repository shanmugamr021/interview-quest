import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import { useEffect, useRef, useState } from 'react'

interface Props { doc: PDFDocumentProxy; num: number; width: number; ratio: number }

/** One page drawn on a canvas. It is drawn only while near the screen and cleared when far away, to save memory on phones. */
export function PdfPage({ doc, num, width, ratio }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '1500px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    if (!near) { c.width = 0; c.height = 0; return }
    let task: RenderTask | undefined
    let dead = false
    doc.getPage(num).then(page => {
      if (dead) return
      const base = page.getViewport({ scale: 1 })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const view = page.getViewport({ scale: (width / base.width) * dpr })
      c.width = Math.floor(view.width)
      c.height = Math.floor(view.height)
      task = page.render({ canvas: c, viewport: view })
      task.promise.catch(() => { /* cancelled while scrolling */ })
    })
    return () => { dead = true; task?.cancel() }
  }, [doc, num, width, near])

  return (
    <div ref={box} className="pdf-page" data-page={num} style={{ width, height: width * ratio }}>
      <canvas ref={canvas} style={{ width, height: width * ratio }} />
      <span className="pdf-num muted small">{num}</span>
    </div>
  )
}
