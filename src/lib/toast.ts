/** Small non-blocking notice (never use window.alert). */
export function toast(message: string, ms = 2500) {
  const el = document.createElement('div')
  el.className = 'toast'
  el.setAttribute('role', 'status')
  el.textContent = message
  document.body.appendChild(el)
  setTimeout(() => el.remove(), ms)
}
