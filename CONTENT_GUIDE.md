# Content authoring guide

All content is plain Markdown in `src/content/<track>/`. The app picks up every `.md` file automatically, with no code changes needed.

## Add a question

Append a block to any existing file, or create a new file such as `src/content/react/03-testing.md`:

````markdown
# Testing React Apps          <- first line of the file = topic name

## Q: Which query should you prefer in React Testing Library?
id: react-046                   <- unique and never changed (progress is stored by id)
level: advanced                 <- advanced | expert
tags: testing, rtl              <- comma separated, used by search and resume links
- [ ] getByTestId
- [x] getByRole                 <- exactly one [x] = the correct answer
- [ ] container.querySelector
- [ ] getByClassName

### Explanation
Any Markdown: **bold**, lists, tables and code blocks.

```tsx
screen.getByRole('button', { name: /save/i })
```

Diagrams use Mermaid code blocks:

```mermaid
flowchart LR
    A[User] --> B[Query by role] --> C[Accessible app]
```
````

Rules:

1. Keep ids in the form `track-NNN` and never reuse or rename them.
2. Give every question exactly one `- [x]` option. Use 3 to 4 options.
3. Write explanations in your own words. Don't paste text from books or PDFs.
4. Avoid `;` inside Mermaid labels, because Mermaid treats it as a line break.
5. Run `npm test`. It fails when a question text appears twice, when an SQL question sits outside the SQL tracks, or when a merged id (in `src/content/idAliases.ts`) is reused. Then run `npm run build`. Open **Notes** in the app and check that the new question and its diagram show up.

## Add a new track

1. Create a folder: `src/content/<track-id>/`, for example `src/content/dsa/`.
2. Add Markdown files with questions, using ids like `dsa-001`.
3. Optionally give it a title, icon and order in `TRACK_META` in `src/content/loader.ts`.

The new track appears automatically in Tracks, Play, Flashcards, Notes, Progress and the badges.

## Ideas for future content

- DSA and SQL problems from the Scaler course (new `dsa` track)
- AI-200 exam topics (extend `azure`)
- Code-output and "spot the bug" puzzles: write the code in the question and put the outputs in the options

## Flashcards (short cards)

Quick one-line cards live in `src/cards/*.md`. They appear in the Flashcards view only (no quiz, no XP beyond "I know this").

```
# Topic name
track: dotnet
source: where the idea came from (optional)

Question text? :: Answer in one or two sentences.
```

- One card per line, question and answer separated by ` :: `.
- `track` must be one of the track ids (dotnet, react, azure, angular, sql, system-design).
- Card ids are `<filename>-001`, `-002`...: don't reorder lines in a file once you have progress, or add new cards at the end.
- Write answers in your own words. Don't paste text from books or PDFs.

## Programs (coding problems)

Coding problems live in `src/programs/*.md` and show on the Programs page (also counted in Tracks, Notes and Flashcards under "Coding Programs").

```
# Topic name

## P: Problem title
level: easy | medium | hard
tags: tag1, tag2
Problem statement (Markdown, may include a code block).
### Solution
Code in fenced blocks (```csharp, ```sql) plus a short explanation and complexity.
```

## Order of items

Study order is: track, then cards in book order (easy to advanced), then advanced quiz questions. For card and program files add an `order: N` line under the header (lower numbers come first, e.g. 10, 11, 12). Lines inside a file keep their order. Programs are also sorted easy, medium, hard inside each topic. Flashcards follow this order by default, and the Shuffle chip randomises them. Practice mode also follows it.

## Notes columns: topic and subtopic

- **Topic** is the `# heading` of the Markdown file (a book chapter or section).
- **Subtopic** is worked out in `src/lib/subtopic.ts` from keyword rules per track (question text, tags, then the start of the answer). Add or tweak a rule there to move items between subtopics. Items that match nothing get a per-track default such as ".NET platform".
- **Level** shows advanced/expert for quiz questions and easy/medium/hard for programs. Cards have no level.

## Simple explanations on cards

A card line can be followed by indented lines that explain it in plain words. They are shown after the answer:

```
What is a captive dependency? :: A longer-lived service holding a shorter-lived one.
  > Simple: A singleton that quietly keeps using a scoped service, so the "per request" object lives forever.
  > Example: A cache (singleton) holding a DbContext (scoped) keeps one stale connection for every request.
  > Remember: Long-lived things must not hold short-lived things.
```

Labels are `Simple:`, `Example:` and `Remember:` (all optional). Write them in your own words, short and concrete.

## Removing a duplicate

Never delete a card or program line: the numbers in ids (`dotnet1-core-007`) come from the position in the file, and everyone's saved progress uses them. Instead:

- Card: replace the whole line (and its `  >` lines) with `~~ duplicate, kept as: <question> (<file>)`.
- Program: change `## P: Title` to `## ~P: Title`.

The app skips these but keeps counting them.
