# Book · JSX
track: react
order: 42
tags: book
source: Shan's React Book (Books section)

What is the role of JSX? :: It describes the UI next to its logic, allows JavaScript expressions in { }, and is compiled to element objects.
  > Simple: <h1 className="t">Hi {name}</h1> becomes roughly jsx('h1', { className: 't', children: ['Hi ', name] }). Reading the first is far easier.
  > 🎤 **Say it in the interview:** JSX is a syntax extension that lets me describe UI markup inside JavaScript, with expressions in braces. It is compiled into function calls that create React elements.
  > ❓ **Likely follow-up:** Is JSX mandatory? No, createElement does the same.
What are the advantages of JSX? :: Readable, expressions inside markup, errors caught at build time, automatic escaping against script injection, and good editor support. <div className="box" style={{ color: 'red' }}> // every tag closed </div>
  > _**// rules**: // className, style object_
  > `<label htmlFor="n">Name</label>`
  > `<input id="n" />`
  > Simple: Notice the differences from HTML that trip people: className not class, htmlFor not for, camelCase events such as onClick, and style takes an object. Escaping protects users: text from a database containing a script tag is shown as text.
  > 🎤 **Say it in the interview:** JSX keeps markup and logic together, is readable, supports JavaScript expressions, gives build time errors and escapes values by default.
  > ❓ **Likely follow-up:** Why double braces in style? One pair enters JavaScript, the other is the object.
What is Babel? :: A tool that converts new JavaScript and JSX into code browsers understand.
  > Simple: New language features and JSX are ahead of what some browsers understand. Babel translates them. Many tools now use faster alternatives (SWC, esbuild) for the same job.
  > 🎤 **Say it in the interview:** Babel is a JavaScript compiler that transforms JSX and newer syntax into compatible JavaScript.
  > ❓ **Likely follow-up:** Is Babel still required? Not necessarily; Vite uses other tools, though plugins such as the React Compiler use Babel.
What is a transpiler? How is it different from a compiler? :: A compiler turns source into a lower level language (C# to IL). A transpiler turns source into another language at a similar level (JSX or TypeScript to JavaScript).
  > Simple: The words overlap. The useful distinction is the level of the output: transpiled TypeScript is still readable JavaScript.
  > 🎤 **Say it in the interview:** A transpiler converts source code to another language at a similar level, while a compiler usually produces a lower level representation. A transpiler is a kind of compiler.
  > ❓ **Likely follow-up:** Give two examples. Babel and the TypeScript compiler.
Can a browser read JSX? :: No. It must be transpiled first.
  > Simple: Opening a .jsx file directly gives a syntax error at the first <. The build step is what makes it work.
  > 🎤 **Say it in the interview:** No, browsers only understand JavaScript, so JSX must be transformed during the build.
  > ❓ **Likely follow-up:** Where does this happen in Vite? The development server transforms files as they are requested.
Can you use JSX without React? :: Yes, other libraries (Preact, Solid) use it with their own transform. React can also be used without JSX via createElement.
  > Simple: JSX is only a syntax. The build setting decides which function the tags turn into.
  > 🎤 **Say it in the interview:** Yes. JSX is independent of React and can be configured to call another library's functions.
  > ❓ **Likely follow-up:** Do you still need to import React in files? Not with the modern JSX transform.
What is a Fragment? :: It groups elements without adding an extra DOM node. return (<> <td>Name</td> <td>Age</td>
  > _**</>);**: // use <Fragment key={id}> inside lists_
  > Simple: A component must return one root. Adding a div just to satisfy that can break a table or a flex layout. A fragment groups without leaving a trace in the page.
  > 🎤 **Say it in the interview:** A fragment groups multiple elements without adding a DOM node, written as empty tags or Fragment when a key is needed.
  > ❓ **Likely follow-up:** Which form accepts a key? Only the explicit Fragment.
What is the spread operator in JSX? :: ... passes all properties of an object as props: <Input {...fieldProps} />.
  > Simple: It saves writing each prop. Order matters: <Input {...props} type="text" /> forces the type, while <Input type="text" {...props} /> lets props override it.
  > 🎤 **Say it in the interview:** Spread passes all the properties of an object as props. I use it deliberately, because passing everything can leak unwanted attributes.
  > ❓ **Likely follow-up:** What is rest in props? Collecting the remaining props: ({ label, ...rest }).
What are the ways of conditional rendering? :: const view = { a: <A />, b: <B /> }[tab]; // lookup
  > _**if (loading) return <Spinner />;**: // early return_
  > **{isAdmin ? <Admin /> : <User />}**: // ternary
  > **{items.length > 0 && <List />}**: // AND (avoid 0 && ...)
  > Simple: Watch the classic bug: {items.length && <List />} prints 0 when the list is empty, because 0 is a value React displays. Write items.length > 0 &&.
  > 🎤 **Say it in the interview:** I use if statements or early returns for large branches, the ternary for either or, logical AND for optional parts and lookup objects for many cases.
  > ❓ **Likely follow-up:** What does React render for false or null? Nothing.
How do you show a list? What is map()? :: map turns each item into an element. Give each a stable, unique key. Keys let React match items between renders; the array index is a poor key when the list can be reordered.
  > `<ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>`
  > Simple: map creates a new array with one element per item, which JSX displays. The key is the item's identity card: it lets React know which row is which after sorting or deleting.
  > 🎤 **Say it in the interview:** I use map to turn data into elements and give each a stable unique key so React can update the list correctly.
  > ❓ **Likely follow-up:** Why not the index as key? When items move, state and DOM get matched to the wrong item.
What is an arrow function expression in JSX? :: Often used to pass arguments to a handler: <button onClick={() => remove(id)}>. Writing onClick={remove(id)} would call it during render.
  > Simple: onClick={remove} hands React the function. onClick={remove(id)} runs it immediately while drawing, often causing a loop. The arrow () => remove(id) creates a function that calls it later, with the argument.
  > 🎤 **Say it in the interview:** Inline arrow functions let me pass arguments to handlers; the function runs on the event, not during render.
  > ❓ **Likely follow-up:** Is creating it each render a problem? Usually not; optimise only if a memoised child needs a stable function. CHAPTER 4
