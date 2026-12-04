# Interview Quest

A private, gamified interview-prep app for advanced .NET 8, React, Azure, Angular, SQL Server and system design interviews. It's React only: no backend and no database.

- **200 advanced and expert questions**, each with a full explanation, code samples and 33 diagrams (Mermaid).
- **Game modes:** Practice, Sprint (10 questions in 5 minutes), Survival (3 lives), Boss Round (80% to pass), Interview Simulation, Daily Challenge and Fix My Mistakes.
- **Gamification:** XP, levels (Junior Dev to Distinguished), daily streaks with a multiplier and 18 badges.
- **Tracking:** completion per question and per track, an activity heat map, session history, bookmarks and flashcards.
- **Resume mock interview:** project-based STAR prompts. The app stores skills only, no contact details.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build: `npm run build`, then `npm run preview`.

## Where things live

| What | Where |
| --- | --- |
| Questions (all content) | `src/content/<track>/*.md` |
| Content loader / parser | `src/content/loader.ts` |
| Resume-based profile | `src/content/profile.ts` |
| XP, levels, badges, progress | `src/game/store.ts` |
| Screens | `src/App.tsx` |

Progress is saved in the browser's localStorage. Use **Progress → Export** for a backup.

To add questions, notes or a new track, see [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## Privacy

Personal use only. Questions are written for this app in my own words and inspired by third-party question books. Don't publish or deploy this app publicly, and keep the repository private.
