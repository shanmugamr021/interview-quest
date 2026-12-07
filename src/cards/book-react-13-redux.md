# Book · Redux
track: react
order: 52
tags: book
source: Shan's React Book (Books section)

What is the role of Redux? :: A predictable place for application state that many components use, with a clear record of how it changes.
  > Simple: Its value is predictability: every change has a name and appears in the dev tools, so you can answer "who changed this?"
  > 🎤 **Say it in the interview:** Redux manages shared application state in a single store with a strict, traceable way to update it.
  > ❓ **Likely follow-up:** Is Redux only for React? No, but react-redux connects it to React.
What are the core principles? :: 1. Single source of truth: one store. 2. State is read only: change it only by dispatching actions. 3. Changes are made by pure reducers.
  > Simple: Pure reducer means: same old state and same action always give the same new state, with no requests or random values inside.
  > 🎤 **Say it in the interview:** The three principles are a single source of truth, read only state changed only through actions, and changes made by pure reducer functions.
  > ❓ **Likely follow-up:** Why pure? It makes changes testable and replayable.
How does data flow with Redux? :: One way: view, action, reducer, store, view. This is unidirectional data flow, which makes changes easy to trace.
  > `View  Action  Reducer  Store  View`
  > Simple: Follow one click: "Add" button dispatches cart/added; the cart reducer returns a new list; the store saves it; the header badge, which selects the count, updates.
  > 🎤 **Say it in the interview:** Data flows one way: the view dispatches an action, reducers compute the new state, the store updates and the views that use it re-render.
  > ❓ **Likely follow-up:** Why is one way flow helpful? There is one path to trace when something is wrong.
How do you install Redux? :: npm install @reduxjs/toolkit react-redux
  > Simple: Redux Toolkit is the official way; it removes most of the boilerplate of hand written Redux.
  > 🎤 **Say it in the interview:** I install @reduxjs/toolkit and react-redux.
  > ❓ **Likely follow-up:** Is createStore still recommended? No, configureStore.
What are the store, actions and reducers? :: Compare them side by side:
  > _**Part**: Role_
  > **Store**: holds the state; dispatch, getState, subscribe
  > **Action**: object saying what happened: { type, payload }
  > **Reducer**: pure function (state, action) giving new state
  > Simple: Store is the cupboard, action is the written request, reducer is the person who rearranges the cupboard according to the request.
  > 🎤 **Say it in the interview:** The store holds state, actions describe events with a type and optional payload, and reducers return the next state based on them.
  > ❓ **Likely follow-up:** Can there be several reducers? Yes, one per slice, combined into the root reducer.
What are action objects, action types and action creators? :: The type is a string such as 'cart/add'; the action object carries it with data; an action creator is a function that returns the object.
  > `const add = item => ({ type: 'cart/add', payload: item }); // creator`
  > Simple: The creator saves repeating the object shape and prevents typing mistakes in the type string.
  > 🎤 **Say it in the interview:** The type names the event, the action is the object carrying it and its data, and the action creator is a function that builds it.
  > ❓ **Likely follow-up:** Who writes creators in Toolkit? createSlice generates them.
What is the payload property? :: By convention, the data carried by an action. Other common fields: type (required), error, meta.
  > Simple: For "add to cart", type says add and payload says which item.
  > 🎤 **Say it in the interview:** payload is the conventional property that carries the data needed to perform the action.
  > ❓ **Likely follow-up:** Is it mandatory? No.
Show a Redux Toolkit setup :: Compare them side by side:
  > `// cartSlice.js`
  > `const cartSlice = createSlice({`
  > `name: 'cart',`
  > `initialState: { items: [] },`
  > `reducers: {`
  > `added: (state, action) => { state.items.push(action.payload); } // Immer keeps it immutable`
  > Simple: Read in order: the slice defines initial state and the changes; the store combines slices; Provider shares the store; the component selects data and dispatches. The push looks like mutation, but Toolkit uses the Immer library, which produces a new copy behind the scenes.
  > 🎤 **Say it in the interview:** I create slices with createSlice, combine them with configureStore, wrap the app in Provider and use useSelector and useDispatch in components.
  > ❓ **Likely follow-up:** Can you mutate outside createSlice? No, only inside its reducers.
What is the Provider component? How do components get state? :: Provider puts the store in context. Components read with useSelector and write with useDispatch.
  > Simple: useSelector re-renders the component only when the selected value changes, so select just what you need.
  > 🎤 **Say it in the interview:** Provider makes the store available to the tree; useSelector reads state and useDispatch sends actions.
  > ❓ **Likely follow-up:** What if you select the whole state? The component re-renders on every change.
What is connect? What are mapStateToProps and :: The older way, a higher order component. const mapStateToProps = s => ({ items: s.cart.items }); // state to props const mapDispatchToProps = { added }; // actions to props export default connect(mapStateToProps, mapDispatchToProps)(Cart);
  > Simple: This is how class components used Redux, and you will see it in older code.
  > 🎤 **Say it in the interview:** connect is a higher order component that maps store state and action dispatchers to props. Hooks are the modern replacement.
  > ❓ **Likely follow-up:** What are its parameters? The two mapping functions, then the component in a second call.
What are the important files and the project structure? :: Group by feature: each folder has its slice and components.
  > `src`
  > _**app/store.js**: features/cart/ · features/cart/ · main.jsx_
  > `cartSlice.js        Cart.jsx   (Provider)`
  > Simple: Keeping a feature's slice next to its components means a change happens in one folder.
  > 🎤 **Say it in the interview:** A store file, one slice per feature kept with its components, and the Provider at the entry point.
  > ❓ **Likely follow-up:** Old structure? Separate actions, reducers and constants folders.
How do components communicate through Redux? :: One dispatches an action; others that select that data re-render. They need not know each other.
  > Simple: The product page does not know the header exists. Both know only the store.
  > 🎤 **Say it in the interview:** One component dispatches an action and any component selecting that part of the state updates, so they stay decoupled.
  > ❓ **Likely follow-up:** Good for parent and child? No, props are simpler.
What is immutability in Redux? :: Never change existing state; return a new copy. It lets Redux and React detect changes by comparing references. Inside createSlice, Immer lets you write "mutating" code safely.
  > `return { ...state, items: [...state.items, action.payload] };`
  > Simple: React and Redux ask "is it the same object?" If you edit the old one, the answer is yes and nothing updates.
  > 🎤 **Say it in the interview:** Immutability means never modifying existing state but creating new objects for changes, which enables cheap change detection and time travel debugging.
  > ❓ **Likely follow-up:** Which array methods mutate? push, pop, splice, sort and reverse.
What are the benefits of Redux? :: Predictable updates, one place for shared state, great dev tools (time travel), easy testing, middleware for side effects.
  > Simple: Time travel debugging means stepping back through actions to see the screen at each point.
  > 🎤 **Say it in the interview:** Predictable updates, centralised state, excellent dev tools, middleware and easy testing of reducers.
  > ❓ **Likely follow-up:** Which benefit matters in a team? A consistent pattern everyone follows.
What are the disadvantages? :: More code and concepts, overkill for small apps, and global state can be misused for data that should be local.
  > Simple: Using it for a form's text field adds ceremony with no gain.
  > 🎤 **Say it in the interview:** More concepts and code, unnecessary for small apps and easy to misuse for local state.
  > ❓ **Likely follow-up:** How does Toolkit help? It removes much boilerplate.
Local state and Redux state: what is the difference? :: Compare them side by side:
  > _**Point**: Local state · Redux state_
  > **Scope**: one component and children · whole app
  > **Setup**: none · store and slices
  > **Use**: form inputs, toggles · user, cart, shared data
  > Simple: Ask: who needs this, and should it survive leaving the screen? A dropdown open flag: local. The cart: shared.
  > 🎤 **Say it in the interview:** Local state belongs to a component and disappears with it; Redux state is global, persists across screens and changes through actions.
  > ❓ **Likely follow-up:** Where does form input live? Local until submitted.
When to use hooks and when Redux? :: Start with hooks and context. Add Redux when many distant parts share and change the same data often.
  > Simple: Adding Redux later is possible; removing unnecessary Redux is harder.
  > 🎤 **Say it in the interview:** I start with hooks and context and introduce Redux when shared state is large, updated often from many places or needs middleware and debugging tools.
  > ❓ **Likely follow-up:** Alternative lighter stores? Zustand and Jotai.
What is middleware? :: Code that sits between dispatching an action and the reducer: logging, async work, analytics.
  > _**dispatch**: middleware 1 · middleware 2 · reducer · new state_
  > Simple: A checkpoint between "send the slip" and "bank processes it", where you can log or delay.
  > 🎤 **Say it in the interview:** Middleware intercepts dispatched actions before they reach reducers, for logging, async work and other side effects.
  > ❓ **Likely follow-up:** Which comes with Toolkit? Thunk, plus development checks for mutation and serialisability.
What is the difference between a normal and a thunk action :: A normal creator returns an object. A thunk creator returns a function that receives dispatch and getState, so it can do async work.
  > `export const loadUsers = createAsyncThunk('users/load', async () => {`
  > `const res = await fetch('/api/users');`
  > `if (!res.ok) throw new Error('Request failed');`
  > `return res.json();`
  > `});`
  > Simple: Reducers cannot wait for a server. A thunk is where waiting happens; it dispatches ordinary actions before and after.
  > 🎤 **Say it in the interview:** A normal action creator returns a plain object, while a thunk returns a function with dispatch and getState that can perform async logic.
  > ❓ **Likely follow-up:** Why can the store accept a function? The thunk middleware handles it.
How do you handle async work, side effects and errors? :: With thunks (or sagas, or RTK Query). Each thunk dispatches pending, fulfilled or rejected.
  > `extraReducers: b => b`
  > `.addCase(loadUsers.pending, s => { s.status = 'loading'; })`
  > `.addCase(loadUsers.fulfilled, (s, a) => { s.status = 'ok'; s.list = a.payload; })`
  > `.addCase(loadUsers.rejected, (s, a) => { s.status = 'error'; s.error = a.error.message; })`
  > Simple: Three moments, three states: pending shows a spinner, fulfilled stores data, rejected stores a message.
  > 🎤 **Say it in the interview:** I use createAsyncThunk or RTK Query and handle pending, fulfilled and rejected to track loading, data and errors.
  > ❓ **Likely follow-up:** How do you pass a server message? Return rejectWithValue in the thunk.
What is the difference between Flux and Redux? :: Compare them side by side:
  > _**Flux**: Redux_
  > **many stores**: one store
  > **central dispatcher**: no dispatcher
  > **stores change themselves**: pure reducers return new state
  > Simple: Redux was inspired by Flux and simplified it.
  > 🎤 **Say it in the interview:** Flux has a dispatcher and multiple stores; Redux has one store, no dispatcher and pure reducers.
  > ❓ **Likely follow-up:** Who introduced Flux? Facebook. CHAPTER 14
