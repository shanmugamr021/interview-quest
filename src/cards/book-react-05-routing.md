# Book · Routing
track: react
order: 44
tags: book
source: Shan's React Book (Books section)

What is routing and a router? :: Routing chooses what to show for a URL; the router keeps the UI and the address bar in step.
  > Simple: /products shows the list, /products/5 shows one product. Same page, different component.
  > 🎤 **Say it in the interview:** Routing maps URLs to views, and the router keeps the displayed components in step with the address without reloading.
  > ❓ **Likely follow-up:** Is routing built into React? No; React Router or a framework provides it.
How do you implement routing? :: Compare them side by side:
  > `import { BrowserRouter, Routes, Route, Link } from 'react-router';`
  > `<BrowserRouter>`
  > `<nav><Link to="/">Home</Link> <Link to="/users/7">User</Link></nav>`
  > `<Routes>`
  > `<Route path="/" element={<Home />} />`
  > `<Route path="/users/:id" element={<User />} />`
  > Simple: BrowserRouter watches the address; Link changes it without reloading; Routes picks the match; path="*" catches unknown addresses.
  > 🎤 **Say it in the interview:** I wrap the app in a router, declare routes with paths and elements, navigate with Link and add a catch all route.
  > ❓ **Likely follow-up:** Why Link instead of an anchor? An anchor reloads the whole page and loses state.
What are the roles of Routes and Route? :: Routes looks at the URL and picks the best matching Route; Route links a path to an element and can be nested (child shown in <Outlet />).
  > Simple: Nested routes share a layout:
  > 🧩 **Example:**
  > `<Route path="/admin" element={<AdminLayout />}>`
  > `<Route path="users" element={<Users />} /> {/* shown in <Outlet /> */}`
  > `</Route>`
  > 🎤 **Say it in the interview:** Routes selects the best matching Route for the current URL, and each Route connects a path to the element to render.
  > ❓ **Likely follow-up:** Does order matter now? Version 6 and later rank matches by specificity.
What are route parameters? :: Dynamic parts of a path. const [search] = useSearchParams(); // ?tab=info
  > _**const { id } = useParams();**: // /users/:id_
  > **const navigate = useNavigate();**: navigate('/home');
  > Simple: A path parameter identifies which thing; a search parameter adjusts how to view it. Parameters are always strings, so convert numbers.
  > 🎤 **Say it in the interview:** Route parameters are dynamic segments read with useParams; useNavigate moves programmatically and useSearchParams reads the query string.
  > ❓ **Likely follow-up:** What if the id changes while on the page? The component re-renders with the new value; effects should depend on it.
What was the Switch component? :: Version 5 used <Switch> to render only the first match. It was replaced by <Routes> in version 6.
  > Simple: You will see it in older projects. Moving to Routes also changed component={X} to element={<X />}.
  > 🎤 **Say it in the interview:** Switch rendered only the first matching route in version 5; Routes replaced it from version 6.
  > ❓ **Likely follow-up:** What replaced useHistory? useNavigate.
What was the exact prop? :: In version 5 it made a path match exactly. Since version 6 matching is exact by default.
  > Simple: Without it, / also matched /users because matching was by prefix. Newer versions need no flag.
  > 🎤 **Say it in the interview:** exact required the path to match completely in version 5; later versions match precisely by default.
  > ❓ **Likely follow-up:** How do you match everything under a path now? End it with a star, such as docs/*. CHAPTER 6
