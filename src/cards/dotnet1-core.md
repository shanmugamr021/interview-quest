# ASP.NET Core and .NET
track: dotnet
order: 14
source: .NET Interview Questions Part I (reworded)

What is .NET Core? :: Microsoft's cross-platform, open-source, high-performance successor to .NET Framework, now simply called .NET.
What is .NET Standard? :: A specification of APIs that libraries could target to run on several .NET flavours. Modern libraries just target current .NET.
Advantages of .NET Core over Framework? :: Cross-platform, faster, modular, side-by-side versions, built-in DI and container friendly.
Role of Program.cs? :: The entry point that builds the host, registers services and sets up the request pipeline.
Role of ConfigureServices? :: Registers services into the DI container (in the minimal hosting model, builder.Services).
Role of Configure? :: Defines the middleware pipeline that handles each request.
Request pipeline of ASP.NET Core MVC? :: Request goes through middleware in order, routing selects an endpoint, filters run, the action executes, the result is written and the response goes back through the middleware.
.NET Core versus .NET 5? :: .NET 5 is the next version that unified Core with the older platforms, dropping "Core" from the name.
What is a metapackage? :: A package that references many others. Microsoft.AspNetCore.App is the shared framework reference for ASP.NET Core.
What is dependency injection? :: Giving a class its dependencies from outside, usually through the constructor, so it stays loosely coupled and testable.
  > Simple: A class does not build the things it needs. Someone else hands them in, usually through the constructor.
  > Example: A chef who gets ingredients delivered instead of growing them. Swap the supplier and the chef's recipe does not change.
  > Remember: Don't make it yourself, ask for it.
How to do DI in .NET Core? :: Register services with AddSingleton, AddScoped or AddTransient, then take them as constructor parameters.
Advantages of DI? :: Loose coupling, easier unit tests with mocks, central lifetime management and simpler swapping of implementations.
How to inject into views? :: Use the @inject directive in Razor.
Service lifetimes? :: Singleton (one for the app), Scoped (one per request) and Transient (new each time).
Singleton, scoped, transient examples? :: Singleton for config or caches, scoped for DbContext, transient for light stateless helpers.
What is middleware? :: A component in the request pipeline that can handle a request, call the next one, or short-circuit. You can write custom ones.
  > Simple: A step in a line of steps every web request walks through. Each step can act, pass the request on, or stop it.
  > Example: Airport security: ID check, bag scan, gate. Each desk can let you through or turn you back.
  > Remember: Request goes in, passes the desks, response comes back out the same way.
Middleware versus HttpModule? :: Middleware is code-configured, ordered and cross-platform. HttpModules were IIS-only and configured in XML.
What is a request delegate? :: The function that handles an HTTP request and represents each middleware step.
Run, Use and Map? :: Use runs middleware and can call next. Run ends the pipeline. Map branches the pipeline by path.
Hosting models? :: In-process runs inside the IIS worker. Out-of-process runs Kestrel with IIS as a reverse proxy.
What is Kestrel? :: The built-in cross-platform web server. IIS adds features like management and a reverse proxy in front.
  > Simple: The small web server that is built into ASP.NET Core and actually listens for HTTP requests.
  > Example: Kestrel is the shop assistant who serves you. IIS or Nginx, if present, is the security guard at the door in front.
  > Remember: Kestrel serves, a proxy protects.
What is routing in ASP.NET Core? :: Matching URLs to endpoints. Attribute routing puts templates on controllers and actions.
Default project structure? :: Program.cs, appsettings.json, Controllers, Views or Pages, Models and wwwroot for static files.
How are static files served? :: Add UseStaticFiles middleware and put files under wwwroot.
appsettings versus launchSettings? :: appsettings holds app configuration. launchSettings.json defines local run profiles and environment variables.
Ways to store configuration? :: JSON files, environment variables, user secrets, command-line args, Azure Key Vault and Azure App Configuration.
What is CORS? :: A browser rule blocking cross-origin calls unless the server allows them. Fix it with a CORS policy on the API.
  > Simple: Browsers stop a page on one website from calling an API on another website unless that API says it is allowed.
  > Example: A building guard who only lets in visitors whose names are on the host's list.
  > Remember: The server sends the allowed list. The browser enforces it, not the server.
In-memory versus distributed cache? :: In-memory lives in one server's RAM. Distributed (Redis, SQL) is shared by all instances.
  > Simple: In-memory cache sits inside one app instance. Distributed cache (Redis) is a shared store every instance can use.
  > Example: In-memory is a note on your own desk. Redis is the whiteboard the whole team reads.
  > Remember: One server: memory. Many servers: shared cache.
How to handle errors? :: Exception handler middleware, UseDeveloperExceptionPage for dev, filters and ProblemDetails responses.
What are Razor Pages? :: A page-based model where each page has its markup and handler code together.
