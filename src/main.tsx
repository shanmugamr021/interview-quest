import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/themes.css'
import './styles/components.css'
import './styles/editorial.css'
import './styles/portfolio.css'
import './styles/voice-chat.css'
import App from './app/App'
import './claude/claudeStore'
import './claude/driveBridge'
import { IN_CLAUDE } from './claude/runtime'

// Claude draws its own round button in the bottom-right corner of the page: keep our controls clear of it.
if (IN_CLAUDE) document.documentElement.classList.add('in-claude')

// After a new deploy, a tab (or a cached index.html) may ask for old chunk names that no longer exist.
// Reload once to pick up the new build instead of crashing; the session flag stops a reload loop.
window.addEventListener('vite:preloadError', e => {
  if (sessionStorage.getItem('iq-reloaded-for-deploy')) return
  e.preventDefault()
  sessionStorage.setItem('iq-reloaded-for-deploy', '1')
  location.reload()
})
window.addEventListener('load', () => setTimeout(() => sessionStorage.removeItem('iq-reloaded-for-deploy'), 10000))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
