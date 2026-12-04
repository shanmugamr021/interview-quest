import { useCallback, useMemo, useRef, useState } from 'react'
import './App.css'
import { QUESTIONS, QUESTION_BY_ID, TRACKS, TRACK_META, type Question } from './content/loader'
import { PROFILE } from './content/profile'
import { Markdown } from './components/Markdown'
import { QuizRunner, type QuizResult } from './components/QuizRunner'
import {
  BADGES, XP, addXp, exportProgress, importProgress, isComplete, levelInfo, logSession, markKnown,
  overallCompletion, resetProgress, today, toggleBookmark, trackCompletion, useProgress, weakQuestions, winBoss,
} from './game/store'

type View = 'home' | 'tracks' | 'play' | 'flash' | 'browse' | 'progress' | 'profile'
type Mode = 'practice' | 'sprint' | 'survival' | 'boss' | 'daily' | 'mock' | 'review'

interface ActiveQuiz {
  mode: Mode
  track: string
  title: string
  questions: Question[]
  timeLimitSec?: number
  lives?: number
  hideExplanationUntilEnd?: boolean
}

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Same 5 questions for everyone all day: seeded by date.
function dailySet(): Question[] {
  const seed = [...today()].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7)
  const picked: Question[] = []
  let x = seed
  while (picked.length < 5) {
    x = (x * 1103515245 + 12345) >>> 0
    const q = QUESTIONS[x % QUESTIONS.length]
    if (!picked.includes(q)) picked.push(q)
  }
  return picked
}

const MODES: { id: Mode; name: string; icon: string; desc: string }[] = [
  { id: 'practice', name: 'Practice', icon: '📝', desc: '10 questions, explanation after each answer' },
  { id: 'sprint', name: 'Sprint', icon: '⚡', desc: '10 questions in 5 minutes. 10/10 = +100 XP' },
  { id: 'survival', name: 'Survival', icon: '❤️', desc: 'Keep going until 3 mistakes' },
  { id: 'boss', name: 'Boss Round', icon: '🐉', desc: '20 questions, 15 minutes, pass at 80% for +400 XP' },
  { id: 'mock', name: 'Interview Simulation', icon: '🎤', desc: '15 mixed questions, 25 minutes, answers revealed at the end' },
  { id: 'review', name: 'Fix My Mistakes', icon: '🔁', desc: 'Retry every question you last got wrong' },
]

export default function App() {
  const p = useProgress()
  const [view, setView] = useState<View>('home')
  const [quiz, setQuiz] = useState<ActiveQuiz | null>(null)
  const [result, setResult] = useState<(QuizResult & { quiz: ActiveQuiz }) | null>(null)
  const lvl = levelInfo(p.xp)
  const overall = overallCompletion(p)

  const start = useCallback((mode: Mode, track: string) => {
    const pool = track === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.track === track)
    const trackName = track === 'all' ? 'All tracks' : TRACK_META[track]?.title ?? track
    const unseenFirst = [...shuffle(pool.filter(q => !isComplete(p, q.id))), ...shuffle(pool.filter(q => isComplete(p, q.id)))]
    let q: ActiveQuiz
    switch (mode) {
      case 'sprint': q = { mode, track, title: `Sprint · ${trackName}`, questions: shuffle(pool).slice(0, 10), timeLimitSec: 300 }; break
      case 'survival': q = { mode, track, title: `Survival · ${trackName}`, questions: shuffle(pool), lives: 3 }; break
      case 'boss': q = { mode, track, title: `Boss Round · ${trackName}`, questions: shuffle(pool).slice(0, 20), timeLimitSec: 900 }; break
      case 'mock': q = { mode, track: 'all', title: 'Interview Simulation', questions: shuffle(QUESTIONS).slice(0, 15), timeLimitSec: 1500, hideExplanationUntilEnd: true }; break
      case 'daily': q = { mode, track: 'all', title: `Daily Challenge · ${today()}`, questions: dailySet() }; break
      case 'review': q = { mode, track, title: `Fix My Mistakes · ${trackName}`, questions: shuffle(weakQuestions(p).filter(x => track === 'all' || x.track === track)) }; break
      default: q = { mode, track, title: `Practice · ${trackName}`, questions: unseenFirst.slice(0, 10) }
    }
    if (!q.questions.length) {
      alertNoQuestions()
      return
    }
    setResult(null)
    setQuiz(q)
  }, [p])

  const finish = useCallback((r: QuizResult) => {
    setQuiz(current => {
      if (!current) return null
      let bonus = 0
      const pct = r.total ? r.score / r.total : 0
      if (current.mode === 'boss' && pct >= 0.8 && current.track !== 'all') winBoss(current.track)
      if (current.mode === 'sprint' && r.score === r.total && r.total >= 10) { bonus = XP.sprintPerfect; addXp(bonus) }
      if (current.mode === 'daily' && p.dailyDone !== today()) { bonus = XP.daily; addXp(bonus, { dailyDone: today() }) }
      logSession({ mode: current.mode, track: current.track, score: r.score, total: r.total, xp: r.xp + bonus })
      setResult({ ...r, xp: r.xp + bonus, quiz: current })
      return null
    })
  }, [p.dailyDone])

  if (quiz) {
    return (
      <Shell view={view} setView={v => { setQuiz(null); setView(v) }} lvl={lvl} streak={p.streak.count}>
        <QuizRunner key={quiz.title + quiz.questions[0]?.id} {...quiz} onFinish={finish} onExit={() => setQuiz(null)} />
      </Shell>
    )
  }

  return (
    <Shell view={view} setView={v => { setResult(null); setView(v) }} lvl={lvl} streak={p.streak.count}>
      {result ? (
        <ResultView result={result} onAgain={() => start(result.quiz.mode, result.quiz.track)} onHome={() => setResult(null)} />
      ) : view === 'home' ? (
        <Home overall={overall} start={start} go={setView} />
      ) : view === 'tracks' ? (
        <Tracks start={start} />
      ) : view === 'play' ? (
        <Play start={start} />
      ) : view === 'flash' ? (
        <Flashcards />
      ) : view === 'browse' ? (
        <Browse />
      ) : view === 'progress' ? (
        <ProgressView />
      ) : (
        <Profile start={start} />
      )}
    </Shell>
  )
}

function alertNoQuestions() {
  // Non-blocking notice instead of window.alert
  const el = document.createElement('div')
  el.className = 'toast'
  el.textContent = 'Nothing to play here yet. Try another mode or track.'
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 2500)
}

// ---------------- Layout ----------------
function Shell({ view, setView, lvl, streak, children }: {
  view: View; setView: (v: View) => void; lvl: ReturnType<typeof levelInfo>; streak: number; children: React.ReactNode
}) {
  const nav: { id: View; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tracks', label: 'Tracks', icon: '🗺️' },
    { id: 'play', label: 'Play', icon: '🎮' },
    { id: 'flash', label: 'Flashcards', icon: '🃏' },
    { id: 'browse', label: 'Notes', icon: '📚' },
    { id: 'progress', label: 'Progress', icon: '📈' },
    { id: 'profile', label: 'Me', icon: '👤' },
  ]
  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand" onClick={() => setView('home')}>🎯 Interview Quest</div>
        <div className="hud">
          <span className="pill">🔥 {streak}</span>
          <span className="pill">Lv {lvl.level} · {lvl.title}</span>
          <div className="xpbar" title={`${lvl.into} / ${lvl.span} XP`}><div style={{ width: `${lvl.pct}%` }} /></div>
        </div>
      </header>
      <nav className="nav">
        {nav.map(n => (
          <button key={n.id} className={view === n.id ? 'active' : ''} onClick={() => setView(n.id)}>
            <span>{n.icon}</span> {n.label}
          </button>
        ))}
      </nav>
      <main className="main">{children}</main>
    </div>
  )
}

function Ring({ pct, size = 56, label }: { pct: number; size?: number; label?: string }) {
  const r = size / 2 - 5
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} className="ring" role="img" aria-label={`${Math.round(pct)}% complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-bg" />
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-fg" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle">{label ?? `${Math.round(pct)}%`}</text>
    </svg>
  )
}

// ---------------- Home ----------------
function Home({ overall, start, go }: { overall: ReturnType<typeof overallCompletion>; start: (m: Mode, t: string) => void; go: (v: View) => void }) {
  const p = useProgress()
  const lvl = levelInfo(p.xp)
  const weak = weakQuestions(p).length
  const weakestTrack = [...TRACKS].sort((a, b) => trackCompletion(p, a.id).pct - trackCompletion(p, b.id).pct)[0]
  const dailyDone = p.dailyDone === today()
  return (
    <div className="stack">
      <section className="hero card">
        <div>
          <h1>Vanakkam, {PROFILE.name} 👋</h1>
          <p className="muted">Level {lvl.level} {lvl.title} · {p.xp} XP · {lvl.span - lvl.into} XP to next level</p>
          <div className="xpbar big"><div style={{ width: `${lvl.pct}%` }} /></div>
        </div>
        <Ring pct={overall.pct} size={96} label={`${overall.done}/${overall.total}`} />
      </section>

      <section className="grid3">
        <button className="card action" onClick={() => start('daily', 'all')}>
          <span className="big-icon">📅</span>
          <b>Daily Challenge</b>
          <span className="muted">{dailyDone ? 'Done today. Replay for practice' : `5 questions · +${XP.daily} XP bonus`}</span>
        </button>
        <button className="card action" onClick={() => start('practice', weakestTrack.id)}>
          <span className="big-icon">{weakestTrack.icon}</span>
          <b>Continue: {weakestTrack.title}</b>
          <span className="muted">Your least completed track</span>
        </button>
        <button className="card action" onClick={() => start('review', 'all')} disabled={!weak}>
          <span className="big-icon">🔁</span>
          <b>Fix My Mistakes</b>
          <span className="muted">{weak ? `${weak} questions to retry` : 'No mistakes to fix yet'}</span>
        </button>
      </section>

      <section className="card">
        <div className="row-between"><h2>Tracks</h2><button className="ghost" onClick={() => go('tracks')}>See all →</button></div>
        <div className="track-mini">
          {TRACKS.map(t => {
            const c = trackCompletion(p, t.id)
            return (
              <div key={t.id} className="mini">
                <span>{t.icon} {t.title}</span>
                <div className="bar"><div style={{ width: `${c.pct}%` }} /></div>
                <span className="muted small">{c.done}/{c.total}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="card">
        <h2>Recent badges</h2>
        <div className="badges">
          {BADGES.filter(b => p.badges[b.id]).slice(-6).map(b => (
            <div key={b.id} className="badge earned" title={b.desc}><span>{b.icon}</span>{b.name}</div>
          ))}
          {!Object.keys(p.badges).length && <p className="muted">Answer your first question to earn <b>First Blood</b> 🩸</p>}
        </div>
      </section>
    </div>
  )
}

// ---------------- Tracks ----------------
function Tracks({ start }: { start: (m: Mode, t: string) => void }) {
  const p = useProgress()
  const [open, setOpen] = useState<string | null>(null)
  const [reading, setReading] = useState<Question | null>(null)
  return (
    <div className="stack">
      <h1>Tracks</h1>
      {TRACKS.map(t => {
        const c = trackCompletion(p, t.id)
        const isOpen = open === t.id
        return (
          <section key={t.id} className="card">
            <div className="track-head" onClick={() => setOpen(isOpen ? null : t.id)}>
              <Ring pct={c.pct} />
              <div className="grow">
                <h2>{t.icon} {t.title} {p.bossWins.includes(t.id) && <span title="Boss defeated">🐉✓</span>}</h2>
                <p className="muted">{c.done} complete · {c.seen} attempted · {c.total} questions · {t.topics.join(' · ')}</p>
              </div>
              <div className="btns">
                <button className="primary" onClick={e => { e.stopPropagation(); start('practice', t.id) }}>Practice</button>
                <button onClick={e => { e.stopPropagation(); start('boss', t.id) }}>🐉 Boss</button>
              </div>
            </div>
            {isOpen && (
              <ol className="qlist">
                {t.questions.map(q => {
                  const qp = p.questions[q.id]
                  const status = isComplete(p, q.id) ? '✅' : qp ? '❌' : '⬜'
                  return (
                    <li key={q.id} onClick={() => setReading(q)}>
                      <span>{status}</span>
                      <span className="grow">{q.question.replace(/`/g, '')}</span>
                      {q.hasDiagram && <span title="Has diagram">📊</span>}
                      <span className={`tag level-${q.level}`}>{q.level}</span>
                    </li>
                  )
                })}
              </ol>
            )}
          </section>
        )
      })}
      {reading && <QuestionModal q={reading} onClose={() => setReading(null)} />}
    </div>
  )
}

function QuestionModal({ q, onClose }: { q: Question; onClose: () => void }) {
  const p = useProgress()
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="row-between">
          <span className="tag">{TRACK_META[q.track]?.icon} {q.topic}</span>
          <div className="btns">
            <button className="icon-btn" onClick={() => toggleBookmark(q.id)}>{p.bookmarks.includes(q.id) ? '★' : '☆'}</button>
            <button className="ghost" onClick={onClose}>✕</button>
          </div>
        </div>
        <h2><Markdown>{q.question}</Markdown></h2>
        <p className="answer">✔ <Markdown>{q.options[q.answer]}</Markdown></p>
        <Markdown>{q.explanation}</Markdown>
      </div>
    </div>
  )
}

// ---------------- Play ----------------
function Play({ start }: { start: (m: Mode, t: string) => void }) {
  const [track, setTrack] = useState('all')
  return (
    <div className="stack">
      <h1>Play</h1>
      <div className="chips">
        <button className={track === 'all' ? 'chip on' : 'chip'} onClick={() => setTrack('all')}>🌐 All tracks</button>
        {TRACKS.map(t => (
          <button key={t.id} className={track === t.id ? 'chip on' : 'chip'} onClick={() => setTrack(t.id)}>{t.icon} {t.title}</button>
        ))}
      </div>
      <div className="grid3">
        {MODES.map(m => (
          <button key={m.id} className="card action" onClick={() => start(m.id, track)}
            disabled={m.id === 'boss' && track === 'all'} title={m.id === 'boss' && track === 'all' ? 'Pick a track for boss rounds' : ''}>
            <span className="big-icon">{m.icon}</span>
            <b>{m.name}</b>
            <span className="muted">{m.desc}</span>
          </button>
        ))}
      </div>
      <p className="muted small">XP: advanced +{XP.correct.advanced}, expert +{XP.correct.expert}, first-try bonus +{XP.firstTryBonus}, streak multiplier up to +50%.</p>
    </div>
  )
}

// ---------------- Results ----------------
function ResultView({ result, onAgain, onHome }: { result: QuizResult & { quiz: ActiveQuiz }; onAgain: () => void; onHome: () => void }) {
  const pct = result.total ? Math.round((result.score / result.total) * 100) : 0
  const passedBoss = result.quiz.mode === 'boss' && pct >= 80
  const answeredQs = result.quiz.questions.slice(0, result.total)
  const p = useProgress()
  return (
    <div className="stack">
      <section className="card hero center">
        <div>
          <h1>{passedBoss ? '🐉 Boss defeated!' : pct >= 80 ? '🎉 Excellent!' : pct >= 50 ? '👍 Good effort' : '💪 Keep going'}</h1>
          <p className="muted">{result.quiz.title}{result.timedOut ? ' · time up' : ''}</p>
          <p className="score">{result.score} / {result.total} · {pct}% · <b>+{result.xp} XP</b></p>
          <div className="btns">
            <button className="primary" onClick={onAgain}>Play again</button>
            <button onClick={onHome}>Done</button>
          </div>
        </div>
      </section>
      {result.quiz.hideExplanationUntilEnd && (
        <section className="stack">
          <h2>Review</h2>
          {answeredQs.map(q => (
            <details key={q.id} className="card">
              <summary>{p.questions[q.id]?.lastResult === 'correct' ? '✅' : '❌'} {q.question.replace(/`/g, '')}</summary>
              <p className="answer">✔ <Markdown>{q.options[q.answer]}</Markdown></p>
              <Markdown>{q.explanation}</Markdown>
            </details>
          ))}
        </section>
      )}
    </div>
  )
}

// ---------------- Flashcards ----------------
function Flashcards() {
  const p = useProgress()
  const [track, setTrack] = useState('all')
  const [onlyUnknown, setOnlyUnknown] = useState(true)
  const deck = useMemo(
    () => shuffle(QUESTIONS.filter(q => (track === 'all' || q.track === track) && (!onlyUnknown || !p.known.includes(q.id)))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [track, onlyUnknown],
  )
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const q = deck[i % Math.max(deck.length, 1)]

  function next(known?: boolean) {
    if (q && known !== undefined) markKnown(q.id, known)
    setFlipped(false)
    setI(x => x + 1)
  }

  return (
    <div className="stack">
      <h1>Flashcards</h1>
      <div className="chips">
        <button className={track === 'all' ? 'chip on' : 'chip'} onClick={() => { setTrack('all'); setI(0) }}>🌐 All</button>
        {TRACKS.map(t => <button key={t.id} className={track === t.id ? 'chip on' : 'chip'} onClick={() => { setTrack(t.id); setI(0) }}>{t.icon} {t.title}</button>)}
        <label className="chip"><input type="checkbox" checked={onlyUnknown} onChange={e => { setOnlyUnknown(e.target.checked); setI(0) }} /> Hide known</label>
      </div>
      <p className="muted small">{p.known.length} cards known · card {deck.length ? (i % deck.length) + 1 : 0} of {deck.length}</p>
      {q ? (
        <div className={`flash card ${flipped ? 'flipped' : ''}`}>
          <div className="q-meta"><span className="tag">{TRACK_META[q.track]?.icon} {q.topic}</span><span className={`tag level-${q.level}`}>{q.level}</span></div>
          <h2><Markdown>{q.question}</Markdown></h2>
          {!flipped ? (
            <button className="primary" onClick={() => setFlipped(true)}>Reveal answer</button>
          ) : (
            <>
              <p className="answer">✔ <Markdown>{q.options[q.answer]}</Markdown></p>
              <Markdown>{q.explanation}</Markdown>
              <div className="btns sticky">
                <button onClick={() => next(false)}>😕 Still learning</button>
                <button className="primary" onClick={() => next(true)}>😎 I know this (+{XP.flashKnown} XP)</button>
              </div>
            </>
          )}
        </div>
      ) : (
        <p className="card">🎉 You know every card in this deck. Untick “Hide known” to revise.</p>
      )}
    </div>
  )
}

// ---------------- Browse / notes ----------------
function Browse() {
  const p = useProgress()
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('all')
  const [onlyBookmarks, setOnlyBookmarks] = useState(false)
  const [reading, setReading] = useState<Question | null>(null)
  const results = useMemo(() => {
    const s = query.trim().toLowerCase()
    return QUESTIONS.filter(q =>
      (track === 'all' || q.track === track) &&
      (!onlyBookmarks || p.bookmarks.includes(q.id)) &&
      (!s || q.question.toLowerCase().includes(s) || q.tags.some(t => t.includes(s)) || q.explanation.toLowerCase().includes(s)))
  }, [query, track, onlyBookmarks, p.bookmarks])
  return (
    <div className="stack">
      <h1>Notes & search</h1>
      <input className="search" placeholder="Search questions, tags or explanations… (e.g. outbox, signals, RCSI)" value={query} onChange={e => setQuery(e.target.value)} />
      <div className="chips">
        <button className={track === 'all' ? 'chip on' : 'chip'} onClick={() => setTrack('all')}>🌐 All</button>
        {TRACKS.map(t => <button key={t.id} className={track === t.id ? 'chip on' : 'chip'} onClick={() => setTrack(t.id)}>{t.icon} {t.title}</button>)}
        <button className={onlyBookmarks ? 'chip on' : 'chip'} onClick={() => setOnlyBookmarks(b => !b)}>★ Bookmarks ({p.bookmarks.length})</button>
      </div>
      <p className="muted small">{results.length} results</p>
      <ol className="qlist card">
        {results.map(q => (
          <li key={q.id} onClick={() => setReading(q)}>
            <span>{isComplete(p, q.id) ? '✅' : p.questions[q.id] ? '❌' : '⬜'}</span>
            <span className="grow">{q.question.replace(/`/g, '')}</span>
            {p.bookmarks.includes(q.id) && <span>★</span>}
            {q.hasDiagram && <span title="Has diagram">📊</span>}
            <span className="tag muted">{TRACK_META[q.track]?.icon}</span>
          </li>
        ))}
      </ol>
      {reading && <QuestionModal q={reading} onClose={() => setReading(null)} />}
    </div>
  )
}

// ---------------- Progress ----------------
function ProgressView() {
  const p = useProgress()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const overall = overallCompletion(p)
  const days = useMemo(() => {
    const counts: Record<string, number> = {}
    Object.values(p.questions).forEach(q => { const d = q.lastAt.slice(0, 10); counts[d] = (counts[d] ?? 0) + 1 })
    return Array.from({ length: 84 }, (_, i) => {
      const d = new Date(Date.now() - (83 - i) * 86400000).toISOString().slice(0, 10)
      return { d, n: counts[d] ?? 0 }
    })
  }, [p.questions])

  return (
    <div className="stack">
      <h1>Progress</h1>
      <section className="grid3">
        <div className="card stat"><b>{overall.done}/{overall.total}</b><span className="muted">questions complete</span></div>
        <div className="card stat"><b>{p.xp}</b><span className="muted">total XP</span></div>
        <div className="card stat"><b>🔥 {p.streak.count} (best {p.streak.best})</b><span className="muted">day streak</span></div>
      </section>

      <section className="card">
        <h2>Completion by track</h2>
        {TRACKS.map(t => {
          const c = trackCompletion(p, t.id)
          return (
            <div key={t.id} className="mini">
              <span>{t.icon} {t.title}</span>
              <div className="bar"><div style={{ width: `${c.pct}%` }} /></div>
              <span className="muted small">{Math.round(c.pct)}% · {c.done}/{c.total}</span>
            </div>
          )
        })}
      </section>

      <section className="card">
        <h2>Activity (last 12 weeks)</h2>
        <div className="heat">
          {days.map(x => <div key={x.d} title={`${x.d}: ${x.n}`} className={`cell l${Math.min(Math.ceil(x.n / 5), 4)}`} />)}
        </div>
      </section>

      <section className="card">
        <h2>Badges ({Object.keys(p.badges).length}/{BADGES.length})</h2>
        <div className="badges">
          {BADGES.map(b => (
            <div key={b.id} className={`badge ${p.badges[b.id] ? 'earned' : ''}`} title={b.desc}>
              <span>{b.icon}</span>{b.name}<small>{p.badges[b.id] ?? b.desc}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Recent sessions</h2>
        {p.sessions.length ? (
          <table className="table">
            <thead><tr><th>When</th><th>Mode</th><th>Track</th><th>Score</th><th>XP</th></tr></thead>
            <tbody>
              {p.sessions.slice(0, 15).map(s => (
                <tr key={s.at}><td>{new Date(s.at).toLocaleString()}</td><td>{s.mode}</td><td>{TRACK_META[s.track]?.title ?? 'All'}</td><td>{s.score}/{s.total}</td><td>+{s.xp}</td></tr>
              ))}
            </tbody>
          </table>
        ) : <p className="muted">No sessions yet.</p>}
      </section>

      <section className="card">
        <h2>Backup</h2>
        <p className="muted">Progress is saved only in this browser. Export a backup now and then, and import it on another device.</p>
        <div className="btns">
          <button className="primary" onClick={exportProgress}>⬇ Export progress</button>
          <button onClick={() => fileRef.current?.click()}>⬆ Import progress</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={async e => {
            const f = e.target.files?.[0]
            if (!f) return
            try { await importProgress(f); setMsg('Imported and merged ✔') } catch (err) { setMsg(`Import failed: ${(err as Error).message}`) }
            e.target.value = ''
          }} />
          {!confirmReset ? (
            <button className="danger-btn" onClick={() => setConfirmReset(true)}>Reset…</button>
          ) : (
            <>
              <button className="danger-btn" onClick={() => { resetProgress(); setConfirmReset(false); setMsg('Progress reset') }}>Yes, erase everything</button>
              <button onClick={() => setConfirmReset(false)}>Cancel</button>
            </>
          )}
        </div>
        {msg && <p className="small">{msg}</p>}
      </section>
    </div>
  )
}

// ---------------- Profile / resume ----------------
function Profile({ start }: { start: (m: Mode, t: string) => void }) {
  const p = useProgress()
  return (
    <div className="stack">
      <section className="card">
        <h1>{PROFILE.name}</h1>
        <p className="muted">{PROFILE.title} · {PROFILE.years} years</p>
        <div className="skills">
          {Object.entries(PROFILE.skills).map(([k, v]) => (
            <div key={k}><b>{k}</b><div className="chips">{v.map(s => <span key={s} className="chip static">{s}</span>)}</div></div>
          ))}
        </div>
        <p className="small muted">Certifications: {PROFILE.certifications.join(' · ')}</p>
      </section>

      <section className="card">
        <div className="row-between">
          <h2>🎤 Resume mock interview</h2>
          <button className="primary" onClick={() => start('mock', 'all')}>Start simulation</button>
        </div>
        <p className="muted">Practise answering these out loud with the STAR method (Situation, Task, Action, Result), about 2 minutes each. Related questions in the bank are linked below each project.</p>
        {PROFILE.stories.map(s => {
          const related = QUESTIONS.filter(q => q.tags.some(t => s.relatedTags.includes(t))).slice(0, 4)
          return (
            <details key={s.project} className="story">
              <summary><b>{s.project}</b></summary>
              <ul>{s.prompts.map(x => <li key={x}>{x}</li>)}</ul>
              {related.length > 0 && (
                <p className="small">Revise: {related.map(q => (
                  <span key={q.id} className="chip static">{isComplete(p, q.id) ? '✅' : '⬜'} {QUESTION_BY_ID.get(q.id)?.question.replace(/`/g, '').slice(0, 60)}…</span>
                ))}</p>
              )}
            </details>
          )
        })}
      </section>
    </div>
  )
}
