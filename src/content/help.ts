// All help, FAQ and About text lives here so the components stay small. Edit the words here only.
import { IN_CLAUDE } from '../claude/runtime'

export interface Tip { title: string; body: string }

/** Short "?" popovers. Keys are used as <HelpTip id="..." /> next to a heading or a group of options. */
export const TIPS: Record<string, Tip> = {
  home: { title: 'Home', body: 'Your starting point: today\'s quests, quick actions and the tracks you are working on. Daily quests reset every day.' },
  quests: { title: 'Daily quests', body: 'Three small goals each day (answer 10 questions, finish a Sprint or Boss round, score 80% or more). Press Claim when a bar is full to collect the XP.' },
  tracks: { title: 'Tracks', body: 'A track is one subject, such as .NET or SQL. Open a track to see all its questions, cards and your completion. A topic is a chapter inside a track.' },
  play: { title: 'Play', body: 'Pick a track, then a mode. Quiz modes use multiple-choice questions and give XP. Your answers are saved, and wrong ones feed "Fix My Mistakes".' },
  modes: { title: 'Game modes', body: 'Practice: 10 questions with an explanation after each. Sprint: 10 in 5 minutes. Survival: until 3 mistakes. Boss Round: 20 in 15 minutes, pass at 80%. Interview Simulation: 15 mixed questions, answers shown at the end. Fix My Mistakes: retry what you got wrong.' },
  flash: { title: 'Flashcards', body: 'Quick one-line question and answer cards. Press Reveal answer, then say whether you knew it. Known cards count as complete and give a little XP.' },
  review: { title: 'Review', body: 'Spaced repetition. Items you have read (known cards, correct quiz answers, solved programs) come back after 1, 2, 5, 7 and 14 days, then every 30. Remember it and the gap grows. Forget it and it returns tomorrow. Use Reset on a section to start it again.' },
  flashOptions: { title: 'Deck options', body: 'Everything, Quiz, Cards or Programs picks the kind of item. The track chips narrow the subject. "Hide known" skips cards you already know. "Shuffle" mixes the order, otherwise cards follow the book from easy to advanced.' },
  programs: { title: 'Programs', body: 'Coding problems in C#, LINQ and SQL. Try each one on paper first, then reveal the solution. Mark it solved to count it. Easy ones come first in each topic.' },
  notes: { title: 'Notes & search', body: 'A searchable table of every question, card and program. Use it to revise a topic or find one idea fast. Click a row to read the full answer.' },
  notesFilters: { title: 'Filters and sort', body: 'Topic is the book chapter. Subtopic is a finer label such as LINQ or Caching. Level is advanced or expert for quizzes and easy, medium or hard for programs (cards have none). Status shows what is new, attempted or done. Click a column title, or use Sort by, to reorder.' },
  books: { title: 'Books', body: 'Your own study books as PDFs: the .NET, Angular, React and Azure interview books, and the Scaler Python, SQL and DSA books. Tap a book to read it inside the app, or Open / Download it. Their questions are also added to Flashcards, Programs and Notes.' },
  progress: { title: 'Progress', body: 'Your totals, completion by track, activity over the last 12 weeks, badges and recent sessions. At the bottom, "Saved data" shows where your progress is saved and what exactly is stored.' },
  interview: { title: '1-Hour Final Refreshment', body: 'One focused ~1-hour refresher per subject (.NET 1h, React 1h, Azure 1h, Angular 1h, SQL 1h, System Design 1h, Coding/DSA 1h), sampling high-yield questions across every chapter with compressed answers.' },
  sync: IN_CLAUDE ? { title: 'Saving your progress', body: 'Interview Quest runs as a Claude page, so you are already signed in through Claude. Your complete progress saves to this page\'s private store after every change, and only you can see it. It follows you to the Claude app on your phone. Saved data shows the last save time and what is stored.' } : { title: 'Saving your progress', body: 'When you sign in, you also allow the app to keep files in your Google Drive. It creates a folder called "Interview Quest" and saves your complete progress there automatically after every change, so it follows you to every device. Saved data lists the files, the last save time and what is stored. After a page reload, your first click reconnects saving.' },
  xp: { title: 'XP and levels', body: 'Correct answers earn XP (more for expert), with a bonus when your very first answer to a question is right and a combo bonus for answers in a row. A daily streak raises XP by 10% for every 7 days, up to 50%. Levels need more XP each time, and your title changes every 5 levels.' },
  profile: { title: 'Me', body: 'Your resume summary and a mock interview built from it, so you can practise explaining your own experience.' },
}

export interface HelpSection { id: string; icon: string; title: string; points: string[] }

export const HELP_SECTIONS: HelpSection[] = [
  { id: 'start', icon: '🚀', title: 'Getting started', points: [
    IN_CLAUDE ? 'You are signed in through Claude. Your progress saves to this page\'s private store, so it follows you to the Claude app on your phone.' : 'Sign in with Google. Your progress is saved against your account, not just this browser.',
    'Start on Home: clear the daily quests, or press Daily Challenge for 5 mixed questions and a bonus.',
    'Follow a track from the first card to the last to learn in the book\'s order, easy to advanced.',
  ] },
  { id: 'tabs', icon: '🧭', title: 'What each tab does', points: [
    'Home: quests, quick actions and a track summary.',
    'Tracks: every subject with its topics and completion. Open one to read its items.',
    'Play: choose a mode and start a quiz.',
    'Flashcards: reveal one-line cards and mark what you know.',
    'Programs: coding problems with solutions.',
    'Notes: search, filter and sort everything in one table.',
    'Progress: stats, badges, history and the Saved data list.',
    'Me: resume summary and a mock interview.',
  ] },
  { id: 'modes', icon: '🎮', title: 'Game modes', points: [
    'Practice: 10 questions, unfinished ones first, with an explanation after each answer.',
    'Sprint: 10 questions in 5 minutes. A perfect 10 out of 10 earns +100 XP.',
    'Survival: keep answering until you make 3 mistakes.',
    'Boss Round: 20 questions in 15 minutes for one track. Score 80% to win +400 XP.',
    'Interview Simulation: 15 mixed questions in 25 minutes, with answers hidden until the end.',
    'Fix My Mistakes: retries the questions you last got wrong. It is off until you have some.',
    'Boss Rounds and Fix My Mistakes use quiz questions only. Coding tracks live under Programs.',
  ] },
  { id: 'xp', icon: '⭐', title: 'XP, levels and streaks', points: [
    'A correct answer gives 25 XP (advanced) or 40 XP (expert). You get +10 when your very first answer to that question is right, and a combo of correct answers in a row adds up to 10 more.',
    'A wrong answer still gives 3 XP for trying. Marking a card as known gives 5 XP.',
    'Your streak counts days in a row with activity. Every 7 days adds 10% to XP earned, up to 50%.',
    'Level 2 needs 100 XP and each level needs more than the one before. Your title changes every 5 levels, from Junior Dev up to Distinguished.',
  ] },
  { id: 'completion', icon: '✅', title: 'What counts as complete', points: [
    'A quiz question is complete once you answer it correctly at least once.',
    'A card or a program is complete when you mark it as known or solved.',
    'In Notes, the status icon shows ✅ done, ❌ attempted but last answer wrong, and ⬜ new.',
  ] },
  { id: 'badges', icon: '🏅', title: 'Badges', points: [
    'Badges are awarded automatically: first correct answer, 10, 50 and 100 items, every item, each track at 80%, a boss win, streaks of 7 and 30 days, a perfect Sprint and 50 known cards.',
    'Open Progress to see every badge, including the ones still locked and what unlocks them.',
  ] },
  { id: 'notes', icon: '📚', title: 'Using Notes', points: [
    'Type in the search box to match question text, tags and explanations.',
    'Use the kind and track chips, then the Topic, Subtopic, Level and Status dropdowns to narrow the list.',
    'Click a column title to sort by it. Click again to reverse. "Book order" restores the original order.',
    'Press the star on a question to bookmark it, then use the Bookmarks chip to see only those.',
  ] },
  ...(IN_CLAUDE ? [
  { id: 'sync', icon: '☁️', title: 'Saving and backup', points: [
    'Your complete progress saves to this Claude page\'s private store after every change. Only you can see it.',
    'Open Progress and look at Saved data to see the last save time and exactly what is stored.',
    'Export saves a backup file, Copy puts it on the clipboard and Import brings one back. Your older Google Drive copies stay in the "Interview Quest" folder in Drive.',
  ] },
  { id: 'privacy', icon: '🔒', title: 'Chat, voice and privacy', points: [
    'The 💬 Chat asks Claude directly. The first time, Claude asks you to allow it on this page.',
    'Listen reads answers in a Claude voice. Change the voice and speed with the ⚙ button. If a Claude voice can\'t play, the browser voice takes over.',
    'Progress, chat history and voice settings are not shared with anyone.',
  ] },
  ] : [
  { id: 'sync', icon: '☁️', title: 'Saving and backup', points: [
    'Sign in with Google and tick the Google Drive box once. The app creates an "Interview Quest" folder in your Drive and saves your complete progress there: nothing is trimmed, and every quiz session is kept. It can see only the files it created, never the rest of your Drive.',
    'A dated copy goes into a Backups folder once a day and is never deleted, so you can always go back.',
    'Open Progress and look at Saved data to see the last save time and exactly what is stored. If saving stops, press Retry saving to Drive.',
    'Export saves a manual backup file and Import brings it back. This is a safety net, not something you need day to day.',
  ] },
  { id: 'privacy', icon: '🔒', title: 'Sign-in and privacy', points: [
    'There is no server or database. Everything runs in your browser.',
    'Google sign-in gives the app your name, email and picture, and permission to create files in your Drive (only files it created itself). Your Google password is never seen by the app.',
    'Progress is kept in this browser and in your own Drive. It is not shared with anyone.',
    'Sign out from your name in the top right. Your saved progress stays so you can pick up again.',
  ] },
  ]),
]

export const FAQ: { q: string; a: string }[] = [
  ...(IN_CLAUDE ? [
  { q: 'Where is the Google sign-in?', a: 'Not needed here. As a Claude page you are already signed in through Claude, and progress saves to the page\'s private store.' },
  { q: 'Chat or Listen says Claude is not available.', a: 'Open the page inside Claude (claude.ai or the Claude app) and allow chat and voice when Claude asks. If you said no before, open the page menu in Claude to allow them again.' },
  ] : [
  { q: 'Why do I have to sign in?', a: 'Progress is kept per Google account so it follows you across devices and stays separate if someone else uses the same computer.' },
  { q: 'Google says the app is not verified. Is that safe?', a: 'The app is in testing mode, so Google shows that notice for every new app. Only accounts the owner added as test users can sign in. Press Continue.' },
  { q: 'My points are different on another device or address, or show 0.', a: 'Each address (localhost and the live site) keeps its own copy first. Sign in on both, tick the Google Drive box, and they merge from your Drive and keep the higher values. If it still differs, open Progress, check Saved data and press Retry saving to Drive.' },
  ]),
  { q: 'The page showed an error after an update.', a: 'The site was updated while an old copy was open. Refresh the page (Ctrl+Shift+R). The app also reloads itself once after an update.' },
  { q: 'Why is Boss Round greyed out?', a: 'Boss rounds are for one track. Pick a track chip first.' },
  { q: 'Why does Fix My Mistakes say there is nothing to fix?', a: 'It lists questions whose last answer was wrong. Answer some quiz questions and come back.' },
  { q: 'Why do cards have no level in Notes?', a: 'Cards are short revision prompts in book order, so they are not graded by difficulty. Quiz questions and programs are.' },
  { q: 'How do I reset my progress?', a: 'Open Progress, scroll to Backup and use the reset option. Export a backup first if you might want it back.' },
]

export const ABOUT = {
  purpose: 'Interview Quest is a study game for advanced interviews in .NET 8, React, Angular, Azure, SQL Server and system design. It turns revision into short quizzes, flashcards and coding problems with XP, levels, streaks and badges, so you can see steady progress.',
  content: 'Questions, cards and programs are written as plain Markdown files in the project, in original wording. Cards follow the order of the study notes they were based on, from easy to advanced. Nothing is copied word for word from any book or PDF.',
  stack: ['React 19 and TypeScript', 'Vite for building', 'three.js for the 3D background and celebrations', 'Mermaid for diagrams', 'Markdown for all content', ...(IN_CLAUDE ? ['A Claude page: Claude chat, Claude voices and a private store'] : ['Google Identity Services and the Drive API for sign-in and saving', 'GitHub Pages and GitHub Actions for hosting'])],
  privacy: IN_CLAUDE ? 'Progress saves to this Claude page\'s private store, which only you can see. Chat and voice go through Claude.' : 'The app has no backend. Progress lives in your browser and in an "Interview Quest" folder in your own Google Drive. Sign-in gives the app your name, email and picture, plus access to that one folder.',
  issues: 'Found a wrong answer or a bug? Note the question text or the page and tell the project owner, or open an issue on the GitHub repository.',
  repo: 'https://github.com/shanmugamr021/interview-quest',
}
