# Web and API security
track: dotnet
order: 32
source: written for senior full-stack interviews (OWASP Top 10, OAuth 2.0, OIDC)

What is the OWASP Top 10? :: A regularly updated list of the most critical web application risks, such as broken access control, cryptographic failures, injection, insecure design and security misconfiguration.
What is broken access control? :: Users acting outside their permissions, for example changing an id in the URL to read another user's order (IDOR). Fix with server-side authorization checks on every resource.
What is IDOR? :: Insecure Direct Object Reference: the server trusts an id from the client without checking ownership. Always filter by the current user or check a policy.
What is SQL injection and how do you prevent it? :: Untrusted input changes the SQL statement. Prevent with parameterised queries or an ORM, never string concatenation, plus least-privilege database accounts.
What is XSS? :: Cross-site scripting: attacker script runs in another user's browser. Prevent by encoding output (Razor, React and Angular do it by default), avoiding `innerHTML`/`dangerouslySetInnerHTML` and using a Content Security Policy.
Stored versus reflected versus DOM XSS? :: Stored: payload saved in the database. Reflected: payload in the request echoed back. DOM: client-side script writes untrusted data into the page.
What is CSRF? :: Cross-site request forgery: a malicious site makes the browser send an authenticated request using the user's cookies. Prevent with anti-forgery tokens and SameSite cookies. Bearer-token APIs are not exposed the same way.
What is CORS? :: A browser rule that lets a server say which other origins may call it with JavaScript. It is not a security boundary for servers, only a relaxation of the same-origin policy. Never use `*` with credentials.
What is the same-origin policy? :: Browsers block scripts on one origin (scheme, host, port) from reading responses from another origin unless CORS allows it.
What is a Content Security Policy? :: A response header listing allowed sources for scripts, styles and frames. It limits damage from XSS. Start with report-only mode.
Which security headers should an app send? :: `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` and `frame-ancestors` (or X-Frame-Options) to stop clickjacking.
What is HSTS? :: HTTP Strict Transport Security tells browsers to always use HTTPS for the domain, preventing downgrade attacks. Use `app.UseHsts()` in production.
Authentication versus authorization? :: Authentication proves who you are. Authorization decides what you may do.
What is OAuth 2.0? :: An authorization framework that lets a client get an access token to call an API on behalf of a user, without handling the user's password.
What is OpenID Connect? :: An identity layer on top of OAuth 2.0 that adds an ID token (JWT) describing the signed-in user. OAuth is for API access, OIDC is for login.
Which OAuth flow for a SPA? :: Authorization Code flow with PKCE. The implicit flow is deprecated.
What is PKCE? :: Proof Key for Code Exchange: the client sends a hash of a random secret with the authorize request and the secret itself when exchanging the code, so a stolen code is useless.
Which flow for service-to-service calls? :: Client Credentials flow: the service authenticates as itself (secret, certificate or managed identity) and gets an app-only token.
What is the On-Behalf-Of flow? :: An API exchanges the user's token for a new token to call a downstream API as the same user.
What is a JWT? :: A JSON Web Token: base64url header, payload (claims) and signature. Anyone can read it, so never put secrets in it. The signature proves it was not altered.
How do you validate a JWT? :: Check the signature with the issuer's keys, plus issuer, audience, expiry and not-before. ASP.NET Core's JwtBearer handler does this from configuration.
Access token versus refresh token? :: Access tokens are short-lived and sent to APIs. Refresh tokens are long-lived, kept securely and used to get new access tokens without logging in again.
Where should a SPA store tokens? :: Prefer the Backend-for-Frontend pattern with HttpOnly, Secure, SameSite cookies. Tokens in localStorage are readable by any XSS. In-memory storage is a middle ground.
What is the BFF pattern? :: Backend for Frontend: a server-side component handles OAuth and keeps tokens, and the browser only gets a secure session cookie.
Role-based versus policy-based authorization in ASP.NET Core? :: Roles: `[Authorize(Roles = "Admin")]`. Policies combine requirements (claims, custom handlers, resource checks): `[Authorize(Policy = "CanApprove")]`. Policies scale better.
What is resource-based authorization? :: Checking permission against a specific object, for example `IAuthorizationService.AuthorizeAsync(User, document, "Edit")`.
How do you store passwords? :: Never store them in plain text or with fast hashes. Use a slow salted algorithm such as PBKDF2 (ASP.NET Identity), bcrypt or Argon2. Better still, use an identity provider.
Hashing versus encryption? :: Hashing is one-way (passwords, integrity). Encryption is reversible with a key (data at rest or in transit).
Symmetric versus asymmetric encryption? :: Symmetric uses one shared key (AES), fast for bulk data. Asymmetric uses a public/private key pair (RSA, ECDSA), used for key exchange and signatures.
How does TLS work in short? :: The client checks the server certificate, they agree keys with an asymmetric handshake, then encrypt traffic with a fast symmetric key. TLS 1.2 or 1.3 only.
What is mTLS? :: Mutual TLS: both client and server present certificates. Used for strong service-to-service identity.
How do you keep secrets out of code? :: Use Azure Key Vault (or another secret store), managed identities, user secrets for local dev and secret scanning in the pipeline. Never commit secrets.
What is the Data Protection API in ASP.NET Core? :: It encrypts cookies and tokens. In a web farm, keys must be shared (for example in Blob Storage, protected with Key Vault).
What is SSRF? :: Server-Side Request Forgery: the attacker makes your server call internal URLs (for example cloud metadata). Validate and allow-list outbound URLs.
What is mass assignment (over-posting)? :: Binding request JSON straight onto an entity lets attackers set fields like IsAdmin. Bind to DTOs with only the allowed fields.
How do you secure file uploads? :: Limit size and type, check content not just the extension, store outside the web root with generated names, and scan for malware.
What is dependency (supply chain) security? :: Scan packages for known vulnerabilities (`dotnet list package --vulnerable`, npm audit, Dependabot), pin versions and review new dependencies.
What are SAST and DAST? :: SAST scans source code (CodeQL, SonarQube). DAST attacks the running app (OWASP ZAP). Both belong in the pipeline.
How do you prioritise vulnerability findings? :: By severity (CVSS), exploitability, exposure (internet-facing first) and business impact. Fix critical internet-facing issues first and track the rest with deadlines.
What is rate limiting for security? :: Limiting requests per client to slow brute-force and abuse. Use the ASP.NET Core rate limiter or the API gateway (APIM, Front Door WAF).
What should you log for security, and what not? :: Log sign-ins, failures, permission denials and admin actions with correlation ids. Never log passwords, tokens or full card numbers.
What is the principle of least privilege? :: Give each user, service and identity only the permissions it needs, for only as long as needed.
What is defence in depth? :: Multiple independent layers (network rules, WAF, authentication, authorization, validation, encryption, monitoring), so one failure is not a breach.
What is Zero Trust? :: Never trust by network location. Verify every request explicitly, use least privilege and assume breach.
