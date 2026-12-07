# Book · React basics
track: react
order: 40
tags: book
source: Shan's React Book (Books section)

What is React and its role in software development? :: A library for the view layer: you describe what the screen should look like for the current data, and React keeps the DOM in step. It is used for single page apps, sites with frameworks such as Next.js, and mobile apps with React Native.
  > Simple: "Library for the view layer" means React draws and updates the screen; it does not decide how you call servers or organise routes. Think of an e-commerce page: the product list, the cart badge and the filter panel are components, and adding to the cart updates the badge without reloading anything.
  > 🎤 **Say it in the interview:** React is a JavaScript library for building user interfaces from reusable components. I describe the UI for the current state, and React efficiently updates the DOM when state changes. It is used for web apps, and with React Native for mobile.
  > ❓ **Likely follow-up:** Who maintains it? It started at Meta and is now under the React Foundation.
What are the key features of React? :: • Components: reusable building blocks. • JSX: markup inside JavaScript. • Virtual DOM and reconciliation. • One way data flow (parent to child). • Hooks for state and side effects.
  > Simple: Connect the features: components are written in JSX; each render produces a virtual description; React compares and updates; one way data flow means you can always find where a value came from, namely the parent above; hooks let a function remember things.
  > 🎤 **Say it in the interview:** The key features are component based design, JSX, efficient updates through the virtual DOM, one way data flow and hooks for state and effects.
  > ❓ **Likely follow-up:** What does one way data flow mean? Data moves from parent to child through props; a child asks for changes by calling a function the parent gave it.
What is the DOM? How is it different from HTML? :: HTML is the text you write. The DOM is the tree of objects the browser builds from it, which JavaScript can change. HTML is the recipe on paper; the DOM is the dish on the table, which you can still change. If JavaScript adds a list item, the DOM changes but the HTML file on the server does not.
  > `document`
  > `head  body  body`
  > _**Understand it**: > h1 · > ul_
  > **Shan's React Book**: > li
  > `13`
  > 🎤 **Say it in the interview:** HTML is the markup text, while the DOM is the in memory tree the browser creates from it. JavaScript reads and changes the page through the DOM.
  > ❓ **Likely follow-up:** Why are DOM updates considered costly? The browser may need to recalculate styles and layout and repaint.
What is the virtual DOM? :: A lightweight JavaScript description of the UI. On a change React builds a new one, compares it with the previous one (diffing) and applies only the differences to the real DOM.
  > _**new virtual tree**: compare with · list of · update real_
  > `old tree   changes      DOM once`
  > **Real DOM**: Virtual DOM
  > **browser objects**: plain JavaScript objects
  > **changes cause layout and paint**: cheap to create and compare
  > **updated directly**: used to compute the update
  > Simple: Suppose a list of 1,000 rows and one price changes. Rebuilding all rows is wasteful. React builds a cheap JavaScript picture of the new UI, compares it with the previous picture and changes only that one text node. It is not "faster than the DOM" by magic. Perfect hand written updates could be faster; the virtual DOM gives good speed while you write simple code.
  > 🎤 **Say it in the interview:** The virtual DOM is a lightweight representation of the UI. On a change React creates a new one, compares it with the old one and applies only the necessary changes to the real DOM.
  > ❓ **Likely follow-up:** What is this comparison process called? Reconciliation.
What are React components and their main parts? :: Functions that receive props, may keep state, and return JSX. }
  > _**function Welcome({ name }) {**: // props_
  > `const [likes, setLikes] = useState(0); // state`
  > `const like = () => setLikes(l => l + 1);// event handler`
  > `return <button onClick={like}>{name}: {likes}</button>; // JSX`
  > Simple: Read the example from the top. The function name starts with a capital letter, so React treats it as a component. name arrives from the parent. likes is remembered by React. The click handler changes it. The returned JSX shows both.
  > 🎤 **Say it in the interview:** A component is a function that takes props, can hold state with hooks, handles events and returns JSX describing the UI. Components are composed into a tree.
  > ❓ **Likely follow-up:** Why must the name be capitalised? Lowercase tags are treated as HTML elements.
What is a single page application (SPA)? :: One HTML page is loaded and JavaScript swaps the content as the user navigates. needs care for search engines search friendly by default
  > _**SPA**: Multi page app_
  > **no full reload**: each page loaded from server
  > **fast after first load**: faster first page
  > Simple: Compare reading a book where every page turn means buying a new book (multi page) with simply turning the page (SPA). The first load is heavier because the application code is downloaded, but moving around afterwards is quick.
  > 🎤 **Say it in the interview:** A single page application loads one HTML page and updates the content with JavaScript while navigating, giving a smooth experience, at the cost of a larger first load and extra work for search engines.
  > ❓ **Likely follow-up:** How can the first load be improved? Code splitting and server side rendering.
What are the advantages of React? :: Reusable components, efficient updates, a very large ecosystem, easy testing, and the same ideas work for web and mobile.
  > Simple: Give each advantage a consequence: reusable components mean one place to fix a bug; a large ecosystem means ready solutions and easier hiring; React Native means skills carry over to mobile.
  > 🎤 **Say it in the interview:** React offers reusable components, efficient rendering, a huge ecosystem and community, good testability and the option to build mobile apps with the same concepts.
  > ❓ **Likely follow-up:** Which advantage matters most to a team? Usually the component model, because it lets many people work on separate parts.
What are the disadvantages? :: Only the view layer (you choose routing, data and forms), fast moving ecosystem, JSX needs a build step, and a pure client side app has a slower first load and weaker SEO.
  > Simple: Using it for a form's text field adds ceremony with no gain.
  > 🎤 **Say it in the interview:** More concepts and code, unnecessary for small apps and easy to misuse for local state.
  > ❓ **Likely follow-up:** How does Toolkit help? It removes much boilerplate.
What is the difference between declarative and imperative code? :: Imperative: you give each step. Declarative: you state the result.
  > `// imperative`
  > `const p = document.createElement('p'); p.textContent = 'Hi'; root.appendChild(p);`
  > `// declarative`
  > `return <p>Hi</p>;`
  > Simple: A taxi comparison: imperative is giving every turn; declarative is saying the destination. In React you never write "find the badge and add one". You say "the badge shows cart.length".
  > 🎤 **Say it in the interview:** Imperative code describes how to change the UI step by step. Declarative code describes what the UI should be for a given state, and React works out the steps.
  > ❓ **Likely follow-up:** Why is declarative easier to maintain? The screen is a function of data, so there are fewer places where they can get out of step.
Is React a library or a framework? :: A library: it solves rendering and you choose the rest. A framework (Angular, Next.js) gives structure and calls your code.
  > Simple: The test is control: with a library, your code calls it and you decide the structure; a framework decides the structure and calls your code.
  > 🎤 **Say it in the interview:** React is a library focused on the user interface. Frameworks such as Next.js are built on top of it to provide routing and server features.
  > ❓ **Likely follow-up:** So why do people call it a framework? Because with its ecosystem it is used to build whole applications.
React and Angular: what is the difference? :: Compare them side by side:
  > _**Point**: React · Angular_
  > **Type**: library · framework
  > **Language**: JavaScript or TypeScript · TypeScript
  > **Templates**: JSX · HTML templates
  > **Data flow**: one way · one way plus two way binding
  > **Rendering**: virtual DOM · compiled templates, signals
  > Simple: Avoid declaring a winner. React gives freedom; Angular gives consistency. A small team that wants to choose tools may like React; a large organisation that wants one standard way may like Angular.
  > 🎤 **Say it in the interview:** React is a flexible UI library using JSX and one way data flow. Angular is a complete TypeScript framework with templates, dependency injection, routing and forms built in. The choice depends on team skills and project needs.
  > ❓ **Likely follow-up:** You know both: which would you pick? Explain with criteria such as existing skills, size, required structure and the ecosystem already in the company.
Name other JavaScript frameworks :: Angular, Vue, Svelte, Solid, Preact, Next.js, Nuxt.
  > Simple: Mention one fact about each you name: Vue is approachable with templates; Svelte compiles components away; Next.js and Nuxt add server features to React and Vue.
  > 🎤 **Say it in the interview:** Popular alternatives include Angular, Vue, Svelte and Solid, with Next.js and Nuxt as full stack frameworks.
  > ❓ **Likely follow-up:** Which have you used? Answer honestly and say what you learned from it.
How does React give reusability and composition? :: Components are reused with different props, and combined by placing one inside another (children). Custom hooks reuse logic.
  > `function Card({ title, children }) { return <section><h2>{title}</h2>{children}</section>; }`
  > `<Card title="Report"><Chart /></Card>`
  > Simple: Composition is like building with blocks. Card knows how a card looks but not what is inside; children is whatever you put between its tags. The same Card can hold a chart, a form or a list.
  > 🎤 **Say it in the interview:** Components are reused with different props, combined through children and element props, and logic is shared through custom hooks. React favours composition over inheritance.
  > ❓ **Likely follow-up:** Why not inheritance? Composition is more flexible and keeps components independent. CHAPTER 2
