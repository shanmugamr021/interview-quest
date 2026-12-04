# React core concepts
track: react
order: 10
source: React Top 200 Interview Questions (reworded)

What is React and its role? :: A JavaScript library from Meta for building user interfaces from reusable components.
Key features of React? :: Components, virtual DOM, JSX, one-way data flow, hooks and a large ecosystem.
What is the DOM, and HTML versus DOM? :: The DOM is the browser's live object tree of the page. HTML is the text source it is built from.
Virtual DOM versus real DOM? :: The virtual DOM is a light in-memory copy. React compares it to the previous copy and updates only the real DOM parts that changed.
  > Simple: React keeps a light copy of the page in memory, compares old and new copies, and updates only the parts that changed in the real page.
  > Example: Editing a draft on paper first and then changing only the lines that differ in the final document.
  > Remember: Compare small, update only the difference.
What are React components? :: Reusable functions or classes that take props and return UI, with their own state.
What is a single page application? :: An app that loads one page and updates content with JavaScript without full reloads.
Advantages of React? :: Reusable components, fast updates, a big community, SEO-capable with SSR and easy to learn.
Disadvantages of React? :: Only the view layer, fast-changing ecosystem, JSX learning curve and extra setup for routing and state.
Role of JSX? :: Lets you write markup-like syntax inside JavaScript, which compiles to React.createElement calls.
Declarative versus imperative? :: Declarative says what the UI should look like. Imperative lists the steps to change it.
  > Simple: Declarative says what you want. Imperative says how to do it step by step.
  > Example: Ordering 'a pizza please' versus giving the chef every cooking step.
  > Remember: React describes the UI, it does not move the pieces by hand.
What is an arrow function in JSX? :: A short function often used for event handlers, such as onClick={() => save()}.
How to set up a React project? :: With Vite (npm create vite) or a framework like Next.js. Create React App is deprecated.
Main files in a React project? :: index.html, main/index.js entry, App.js, package.json and the src folder.
How does a React app load in the browser? :: index.html has a root div. The entry file renders the App component into it using ReactDOM.
React versus Angular? :: React is a library focused on UI with flexible choices. Angular is a full framework with built-in routing, forms and DI.
Other JS frameworks? :: Angular, Vue, Svelte, Solid and Ember.
Framework or library? :: React is a library. A framework dictates structure and includes more of the stack.
How does React give reuse and composition? :: Build small components and combine them, passing data through props and children.
State, stateless, stateful and state management? :: State is data that changes over time. Stateless components just render props. Stateful ones hold state. State management is how shared state is organised.
What are props? :: Read-only inputs passed from a parent to a component.
What is npm and node_modules? :: npm installs packages. node_modules is the folder where they are stored.
Role of the public folder? :: Holds static files like index.html and images served as they are.
Role of the src folder? :: Holds the app's source code that gets bundled.
Role of index.html? :: The single HTML page with the root element React mounts into.
Role of index.js and ReactDOM? :: index.js starts the app. ReactDOM renders the component tree into the page.
Role of App.js? :: The root component that composes the rest of the UI.
Role of function and return in App? :: The function defines the component and return gives the JSX to display.
Can a component function omit return? :: It must return something (JSX or null), otherwise it renders nothing and is a mistake.
Role of export default? :: Makes the component the file's main export so other files can import it by any name.
Must the file name equal the component name? :: No, but it is a strong convention.
Advantages of JSX? :: Readable markup, logic and UI together, compile-time errors, escaping against XSS and composable components.
What is Babel? :: A compiler that turns modern JavaScript and JSX into code browsers understand.
Role of Fragment? :: Groups sibling elements without adding an extra DOM node.
Spread operator in JSX? :: {...props} passes all properties of an object as props.
Types of conditional rendering? :: if statements, the ternary operator, && short circuit and early returns.
How to render lists? :: Use map() to turn an array into elements, each with a unique key.
Can browsers read JSX? :: No. It must be compiled to JavaScript first.
Transpiler versus compiler? :: A transpiler converts code between languages at a similar level (JSX to JS). A compiler goes to a lower level.
Can JSX be used without React? :: Yes, with another library that provides a JSX factory, such as Preact or Solid.
Types of components? :: Functional and class components. Functional ones are plain functions using hooks.
How to pass data between functional components? :: Parent to child via props, child to parent via callback props, and shared data via context or state libraries.
What is prop drilling? :: Passing props through many layers just to reach a deep child.
Why avoid it and how? :: It makes code brittle. Use context, composition, state libraries or custom hooks.
What are class components? :: ES6 classes extending React.Component with state and lifecycle methods.
Passing data between class components? :: Via this.props and callbacks, like functional ones.
Role of this in class components? :: Refers to the component instance to reach props, state and methods.
Class versus functional components? :: Functional ones are simpler, use hooks and have less boilerplate. Classes use this, lifecycle methods and setState.
What is routing? :: Showing different components for different URLs without reloading, usually with React Router.
How to set up routing? :: Install react-router-dom, wrap the app in BrowserRouter and define Routes and Route elements.
Role of Routes and Route? :: Routes picks the matching Route, and each Route maps a path to an element.
What are route parameters? :: Variable URL parts like /users/:id read with useParams.
Role of Switch? :: Older React Router component that rendered the first match. Routes replaced it.
Role of the exact prop? :: Matched a path exactly in older versions. v6 matches exactly by default.
