import type { PDFDocumentProxy } from 'pdfjs-dist'
import { ReadAloud } from '../voice/ReadAloud'

/** Reads the book page you are on aloud (the PDF's own text; scanned pages have none). Keeps reading while you scroll. */
export function PageListen({ id, doc, page }: { id: string; doc: PDFDocumentProxy | null; page: number }) {
  if (!doc) return null
  const read = async () => {
    const p = await doc.getPage(page)
    const tc = await p.getTextContent()
    const text = tc.items.map(i => ('str' in i ? i.str : '')).join(' ').replace(/\s+/g, ' ').trim()
    return text || `Page ${page} has no text that can be read aloud.`
  }
  return <ReadAloud id={`book-${id}`} label={`Listen to page ${page}`} text={read} />
}
