import { Bar } from '../../components/ui/Bar'
import { QUESTS, isClaimed } from '../../game/quests'
import { claimQuest, useProgress } from '../../game/store'
import { HelpTip } from '../../components/ui/HelpTip'

/** Today's three quests with progress bars and a claim button when done. */
export function DailyQuests() {
  const p = useProgress()
  return (
    <section className="card">
      <h2>Daily quests <HelpTip id="quests" /></h2>
      <div className="quests">
        {QUESTS.map(q => {
          const value = Math.min(q.value(p), q.target)
          const done = value >= q.target
          const claimed = isClaimed(p, q)
          return (
            <div key={q.id} className={`quest ${done ? 'done' : ''}`}>
              <span className="big-icon">{q.icon}</span>
              <div className="grow">
                <b>{q.title}</b>
                <Bar pct={(value / q.target) * 100} />
                <span className="muted small">{value}/{q.target} · +{q.reward} XP</span>
              </div>
              <button className={done && !claimed ? 'primary' : ''} disabled={!done || claimed} onClick={() => claimQuest(q.id, q.reward)}>
                {claimed ? 'Claimed ✓' : 'Claim'}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
