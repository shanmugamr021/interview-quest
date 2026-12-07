# Book · Project setup and files
track: react
order: 41
tags: book
source: Shan's React Book (Books section)

How do you set up a first React project? :: For routing and server rendering out of the box: npx create-next-app@latest.
  > `npm create vite@latest my-app -- --template react`
  > `cd my-app && npm install && npm run dev`
  > Simple: The first command downloads a starter, the second installs its dependencies and starts a local server. You need Node.js installed. If an interviewer mentions Create React App, say it was deprecated in 2025.
  > 🎤 **Say it in the interview:** For a client side app I use Vite's React template; for server rendering and routing I use a framework such as Next.js. Create React App is deprecated.
  > ❓ **Likely follow-up:** What does npm run build produce? Optimised static files, in the dist folder for Vite.
What are the main files in a React project? :: Compare them side by side:
  > `my-app`
  > _**index.html**: package.json · public/ · src/main.jsx_
  > `src/App.jsx   node_modules/`
  > Simple: Follow the order of execution: index.html is the page, main.jsx starts React, App.jsx is the first component, and package.json lists dependencies and scripts.
  > 🎤 **Say it in the interview:** The main pieces are index.html with the root element, the entry file that renders App, the App component, package.json and the src and public folders.
  > ❓ **Likely follow-up:** Where do you put new components? In src, grouped by feature as the app grows.
How does a React app load and show components? :: The browser loads index.html, which loads the script main.jsx. That creates a root on <div id="root"> and renders <App />.
  > `import { createRoot } from 'react-dom/client';`
  > `createRoot(document.getElementById('root')).render(<App />);`
  > Simple: The HTML contains an empty div. The browser downloads the script. createRoot claims that div as React's area. render draws App, which draws its children, and so on down the tree.
  > 🎤 **Say it in the interview:** The browser loads index.html and the script; the entry file creates a root on a DOM element and renders the App component, which renders the rest of the tree.
  > ❓ **Likely follow-up:** Can a page have more than one root? Yes, useful when adding React to parts of an existing page.
What is npm and the node_modules folder? :: npm installs packages listed in package.json into node_modules. Do not commit that folder; npm install recreates it.
  > Simple: package.json is the list, node_modules is the downloaded result, and the lock file records exact versions so everyone gets the same ones.
  > 🎤 **Say it in the interview:** npm manages dependencies. node_modules holds the installed packages and is recreated from package.json and the lock file, so it is not committed.
  > ❓ **Likely follow-up:** dependencies and devDependencies? The first are needed by the app; the second only for building and testing.
What is the role of the public folder? :: Files copied to the output as they are (favicon, robots.txt). They are referenced by URL and not processed by the build.
  > Simple: Use it for files that must keep their exact name and address, such as robots.txt. An image you import from src gets a hashed name, which helps browser caching.
  > 🎤 **Say it in the interview:** The public folder holds static files copied unchanged to the build output and referenced by URL.
  > ❓ **Likely follow-up:** Where should component images go? In src and imported, so the build tool optimises and versions them.
What is the role of the src folder? :: Your source code and imported assets; the build tool processes and bundles it.
  > Simple: Everything here goes through the build: JSX is transformed, unused code removed and files bundled.
  > 🎤 **Say it in the interview:** src contains the application source code and assets that the build tool processes.
  > ❓ **Likely follow-up:** How would you organise it for a large app? By feature, with a shared folder for common parts.
What is the role of index.html? :: The single HTML page, containing the element where React draws (<div id="root">).
  > Simple: It is the only real page. Title, icons and the root element live here. Everything visible inside the root is drawn by JavaScript.
  > 🎤 **Say it in the interview:** index.html is the single page of the app; it holds the root element where React renders and loads the entry script.
  > ❓ **Likely follow-up:** Why can this affect SEO? A crawler may see an almost empty page before JavaScript runs.
What are index.js (main.jsx) and ReactDOM? :: The entry file. react-dom connects React to the browser DOM; createRoot(...).render(...) starts the app.
  > Simple: React itself describes components; react-dom knows how to put them into a browser page. Keeping them separate is why React Native can use the same React with a different renderer.
  > 🎤 **Say it in the interview:** The entry file is where the app starts. ReactDOM's createRoot attaches React to a DOM element and renders the root component.
  > ❓ **Likely follow-up:** What replaced ReactDOM.render? createRoot, from React 18.
What is App.js? :: The root component that holds the layout, routes and providers.
  > Simple: It is usually the frame: providers for theme or login at the outside, then layout and routes. Keep real features in their own components.
  > 🎤 **Say it in the interview:** App is the root component that typically sets up global providers, layout and routing.
  > ❓ **Likely follow-up:** Is the name mandatory? No, it is a convention.
What are the function and return inside App? :: The function is the component; what it returns is what appears on screen.
  > Simple: The function runs each time React renders. Whatever it returns is the picture for that moment. Code before return prepares values.
  > 🎤 **Say it in the interview:** The function defines the component and the return statement gives the JSX to display.
  > ❓ **Likely follow-up:** Can it return several elements? One expression; wrap siblings in a fragment.
Can a component function have no return? :: A function with no return renders nothing (it returns undefined). To render nothing on purpose, return null.
  > Simple: A component with only side effects, such as one that sets the page title, can return null.
  > 🎤 **Say it in the interview:** A component can render nothing by returning null; modern React also accepts undefined.
  > ❓ **Likely follow-up:** Do effects still run if it returns null? Yes, the component is still mounted.
What is export default? :: It makes the component the main export of the file, imported with any name: import App from './App'. Named exports need braces.
  > Simple: A file may have one default export and many named ones. Named exports force consistent names, which many teams prefer.
  > 🎤 **Say it in the interview:** export default marks the main value of a module so it can be imported without braces under any name.
  > ❓ **Likely follow-up:** Which is needed for lazy loading? React.lazy expects a module with a default export.
Must the file name match the component name? :: No, but matching is a good habit. The component name must start with a capital letter.
  > Simple: Matching names help you find files quickly. The capital letter rule is about the component, and it is required.
  > 🎤 **Say it in the interview:** It is not required, but it is the convention. Component names must be capitalised.
  > ❓ **Likely follow-up:** What happens with a lowercase component? React treats it as an unknown HTML tag. CHAPTER 3
