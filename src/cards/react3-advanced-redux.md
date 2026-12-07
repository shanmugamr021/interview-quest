# React advanced topics and Redux
track: react
order: 12
source: React Top 200 Interview Questions (reworded)

~~ duplicate, kept as: What is code splitting? (book-react-11-code-splitting.md)
How to implement it? :: Use dynamic import() with React.lazy and wrap the lazy component in Suspense.
Role of lazy and Suspense? :: lazy loads a component when first rendered. Suspense shows a fallback while it loads.
Pros and cons of code splitting? :: Smaller first load, but extra requests and loading states to manage.
Role of import()? :: Loads a module on demand and returns a promise.
What is the Suspense fallback prop? :: The UI shown while waiting for lazy content.
Can CSS be loaded dynamically? :: Yes, bundlers split CSS per chunk, or you can import it inside lazy modules.
~~ duplicate, kept as: How do you inspect the chunks? (book-react-11-code-splitting.md)
~~ duplicate, kept as: What is a higher order component? (book-react-04-components-and-props.md)
~~ duplicate, kept as: How can you style React components? (book-react-04-components-and-props.md)
~~ duplicate, kept as: What is the difference between React and React Native? (book-react-12-performance-apis-testing-and-security.md)
~~ duplicate, kept as: What is GraphQL? (book-react-12-performance-apis-testing-and-security.md)
Top ways to manage state? :: Local state for simple cases, Context for shared light data, and Redux or similar libraries for large complex state.
How to do authentication in React? :: Log in against an API, keep tokens safely, protect routes and attach credentials to requests.
~~ duplicate, kept as: What is the React Profiler? (book-react-12-performance-apis-testing-and-security.md)
~~ duplicate, kept as: What is the difference between fetch and axios? (book-react-12-performance-apis-testing-and-security.md)
~~ duplicate, kept as: What are popular testing libraries? (book-react-12-performance-apis-testing-and-security.md)
How to optimise React performance? :: Memoisation, code splitting, list virtualisation, avoiding unneeded renders and keys on lists.
~~ duplicate, kept as: What is reactive programming? (book-react-12-performance-apis-testing-and-security.md)
Ways to do it in React? :: State and effects, RxJS observables, and libraries like MobX.
Passing data from child to parent? :: The parent passes a callback prop and the child calls it with the data.
What does Redux do? :: A predictable global state container with a single store, actions and reducers.
~~ duplicate, kept as: When to use hooks and when Redux? (book-react-13-redux.md)
~~ duplicate, kept as: How does data flow with Redux? (book-react-13-redux.md)
~~ duplicate, kept as: How do you install Redux? (book-react-13-redux.md)
What are action creators? :: Functions that return action objects.
Action creator, action object and action type? :: The type is a string name. The action object has that type and a payload. The creator builds the object.
React component structure with Redux? :: Components read state with selectors and send updates by dispatching actions.
What is the store? :: The single object that holds the whole app state and lets you read, dispatch and subscribe.
What is a reducer? :: A pure function (state, action) that returns the next state.
Redux core principles? :: One source of truth, state is read-only and changes come through pure reducers.
~~ duplicate, kept as: What are the benefits of Redux? (book-react-13-redux.md)
~~ duplicate, kept as: Local state and Redux state: what is the difference? (book-react-13-redux.md)
Challenges of Redux? :: Boilerplate, learning curve and unnecessary for small apps.
What is the Provider? :: Makes the store available to all components below it.
How do components get state? :: With useSelector (or connect) from the store.
Role of connect? :: Older HOC that links a component to the store through mapStateToProps and mapDispatchToProps.
Important files in a Redux project? :: Store setup, slices or reducers, actions and the root provider.
How to structure shared state? :: Organise by feature, with a slice per feature and selectors for access.
~~ duplicate, kept as: What is immutability in Redux? (book-react-13-redux.md)
Properties of an action? :: type (required) and usually payload.
mapStateToProps versus mapDispatchToProps? :: The first picks state values as props. The second supplies functions that dispatch actions as props.
What is unidirectional data flow? :: Data moves one way: action to reducer to store to view.
How does Redux link components? :: Through the shared store instead of passing props between them.
What is payload? :: The data an action carries.
Regular versus thunk action creator? :: A regular one returns an action object. A thunk returns a function that can do async work and dispatch later.
~~ duplicate, kept as: What is middleware? (book-react-13-redux.md)
How to handle async work in Redux? :: Redux Thunk, createAsyncThunk, Saga or RTK Query.
How is error handling done in Redux? :: Dispatch failure actions and store error state, with try/catch in thunks.
~~ duplicate, kept as: What is the difference between Flux and Redux? (book-react-13-redux.md)
