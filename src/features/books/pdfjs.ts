// Loads pdf.js only when a book is opened, so it does not slow down the rest of the app.
import type { PDFDocumentProxy } from 'pdfjs-dist'

let lib: Promise<typeof import('pdfjs-dist')> | null = null

function loadLib() {
  lib ??= Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]).then(([pdf, worker]) => {
    pdf.GlobalWorkerOptions.workerSrc = worker.default
    return pdf
  })
  return lib
}

export async function openPdf(url: string): Promise<PDFDocumentProxy> {
  const pdf = await loadLib()
  return pdf.getDocument(url).promise
}
