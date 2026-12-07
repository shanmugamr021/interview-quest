# Book · Class lifecycle
track: react
order: 48
tags: book
source: Shan's React Book (Books section)

What are the lifecycle phases? :: Mounting (created and added), updating (props or state change; this is when it re-renders), unmounting (removed). Error handling is a fourth case.
  > Simple: Example: a chat window mounts when opened, updates when a message arrives, unmounts when closed.
  > 🎤 **Say it in the interview:** The phases are mounting, updating and unmounting, with additional error handling methods.
  > ❓ **Likely follow-up:** What triggers an update? New props, state changes or forceUpdate.
What is the constructor for? What happens without one? :: It sets up state and bindings. Without it React uses the default constructor; class fields can set state.
  > 🧩 **Example:**
  > `class A extends React.Component { state = { n: 0 }; } // no constructor needed`
  > 🎤 **Say it in the interview:** It initialises state and binds methods; if omitted, React still creates the component and class fields can set the state.
  > ❓ **Likely follow-up:** Should you call setState there? No, assign this.state directly.
What is super() in the constructor? :: It calls the parent class constructor. super(props) makes this.props available there; this cannot be used before it.
  > Simple: The parent class must set up the object before the child can use it, just as in any JavaScript inheritance.
  > 🎤 **Say it in the interview:** super calls the React.Component constructor; passing props makes this.props available in the constructor.
  > ❓ **Likely follow-up:** What if you omit super? An error occurs when using this.
What is render()? :: The only required method. It describes the UI from props and state and must be pure.
  > Simple: It may be called often, so it must not call APIs or setState, which would loop.
  > 🎤 **Say it in the interview:** render returns the UI for the current props and state and must be a pure function.
  > ❓ **Likely follow-up:** What may it return? Elements, arrays, strings, numbers or null.
How is state initialised and maintained in a class? :: Compare them side by side:
  > `constructor(props) { super(props); this.state = { count: 0 }; }`
  > `this.setState(prev => ({ count: prev.count + 1 })); // merges into state`
  > Simple: setState merges: updating count keeps other fields. With hooks, setting an object replaces it. That difference is a common question.
  > 🎤 **Say it in the interview:** State is initialised in the constructor or a class field and updated with setState, which merges changes and schedules rendering.
  > ❓ **Likely follow-up:** Is setState synchronous? Treat it as asynchronous and batched; use the function form or the callback.
What is componentDidMount? :: Runs once after the first render is on screen: fetch data, add listeners.
  > Simple: The elements now exist, so it is safe to measure them or attach a library.
  > 🎤 **Say it in the interview:** It runs once after the component is inserted into the DOM and is used for data fetching and subscriptions.
  > ❓ **Likely follow-up:** Hook equivalent? useEffect with an empty array.
What is componentDidUpdate? :: Runs after updates. Compare before acting, or you will loop.
  > `componentDidUpdate(prevProps) { if (prevProps.id !== this.props.id) this.load(); }`
  > Simple: Without the comparison, calling setState here updates again, which calls it again, forever.
  > 🎤 **Say it in the interview:** It runs after an update, receiving previous props and state, and I guard any side effect with a comparison.
  > ❓ **Likely follow-up:** Does it run on the first render? No.
What is componentWillUnmount? :: Runs before removal: clear timers, cancel requests, remove listeners.
  > Simple: Anything started in DidMount should be stopped here.
  > 🎤 **Say it in the interview:** It runs just before removal and is used to clean up timers, listeners, subscriptions and requests.
  > ❓ **Likely follow-up:** What happens if you forget? Memory leaks and code running for a component that is gone.
How do lifecycle methods map to hooks? :: componentWillUnmount cleanup returned by useEffect This is a rough map: think of effects as synchronisation.
  > _**Class**: Hook_
  > **componentDidMount**: useEffect(fn, [])
  > **componentDidUpdate**: useEffect(fn, [dep])
  > Simple: The map helps you read old code, but design effects around what is synchronised, such as "the chat room for roomId".
  > 🎤 **Say it in the interview:** Mount maps to an effect with an empty array, update to an effect with dependencies and unmount to the effect's cleanup.
  > ❓ **Likely follow-up:** Does cleanup run only on unmount? No, also before each re-run. CHAPTER 10
