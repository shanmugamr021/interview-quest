import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Mermaid } from './Mermaid'
import { highlight } from './highlight'

const LANG_LABEL: Record<string, string> = { csharp: 'C#', cs: 'C#', ts: 'TypeScript', tsx: 'TSX', js: 'JavaScript', jsx: 'JSX', sql: 'SQL', bash: 'Terminal', python: 'Python', json: 'JSON', kusto: 'KQL', html: 'HTML', yaml: 'YAML', bicep: 'Bicep', dockerfile: 'Dockerfile' }

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  return (
    <pre className="code" data-lang={LANG_LABEL[lang] ?? lang}>
      <code>{highlight(code, lang).map((t, i) => t.k === 'plain' ? t.s : <span key={i} className={`tk-${t.k}`}>{t.s}</span>)}</code>
    </pre>
  )
}

/** Renders question/explanation Markdown: GFM tables, highlighted code blocks and ```mermaid diagrams. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children: code, ...rest }) {
            const lang = /language-([\w#+-]+)/.exec(className ?? '')?.[1]
            const text = String(code).replace(/\n$/, '')
            if (lang === 'mermaid') return <Mermaid code={text} />
            if (lang) return <CodeBlock code={text} lang={lang} />
            // fenced block without a language still has a newline in it
            if (text.includes('\n')) return <CodeBlock code={text} lang="text" />
            return <code className="inline" {...rest}>{code}</code>
          },
          pre: ({ children: inner }) => <>{inner}</>,
          table: ({ children: inner }) => <div className="md-table"><table>{inner}</table></div>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
