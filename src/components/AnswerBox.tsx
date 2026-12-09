import type { Question } from '../content/questions'
import { Markdown } from './Markdown'

/** Green box showing the correct option. */
export const AnswerBox = ({ q }: { q: Question }) => (
  <div className="answer">✔ <Markdown>{q.options[q.answer]}</Markdown></div>
)
