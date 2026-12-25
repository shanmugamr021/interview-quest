/** Small, dependency-free syntax highlighter for the code blocks in answers. */
export type TokenKind = 'kw' | 'str' | 'com' | 'num' | 'type' | 'fn' | 'tag' | 'attr' | 'plain'
export interface Token { k: TokenKind; s: string }

const words = (s: string) => new Set(s.split(' '))

const C_LIKE = 'if else for foreach while do switch case default break continue return try catch finally throw new this base typeof instanceof in of is as await async yield delete void null true false undefined'
const KEYWORDS: Record<string, Set<string>> = {
  csharp: words(`${C_LIKE} using namespace class struct record interface enum public private protected internal static readonly const sealed abstract virtual override partial var let get set init value where select from orderby group by into join on equals let ref out params lock event delegate operator implicit explicit checked unchecked fixed unsafe extern required file global nameof sizeof default stackalloc when with and or not managed string int long short byte bool double float decimal char object dynamic void uint ulong ushort sbyte nint Task`),
  ts: words(`${C_LIKE} const let var function class interface type enum extends implements import export from as public private protected readonly static abstract declare keyof infer satisfies never unknown any string number boolean symbol bigint object get set constructor super module namespace`),
  sql: words('select from where and or not in is null like between join inner left right full outer cross apply on group by having order asc desc top distinct insert into values update set delete create alter drop table view index unique primary key foreign references constraint default with as case when then else end union all exists begin commit rollback transaction declare exec execute procedure function return returns if while break over partition row_number rank dense_rank lag lead count sum avg min max cast convert nvarchar varchar int bigint bit decimal datetime2 date identity include nonclustered clustered merge using matched output truncate go'),
  python: words('def class return if elif else for while in not and or is None True False import from as with try except finally raise pass break continue lambda yield global nonlocal assert del print self len range'),
  bash: words('npm npx ng dotnet az git docker kubectl func curl pip yarn pnpm cd mkdir export echo sudo install run build add new test'),
  kusto: words('where summarize project extend take order by sort count by ago bin join on render limit top distinct and or not has contains startswith between'),
  yaml: words('true false null'),
  bicep: words('resource param var output module targetScope existing for in if true false'),
  dockerfile: words('FROM RUN COPY WORKDIR EXPOSE ENV ENTRYPOINT CMD ARG AS'),
}
const ALIASES: Record<string, string> = { cs: 'csharp', 'c#': 'csharp', java: 'csharp', typescript: 'ts', tsx: 'ts', js: 'ts', jsx: 'ts', javascript: 'ts', sh: 'bash', shell: 'bash', powershell: 'bash', ps1: 'bash', kql: 'kusto' }

const HASH_COMMENT = new Set(['python', 'bash', 'yaml', 'dockerfile'])
const DASH_COMMENT = new Set(['sql'])
const TYPED = new Set(['csharp', 'ts', 'bicep'])

export function highlight(code: string, lang: string): Token[] {
  const L = ALIASES[lang] ?? lang
  if (L === 'html' || L === 'xml') return markup(code)
  const kw = KEYWORDS[L]
  if (!kw && L !== 'json') return [{ k: 'plain', s: code }]
  const ci = L === 'sql' || L === 'kusto'
  const jsx = lang === 'jsx' || lang === 'tsx'
  const out: Token[] = []
  const push = (k: TokenKind, s: string) => {
    const last = out[out.length - 1]
    if (last && last.k === k) last.s += s; else out.push({ k, s })
  }
  let i = 0
  while (i < code.length) {
    const rest = code.slice(i)
    let m: RegExpMatchArray | null
    const com = commentAt(rest, L, i === 0 || /\s/.test(code[i - 1]))
    if (com) { push('com', com); i += com.length; continue }
    if ((m = rest.match(/^[$@]{0,2}"(?:\\.|[^"\\\n])*"?/)) || (m = rest.match(/^'(?:\\.|[^'\\\n])*'?/)) || (m = rest.match(/^`(?:\\.|[^`\\])*`?/))) {
      push(L === 'json' && /^\s*:/.test(code.slice(i + m[0].length)) ? 'attr' : 'str', m[0]); i += m[0].length; continue
    }
    if (jsx && (m = rest.match(/^<\/?[A-Za-z][\w.]*/))) { push('tag', m[0]); i += m[0].length; continue }
    if ((m = rest.match(/^\d[\d_]*(\.\d+)?[a-zA-Z]{0,2}\b/)) && !/[\w$]/.test(code[i - 1] ?? '')) { push('num', m[0]); i += m[0].length; continue }
    if ((m = rest.match(/^[A-Za-z_$][\w$]*/))) {
      const w = m[0]
      const after = code.slice(i + w.length)
      let k: TokenKind = 'plain'
      if (kw?.has(ci ? w.toLowerCase() : w)) k = 'kw'
      else if (/^\s*\(/.test(after) && !/^(if|for|while|switch|catch)$/.test(w)) k = 'fn'
      else if (TYPED.has(L) && /^[A-Z]/.test(w) && /[a-z]/.test(w)) k = 'type'
      push(k, w); i += w.length; continue
    }
    push('plain', code[i]); i++
  }
  return out
}

function commentAt(rest: string, L: string, afterSpace: boolean): string | null {
  const slash = !HASH_COMMENT.has(L)
  const m = (slash && rest.match(/^\/\/[^\n]*/)) || (slash && rest.match(/^\/\*[\s\S]*?(\*\/|$)/))
    || (HASH_COMMENT.has(L) && afterSpace && rest.match(/^#[^\n]*/)) || (DASH_COMMENT.has(L) && rest.match(/^--[^\n]*/))
  return m ? m[0] : null
}

function markup(code: string): Token[] {
  const out: Token[] = []
  const re = /(<!--[\s\S]*?-->)|(<\/?[A-Za-z][\w:-]*)|("[^"]*"|'[^']*')|(\s[@#\[(*]?[\w.:\-\]()]+(?==))|(\{\{[\s\S]*?\}\}|@\w+)/g
  let last = 0
  for (const m of code.matchAll(re)) {
    if (m.index! > last) out.push({ k: 'plain', s: code.slice(last, m.index) })
    const k: TokenKind = m[1] ? 'com' : m[2] ? 'tag' : m[3] ? 'str' : m[4] ? 'attr' : 'kw'
    out.push({ k, s: m[0] })
    last = m.index! + m[0].length
  }
  if (last < code.length) out.push({ k: 'plain', s: code.slice(last) })
  return out
}
