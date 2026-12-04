import { PROFILE } from '../../content/profile'
import { useQuiz } from '../quiz/QuizContext'
import { MockInterview } from './MockInterview'

export function ProfileView() {
  const { start } = useQuiz()
  return (
    <div className="stack">
      <section className="card">
        <h1>{PROFILE.name}</h1>
        <p className="muted">{PROFILE.title} · {PROFILE.years} years</p>
        <div className="skills">
          {Object.entries(PROFILE.skills).map(([group, skills]) => (
            <div key={group}>
              <b>{group}</b>
              <div className="chips">{skills.map(s => <span key={s} className="chip static">{s}</span>)}</div>
            </div>
          ))}
        </div>
        <p className="small muted">Certifications: {PROFILE.certifications.join(' · ')}</p>
      </section>
      <MockInterview onStart={() => start('mock', 'all')} />
    </div>
  )
}
