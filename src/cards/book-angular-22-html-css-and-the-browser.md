# Book · HTML, CSS and the browser
track: angular
order: 61
tags: book
source: Shan's Angular Book (Books section)

What is semantic HTML and why does it matter? :: Using elements for their meaning: header, nav, main, article, button, label.
  > Simple: A div with a click handler looks like a button but a keyboard user cannot tab to it and a screen reader does not announce it. A real button gives focus, Enter and Space handling for free. Search engines also understand structure better.
  > 🎤 **Say it in the interview:** Semantic elements describe the meaning of content, which improves accessibility, SEO and maintenance.
  > ❓ **Likely follow-up:** When do you need ARIA? Only when no native element provides the behaviour.
What is the CSS box model? :: Every element is a box: content, padding, border, margin.
  > _**Margin**: space outside_
  > **Border**: the edge
  > **Padding**: space inside
  > **Content**: text or image
  > Simple: By default width sets only the content, so padding and border make the box bigger than you asked. box-sizing: border-box makes width include them, which is why most projects set it globally. Vertical margins between blocks can collapse into one.
  > 🎤 **Say it in the interview:** The box model is content, padding, border and margin; with border-box the declared width includes padding and border.
  > ❓ **Likely follow-up:** Padding or margin for a bigger click area? Padding, because it is inside the element.
Flexbox and Grid: when do you use each? :: Flexbox arranges in one direction. Grid arranges rows and columns together.
  > `.bar { display: flex; justify-content: space-between; align-items: center; }`
  > `.page { display: grid; grid-template-columns: 240px 1fr; gap: 16px; }`
  > `.mid { display: grid; place-items: center; }`
  > Simple: Flexbox suits a toolbar or a row of chips, where items decide their size and wrap. Grid suits a page layout or card gallery, where the layout decides the cells. A very common question is how to centre a div: either flex with justify-content and align-items, or grid with place-items.
  > 🎤 **Say it in the interview:** I use flexbox for one dimensional alignment and grid for two dimensional layout, often combined.
  > ❓ **Likely follow-up:** What does flex: 1 mean? The item grows to take an equal share of the free space.
What are the CSS position values and specificity? :: Specificity: inline, then ids, then classes and attributes, then elements.
  > _**position**: Behaviour_
  > **static**: normal flow
  > **relative**: offset from its own place
  > **absolute**: relative to nearest positioned parent
  > **fixed**: relative to the viewport
  > **sticky**: scrolls, then sticks
  > Simple: When two rules target the same element, the more specific one wins; if equal, the later one wins. !important overrides this and is hard to undo, so use it rarely. z-index works only on positioned or flex and grid items, and only within its stacking context, which explains many "my popup is hidden" bugs.
  > 🎤 **Say it in the interview:** Position controls how an element is placed, and specificity decides which rule applies, with ids stronger than classes and classes stronger than elements.
  > ❓ **Likely follow-up:** How do you avoid specificity fights? Use flat class selectors, scoped styles or cascade layers.
How do you make a page responsive? :: Fluid layouts, relative units, media or container queries and responsive images.
  > `.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }`
  > `@media (max-width: 600px) { nav { display: none; } }`
  > Simple: Add the viewport meta tag, design for small screens first and widen with min-width queries. rem follows the user's font size, % follows the parent, vw and vh follow the screen. Container queries let a component respond to the space it is given rather than the whole screen.
  > 🎤 **Say it in the interview:** I use a mobile first approach with flexible grids, relative units and breakpoints.
  > ❓ **Likely follow-up:** rem and em difference? rem is relative to the root font size; em to the current element.
localStorage, sessionStorage and cookies :: Compare them side by side:
  > _**Item**: Lifetime · Size · Sent to server_
  > **localStorage**: until removed · about 5 MB · no
  > `no`
  > **sessionStorage**: tab session · about 5 MB · yes
  > **cookie**: by expiry · about 4 KB
  > Simple: Anything JavaScript can read, an injected script can also steal. So session tokens are safer in a cookie marked HttpOnly (scripts cannot read it), Secure (HTTPS only) and SameSite (limits cross site sending). Use localStorage for preferences such as theme. For large structured data there is IndexedDB.
  > 🎤 **Say it in the interview:** Web storage is client side key value storage; cookies are small and sent with requests. Sensitive session data belongs in HttpOnly secure cookies.
  > ❓ **Likely follow-up:** What attack does SameSite help against? Cross site request forgery.
What is CORS? :: The browser blocks a page from reading responses from another origin (scheme, host, port) unless that server allows it.
  > `browser sends`
  > `OPTIONS preflight`
  > `server replies with`
  > `allowed origin`
  > `browser sends`
  > `real request`
  > Simple: localhost:3000 calling localhost:5000 is already cross origin because the port differs. The fix is on the server, which returns Access-Control-Allow-Origin for your site. In development a proxy can avoid it. CORS protects users in browsers; it is not authentication, since tools such as Postman ignore it.
  > 🎤 **Say it in the interview:** CORS is a browser security mechanism where the server declares which origins may read its responses, with a preflight for non simple requests.
  > ❓ **Likely follow-up:** Can you use * with credentials? No, the origin must be named explicitly.
What happens when you type a URL and press Enter? :: Compare them side by side:
  > `DNS lookup`
  > `TCP`
  > `and TLS`
  > `HTTP`
  > `request`
  > `server`
  > Simple: The name is turned into an IP address, a secure connection is opened, the request is sent and HTML comes back. The browser builds the DOM from HTML and the CSSOM from CSS, combines them, calculates positions (layout) and draws (paint). Normal scripts block parsing; defer waits until parsing finishes. This question is a chance to show depth, so mention caching and CDNs.
  > 🎤 **Say it in the interview:** DNS resolution, connection and TLS handshake, HTTP request and response, then parsing, style calculation, layout and paint.
  > ❓ **Likely follow-up:** async and defer difference? async runs as soon as downloaded; defer runs in order after parsing.
HTTP methods, status codes and caching :: Codes: 200 OK, 201 created, 204 no content, 304 not modified, 400 bad request, 401 not signed in, 403 not allowed, 404 missing, 409 conflict, 429 too many, 500 server error.
  > _**Method**: Use · Idempotent_
  > **GET**: read · yes
  > **POST**: create or act · no
  > **PUT**: replace · yes
  > **PATCH**: change part · not guaranteed
  > **DELETE**: remove · yes
  > Simple: Idempotent means repeating the request leaves the same result. Cache-Control says how long a response may be reused; an ETag lets the browser ask "has it changed?" and receive 304. Built files with a hash in the name can be cached for a very long time.
  > 🎤 **Say it in the interview:** I choose methods by intent, return meaningful status codes and use Cache-Control and ETags for caching.
  > ❓ **Likely follow-up:** 401 or 403? 401 means authenticate first; 403 means you are known but not permitted.
WebSocket, Server-Sent Events and polling :: Compare them side by side:
  > _**Option**: Direction · Good for_
  > **polling**: client asks repeatedly · simple, rare updates
  > **Server-Sent Events**: server to client · notifications, progress, AI text streams
  > **WebSocket**: both ways · chat, collaboration, games
  > Simple: Polling is asking "is it ready?" every few seconds. SSE is one long response through which the server keeps sending messages, with automatic reconnect. WebSocket is an open phone line. Plan for dropped connections: reconnect with growing delays and fetch what was missed.
  > 🎤 **Say it in the interview:** I pick SSE for one way server updates, WebSocket for two way real time and polling when simplicity matters.
  > ❓ **Likely follow-up:** Which library is common in .NET back ends? SignalR. CHAPTER 23
