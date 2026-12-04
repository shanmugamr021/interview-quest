import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Mermaid } from './Mermaid'

/** Renders question/explanation Markdown: GFM tables, code blocks and ```mermaid diagrams. */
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
            return <pre className="code" data-lang={lang}><code>{text}</code></pre>
          },
          pre: ({ children: inner }) => <>{inner}</>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
