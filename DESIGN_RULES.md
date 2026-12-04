# Design rules

1. **Tokens only.** Colours, spacing accents and 3D colours come from CSS variables in `src/styles/tokens.css`. No hard-coded hex values in components; three.js reads tokens with `tokenColor('--name')`.
2. **Small components.** One component per file, about 150 lines at most. Split when a file does two jobs.
3. **Feature folders.** `features/<name>/` holds a feature's views and helpers. Shared pieces go in `components/` (and `components/ui/` for primitives). Game logic stays in `game/`, content in `content/`.
4. **Heavy libraries are lazy.** three.js scenes and mermaid load through `React.lazy` or dynamic import.
5. **Motion is optional.** Respect `prefers-reduced-motion`; 3D scenes render one still frame, CSS animations switch off. The app must work if WebGL is missing.
6. **Complete record per user, in their own Drive.** Progress is stored per profile in this browser and saved in full to the user's own "Interview Quest" folder in Google Drive (drive.file scope: the app sees only files it created). Store dates (not timestamps) and keep every session (the cap is only a safety limit). Never delete from Drive; daily backups go in a Backups subfolder.
7. **Accessible by default.** Buttons are real `<button>`s, icons have labels, announcements use `aria-live`, decorative canvases are `aria-hidden`.
8. **Private.** No backend, no analytics, no resume contact details in the repo.
