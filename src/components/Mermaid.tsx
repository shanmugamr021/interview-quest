import { useEffect, useId, useState } from 'react'

/** Renders a Mermaid diagram. Mermaid is lazy-loaded so it never slows the first page load. */
export function Mermaid({ code }: { code: string }) {
  const id = useId().replace(/:/g, '')
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default', securityLevel: 'strict' })
      try {
        const out = await mermaid.render(`m${id}`, code)
        if (!cancelled) setSvg(out.svg)
      } catch {
        if (!cancelled) setFailed(true)
      }
    })
    return () => { cancelled = true }
  }, [code, id])

  if (failed) return <pre className="code">{code}</pre>
  if (!svg) return <div className="diagram loading">Drawing diagram…</div>
  return <div className="diagram" dangerouslySetInnerHTML={{ __html: svg }} />
}
