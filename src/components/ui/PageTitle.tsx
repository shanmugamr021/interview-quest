import type { ReactNode } from 'react'
import type { TIPS } from '../../content/help'
import { HelpTip } from './HelpTip'

/** Page heading with an optional "?" help popover beside it. */
export function PageTitle({ children, tip }: { children: ReactNode; tip?: keyof typeof TIPS }) {
  return <h1 className="page-title">{children}{tip && <HelpTip id={tip} />}</h1>
}
