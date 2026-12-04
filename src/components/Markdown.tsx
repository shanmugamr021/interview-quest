import { useEffect, useId, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function Mermaid({ code }: { code: string }) {
  const id = useId().replace(/:/g, '')
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default', securityLevel: 'strict' })
      try {
        const { svg } = await mermaid.render(`m${id}`, code)
        if (!cancelled) setSvg(svg)
      } catch {
        if (!cancelled) setError(true)
      }
    })
    return () => {
      cancelled = true
    }
  }, [code, id])

  if (error) return <pre className="code">{code}</pre>
  if (!svg) return <div className="diagram loading">Drawing diagram…</div>
  return <div className="diagram" dangerouslySetInnerHTML={{ __html: svg }} />
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children: code, ...rest }) {
            const lang = /language-(\w+)/.exec(className ?? '')?.[1]
            const text = String(code).replace(/\n$/, '')
            if (lang === 'mermaid') return <Mermaid code={text} />
            if (!lang) return <code className="inline" {...rest}>{code}</code>
            return (
              <pre className="code" data-lang={lang}>
                <code>{text}</code>
              </pre>
            )
          },
          pre({ children: inner }) {
            return <>{inner}</>
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
