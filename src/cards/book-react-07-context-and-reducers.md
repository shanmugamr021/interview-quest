# Book · Context and reducers
track: react
order: 46
tags: book
source: Shan's React Book (Books section)

What is the context API? :: A built in way to share values such as theme, current user or language across a tree.
  > Simple: Think of a radio broadcast: one transmitter (provider), any number of receivers, no wires through the people in between.
  > 🎤 **Say it in the interview:** Context lets a parent make a value available to its whole subtree without passing props at each level.
  > ❓ **Likely follow-up:** Is context a state manager? It transports a value; the state itself is held with useState or useReducer.
What are createContext, Provider and Consumer? :: createContext makes the context; the provider supplies the value; useContext reads it (Consumer is the old render function way). <Theme value="dark"> <Toolbar /> </Theme> const theme = useContext(Theme);
  > _**const Theme = createContext('light');**: // React 19 (older: <Theme.Provider>)_
  > Simple: The default value ('light') is used only when there is no provider above.
  > 🎤 **Say it in the interview:** createContext creates the context, the provider supplies a value to its children and useContext or the older Consumer reads it.
  > ❓ **Likely follow-up:** What if two providers are nested? The nearest one above the component wins.
What is the role of useContext? :: It reads the nearest provider's value and subscribes the component to it.
  > Simple: It also subscribes: when the provider's value changes, the component renders again.
  > 🎤 **Say it in the interview:** useContext reads the current value of a context and re-renders the component when it changes.
  > ❓ **Likely follow-up:** Does it skip memo? Yes, a context change re-renders consumers even if memoised.
When should you use context instead of props? :: When many components at different depths need the same, rarely changing data. For local data, props are clearer.
  > Simple: Good candidates change rarely and are needed widely: theme, language, current user. A text field's value changes on every key and would re-render all consumers.
  > 🎤 **Say it in the interview:** I use context for global like, infrequently changing data needed at many levels, and props otherwise because they keep dependencies visible.
  > ❓ **Likely follow-up:** How do you provide updates too? Put the value and its setter in the context.
What is useReducer? When to use it instead of useState? :: It manages state through actions handled by a reducer. Use it when updates are many, related, or depend on each other; use useState for simple values.
  > Simple: Picture a bank teller. You do not open the vault yourself; you hand over a slip saying "deposit 500". The teller (reducer) applies the rules.
  > 🎤 **Say it in the interview:** useReducer manages state through actions processed by a reducer function. I choose it when state has several related fields or many update types, and useState for simple independent values.
  > ❓ **Likely follow-up:** Does it make the state global? No, it is local to the component unless shared through context.
What are the reducer and dispatch? :: function reducer(state, action) { } const [state, dispatch] = useReducer(reducer, { count: 0 }); dispatch({ type: 'add', payload: 5 });
  > `switch (action.type) {`
  > `case 'add': return { ...state, count: state.count + action.payload };`
  > `case 'reset': return { count: 0 };`
  > `default:     return state;`
  > `}`
  > `dispatch(action)            reducer(state,  new state   re-render`
  > Simple: Dry run: state {count: 0}; dispatch add with 5 gives {count: 5}; dispatch reset gives {count: 0}. The reducer must be pure: no requests, no changes to the old object.
  > 🎤 **Say it in the interview:** The reducer takes the current state and an action and returns the new state. dispatch sends the action to it and triggers a re-render.
  > ❓ **Likely follow-up:** What should the default case do? Return the current state, or throw to catch typos.
How are useState and useReducer similar? :: Both keep state across renders, return the value plus an update function, and trigger a re-render when the value changes.
  > Simple: In fact useState behaves like a very small reducer.
  > 🎤 **Say it in the interview:** Both hold state between renders, give a value and an updater and cause re-rendering on change.
  > ❓ **Likely follow-up:** Do both batch updates? Yes.
What are their differences? :: Compare them side by side:
  > _**Point**: useState · useReducer_
  > **Best for**: simple values · complex related state
  > **Update**: setter with new value · dispatch an action
  > **Logic lives**: in handlers · in one reducer
  > **Testing**: with the component · reducer tested alone
  > Simple: The practical benefit of a reducer: you can test it without React, and read all possible changes in one place.
  > 🎤 **Say it in the interview:** useState sets values directly, while useReducer describes events and keeps the update logic in one reducer, which scales better for complex state.
  > ❓ **Likely follow-up:** Third argument of useReducer? An initialiser function for the initial state.
Why is the initial state often an object? :: So several related values can be kept and updated together; return a new object each time.
  > Simple: { loading: false, data: null, error: null } changes together, so one action can update all consistently.
  > 🎤 **Say it in the interview:** An object groups related values so one action can update them together; it must be copied, not mutated.
  > ❓ **Likely follow-up:** Must it be an object? No, any value. CHAPTER 8
