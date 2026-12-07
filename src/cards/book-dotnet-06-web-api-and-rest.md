# Book · Web API and REST
track: dotnet
order: 45
tags: book
source: Shan's .NET Book (Books section)

What is Web API and who can consume it? :: A framework for HTTP services, used by browsers, mobile apps, desktop apps and other servers. Its protocol is HTTP or HTTPS. It first shipped for .NET Framework 4; today it is part of ASP.NET Core.
  > Simple: Your React screen cannot open a database safely. It asks an API, which checks who is asking, applies rules and returns only what is allowed.
  > 🎤 **Say it in the interview:** Web API is a framework for building HTTP services consumable by any client that speaks HTTP.
  > ❓ **Likely follow-up:** Why not let the client access the database? It would expose credentials and skip business rules.
What are its advantages over WCF and web services? Did it :: Lighter, JSON friendly, uses HTTP verbs and status codes, works with any client. It replaced WCF for most REST work, not for SOAP, TCP or queue scenarios.
  > Simple: SOAP wraps every message in XML envelopes with a formal contract. REST style APIs use plain HTTP and JSON, which is smaller and easier for browsers and phones. WCF still has a place where its protocols are required.
  > 🎤 **Say it in the interview:** It is lighter, HTTP native and client friendly. It replaced WCF for typical REST work, not for every scenario.
  > ❓ **Likely follow-up:** What is used for fast service to service calls today? gRPC.
What are HTTP and its verbs? :: HTTP is the request and response protocol of the web. Restrict with [HttpGet], [HttpPost] and so on.
  > _**Verb**: Use · Safe to repeat_
  > **GET**: read · yes
  > **POST**: create · no
  > **PUT**: replace · yes
  > **PATCH**: partial change · not guaranteed
  > **DELETE**: remove · yes
  > **HEAD, OPTIONS**: headers, allowed methods · yes
  > Simple: The URL names the thing, and the verb says what to do with it: GET /orders/5 reads and DELETE /orders/5 removes. Because a network can fail after the server acted, idempotent matters: repeating a PUT is harmless, repeating a POST may create two orders.
  > 🎤 **Say it in the interview:** HTTP is a stateless request response protocol. GET reads, POST creates, PUT replaces, PATCH modifies and DELETE removes.
  > ❓ **Likely follow-up:** How do you make POST safe to retry? An idempotency key the server remembers.
REST, RESTful and Web API: difference :: REST is an architecture style: resources with URLs, standard verbs, stateless calls, cacheable, uniform interface. A service that follows it is RESTful. Web API is a tool to build such services. WCF can also expose REST with webHttpBinding.
  > Simple: REST is a style, like a building code, not a product. Stateless means each request carries everything needed to understand it, so any server in a group can answer.
  > 🎤 **Say it in the interview:** REST is an architectural style of resources, standard methods and stateless communication; RESTful services follow it, and Web API is a way to build them.
  > ❓ **Likely follow-up:** Which is the better URL, /getOrders or /orders? /orders; the verb is already GET.
Show a controller and calling it :: Compare them side by side:
  > `[ApiController, Route("api/orders")]`
  > `public class OrdersController(IOrderService svc) : ControllerBase {`
  > `[HttpGet("{id:int}")]`
  > `public async Task<ActionResult<Order>> Get(int id)`
  > `=> await svc.Find(id) is { } o ? Ok(o) : NotFound();`
  > `}`
  > Simple: Read it line by line: the attributes set the address, the constructor receives a service through DI, {id:int} accepts only numbers, and the method returns 200 with the order or 404.
  > 🎤 **Say it in the interview:** A controller derives from ControllerBase, declares routes and verbs with attributes and returns typed results; clients call it with HttpClient.
  > ❓ **Likely follow-up:** How should HttpClient be created in a server app? Through IHttpClientFactory, which manages connections correctly.
Web API and MVC controller: difference :: An API controller returns data; an MVC controller usually returns views. In ASP.NET Core both share one base design (ControllerBase). To return a view, use an MVC controller.
  > Simple: ApiController adds conveniences: automatic 400 responses for invalid models and smarter binding of the request body.
  > 🎤 **Say it in the interview:** API controllers return data and derive from ControllerBase; MVC controllers derive from Controller and add view support.
  > ❓ **Likely follow-up:** What does the ApiController attribute do on a validation failure? Returns 400 with problem details automatically.
What are the return types? HttpResponseMessage, :: IActionResult, ActionResult of T ASP.NET Core
  > _**Type**: Where_
  > **HttpResponseMessage**: Web API: full response by hand
  > **IHttpActionResult**: Web API 2: cleaner factory methods
  > **void or a plain object**: simple cases
  > Simple: The history is one of getting simpler. Today ActionResult<T> says what success looks like while still allowing NotFound() or BadRequest(), and documentation tools can read the type.
  > 🎤 **Say it in the interview:** Older Web API used HttpResponseMessage and IHttpActionResult; ASP.NET Core uses IActionResult and ActionResult of T.
  > ❓ **Likely follow-up:** What do minimal APIs return? Results or TypedResults.
What are content negotiation and formatters? :: The server picks the response format from the Accept header. Web API uses MediaTypeFormatter classes; Core uses input and output formatters. JSON: Web API 2 used Newtonsoft Json.NET; ASP.NET Core uses System.Text.Json.
  > Simple: The client says "I would like XML" or "JSON" and the server answers in a format it supports, the way a shop assistant answers in your language if they can.
  > 🎤 **Say it in the interview:** Content negotiation selects the response format from the Accept header; formatters do the serialisation.
  > ❓ **Likely follow-up:** What does Content-Type describe? The format of the body being sent.
What are the response codes? :: 400, 401, 403, 404 bad request, not signed in, not allowed, not found An unhandled exception gives 500.
  > _**Code**: Meaning_
  > **200, 201, 204**: OK, created, no content
  > **301, 302, 304**: moved, found, not modified
  > **409, 422, 429**: conflict, invalid data, too many requests
  > **500, 502, 503**: server error, bad gateway, unavailable
  > Simple: First digit is the family: 2 success, 3 redirect, 4 your request was wrong, 5 the server failed. Do not return 200 with an error message inside; clients and monitoring rely on the code.
  > 🎤 **Say it in the interview:** 200, 201 and 204 for success; 400, 401, 403, 404, 409 and 429 for client problems; 500 and 503 for server problems.
  > ❓ **Likely follow-up:** What should a create endpoint return? 201 with the location of the new resource.
How do you register an exception filter globally? :: GlobalConfiguration.Configuration.Filters.Add(new ApiErrorFilter()); (Core: AddControllers(o => o.Filters.Add<ApiErrorFilter>())).
  > Simple: One place for errors means consistent responses. In ASP.NET Core, exception handling middleware or IExceptionHandler is usually preferred, since it also catches errors outside controllers.
  > 🧩 **Example:**
  > `builder.Services.AddExceptionHandler<GlobalHandler>();`
  > `builder.Services.AddProblemDetails();`
  > `app.UseExceptionHandler();`
  > 🎤 **Say it in the interview:** Add the filter to the global filter collection, or in Core use exception handling middleware.
  > ❓ **Likely follow-up:** What format should API errors use? ProblemDetails.
Can Web API be used with Web Forms? :: Yes: add the packages and register routes in Global.asax.
  > Simple: Useful when modernising: expose JSON endpoints from an old site while its pages remain.
  > 🎤 **Say it in the interview:** Yes, by adding the Web API packages and registering its routes.
  > ❓ **Likely follow-up:** Why do this? To migrate gradually.
What authentication types exist? :: Basic, API key, token (JWT, OAuth 2.0 and OpenID Connect), certificates and cookies.
  > Simple: Match the type to the caller: people signing in through a browser, other services, or devices. For service to service in Azure, managed identity avoids secrets altogether.
  > 🎤 **Say it in the interview:** Basic, API keys, bearer tokens with OAuth 2.0 and OpenID Connect, certificates and cookies.
  > ❓ **Likely follow-up:** Is OAuth authentication? It is authorisation; OpenID Connect adds authentication.
What are Basic and API key authentication? :: Basic sends username:password in Base64 (encoded, not encrypted; HTTPS is required). An API key is a secret string identifying a client, sent in a header.
  > Simple: Base64 is like writing in a different alphabet: anyone can read it back. An API key identifies the application, not the person, and must be rotatable.
  > 🎤 **Say it in the interview:** Basic sends Base64 credentials on each request; an API key is a shared secret identifying a client. Both require HTTPS.
  > ❓ **Likely follow-up:** Why not put keys in URLs? URLs are logged and cached.
What are token and JWT authentication? :: The user signs in once and receives a token that is sent with every request.
  > `sign in`
  > `server issues`
  > `signed token`
  > `client sends`
  > `Authorization: Bearer`
  > `server checks`
  > Simple: A token is a cinema ticket: after paying once, you show the ticket, and the staff check it is genuine and not expired without looking you up again.
  > 🎤 **Say it in the interview:** The client obtains a signed token after signing in and sends it with each request; the server validates it without storing session state.
  > ❓ **Likely follow-up:** What is a refresh token? A longer lived credential used to obtain new access tokens.
What are the parts of a JWT and where is it sent? :: header.payload.signature. The payload is readable by anyone, so never put secrets in it. Sent in the Authorization: Bearer <token> header.
  > `builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)`
  > `.AddJwtBearer(o => { o.Authority = issuer; o.Audience = "orders-api"; });`
  > Simple: The signature proves nobody changed the content. The API must check signature, issuer, audience and expiry. Keep tokens short lived, because a stolen one works until it expires.
  > 🎤 **Say it in the interview:** Header, payload and signature, sent as a Bearer token in the Authorization header.
  > ❓ **Likely follow-up:** Is the payload encrypted? No, only encoded and signed.
How do you test a Web API? :: Postman, Swagger UI, curl, .http files, and integration tests with WebApplicationFactory.
  > Simple: Manual tools check quickly; automated tests protect forever. An integration test starts the real application in memory and calls it.
  > 🧩 **Example:**
  > `public class OrdersTests(WebApplicationFactory<Program> f)`
  > `: IClassFixture<WebApplicationFactory<Program>> {`
  > `[Fact]`
  > `public async Task Missing_order_is_404() {`
  > `var res = await f.CreateClient().GetAsync("/api/orders/999");`
  > 🎤 **Say it in the interview:** Manually with Postman or .http files, and automatically with unit tests and WebApplicationFactory integration tests.
  > ❓ **Likely follow-up:** Unit versus integration test? A unit test checks one class with fakes; integration checks parts working together. CHAPTER 12
