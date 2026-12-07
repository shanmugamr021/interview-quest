# Book · Code splitting
track: react
order: 50
tags: book
source: Shan's React Book (Books section)

What is code splitting? :: Breaking the application into smaller files loaded on demand, for a faster first load.
  > Simple: Like loading a video in segments instead of waiting for the whole film.
  > 🎤 **Say it in the interview:** Code splitting divides the bundle into smaller chunks loaded on demand, which reduces the initial load time.
  > ❓ **Likely follow-up:** Best first place to split? At routes.
How do you implement it? What are lazy and Suspense? :: lazy wraps a dynamic import; Suspense shows something while it loads.
  > `const Reports = lazy(() => import('./Reports'));`
  > `<Suspense fallback={<p>Loading...</p>}>`
  > `<Reports />`
  > `</Suspense>`
  > Simple: The first time Reports renders, React starts the download and shows the nearest Suspense fallback; when it arrives, the component appears.
  > 🎤 **Say it in the interview:** I use React.lazy with a dynamic import and wrap it in Suspense with a fallback, and an error boundary for load failures.
  > ❓ **Likely follow-up:** Where must lazy be declared? Outside components, at module level.
What is import()? :: A dynamic import returning a Promise; the bundler puts that module in a separate chunk.
  > Simple: A normal import at the top is loaded immediately; import() is a request made when the line runs.
  > 🎤 **Say it in the interview:** Dynamic import loads a module at run time and returns a promise, which lets the bundler create a separate chunk.
  > ❓ **Likely follow-up:** Can it be used for non components? Yes, for example a heavy export library on button click.
What is the fallback prop? :: The UI shown until the lazy content is ready.
  > Simple: A skeleton of similar size feels better than a tiny spinner and avoids layout jumps.
  > 🎤 **Say it in the interview:** It is the element shown while the content inside Suspense is loading.
  > ❓ **Likely follow-up:** Can Suspense boundaries be nested? Yes, to reveal parts independently.
What are the pros and cons? :: Faster start and smaller downloads; but extra requests, loading states to design, and load errors to handle (use an error boundary).
  > Simple: Too many tiny chunks cause many requests; split where the saving is meaningful.
  > 🎤 **Say it in the interview:** It improves initial load, but adds loading states, network requests during navigation and possible chunk load failures.
  > ❓ **Likely follow-up:** How to reduce waiting on navigation? Preload on hover or when idle.
Can CSS be loaded with code splitting? :: Yes. CSS imported by a lazy component is split with it by Vite and most bundlers.
  > Simple: Import the stylesheet in the lazy component's file and the tool does the rest.
  > 🎤 **Say it in the interview:** Yes, bundlers split imported CSS along with the component.
  > ❓ **Likely follow-up:** A risk? Style order differences between chunks, so scope styles.
How do you inspect the chunks? :: Look at the build output, the browser Network tab, or a bundle analyser (rollup-plugin-visualizer, webpack-bundle-analyzer).
  > Simple: The build prints each file and size; a visualiser shows what is inside.
  > 🎤 **Say it in the interview:** I check the build output, the Network tab and a bundle analyser.
  > ❓ **Likely follow-up:** What do you look for? Large or duplicated dependencies. CHAPTER 12 Performance, APIs, testing and security Measure first, then fix. The topic from zero This chapter is about the work around components: keeping the app quick, talking to servers, proving it works and keeping users safe.
