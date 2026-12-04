# ASP.NET MVC, Web Forms, ADO.NET, EF and Web API
track: dotnet
order: 13
source: .NET Interview Questions Part I (reworded)

What is MVC? :: A pattern separating Model (data and rules), View (UI) and Controller (handles requests and picks a view).
MVC request flow? :: Routing picks a controller and action, filters run, the action builds a model, a result renders a view back to the client.
Why MVC over Web Forms? :: Full control of HTML, testability, clean URLs, no ViewState and a clear separation of concerns.
Return types of an action? :: ViewResult, PartialViewResult, JsonResult, ContentResult, RedirectResult, FileResult and others, all through ActionResult.
What are filters in MVC? :: Hooks that run before or after actions: authorization, action, result and exception filters.
Authentication versus authorization? :: Authentication proves who you are. Authorization decides what you can do.
Types of authentication in MVC? :: Forms, Windows, and token or external (OAuth, OpenID) logins.
What is output caching? :: Storing a rendered response so later requests skip the work. Set with an OutputCache attribute or response caching.
What is routing? :: Mapping URLs to controllers and actions through route templates.
What is attribute routing? :: Defining routes directly on controllers and actions with attributes.
ViewData versus ViewBag versus TempData? :: ViewData is a dictionary and ViewBag a dynamic wrapper, both for one request. TempData survives a redirect.
Ways to pass data to a view? :: A strongly typed model, ViewData, ViewBag and TempData.
What is a partial view? :: A reusable chunk of markup rendered inside other views.
What are areas? :: A way to split a big app into sections, each with its own controllers, views and models.
How does validation work in MVC? :: Data annotations on the model are checked during model binding, and ModelState holds the errors.
What is scaffolding? :: Code generation of controllers and views for a model.
Bundling and minification? :: Combine many files into one and strip whitespace so pages load faster.
How to secure an MVC app? :: HTTPS, authentication and authorization, anti-forgery tokens, input validation, output encoding and parameterised queries.
Web Forms page life cycle events? :: PreInit, Init, Load, control events, PreRender and Render, then Unload.
Server.Transfer versus Response.Redirect? :: Transfer switches pages on the server and keeps the URL. Redirect tells the browser to make a new request.
Types of caching in ASP.NET? :: Page output, fragment, data (application) caching, and distributed caching.
Types of state management? :: Client side: ViewState, cookies, query strings, hidden fields. Server side: Session, Application and cache.
Where does ViewState live? :: In a hidden field on the page, sent back with each postback.
Ways to store session state? :: InProc, StateServer, SQLServer or a custom provider such as Redis.
What is a cookieless session? :: The session ID is carried in the URL instead of a cookie.
How do you force validators to run? :: Call Page.Validate() and check Page.IsValid.
Main parts of ADO.NET? :: Connection, Command, DataReader, DataAdapter, DataSet and DataTable.
Connected versus disconnected? :: Connected keeps the connection open while reading (DataReader). Disconnected loads data into a DataSet and closes the connection.
Execute methods of a command? :: ExecuteReader for rows, ExecuteScalar for one value, ExecuteNonQuery for inserts, updates and deletes.
Ways to authenticate to SQL Server? :: Windows (integrated) authentication or SQL Server logins, and Azure AD for cloud.
What is an ORM? :: A tool that maps database tables to objects, such as Entity Framework and Dapper.
What is Entity Framework? :: Microsoft's ORM that lets you query and save data with C# objects and LINQ.
ADO.NET versus EF? :: ADO.NET is low-level with hand-written SQL. EF maps objects automatically and generates the SQL.
What are DbContext and DbSet? :: DbContext is the session with the database and tracks changes. A DbSet is a table you query and save to.
EF development approaches? :: Database-first, model-first and code-first.
LINQ to SQL versus EF? :: LINQ to SQL is simple, SQL Server only and one-to-one mapping. EF supports many databases and richer mapping.
What is Web API? :: A framework to build HTTP services that return JSON or XML for many kinds of clients.
Web API advantages over WCF? :: Lightweight, uses plain HTTP and REST, simpler configuration and works with any client.
Main HTTP verbs? :: GET read, POST create, PUT replace, PATCH partial update, DELETE remove.
REST API versus Web API? :: REST is an architectural style. Web API is Microsoft's framework to build such services.
What are REST constraints? :: Stateless, client-server, cacheable, uniform interface and layered. A service following them is RESTful.
Can WCF be RESTful? :: Yes, through WebHttpBinding and webHttp, but Web API is simpler.
How do you consume Web API from MVC? :: Call it with HttpClient from the server, or with JavaScript (fetch or AJAX) from the page.
Web API controller versus MVC controller? :: A Web API controller returns data and negotiates the format. An MVC controller returns views.
Authentication options for Web API? :: Basic, API key, token (JWT, OAuth) and certificates.
What is basic authentication? :: Sends a base64 user:password header on each request, so it must only be used over HTTPS.
What is API key authentication? :: The client sends a secret key in a header or query to identify itself.
What is token-based authentication? :: The client logs in once, gets a signed token and sends it with later requests instead of credentials.
What is JWT? :: A signed token with claims, used to prove identity without server-side session state.
What are the three parts of a JWT? :: Header, payload and signature, separated by dots.
Where does a JWT go in a request? :: In the Authorization header as "Bearer <token>".
How do you test a Web API? :: With Postman, Swagger UI, curl, or automated unit and integration tests.
Return types in Web API? :: A POCO, IHttpActionResult or IActionResult, HttpResponseMessage and void.
HttpResponseMessage versus IHttpActionResult? :: HttpResponseMessage is the raw response. IHttpActionResult is a simpler, more testable factory for common responses.
IActionResult versus IHttpActionResult? :: IActionResult is the ASP.NET Core version, IHttpActionResult the older Web API 2 one.
What is content negotiation? :: The server picks JSON or XML based on the client's Accept header.
What is MediaTypeFormatter? :: A Web API class that reads and writes a particular media type, such as JSON or XML.
Common HTTP status codes? :: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error.
