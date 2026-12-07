# Book · Performance, APIs, testing and security
track: react
order: 51
tags: book
source: Shan's React Book (Books section)

How do you optimise a React app? :: • Keep state close to where it is used. • Use stable keys. • Memoise (or use the React Compiler). • Virtualise long lists. • Lazy load routes and images. • Use useTransition for heavy updates. • Ship a production build.
  > Simple: Start with the cheapest wins: remove unnecessary state, move state down, use the production build. Then memoise where the Profiler shows a cost.
  > 🎤 **Say it in the interview:** I measure first, then reduce re-renders by placing state well, use memoisation or the compiler, virtualise long lists, split code, optimise assets and use transitions for heavy updates.
  > ❓ **Likely follow-up:** What commonly causes extra renders? State placed too high and new object props.
What is the React Profiler? :: A tab in React DevTools (and a <Profiler> component) showing which components rendered, why and how long it took.
  > Simple: Record, perform the slow action, stop: each bar is a component, and wider or more frequent bars are your suspects.
  > 🎤 **Say it in the interview:** The Profiler records renders and shows which components rendered, how long they took and why, to guide optimisation.
  > ❓ **Likely follow-up:** Should you profile development builds? Behaviour is useful, but timings should be checked on a production profiling build.
What is the difference between fetch and axios? :: Compare them side by side:
  > _**Point**: fetch · axios_
  > **Built in**: yes · library
  > **HTTP error status**: does not reject (check res.ok) · rejects
  > **JSON**: call res.json() · automatic
  > **Interceptors**: no · yes
  > **Cancel**: AbortController · AbortController
  > Simple: The most common surprise: fetch treats a 404 as success. Always check res.ok.
  > 🎤 **Say it in the interview:** fetch is built in and minimal; axios is a library that rejects on error statuses, transforms JSON automatically and supports interceptors.
  > ❓ **Likely follow-up:** Would you add axios today? Only if its features save work; fetch is often enough.
What are popular testing libraries? :: Jest or Vitest (test runner), React Testing Library (render and interact), Playwright or Cypress (end to end), MSW (mock APIs).
  > `render(<Counter />);`
  > `await userEvent.click(screen.getByRole('button'));`
  > `expect(screen.getByRole('button')).toHaveTextContent('1');`
  > Simple: Testing Library finds elements the way a user would, by role and text, so tests survive refactoring.
  > 🎤 **Say it in the interview:** I use Vitest or Jest as runner, React Testing Library for components, MSW for network mocks and Playwright or Cypress for end to end tests.
  > ❓ **Likely follow-up:** Why avoid testing state directly? Users do not see state; tests should check behaviour.
How do you implement authentication? :: Send credentials to the server, receive a session cookie or token, keep the user in context, protect routes, and let the server check every request. Prefer HttpOnly cookies or a trusted identity library (MSAL for Microsoft Entra ID).
  > `function Protected({ children }) {`
  > `const { user } = useAuth();`
  > `return user ? children : <Navigate to="/login" replace />;`
  > `}`
  > Simple: Steps: login request, server sets a session cookie or returns tokens, the app loads the current user into context, protected routes check it, and the API verifies every call.
  > 🎤 **Say it in the interview:** I authenticate through the server or an identity provider, keep user information in context, protect routes and rely on the server for real authorisation, preferring HttpOnly cookies or MSAL for Entra ID.
  > ❓ **Likely follow-up:** What is PKCE? A protection that lets a browser app use the authorization code flow without a client secret.
What are the main ways to manage state? :: Redux Toolkit / Zustand large shared client state
  > _**Way**: Use when_
  > **useState / useReducer**: state of one area
  > **Context**: theme, user: changes rarely
  > **TanStack Query**: data that lives on the server
  > Simple: First ask what kind of state it is: local UI, shared UI, or data owned by the server. Each has its own best tool.
  > 🎤 **Say it in the interview:** I use local state by default, lift it when shared, use context for slow changing global values, a store for complex shared client state and a query library for server data.
  > ❓ **Likely follow-up:** Do you always need Redux? No.
What is GraphQL? :: A query language for APIs where the client asks for exactly the fields it needs from one endpoint.
  > `query { user(id: 7) { name orders { total } } }`
  > Simple: With REST you may call /users/7 and then /users/7/orders and still receive extra fields. GraphQL lets one query ask for exactly what the screen needs.
  > 🎤 **Say it in the interview:** GraphQL is a query language and runtime for APIs where clients specify the fields they need, usually through a single endpoint, with a typed schema.
  > ❓ **Likely follow-up:** What is a mutation? A GraphQL operation that changes data.
What is the difference between React and React Native? :: React renders to the browser DOM; React Native renders to real native views on phones, using components such as View and Text.
  > Simple: Same thinking (components, props, state), different building blocks: no div, instead View.
  > 🎤 **Say it in the interview:** React targets the web DOM, while React Native builds mobile apps with native components, sharing concepts and some logic.
  > ❓ **Likely follow-up:** Can all code be shared? Business logic often; UI usually needs platform specific work.
What is reactive programming? :: Programming with data that changes over time: when the source changes, dependants update.
  > `// React: UI follows state`
  > `const [price, setPrice] = useState(10);`
  > `const total = price * qty; // follows automatically on re-render`
  > Simple: A spreadsheet again: change a cell and the dependent cells follow.
  > 🎤 **Say it in the interview:** Reactive programming is a style where changes in data automatically propagate to whatever depends on it.
  > ❓ **Likely follow-up:** How does React reflect it? The UI is recalculated when state changes.
How can you do reactive programming in React? :: State and props, effects for subscriptions, context, external stores (useSyncExternalStore), and libraries such as RxJS.
  > Simple: For a value from outside React, such as the online status, useSyncExternalStore subscribes safely.
  > 🎤 **Say it in the interview:** Through state and props, effects for subscriptions, context, external stores and libraries like RxJS for streams.
  > ❓ **Likely follow-up:** When is RxJS worth it? Complex event streams such as live data with throttling and combining. CHAPTER 13
