import type { View } from '../app/views'

/** Ask the app shell to switch to another page from anywhere (no prop drilling). */
export const goTo = (view: View) => window.dispatchEvent(new CustomEvent<View>('iq-navigate', { detail: view }))
