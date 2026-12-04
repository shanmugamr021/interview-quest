# Design rules

1. **Tokens only.** Colours, spacing accents and 3D colours come from CSS variables in `src/styles/tokens.css`. No hard-coded hex values in components; three.js reads tokens with `tokenColor('--name')`.
2. **Small components.** One component per file, about 150 lines at most. Split when a file does two jobs.
3. **Feature folders.** `features/<name>/` holds a feature's views and helpers. Shared pieces go in `components/` (and `components/ui/` for primitives). Game logic stays in `game/`, content in `content/`.
4. **Heavy libraries are lazy.** three.js scenes and mermaid load through `React.lazy` or dynamic import.
5. **Motion is optional.** Respect `prefers-reduced-motion`; 3D scenes render one still frame, CSS animations switch off. The app must work if WebGL is missing.
6. **Minimum data per user.** Progress is stored per profile in this browser only. Store dates (not timestamps), cap history (30 sessions), and keep only what XP, badges and completion need.
7. **Accessible by default.** Buttons are real `<button>`s, icons have labels, announcements use `aria-live`, decorative canvases are `aria-hidden`.
8. **Private.** No backend, no analytics, no resume contact details in the repo.
