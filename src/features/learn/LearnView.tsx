import { useState } from 'react'
import { PageTitle } from '../../components/ui/PageTitle'
import { TRACK_META } from '../../content/questions'
import { markKnown, useProgress, type Progress } from '../../game/store'
import { chapterLeft, chapterMinutes, fmtTime, loadHours, saveHours, sum } from '../../lib/time'
import { CHAPTER_BY_ID, chapterProgress, chaptersOf, loadPos, savePos, trackIds, type Chapter } from '../../lib/path'
import { SwipeCard } from '../../components/ui/SwipeCard'
import { SourceTags, StatusIcon } from '../../components/ui/Tags'
import { plain } from '../../lib/text'
import { Flashcard } from '../flashcards/Flashcard'

/** Learn: pick a track, see its chapters in book order, and read them one after another. */
export function LearnView() {
  const p = useProgress()
  const saved = loadPos()
  const [track, setTrack] = useState(() => (saved && CHAPTER_BY_ID.get(saved.chapterId)?.track) || trackIds()[0])
  const [open, setOpen] = useState<{ id: string; index: number } | null>(() => (saved && CHAPTER_BY_ID.has(saved.chapterId) ? { id: saved.chapterId, index: saved.index } : null))
  const chapters = chaptersOf(track)
  const [hours, setHours] = useState(loadHours)
  const here = chapters.find(c => chapterProgress(p, c).done < c.items.length) ?? chapters[chapters.length - 1]

  const go = (c: Chapter, index?: number) => {
    const i = index ?? Math.max(0, c.items.findIndex(q => !p.known.includes(q.id) && !(p.questions[q.id]?.correct)))
    savePos(c.id, i)
    setTrack(c.track)
    setOpen({ id: c.id, index: i })
    window.scrollTo({ top: 0 })
  }

  if (open) {
    const c = CHAPTER_BY_ID.get(open.id)
    if (c) return <ChapterReader chapter={c} index={open.index} onIndex={i => { savePos(c.id, i); setOpen({ id: c.id, index: i }) }} onChapter={go} onList={() => setOpen(null)} />
  }

  return (
    <div className="stack">
      <PageTitle tip="learn">Learn</PageTitle>
      <p className="muted">Go chapter by chapter, in the same order as your book. Each chapter shows what comes before and after.</p>
      <div className="btns" role="tablist">
        {trackIds().map(t => (
          <button key={t} role="tab" aria-selected={t === track} className={t === track ? 'primary' : ''} onClick={() => setTrack(t)}>
            {TRACK_META[t]?.icon} {TRACK_META[t]?.title ?? t}
          </button>
        ))}
      </div>
      <TimePlan chapters={chapters} p={p} hours={hours} onHours={h => { saveHours(h); setHours(h) }} />
      {here && <button className="primary" onClick={() => go(here)}>Continue: Chapter {here.n}, {here.title}</button>}
      <ol className="chapter-list">
        {chapters.map(c => {
          const pr = chapterProgress(p, c)
          return (
            <li key={c.id}>
              <button className={`card chapter-row${here?.id === c.id ? ' here' : ''}`} onClick={() => go(c)}>
                <span className="chapter-n">{c.n}</span>
                <span className="chapter-main">
                  <strong>
                    {c.title}{' '}
                    {c.items.some(q => q.tags.includes('book')) && <span className="tag">📖 Book</span>}
                    {c.items.some(q => q.tags.includes('scaler')) && <span className="tag">Scaler</span>}
                    {c.items.some(q => q.tags.includes('algodaily')) && <span className="tag">AlgoDaily</span>}
                  </strong>
                  <span className="muted small">{pr.done} of {pr.total} done · ≈ {fmtTime(chapterMinutes(c))}{pr.done > 0 && pr.done < pr.total ? ` (${fmtTime(chapterLeft(p, c))} left)` : ''}{here?.id === c.id ? ' · you are here' : ''}</span>
                  <span className="bar"><span style={{ width: `${pr.pct}%` }} /></span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function ChapterReader({ chapter: c, index, onIndex, onChapter, onList }: {
  chapter: Chapter; index: number; onIndex: (i: number) => void; onChapter: (c: Chapter, i?: number) => void; onList: () => void
}) {
  const p = useProgress()
  const list = chaptersOf(c.track)
  const prev = list[c.n - 2]
  const next = list[c.n]
  const done = index >= c.items.length
  const q = c.items[Math.min(index, c.items.length - 1)]
  const upNext = !done ? c.items[index + 1] : undefined
  const pr = chapterProgress(p, c)
  const rate = (known: boolean) => { markKnown(q.id, known); onIndex(index + 1) }

  // Suggested chapters like YouTube recommendations (next unfinished chapters in same track)
  const suggestions = list
    .filter(ch => ch.id !== c.id)
    .sort((a, b) => Number(a.n < c.n) - Number(b.n < c.n) || a.n - b.n)
    .slice(0, 4)

  return (
    <div className="chapter-layout in-chapter">
      <div className="stack chapter-main-col">
        <div className="row-between">
          <button className="link-btn" onClick={onList}>‹ All chapters</button>
          <span className="muted small">{TRACK_META[c.track]?.title} · Chapter {c.n} of {list.length}{c.isBook ? ' · 📖 Book' : ''} · ≈ {fmtTime(chapterLeft(p, c) || chapterMinutes(c))}</span>
        </div>
        <h1 className="chapter-title" data-n={c.n}>Chapter {c.n}: <span className="mark">{c.title}</span></h1>
        <div className="chapter-nav muted small">
          {prev ? <button className="link-btn" onClick={() => onChapter(prev, 0)}>‹ Before: {prev.title}</button> : <span>Start of {TRACK_META[c.track]?.title}</span>}
          {next ? <button className="link-btn" onClick={() => onChapter(next)}>After: {next.title} ›</button> : <span>Last chapter</span>}
        </div>
        <span className="bar"><span style={{ width: `${pr.pct}%` }} /></span>
        {done ? (
          <div className="card stack">
            <h2>Chapter {c.n} finished 🎉</h2>
            <p className="muted">{pr.done} of {pr.total} marked as known. Cards you rated "still learning" come back in Review.</p>
            {next && <button className="primary" onClick={() => onChapter(next)}>Next: Chapter {next.n}, {next.title}</button>}
            <button onClick={() => onIndex(0)}>Read this chapter again</button>
            <button onClick={onList}>Back to all chapters</button>
          </div>
        ) : (
          <>
            <div className="row-between">
              <span className="muted small">Question {index + 1} of {c.items.length}</span>
              <div className="btns">
                <button disabled={index === 0} onClick={() => onIndex(index - 1)}>‹ Previous</button>
                <button className="primary" onClick={() => onIndex(index + 1)}>
                  {index + 1 < c.items.length ? 'Next ›' : 'Finish chapter ›'}
                </button>
              </div>
            </div>
            <SwipeCard key={q.id} enter={null} canNext canPrev={index > 0} onSwipe={d => onIndex(index + (d === 'next' ? 1 : -1))}>
              <Flashcard q={q} onRate={rate} />
            </SwipeCard>
            <div className="btns">
              <button disabled={index === 0} onClick={() => onIndex(index - 1)}>‹ Previous</button>
              <button onClick={() => onIndex(index + 1)}>{index + 1 < c.items.length ? 'Next ›' : 'Finish chapter ›'}</button>
            </div>
          </>
        )}
      </div>

      <aside className="stack chapter-sidebar" aria-label="Chapter playlist and suggestions">
        {upNext ? (
          <section className="card up-next-box">
            <p className="eyebrow">Up next</p>
            <button className="playlist-item up-next-btn" onClick={() => onIndex(index + 1)}>
              <StatusIcon p={p} id={upNext.id} />
              <span className="grow">
                <strong>{index + 2}. {plain(upNext.question)}</strong>
                <span className="playlist-tags"><SourceTags tags={upNext.tags} /></span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          </section>
        ) : next ? (
          <section className="card up-next-box">
            <p className="eyebrow">Up next chapter</p>
            <button className="playlist-item up-next-btn" onClick={() => onChapter(next)}>
              <span className="chapter-n">{next.n}</span>
              <span className="grow">
                <strong>{next.title}</strong>
                <span className="muted small">{next.items.length} questions</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          </section>
        ) : null}

        <section className="card sidebar-box">
          <div className="row-between">
            <p className="eyebrow">Questions in chapter</p>
            <span className="muted small">{pr.done}/{pr.total}</span>
          </div>
          <ol className="playlist">
            {c.items.map((item, idx) => {
              const active = !done && idx === index
              return (
                <li key={item.id}>
                  <button
                    className={`playlist-item${active ? ' on' : ''}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => onIndex(idx)}
                  >
                    <StatusIcon p={p} id={item.id} />
                    <span className="grow">
                      <span className="playlist-q">{idx + 1}. {plain(item.question)}</span>
                      <span className="playlist-tags"><SourceTags tags={item.tags} /></span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>

        {suggestions.length > 0 && (
          <section className="card sidebar-box">
            <p className="eyebrow">Suggested chapters</p>
            <ul className="playlist compact">
              {suggestions.map(sug => {
                const sp = chapterProgress(p, sug)
                return (
                  <li key={sug.id}>
                    <button className="playlist-item" onClick={() => onChapter(sug)}>
                      <span className="chapter-n">{sug.n}</span>
                      <span className="grow">
                        <span className="playlist-q">{sug.title}</span>
                        <span className="muted small">{sp.done}/{sug.items.length} done</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </aside>
    </div>
  )
}

/** Total time for a track, what is left, and how many days that is at the chosen hours per day. */
function TimePlan({ chapters, p, hours, onHours }: { chapters: Chapter[]; p: Progress; hours: number; onHours: (h: number) => void }) {
  const total = sum(chapters, chapterMinutes)
  const left = sum(chapters, c => chapterLeft(p, c))
  const qCount = sum(chapters, c => c.items.length)
  const days = Math.ceil(left / 60 / hours)
  return (
    <div className="card time-plan">
      <div><strong>{fmtTime(total)}</strong><span className="muted small"> whole track · {chapters.length} chapters · {qCount} questions</span></div>
      <div><strong>{fmtTime(left)}</strong><span className="muted small"> still to do</span></div>
      <div className="time-days">
        <span className="muted small">At</span>
        {[1, 2, 3, 4].map(h => <button key={h} className={h === hours ? 'primary' : ''} onClick={() => onHours(h)}>{h} h/day</button>)}
        <span><strong>{left ? `${days} day${days === 1 ? '' : 's'}` : 'all done'}</strong></span>
      </div>
      <p className="muted small">Estimates: quiz 1.5 min, note 4 min, coding problem 20 / 30 / 45 min (easy / medium / hard).</p>
    </div>
  )
}
