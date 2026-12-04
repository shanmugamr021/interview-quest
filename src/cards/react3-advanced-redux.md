# React advanced topics and Redux
track: react
order: 12
source: React Top 200 Interview Questions (reworded)

What is code splitting? :: Splitting the bundle into chunks that load on demand.
How to implement it? :: Use dynamic import() with React.lazy and wrap the lazy component in Suspense.
Role of lazy and Suspense? :: lazy loads a component when first rendered. Suspense shows a fallback while it loads.
Pros and cons of code splitting? :: Smaller first load, but extra requests and loading states to manage.
Role of import()? :: Loads a module on demand and returns a promise.
What is the Suspense fallback prop? :: The UI shown while waiting for lazy content.
Can CSS be loaded dynamically? :: Yes, bundlers split CSS per chunk, or you can import it inside lazy modules.
How to inspect chunks? :: Use a bundle analyser such as webpack-bundle-analyzer or rollup-plugin-visualizer.
What is a Higher-Order Component? :: A function that takes a component and returns a new one with extra behaviour.
Ways to style React components? :: Inline styles, CSS files, CSS modules, CSS-in-JS and utility frameworks like Tailwind. Inline styles take an object with camelCase keys.
React versus React Native? :: React builds web UIs for the DOM. React Native builds native mobile apps.
What is GraphQL? :: A query language where the client asks for exactly the fields it needs from one endpoint.
Top ways to manage state? :: Local state for simple cases, Context for shared light data, and Redux or similar libraries for large complex state.
How to do authentication in React? :: Log in against an API, keep tokens safely, protect routes and attach credentials to requests.
What is React Profiler? :: A tool to measure how often components render and how long it takes.
fetch versus axios? :: fetch is built in and returns a response to parse. axios adds automatic JSON, interceptors and better error handling.
Popular testing libraries? :: Jest or Vitest with React Testing Library, plus Cypress or Playwright for end-to-end.
How to optimise React performance? :: Memoisation, code splitting, list virtualisation, avoiding unneeded renders and keys on lists.
What is reactive programming? :: A style where code reacts to changes in data streams.
Ways to do it in React? :: State and effects, RxJS observables, and libraries like MobX.
Passing data from child to parent? :: The parent passes a callback prop and the child calls it with the data.
What does Redux do? :: A predictable global state container with a single store, actions and reducers.
Hooks or Redux? :: Hooks and context for simple or local needs. Redux for large shared state, tooling and strict structure.
Data flow in Redux? :: A component dispatches an action, the reducer returns new state, the store updates and subscribed components re-render.
How to install Redux? :: npm install @reduxjs/toolkit react-redux.
What are action creators? :: Functions that return action objects.
Action creator, action object and action type? :: The type is a string name. The action object has that type and a payload. The creator builds the object.
React component structure with Redux? :: Components read state with selectors and send updates by dispatching actions.
What is the store? :: The single object that holds the whole app state and lets you read, dispatch and subscribe.
What is a reducer? :: A pure function (state, action) that returns the next state.
Redux core principles? :: One source of truth, state is read-only and changes come through pure reducers.
Benefits of Redux? :: Predictable state, easy debugging with devtools, central logic, testability and time travel.
Local state versus Redux state? :: Local state belongs to one component. Redux state is global and shared.
Challenges of Redux? :: Boilerplate, learning curve and unnecessary for small apps.
What is the Provider? :: Makes the store available to all components below it.
How do components get state? :: With useSelector (or connect) from the store.
Role of connect? :: Older HOC that links a component to the store through mapStateToProps and mapDispatchToProps.
Important files in a Redux project? :: Store setup, slices or reducers, actions and the root provider.
How to structure shared state? :: Organise by feature, with a slice per feature and selectors for access.
What is immutability in Redux? :: Never changing state in place. Reducers return new objects so changes are detected.
Properties of an action? :: type (required) and usually payload.
mapStateToProps versus mapDispatchToProps? :: The first picks state values as props. The second supplies functions that dispatch actions as props.
What is unidirectional data flow? :: Data moves one way: action to reducer to store to view.
How does Redux link components? :: Through the shared store instead of passing props between them.
What is payload? :: The data an action carries.
Regular versus thunk action creator? :: A regular one returns an action object. A thunk returns a function that can do async work and dispatch later.
What is middleware? :: Code between dispatch and reducer for logging, async calls and other side effects.
How to handle async work in Redux? :: Redux Thunk, createAsyncThunk, Saga or RTK Query.
How is error handling done in Redux? :: Dispatch failure actions and store error state, with try/catch in thunks.
Flux versus Redux? :: Flux has multiple stores and a dispatcher. Redux has a single store and reducers.
