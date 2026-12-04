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
How to do DI in .NET Core? :: Register services with AddSingleton, AddScoped or AddTransient, then take them as constructor parameters.
Advantages of DI? :: Loose coupling, easier unit tests with mocks, central lifetime management and simpler swapping of implementations.
How to inject into views? :: Use the @inject directive in Razor.
Service lifetimes? :: Singleton (one for the app), Scoped (one per request) and Transient (new each time).
Singleton, scoped, transient examples? :: Singleton for config or caches, scoped for DbContext, transient for light stateless helpers.
What is middleware? :: A component in the request pipeline that can handle a request, call the next one, or short-circuit. You can write custom ones.
Middleware versus HttpModule? :: Middleware is code-configured, ordered and cross-platform. HttpModules were IIS-only and configured in XML.
What is a request delegate? :: The function that handles an HTTP request and represents each middleware step.
Run, Use and Map? :: Use runs middleware and can call next. Run ends the pipeline. Map branches the pipeline by path.
Hosting models? :: In-process runs inside the IIS worker. Out-of-process runs Kestrel with IIS as a reverse proxy.
What is Kestrel? :: The built-in cross-platform web server. IIS adds features like management and a reverse proxy in front.
What is routing in ASP.NET Core? :: Matching URLs to endpoints. Attribute routing puts templates on controllers and actions.
Default project structure? :: Program.cs, appsettings.json, Controllers, Views or Pages, Models and wwwroot for static files.
How are static files served? :: Add UseStaticFiles middleware and put files under wwwroot.
appsettings versus launchSettings? :: appsettings holds app configuration. launchSettings.json defines local run profiles and environment variables.
Ways to store configuration? :: JSON files, environment variables, user secrets, command-line args, Azure Key Vault and Azure App Configuration.
What is CORS? :: A browser rule blocking cross-origin calls unless the server allows them. Fix it with a CORS policy on the API.
In-memory versus distributed cache? :: In-memory lives in one server's RAM. Distributed (Redis, SQL) is shared by all instances.
How to handle errors? :: Exception handler middleware, UseDeveloperExceptionPage for dev, filters and ProblemDetails responses.
What are Razor Pages? :: A page-based model where each page has its markup and handler code together.
