# Book · Security and authentication
track: angular
order: 48
tags: book
source: Shan's Angular Book (Books section)

What are authentication and authorization? :: Authentication: who are you? Authorization: what are you allowed to do?
  > Simple: At an office gate, showing your ID card proves who you are (authentication). Whether your card opens the server room is authorization. HTTP reflects this: 401 means "I do not know who you are", 403 means "I know you, but you may not".
  > 🎤 **Say it in the interview:** Authentication verifies identity, and authorization decides what that identity is allowed to do. Authentication happens first.
  > ❓ **Likely follow-up:** Name a standard for each. OpenID Connect for authentication and OAuth 2.0 for delegated authorization.
What is JWT authentication? :: After login the server issues a signed JSON Web Token. The client sends it with each request and the server checks the signature and expiry, without storing a session.
  > Simple: In session based login the server remembers you in its memory or database. With a JWT, the server hands you a signed card containing your identity. On each request it only checks the signature, so any server in a farm can verify it. The drawback: a token cannot easily be cancelled before it expires, so keep access tokens short lived and use refresh tokens.
  > 🎤 **Say it in the interview:** JWT authentication is token based. After login the server returns a signed token, the client sends it in each request, and the server validates the signature and expiry without keeping session state.
  > ❓ **Likely follow-up:** How do you log out a user with JWT? Remove the token on the client and revoke the refresh token on the server; keep access tokens short.
What are the parts of a JWT? :: Written as xxxxx.yyyyy.zzzzz. The payload is only encoded, not encrypted: never put secrets in it.
  > _**Header**: algorithm and token type_
  > **Payload**: claims: user id, roles, expiry
  > **Signature**: header and payload signed with a key
  > Simple: Base64 is encoding, not secrecy: anyone can paste a token into a decoder and read the payload. The signature does not hide it; it proves nobody changed it. If a user edits "role":"user" to "admin", the signature no longer matches and the server rejects it.
  > 🎤 **Say it in the interview:** A JWT has three parts separated by dots: header, payload with claims, and signature. The payload is readable, and the signature protects integrity.
  > ❓ **Likely follow-up:** Name common claims. sub (subject), exp (expiry), iat (issued at), iss (issuer), aud (audience).
How do you mock an API for JWT testing? :: Use a mock interceptor that returns a fake response, a tool such as json-server or Mock Service Worker, or HttpTestingController in unit tests.
  > Simple: You often build the front end before the backend is ready. A mock pretends to be the server: it accepts a known username and returns a fake token, or returns 401 on purpose so you can test the failure path.
  > 🎤 **Say it in the interview:** I mock the API with a development only interceptor, a mock server such as json-server or MSW, and HttpTestingController in unit tests.
  > ❓ **Likely follow-up:** What must you ensure? The mock is never included in the production build.
How do you implement JWT authentication? :: 1. AuthService.login() posts the credentials and keeps the token. 2. An interceptor adds the token to requests. 3. A guard protects routes. 4. On 401, refresh the token or send the user to login. An HttpOnly secure cookie set by the server is safer than localStorage, which scripts can read.
  > Simple: Follow the user: they submit the login form; the server checks and returns a token; the interceptor attaches it to later calls; the guard stops visitors without it from opening protected pages; when it expires the app refreshes it or asks them to sign in again. On storage: localStorage is simple but any injected script can read it. An HttpOnly cookie cannot be read by script, but then you must protect against CSRF.
  > 🎤 **Say it in the interview:** I create an auth service for login and token handling, an interceptor to add the Authorization header and handle 401, and route guards for protected pages. I prefer secure HttpOnly cookies, short expiry and server side checks.
  > ❓ **Likely follow-up:** What would you use in an enterprise Azure project? Microsoft Entra ID with the MSAL Angular library, using the authorization code flow with PKCE.
What is an auth guard? :: A function that stops navigation to a route unless the user may enter (see route guards). It is a convenience, not real security.
  > Simple: It answers one question before navigating: may this person see this screen? Returning a UrlTree redirects to login, and you can pass the wanted address so the user returns to it after signing in.
  > 🎤 **Say it in the interview:** An auth guard is a route guard that checks authentication or roles before activating a route and redirects if the check fails.
  > ❓ **Likely follow-up:** canActivate or canMatch for lazy admin routes? canMatch, which also prevents the lazy code from being loaded for users who do not qualify.
What is an HTTP interceptor? :: Code that sees every request and response: add headers, log, show a spinner, handle errors.
  > `export const authInterceptor: HttpInterceptorFn = (req, next) => {`
  > `const token = inject(AuthService).token();`
  > `` return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req); ``
  > `};`
  > `providers: [provideHttpClient(withInterceptors([authInterceptor]))]`
  > `component`
  > Simple: It is a checkpoint that all requests pass through. Without it you would add the token in every service method and forget one. Requests are immutable, so you clone and change the copy.
  > 🎤 **Say it in the interview:** An interceptor is a function that can inspect or modify outgoing requests and incoming responses. I use it for tokens, logging, loading indicators and error handling in one place.
  > ❓ **Likely follow-up:** Does order matter? Yes. They run in the order registered on the way out and in reverse on the way back.
Where is the token placed in the request? :: In the header: Authorization: Bearer <token>. Not in the URL.
  > Simple: HTTP requests have an address, headers and a body. The token belongs in a header. In a URL it would be saved in browser history, server logs and proxy logs, which leaks it.
  > 🎤 **Say it in the interview:** The token is sent in the Authorization header using the Bearer scheme.
  > ❓ **Likely follow-up:** Should the interceptor send it to every domain? No. Add it only for your own API's addresses.
What is Postman? :: A tool for sending HTTP requests and checking responses, used to test APIs with headers, bodies and tokens.
  > Simple: It lets you talk to the server without any front end. When a screen shows wrong data, calling the API in Postman tells you quickly whether the fault is in the backend or in Angular.
  > 🎤 **Say it in the interview:** Postman is an API testing tool. I use it to send requests with headers and tokens, check responses and status codes, and save collections for the team.
  > ❓ **Likely follow-up:** It works in Postman but fails in the browser. Why? Usually CORS: the browser enforces it and Postman does not. CHAPTER 10
