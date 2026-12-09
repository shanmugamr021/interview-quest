import { PROFILE } from '../../content/profile'
import { useQuiz } from '../quiz/QuizContext'
import { MockInterview } from './MockInterview'
import { HelpTip } from '../../components/ui/HelpTip'
import { updateUserSettings, useUserSettings } from '../../lib/settings'

export function ProfileView() {
  const { start } = useQuiz()
  const { revealRequired } = useUserSettings()
  return (
    <div className="stack">
      <section className="card">
        <h2>User settings</h2>
        <label className="user-setting-row">
          <input
            type="checkbox"
            checked={revealRequired}
            onChange={e => updateUserSettings({ revealRequired: e.target.checked })}
          />
          <span>
            <b>Enable "Reveal answer" button</b>
            <p className="muted small">When enabled, card and review answers stay hidden until you press Reveal answer. Turn off to always show answers directly.</p>
          </span>
        </label>
      </section>
      <section className="card">
        <h1>{PROFILE.name} <HelpTip id="profile" /></h1>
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
