import { useEffect } from 'react'

// While a screen is "on top" (a book, full screen), the phone's Back button or the browser Back should close just that screen.
// Each active screen adds one history entry. Closing from the UI removes its own entry again.
interface Entry { close: () => void }
const stack: Entry[] = []
let skip = 0 // popstates we caused ourselves with history.back()

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    if (skip > 0) { skip--; return }
    stack.pop()?.close()
  })
}

export function useBackButton(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return
    const entry: Entry = { close: onClose }
    stack.push(entry)
    history.pushState({ iqLayer: stack.length }, '')
    return () => {
      const i = stack.indexOf(entry)
      if (i < 0) return // already closed by Back
      stack.splice(i, 1)
      skip++
      history.back()
    }
  }, [active]) // eslint-disable-line react-hooks/exhaustive-deps
}
