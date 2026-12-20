// Content check for the question bank. Run: npm test (also runs before every build).
// Fails when a question appears twice, when an SQL question sits outside the SQL chapters,
// or when the merged-question list (src/content/idAliases.ts) points at a missing question.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content')
const dir = path.join(root, 'questions')
const questions = []
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.ts'))) {
  fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((line, i) => {
    const t = line.trim()
    if (t.startsWith('{')) questions.push({ ...JSON.parse(t.replace(/,$/, '')), file: `${f}:${i + 1}` })
  })
}
const aliasText = fs.readFileSync(path.join(root, 'idAliases.ts'), 'utf8')
const aliases = JSON.parse(aliasText.slice(aliasText.indexOf('{'), aliasText.lastIndexOf('}') + 1))

const problems = []
const fail = msg => problems.push(msg)
const norm = s => s.toLowerCase().replace(/`/g, '').replace(/[^a-z0-9#+ ]+/g, ' ').replace(/\s+/g, ' ').trim()

// 1. Ids are unique, and removed (merged) ids are never reused.
const ids = new Map()
for (const q of questions) {
  if (ids.has(q.id)) fail(`Duplicate id ${q.id} (${ids.get(q.id)} and ${q.file})`)
  ids.set(q.id, q.file)
}
for (const [from, to] of Object.entries(aliases)) {
  if (ids.has(from)) fail(`Merged id ${from} is back in the question bank (${ids.get(from)})`)
  if (!ids.has(to)) fail(`Merged id ${from} points at ${to}, which does not exist`)
}

// 2. The same question text never appears twice.
// Same words, different subject: SQL functions (.NET book) and JavaScript functions (React book).
const SAME_WORDS_OK = new Set(['what are the types of functions'])
const byText = new Map()
for (const q of questions) {
  const k = norm(q.question)
  if (SAME_WORDS_OK.has(k)) continue
  if (byText.has(k)) fail(`Duplicate question "${q.question}": ${byText.get(k).id} and ${q.id}`)
  else byText.set(k, q)
}

// 3. SQL questions live in the SQL tracks (sql, sqlscaler).
const SQL = /\b(t-?sql|stored procedures?|magic tables|scope_identity|@@identity|clustered|nonclustered|sargable|parameter sniffing|execution plan|covering index|index (seek|scan|fragmentation)|key lookup|isolation levels?|dirty read|phantom read|nolock|dense_rank|row_number|partition by|window functions?|lag and lead|nth highest salary|second highest salary|highest salary|truncate|normal forms?|normali[sz]ation|primary key|foreign key|unique key|self join|cross join|left join|inner join|joins|subquer(y|ies)|temp table|table variable|recursive cte|what is a cte|\bctes?\b|cursor|where and having|having versus where|union all|columnstore|indexed view|temporal tables?|query store|deadlocks?|sql injection|sql server|sql query|sql:)/i
// Allowed outside the SQL tracks, with the reason.
const SQL_OK = new Set([
  'prog2-linq-02', 'prog2-linq-03', 'prog2-linq-05', 'prog2-linq-06', // C# LINQ programs, not SQL
  'book-dotnet-05-threading-and-async-011', 'dotnet-003', // thread deadlocks in C#
  'book-azure-23-quick-scenarios-data-and-networking-002', // moving SQL Server to Azure
  'book-azure-06-databases-001', // Azure SQL Database versus SQL Server
  'book-azure-22-quick-scenarios-serverless-and-storage-010', // Azure storage choice ("key lookup" means Table Storage)
  'book-azure-26-scenario-based-questions-013', // moving a .NET app with SQL Server to Azure
  'dotnet-024', // encryption in transit for ASP.NET Core
  'book-dotnet-05-threading-and-async-042', // ADO.NET: authenticating to SQL Server from .NET
])
const SQL_TRACKS = new Set(['sql', 'sqlscaler'])
for (const q of questions) {
  if (SQL_TRACKS.has(q.track) || SQL_OK.has(q.id)) continue
  if (q.track === 'dsa' || q.track === 'pyscaler') continue // course problems use words like "query" and "index" for arrays
  if (SQL.test(q.question)) fail(`SQL question outside the SQL chapters: ${q.id} (${q.track} / ${q.topic}): "${q.question}"`)
}

// 4. Every question has a chapter and a known track.
const TRACKS = new Set(['dotnet', 'react', 'azure', 'angular', 'sql', 'system-design', 'coding', 'dsa', 'pyscaler', 'sqlscaler'])
for (const q of questions) {
  if (!TRACKS.has(q.track)) fail(`Unknown track ${q.track} on ${q.id}`)
  if (!q.topic) fail(`No chapter on ${q.id}`)
  if (!path.basename(q.file).startsWith(q.track === 'system-design' ? 'system-design' : q.track)) fail(`${q.id} is in ${q.file} but its track is ${q.track}`)
}

if (problems.length) {
  console.error(`Question bank check failed (${problems.length}):\n- ` + problems.join('\n- '))
  process.exit(1)
}
console.log(`Question bank check passed: ${questions.length} questions, no repeats, SQL questions all in the SQL tracks, ${Object.keys(aliases).length} merged ids point at questions that exist.`)
