# Interview Quest

A gamified interview-prep app for advanced .NET 8, React, Azure, Angular, SQL Server and system design interviews. It's React only: no backend and no database.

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

## Read aloud and chat

- **Listen:** every place that shows an answer (Learn, Flashcards, Review, Play, results, Tracks and Notes cards, Interview, Programs) has a 🔊 Listen bar with pause, skip, stop, speed and voice. Books can read the page you are on. It uses the browser's own speech (`src/features/voice/`) and picks its most natural voice by itself (Microsoft Edge has free "Online (Natural)" voices). Optional: Azure neural voices with your own Speech key, which is saved only in your browser, never in this repo.
- **Chat:** the 💬 Chat button opens Interview Quest's own chat panel (`src/features/chat/`), kept apart from any other app. Answers come from the "Interview Quest chat" page in Claude (`claude-page/index.html`, https://claude.ai/artifact/CvHU5tsG7aV7FK33cJGqea): open that page and press **Open Interview Quest**, and the two tabs link with `postMessage`. The app trusts only that page's frame origin. The page also works on its own, on a phone too.

## Claude page version

`npm run build:claude` builds Interview Quest as a Claude page (artifact): no Google sign-in, progress saved in the page's private Claude store, the 💬 Chat asks Claude directly, and read-aloud uses a Claude voice (browser and Azure voices stay as options). The code for it lives in `src/claude/`; the GitHub Pages build is unchanged. The deployed code before this move is kept on the branch `backup/pre-claude-page-2026-12-20-branch`.

## Privacy

Live site: https://shanmugamr021.github.io/interview-quest/ (GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main`).

All questions, cards and programs are written for this app in my own words. Progress is stored only in your browser. Don't add contact details, employer or client names, tokens or copied book text to the repo.
