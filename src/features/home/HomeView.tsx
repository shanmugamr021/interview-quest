import { PROFILE } from '../../content/profile'
import { QUIZ_QUESTIONS as QUESTIONS, TRACKS } from '../../content/questions'
import { XP, overallCompletion, today, trackCompletion, useProgress, weakQuestions } from '../../game/store'
import { goTo } from '../../lib/navigate'
import { CHAPTER_BY_ID, firstOpenChapter, loadPos, savePos, trackIds } from '../../lib/path'
import { TRACK_META } from '../../content/questions'
import { useQuiz } from '../quiz/QuizContext'
import { DailyQuests } from './DailyQuests'
import { RecentBadges } from './RecentBadges'
import { TrackSummary } from './TrackSummary'

/** Today: one place to continue, three ways to practise, everything else out of the way. */
export function HomeView() {
  const p = useProgress()
  const { start } = useQuiz()
  const overall = overallCompletion(p)
  const saved = loadPos()
  const chapter = (saved && CHAPTER_BY_ID.get(saved.chapterId)) || firstOpenChapter(p, trackIds()[0])
  const weak = weakQuestions(p).length
  const weakest = TRACKS.filter(t => QUESTIONS.some(q => q.track === t.id)).sort((a, b) => trackCompletion(p, a.id).pct - trackCompletion(p, b.id).pct)[0]
  const dailyDone = p.dailyDone === today()
  return (
    <div className="stack home">
      <header>
        <p className="eyebrow">Today</p>
        <h1>Vanakkam, <span className="mark">{PROFILE.name}</span></h1>
        <p className="muted">{overall.done} of {overall.total} questions done · {p.streak.count} day streak</p>
      </header>

      {chapter && (
        <section className="continue" data-n={chapter.n}>
          <p className="eyebrow">Continue where you stopped</p>
          <h2>{TRACK_META[chapter.track]?.title} · Chapter {chapter.n}</h2>
          <p className="muted">{chapter.title}</p>
          <button className="primary" onClick={() => { savePos(chapter.id, saved?.chapterId === chapter.id ? saved.index : 0); goTo('learn') }}>Continue reading</button>
        </section>
      )}

      <section>
        <p className="eyebrow">Practise</p>
        <ul className="rows">
          <li><button onClick={() => start('daily', 'all')}><span>Daily challenge</span><small>{dailyDone ? 'Done today' : `5 questions · +${XP.daily} XP`}</small></button></li>
          <li><button disabled={!weak} onClick={() => start('review', 'all')}><span>Fix my mistakes</span><small>{weak ? `${weak} to retry` : 'None yet'}</small></button></li>
          {weakest && <li><button onClick={() => start('practice', weakest.id)}><span>{weakest.title} practice</span><small>Your least finished track</small></button></li>}
        </ul>
      </section>

      <details className="more">
        <summary>Daily quests, tracks and badges</summary>
        <div className="stack"><DailyQuests /><TrackSummary /><RecentBadges /></div>
      </details>
    </div>
  )
}
