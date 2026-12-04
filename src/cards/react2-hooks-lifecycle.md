# React hooks, context and lifecycle
track: react
order: 11
source: React Top 200 Interview Questions (reworded)

What are React hooks? :: Functions that let function components use state and lifecycle features.
Top hooks? :: useState, useEffect, useContext, useReducer, useRef, useMemo and useCallback.
What does useState do? :: Returns the current state and a setter that triggers a re-render when called.
  > Simple: It gives a component a value that survives re-renders, and a setter that updates it and redraws the screen.
  > Example: A whiteboard on the wall: you change what is written and everyone sees the new version.
  > Remember: Change state with the setter, never edit it directly.
What does useEffect do? :: Runs side effects after render, such as fetching data, subscriptions or timers.
  > Simple: It runs code after the screen has been drawn, such as fetching data or starting a timer, and can clean up afterwards.
  > Example: Things you do after moving into a house: connect the internet, set the alarm. And switch them off when you leave.
  > Remember: Render first, side effects after, clean up on exit.
What is the dependency array? :: The list of values that decides when the effect runs again.
  > Simple: The list of values an effect watches. The effect runs again only when one of them changes.
  > Example: A smoke alarm that only rings when the listed things change.
  > Remember: [] once, [a] when a changes, nothing = every render.
What does an empty [] mean? :: The effect runs only once, after the first render.
What does useContext do? :: Reads the nearest value from a context without prop drilling.
  > Simple: It lets any component read a shared value without passing it down through every level of props.
  > Example: A notice board in the lobby that anyone in the building can read, instead of passing a note floor by floor.
  > Remember: Skip prop drilling, read from the nearest provider.
createContext, Provider and Consumer? :: createContext makes a context. Provider supplies a value to its tree. Consumer reads it (useContext is the modern way).
When useContext over props? :: For data many components need, like theme, user or language.
useState and useReducer similarities? :: Both hold state and trigger re-renders when it changes.
What is useReducer and when to use it? :: State managed by a reducer function. Use it for complex or related state, and useState for simple values.
useState versus useReducer? :: useState sets values directly. useReducer sends actions through a pure reducer, which is better for complex transitions and testing.
  > Simple: useState is fine for one simple value. useReducer is better when several values change together by clear named actions.
  > Example: A light switch versus a control panel with labelled buttons.
  > Remember: Simple value: useState. Many rules: useReducer.
What are dispatch and reducer? :: dispatch sends an action. The reducer takes the current state and the action and returns the new state.
Why an object as initial reducer state? :: It groups related fields so one reducer can update them together.
What does useCallback do? :: Remembers a function between renders so child components don't re-render needlessly.
useCallback parameters and return? :: A function and a dependency array. It returns the memoised function.
What does useMemo do? :: Caches the result of an expensive calculation until its dependencies change.
What does useRef do? :: Holds a mutable value that survives renders without causing re-renders, and can point to DOM elements.
useLayoutEffect versus useEffect? :: useLayoutEffect runs synchronously after DOM changes but before paint. useEffect runs after paint.
When use useLayoutEffect? :: When you must measure or change the DOM before the browser paints, to avoid flicker.
Rules of hooks? :: Call hooks only at the top level and only in function components or custom hooks.
What are custom hooks? :: Functions starting with "use" that reuse stateful logic between components.
Three uses of useEffect? :: Fetching data, subscribing to events and updating the document title.
What does useState return? :: An array of the state value and a function to update it.
How to run effects conditionally? :: Use the dependency array or an if inside the effect.
What problems do hooks solve? :: Reusing stateful logic, avoiding classes and this, and splitting related code instead of lifecycle methods.
Hooks versus lifecycle methods? :: Hooks group related logic together, are simpler to reuse and avoid binding and class boilerplate.
What is Context API? :: A built-in way to share values through the tree without passing props at every level.
Component lifecycle phases? :: Mounting, updating and unmounting.
Lifecycle methods? :: constructor, render, componentDidMount, componentDidUpdate and componentWillUnmount.
Constructors in class components? :: Used to set initial state and bind methods, calling super(props) first.
Role of super? :: Calls the parent constructor so this.props and this work.
Role of render? :: Returns the JSX to display. It must be pure.
How is state kept in a class? :: In this.state, changed with this.setState.
Role of componentDidMount? :: Runs once after the first render, used to fetch data or start subscriptions.
Role of componentDidUpdate? :: Runs after each update, used to react to prop or state changes.
Role of componentWillUnmount? :: Runs before removal to clean up timers and subscriptions.
How to initialise state in a class? :: In the constructor or a class field: state = { count: 0 }.
Which phase re-renders? :: The updating phase, triggered by new props, state changes or forceUpdate.
No constructor defined? :: React uses a default one, which is fine if you don't need to set state or bind there.
Why class components still? :: Legacy code and error boundaries, which still need classes.
Five main lifecycle methods? :: constructor, render, componentDidMount, componentDidUpdate and componentWillUnmount.
What are controlled components? :: Form inputs whose value is held in React state and updated through onChange.
Controlled versus uncontrolled? :: Controlled inputs are driven by state. Uncontrolled ones keep their value in the DOM and are read with a ref.
Controlled component characteristics? :: Value comes from state, every change updates state, and React is the single source of truth.
Advantages of controlled forms? :: Instant validation, conditional UI, input formatting and predictable data.
How to handle forms? :: Keep field values in state, update on change and submit with onSubmit and preventDefault.
Multiple inputs in a form? :: One state object and a single handler that uses the input's name.
Validation in controlled forms? :: Validate on change or submit and store errors in state, or use a library like React Hook Form.
When are uncontrolled components useful? :: Simple forms, file inputs and integrating non-React code.
