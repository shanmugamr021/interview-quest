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
5. Run `npm run build`. Open **Notes** in the app and check that the new question and its diagram show up.

## Add a new track

1. Create a folder: `src/content/<track-id>/`, for example `src/content/dsa/`.
2. Add Markdown files with questions, using ids like `dsa-001`.
3. Optionally give it a title, icon and order in `TRACK_META` in `src/content/loader.ts`.

The new track appears automatically in Tracks, Play, Flashcards, Notes, Progress and the badges.

## Ideas for future content

- DSA and SQL problems from the Scaler course (new `dsa` track)
- AI-200 exam topics (extend `azure`)
- Code-output and "spot the bug" puzzles: write the code in the question and put the outputs in the options
