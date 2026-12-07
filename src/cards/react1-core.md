# React core concepts
track: react
order: 10
source: React Top 200 Interview Questions (reworded)

What is React and its role? :: A JavaScript library from Meta for building user interfaces from reusable components.
~~ duplicate, kept as: What are the key features of React? (book-react-01-react-basics.md)
What is the DOM, and HTML versus DOM? :: The DOM is the browser's live object tree of the page. HTML is the text source it is built from.
Virtual DOM versus real DOM? :: The virtual DOM is a light in-memory copy. React compares it to the previous copy and updates only the real DOM parts that changed.
  > Simple: React keeps a light copy of the page in memory, compares old and new copies, and updates only the parts that changed in the real page.
  > Example: Editing a draft on paper first and then changing only the lines that differ in the final document.
  > Remember: Compare small, update only the difference.
What are React components? :: Reusable functions or classes that take props and return UI, with their own state.
~~ duplicate, kept as: What is a single page application (SPA)? (book-react-01-react-basics.md)
~~ duplicate, kept as: What are the advantages of React? (book-react-01-react-basics.md)
Disadvantages of React? :: Only the view layer, fast-changing ecosystem, JSX learning curve and extra setup for routing and state.
~~ duplicate, kept as: What is the role of JSX? (book-react-03-jsx.md)
Declarative versus imperative? :: Declarative says what the UI should look like. Imperative lists the steps to change it.
  > Simple: Declarative says what you want. Imperative says how to do it step by step.
  > Example: Ordering 'a pizza please' versus giving the chef every cooking step.
  > Remember: React describes the UI, it does not move the pieces by hand.
~~ duplicate, kept as: What is an arrow function expression in JSX? (book-react-03-jsx.md)
~~ duplicate, kept as: How do you set up a first React project? (book-react-02-project-setup-and-files.md)
~~ duplicate, kept as: What are the main files in a React project? (book-react-02-project-setup-and-files.md)
How does a React app load in the browser? :: index.html has a root div. The entry file renders the App component into it using ReactDOM.
~~ duplicate, kept as: React and Angular: what is the difference? (book-react-01-react-basics.md)
Other JS frameworks? :: Angular, Vue, Svelte, Solid and Ember.
Framework or library? :: React is a library. A framework dictates structure and includes more of the stack.
How does React give reuse and composition? :: Build small components and combine them, passing data through props and children.
~~ duplicate, kept as: What are state, stateless, stateful and state management? (book-react-04-components-and-props.md)
~~ duplicate, kept as: What are props? (book-react-04-components-and-props.md)
~~ duplicate, kept as: What is npm and the node_modules folder? (book-react-02-project-setup-and-files.md)
~~ duplicate, kept as: What is the role of the public folder? (book-react-02-project-setup-and-files.md)
~~ duplicate, kept as: What is the role of the src folder? (book-react-02-project-setup-and-files.md)
~~ duplicate, kept as: What is the role of index.html? (book-react-02-project-setup-and-files.md)
Role of index.js and ReactDOM? :: index.js starts the app. ReactDOM renders the component tree into the page.
Role of App.js? :: The root component that composes the rest of the UI.
Role of function and return in App? :: The function defines the component and return gives the JSX to display.
Can a component function omit return? :: It must return something (JSX or null), otherwise it renders nothing and is a mistake.
Role of export default? :: Makes the component the file's main export so other files can import it by any name.
Must the file name equal the component name? :: No, but it is a strong convention.
~~ duplicate, kept as: What are the advantages of JSX? (book-react-03-jsx.md)
~~ duplicate, kept as: What is Babel? (book-react-03-jsx.md)
Role of Fragment? :: Groups sibling elements without adding an extra DOM node.
~~ duplicate, kept as: What is the spread operator in JSX? (book-react-03-jsx.md)
Types of conditional rendering? :: if statements, the ternary operator, && short circuit and early returns.
How to render lists? :: Use map() to turn an array into elements, each with a unique key.
Can browsers read JSX? :: No. It must be compiled to JavaScript first.
Transpiler versus compiler? :: A transpiler converts code between languages at a similar level (JSX to JS). A compiler goes to a lower level.
~~ duplicate, kept as: Can you use JSX without React? (book-react-03-jsx.md)
~~ duplicate, kept as: What are the types of components? (book-react-04-components-and-props.md)
~~ duplicate, kept as: How do you pass data between functional components? (book-react-04-components-and-props.md)
~~ duplicate, kept as: What is prop drilling? (book-react-04-components-and-props.md)
Why avoid it and how? :: It makes code brittle. Use context, composition, state libraries or custom hooks.
~~ duplicate, kept as: What are class components? (book-react-04-components-and-props.md)
Passing data between class components? :: Via this.props and callbacks, like functional ones.
Role of this in class components? :: Refers to the component instance to reach props, state and methods.
~~ duplicate, kept as: Functional and class components: five differences (book-react-04-components-and-props.md)
What is routing? :: Showing different components for different URLs without reloading, usually with React Router.
How to set up routing? :: Install react-router-dom, wrap the app in BrowserRouter and define Routes and Route elements.
Role of Routes and Route? :: Routes picks the matching Route, and each Route maps a path to an element.
~~ duplicate, kept as: What are route parameters? (book-react-05-routing.md)
Role of Switch? :: Older React Router component that rendered the first match. Routes replaced it.
Role of the exact prop? :: Matched a path exactly in older versions. v6 matches exactly by default.
