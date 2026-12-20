// App-level checks after the question regroup. Run: npm run test:app
// Builds this file with Vite (so it uses the app's own modules) and runs it in Node.
import { migrateIds, type Progress } from '../src/game/store'
import { ALL_QUESTIONS, QUESTION_BY_ID } from '../src/content/questions'
import { ID_ALIASES } from '../src/content/idAliases'
import { chaptersOf, trackIds } from '../src/lib/path'
import { bookPageFor } from '../src/lib/bookLink'

let failed = 0
const ok = (c: boolean, msg: string) => { console.log((c ? 'ok   ' : 'FAIL ') + msg); if (!c) failed++ }

const sample: Progress = {
  schemaVersion: 1, xp: 10,
  questions: {
    'dotnet1-sql-002': { attempts: 2, correct: 1, lastResult: 'correct', lastAt: '2026-12-01' },
    'book-dotnet-05-threading-and-async-013': { attempts: 1, correct: 0, lastResult: 'wrong', lastAt: '2026-12-10' },
  },
  bookmarks: ['dotnet1-sql-002', 'sql-001'],
  known: ['dotnet1-sql-013', 'book-angular-21-javascript-core-asked-in-every-front-end-001'],
  badges: {}, streak: { count: 0, best: 0, lastDay: null }, sessions: [], bossWins: [], dailyDone: null, questsClaimed: [],
  review: { 'dotnet1-sql-002': { box: 2, due: '2026-12-30', last: '2026-12-01' } }, resetAt: {},
}
const m = migrateIds(sample)
const kept = 'book-dotnet-05-threading-and-async-013'
ok(m.questions[kept]?.attempts === 3 && m.questions[kept]?.correct === 1, 'attempts on a merged question add up on the question that stays')
ok(m.questions[kept]?.lastResult === 'wrong', 'the latest result wins')
ok(!('dotnet1-sql-002' in m.questions), 'the removed id is gone from progress')
ok(m.bookmarks.includes(kept) && m.bookmarks.includes('sql-001'), 'bookmarks move to the question that stays')
ok(m.known.includes('sql-001') && m.known.includes('book-react-24-javascript-core-asked-in-every-front-end-001'), '"I know this" cards move too')
ok(!!m.review[kept], 'review dates move too')
ok(migrateIds(m) === m, 'running it again changes nothing')
ok(Object.keys(ID_ALIASES).every(id => !QUESTION_BY_ID.has(id)) && Object.values(ID_ALIASES).every(id => QUESTION_BY_ID.has(id)), 'every merged id points at a question in the app')
ok(QUESTION_BY_ID.get(kept)?.track === 'sql', 'SQL cards from the .NET book now sit in SQL Server')
ok(bookPageFor(QUESTION_BY_ID.get(kept)!)?.book === 'dotnet', 'a moved card still opens its page in the .NET book')
ok(!chaptersOf('dotnet').some(c => c.items.some(q => /magic tables|SCOPE_IDENTITY|nth highest salary/i.test(q.question))), 'no SQL cards left in .NET chapters')
ok(chaptersOf('dotnet').some(c => c.title === 'ASP.NET MVC') && chaptersOf('dotnet').some(c => c.title === 'SQL for .NET interviews') === false, '.NET chapters follow the book contents page')
ok(trackIds().length === 10, 'all 10 tracks still show')
console.log(`${ALL_QUESTIONS.length} questions in ${trackIds().reduce((n, t) => n + chaptersOf(t).length, 0)} chapters`)
if (failed) { console.error(`${failed} check(s) failed`); process.exit(1) }
