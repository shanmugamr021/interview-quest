# Book · Advanced: server rendering, security and testing
track: react
order: 58
tags: book
source: Shan's React Book (Books section)

Server Components and SSR: difference :: SSR produces HTML for components that also run in the browser. Server Components run only on the server and send no JavaScript of their own.
  > Simple: SSR is about producing HTML early; Server Components are about not shipping code. A framework can use both together.
  > 🎤 **Say it in the interview:** SSR renders client components to HTML and still ships their JavaScript; Server Components never ship their code to the client.
  > ❓ **Likely follow-up:** Can both be combined? Yes.
What are Server Functions? :: Functions marked 'use server' that the client can call; treat them as public endpoints and validate and authorise inside.
  > Simple: Calling one looks like a normal function, but it is a network request that anyone can forge.
  > 🎤 **Say it in the interview:** Server Functions run on the server and are callable from the client; I validate input and check authorisation inside each.
  > ❓ **Likely follow-up:** Used with forms? Yes, as form actions.
Can a client component import a server component? :: Not directly; a server component can be passed to it as children or a prop.
  > 🧩 **Example:**
  > `<ClientTabs><ServerReport /></ClientTabs> // composed by a server parent`
  > 🎤 **Say it in the interview:** Not by import, but a server component can be passed as children or props.
  > ❓ **Likely follow-up:** Why? Imported code becomes part of the client bundle.
What causes hydration errors? :: Server and client output differ: dates, random numbers, browser only APIs, invalid HTML nesting.
  > Simple: React expects its first client render to match the HTML exactly.
  > 🎤 **Say it in the interview:** Differences between server and client output, from browser only values, time, randomness or invalid markup.
  > ❓ **Likely follow-up:** Find it how? The development warning shows the mismatch.
What is streaming with Suspense? :: The server sends ready parts first and fills slower parts when their data arrives.
  > Simple: The header and layout appear at once; the slow recommendations arrive later.
  > 🎤 **Say it in the interview:** The server streams HTML in chunks, using Suspense boundaries to show fallbacks until data is ready.
  > ❓ **Likely follow-up:** Benefit? Faster first content.
How does React protect against XSS and where can it fail? :: Text is escaped. Risks remain with dangerouslySetInnerHTML, javascript: URLs and untrusted libraries. Sanitise with DOMPurify.
  > 🧩 **Example:**
  > `<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />`
  > 🎤 **Say it in the interview:** React escapes rendered values; risks come from raw HTML, unsafe URLs and dependencies, so I sanitise and use a content security policy.
  > ❓ **Likely follow-up:** Why the scary name? To make developers think before using it.
Why must server side React be kept patched? :: Serious vulnerabilities in React Server Components were disclosed in December 2025; apps using them had to update quickly.
  > Simple: Code that runs on your server and accepts input is a target.
  > 🎤 **Say it in the interview:** Server Components expose server attack surface, and the December 2025 vulnerabilities showed that prompt updates are essential.
  > ❓ **Likely follow-up:** How to keep up? Dependency scanning and security advisories.
Where should tokens be stored? :: Prefer HttpOnly, Secure, SameSite cookies; anything readable by script can be stolen through XSS.
  > Simple: A script injected into your page can read localStorage but not an HttpOnly cookie.
  > 🎤 **Say it in the interview:** Preferably in HttpOnly secure cookies, with CSRF protection and short lifetimes.
  > ❓ **Likely follow-up:** Is memory storage safer? Safer than localStorage, but lost on refresh.
What should you test in a component? :: What the user sees and does, by role and label, not internal state.
  > Simple: Ask: what would a user complain about if it broke?
  > 🎤 **Say it in the interview:** Behaviour: rendered output, interactions, states and accessibility, not implementation details.
  > ❓ **Likely follow-up:** Query priority? By role and label first, test id last.
How do you mock an API in tests? :: With Mock Service Worker, which intercepts requests so components run unchanged.
  > Simple: The component calls fetch as usual; the mock answers at the network level.
  > 🎤 **Say it in the interview:** With Mock Service Worker handlers that return controlled success and error responses.
  > ❓ **Likely follow-up:** Why better than mocking fetch? It does not depend on how the code makes the call.
How do you test a custom hook? :: Compare them side by side:
  > `const { result } = renderHook(() => useToggle());`
  > `act(() => result.current[1]());`
  > `expect(result.current[0]).toBe(true);`
  > Simple: renderHook runs it inside a test component; act applies the state updates before you check.
  > 🎤 **Say it in the interview:** I use renderHook and act, or test it through a component that uses it.
  > ❓ **Likely follow-up:** Hook needing a provider? Pass a wrapper option.
TypeScript: how do you type children, events and generic :: Compare them side by side:
  > `type Props = { children: React.ReactNode; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void };`
  > `function List<T>({ items, render }: { items: T[]; render: (i: T) => React.ReactNode }) {`
  > `return <ul>{items.map((i, n) => <li key={n}>{render(i)}</li>)}</ul>;`
  > `}`
  > Simple: <T,> lets the list work with any item type while keeping autocomplete in render.
  > 🎤 **Say it in the interview:** ReactNode for children, React's event types for handlers and generics for reusable components.
  > ❓ **Likely follow-up:** Type of a style prop? React.CSSProperties.
What is a discriminated union and why use it in state? :: Impossible combinations cannot be represented.
  > `type State = { s: 'loading' } | { s: 'ok'; data: User } | { s: 'error'; message: string };`
  > Simple: With three booleans you could have loading and error both true. With a union, each state is one shape, and TypeScript allows data only when s is 'ok'.
  > 🎤 **Say it in the interview:** It is a union with a common literal field that identifies each case, which prevents invalid states and narrows types safely.
  > ❓ **Likely follow-up:** How do you consume it? A switch on the discriminant. CHAPTER 21
