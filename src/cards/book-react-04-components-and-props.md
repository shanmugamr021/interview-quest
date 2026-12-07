# Book · Components and props
track: react
order: 43
tags: book
source: Shan's React Book (Books section)

What are the types of components? :: Functional components (functions with hooks, the standard) and class components (older, still found in existing code).
  > Simple: Both describe UI. Functions are shorter and use hooks; classes are the older way and you will maintain them in existing code.
  > 🎤 **Say it in the interview:** There are functional components, which are the modern standard with hooks, and class components, which are older.
  > ❓ **Likely follow-up:** Which do you write today? Functional components.
What are props? :: Read only inputs given by the parent. A child must not change them.
  > Simple: amount comes from the parent; currency has a default.
  > 🧩 **Example:**
  > `function Price({ amount, currency = 'INR' }) { return <b>{currency} {amount}</b>; }`
  > `<Price amount={250} />`
  > 🎤 **Say it in the interview:** Props are read only inputs passed from a parent to a child to configure what it shows and how it behaves.
  > ❓ **Likely follow-up:** Can props be functions or components? Yes, any JavaScript value.
What are state, stateless, stateful and state management? :: Compare them side by side:
  > _**Term**: Meaning_
  > **state**: data a component remembers; changing it re-renders
  > **stateful**: component that holds state
  > **stateless**: only shows its props
  > **state management**: where state lives and how it is shared
  > Simple: Props are what you are told; state is what you remember. A like button remembers its count (stateful). An avatar that only shows a picture it receives is stateless.
  > 🎤 **Say it in the interview:** State is data a component owns that changes over time and triggers re-rendering. Stateless components only render props. State management is deciding where state lives and how it is shared.
  > ❓ **Likely follow-up:** Why not a normal variable? It is reset on each render and changing it does not re-render.
How do you pass data between functional components? :: Parent to child with props; child to parent with a callback; distant components with context or a store.
  > Simple: Picture the tree. Down: props. Up: a function. Sideways: the common parent holds it. Far away: context or a store.
  > 🎤 **Say it in the interview:** Parent to child through props, child to parent through callback props, siblings through a shared parent, and distant components through context or a state library.
  > ❓ **Likely follow-up:** Can a child modify a prop object? It should not; it breaks one way flow and React may not notice.
How do you pass data from child to parent? :: Compare them side by side:
  > `function Parent() {`
  > `const [city, setCity] = useState('');`
  > `return <Child onPick={setCity} />;`
  > `}`
  > `function Child({ onPick }) { return <button onClick={() => onPick('Trichy')}>Pick</button>; }`
  > Simple: The parent lends the child a phone: onPick. The child calls it with a value, and the parent receives it as the argument.
  > 🎤 **Say it in the interview:** The parent passes a callback function as a prop, and the child calls it with the data.
  > ❓ **Likely follow-up:** Why is that still one way flow? The parent still owns and updates the state.
What is prop drilling? :: Passing props through components that do not use them, only to reach a deeper one.
  > _**App has user**: Layout · Sidebar · Avatar_
  > `passes it  passes it  uses it`
  > Simple: Like passing a note through five classmates to reach the sixth. The middle ones do not care about it, but each must handle it.
  > 🎤 **Say it in the interview:** Prop drilling is passing props through intermediate components that do not need them, only to reach a deeply nested one.
  > ❓ **Likely follow-up:** Is it always bad? No. For one or two levels it is clear and explicit.
How can you avoid prop drilling and why? :: It makes components noisy and hard to change. Options: composition (pass elements as children), Context, a store (Redux Toolkit, Zustand), and server state libraries.
  > Simple: Composition is often the simplest fix: instead of passing user through Layout, pass the finished element: <Layout sidebar={<Avatar user={user} />} />.
  > 🎤 **Say it in the interview:** I first try composition, then context for widely needed values, or a store for complex shared state.
  > ❓ **Likely follow-up:** Downside of context? Every consumer re-renders when the value changes.
What are class components? :: Classes extending React.Component with a render() method, this.state and lifecycle methods.
  > `class Counter extends React.Component {`
  > `state = { n: 0 };`
  > `render() {`
  > `return <button onClick={() => this.setState({ n: this.state.n + 1 })}>{this.state.n}</button>;`
  > `}`
  > `}`
  > Simple: The state is one object on this. setState merges your change into it and schedules a render.
  > 🎤 **Say it in the interview:** Class components extend React.Component, implement render, keep state in this.state and use lifecycle methods.
  > ❓ **Likely follow-up:** Why not assign this.state directly? React would not know and would not re-render.
How do you pass data between class components? :: The same idea: <Child name={this.state.name} onSave={this.save} />, read with this.props.
  > Simple: Nothing changes conceptually; only the syntax is this.props.
  > 🎤 **Say it in the interview:** The parent passes props, and for the reverse direction passes a method that the child calls.
  > ❓ **Likely follow-up:** How do you keep this in that method? Define it as an arrow function class field.
What does this mean in a class component? :: The current component instance. Use arrow functions (or bind) so this stays correct inside handlers.
  > Simple: In JavaScript this depends on how a function is called. A method handed to a button is called without the object, so this is lost unless it is bound or written as an arrow function.
  > 🎤 **Say it in the interview:** this refers to the component instance, giving access to props, state and methods; handlers need binding or arrow syntax.
  > ❓ **Likely follow-up:** Do functional components use this? No.
Functional and class components: five differences :: Compare them side by side:
  > _**Point**: Functional · Class_
  > **Syntax**: function · class with render
  > **State**: useState, useReducer · this.state, setState
  > **Side effects**: useEffect · lifecycle methods
  > **this**: not used · required
  > **Reuse logic**: custom hooks · higher order components
  > Simple: Interviewers want you to go beyond syntax: hooks let you group code by purpose, while classes group it by lifecycle moment.
  > 🎤 **Say it in the interview:** They differ in syntax, state handling, side effects, use of this and how logic is reused. Functional components with hooks are simpler and recommended.
  > ❓ **Likely follow-up:** Can you use hooks in a class? No.
Why do class components still matter? :: Existing code uses them, and error boundaries still need a class (or a library such as react-error-boundary).
  > Simple: Many production applications are years old. Also, catching rendering errors still needs a class with getDerivedStateFromError.
  > 🎤 **Say it in the interview:** Existing code bases use them and error boundaries still require them, so I understand both while writing new code with functions.
  > ❓ **Likely follow-up:** Show an error boundary's key method. static getDerivedStateFromError returns the state that shows the fallback.
What is a higher order component? :: A function that takes a component and returns an enhanced one.
  > `const withAuth = Page => props => useUser() ? <Page {...props} /> : <Login />;`
  > Simple: It wraps a component to add a concern, such as requiring login, so each page does not repeat it. Today a custom hook often does this more simply.
  > 🎤 **Say it in the interview:** A higher order component is a function that takes a component and returns a new one with added behaviour.
  > ❓ **Likely follow-up:** What are its drawbacks? Wrapper nesting and unclear origin of props.
How can you style React components? :: Other ways: plain CSS files, CSS Modules, CSS in JS (styled-components), utility classes (Tailwind) and component libraries (MUI).
  > `<div style={{ color: 'blue', fontSize: 14 }} /> // inline: object, camelCase`
  > Simple: Choose by need: CSS Modules scope class names to a file; Tailwind composes utility classes; a component library gives ready design; inline style suits values calculated at run time.
  > 🎤 **Say it in the interview:** Options include plain CSS, CSS Modules, inline style objects, CSS in JS, utility frameworks and component libraries. I choose by team standard and scoping needs.
  > ❓ **Likely follow-up:** Limits of inline styles? No pseudo classes or media queries. CHAPTER 5
