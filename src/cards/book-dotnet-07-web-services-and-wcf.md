# Book · Web services and WCF
track: dotnet
order: 46
tags: book
source: Shan's .NET Book (Books section)

What is a web service? Features, components and benefits :: A service called over a network using standard formats. Parts: SOAP (message format), WSDL (description), UDDI (directory). Benefits: interoperability between platforms, reuse and loose coupling.
  > Simple: SOAP is the envelope and its rules, WSDL is the instruction sheet describing available operations and UDDI was the phone directory, rarely used now.
  > 🎤 **Say it in the interview:** A web service exposes functionality over a network with SOAP messages described by WSDL, enabling platform independent integration.
  > ❓ **Likely follow-up:** What does SOAP stand for? Simple Object Access Protocol.
How does it work and what is XML for? :: The client reads the WSDL, sends an XML SOAP message over HTTP and receives an XML reply. XML makes the data platform neutral. ASMX services use the .asmx extension. XSD describes the structure of XML.
  > Simple: The client tool reads the WSDL and generates a proxy class, so calling a remote operation looks like calling a local method.
  > 🎤 **Say it in the interview:** The client builds a proxy from WSDL and exchanges XML SOAP messages over HTTP.
  > ❓ **Likely follow-up:** What does XSD do? Defines the allowed structure and types of XML.
What are interoperability, loose coupling and SOA? :: Interoperability: different technologies can talk. Loose coupling: client and service change independently through a contract. SOA (Service Oriented Architecture) builds systems from such services.
  > Simple: A Java system and a .NET system agree on the message, not on each other's code. That agreement is why each side can be rewritten independently. Microservices are a later, finer grained form of the same idea.
  > 🎤 **Say it in the interview:** Interoperability is cross technology communication, loose coupling limits dependencies and SOA organises a system as services.
  > ❓ **Likely follow-up:** SOA versus microservices? Microservices are smaller, independently deployed and own their data.
What is WCF and its main components? :: Windows Communication Foundation: one model for many transports. A service has a contract, an implementation and a host, exposed by endpoints.
  > `Endpoint (ABC)`
  > _**Address**: Binding · Contract_
  > Simple: Remember ABC: where to find it (Address), how to talk (Binding), what you may ask (Contract). Change the binding in configuration and the same code speaks another protocol.
  > 🎤 **Say it in the interview:** WCF is a unified framework for service communication; endpoints consist of address, binding and contract.
  > ❓ **Likely follow-up:** Name two bindings. basicHttpBinding and netTcpBinding.
How does WCF differ from ASMX? :: Compare them side by side:
  > _**ASMX**: WCF_
  > **HTTP, SOAP only**: HTTP, TCP, named pipes, MSMQ
  > **IIS hosting**: IIS, WAS, self host, Windows service
  > **XML serializer**: DataContract serializer
  > Simple: ASMX is a single road: HTTP with SOAP. WCF is a transport company that can use road, rail or post.
  > 🎤 **Say it in the interview:** ASMX is HTTP only and IIS hosted; WCF supports many protocols, hosting options and richer features.
  > ❓ **Likely follow-up:** Which serializer does WCF use by default? DataContractSerializer.
What are the transports and address formats? :: http://host:port/path, net.tcp://host:port/path, net.pipe://host/path, net.msmq://host/private/queue.
  > Simple: The prefix of the address tells you the transport. TCP suits fast calls inside a network, named pipes suit one machine and queues allow the receiver to be offline.
  > 🎤 **Say it in the interview:** HTTP, TCP, named pipes and MSMQ, each with its own address scheme.
  > ❓ **Likely follow-up:** Which delivers even if the service is down for a while? MSMQ.
What are duplex contracts, instance modes and data contracts? :: Duplex: the service can call back the client. Instance modes: PerCall, PerSession, Single. Contracts: ServiceContract, OperationContract, DataContract, DataMember, message and fault contracts.
  > Simple: Instance mode is about waiters: a new one for every request, one per customer visit or one for the whole restaurant. The last needs care with shared data.
  > 🎤 **Say it in the interview:** Duplex supports callbacks, instancing is PerCall, PerSession or Single, and contracts describe services, operations and data.
  > ❓ **Likely follow-up:** Which instance mode scales most easily? PerCall.
Transactions and namespace in WCF :: Transaction managers: Lightweight, WS-AtomicTransaction and OLE Transactions. Namespace: System.ServiceModel. For modern .NET, use CoreWCF or move to gRPC or REST.
  > Simple: A distributed transaction tries to make work across services succeed or fail together. Modern systems often prefer messaging with compensating actions instead.
  > 🎤 **Say it in the interview:** WCF supports several transaction protocols through System.ServiceModel; CoreWCF or gRPC are the paths forward on modern .NET.
  > ❓ **Likely follow-up:** What is the compensating pattern called? Saga. CHAPTER 13 ASP.NET Core The modern, cross platform web framework. The topic from zero ASP.NET Core is how .NET builds web applications today. A request passes through a pipeline, a line of small components, each doing one job, before reaching your code. • Middleware: a step in the pipeline. • Service: a class provided to others by dependency injection. • Endpoint: the code that answers a URL.
What are .NET Core, .NET Standard and .NET 5+? :: .NET Core was the cross platform rewrite. .NET Standard is a shared API specification for libraries across platforms. From .NET 5 the product is simply ".NET".
  > Simple: There were two .NETs: Framework (Windows) and Core (cross platform). .NET Standard let one library serve both. From version 5 the Core line became the single product. Libraries for modern apps target net10.0 or similar.
  > 🎤 **Say it in the interview:** .NET Core was the cross platform implementation, .NET Standard a common API specification and .NET 5 onwards the unified platform.
  > ❓ **Likely follow-up:** When still target netstandard2.0? When a library must also serve .NET Framework.
What are the advantages over .NET Framework? :: Cross platform, faster, side by side versions, built in dependency injection, containers, open source.
  > Simple: The practical difference: the same app runs on a Windows laptop, a Linux server and a container, and two apps on one machine can use different .NET versions.
  > 🎤 **Say it in the interview:** Cross platform, high performance, modular, side by side, with built in DI, and open source.
  > ❓ **Likely follow-up:** What is not available? Web Forms and parts of WCF server.
What is Program.cs for? What happened to Startup? :: It builds the host, registers services and sets up the pipeline. Since .NET 6 the Startup methods ConfigureServices (register services) and Configure (build pipeline) are usually written here. var builder = WebApplication.CreateBuilder(args); builder.Services.AddScoped<IOrderService, OrderService>(); var app = builder.Build(); app.UseHttpsRedirection(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.MapGet("/ping", () => "pong"); app.Run();
  > _**builder.Services.AddControllers();**: // was ConfigureServices_
  > **app.UseExceptionHandler("/error");**: // was Configure
  > Simple: It has two halves. Before Build(), you register what exists. After it, you arrange the order in which requests are processed.
  > 🎤 **Say it in the interview:** Program.cs configures services and the middleware pipeline, replacing the separate Startup class in the usual template.
  > ❓ **Likely follow-up:** Can you still use a Startup class? Yes, but it is not the default.
Describe the request pipeline :: Compare them side by side:
  > _**Server**: Kestrel receives the request_
  > **Middleware**: errors, HTTPS, static files, routing, CORS, auth
  > **Endpoint**: filters, model binding, action
  > **Response**: travels back through middleware
  > Simple: Like airport checks: each station can let you continue or stop you. The response returns through the same stations in reverse. Order matters: authentication must come before authorization.
  > 🎤 **Say it in the interview:** Kestrel receives the request, middleware processes it in order, the endpoint runs and the response flows back in reverse.
  > ❓ **Likely follow-up:** Where should exception handling be? Early, so it surrounds everything after it.
What is middleware and custom middleware? :: A component that handles the request and may call the next one.
  > `app.Use(async (ctx, next) => {`
  > `var sw = Stopwatch.StartNew();`
  > `await next();`
  > `app.Logger.LogInformation("{Path} {Ms} ms", ctx.Request.Path, sw.ElapsedMilliseconds);`
  > `});`
  > Simple: Code before await next() runs on the way in; code after it runs on the way out. Not calling next ends the journey there. A class form is cleaner for bigger logic.
  > 🧩 **Example:**
  > `public class KeyCheck(RequestDelegate next) {`
  > `public async Task InvokeAsync(HttpContext ctx) {`
  > `if (!ctx.Request.Headers.ContainsKey("X-Key")) { ctx.Response.StatusCode = 401; return; }`
  > `await next(ctx);`
  > `}`
  > 🎤 **Say it in the interview:** Middleware is a pipeline component that can act before and after the next one or short circuit the request.
  > ❓ **Likely follow-up:** Middleware or filter? Middleware applies to all requests; filters run within MVC with action context.
What is a request delegate? Run, Use and Map :: A function that processes an HttpContext. Use can call the next one; Run ends the pipeline; Map branches by path.
  > Simple: Use is a checkpoint, Run is the end of the road and Map is a fork for a particular path.
  > 🎤 **Say it in the interview:** A request delegate handles an HttpContext; Use chains, Run terminates and Map branches.
  > ❓ **Likely follow-up:** What happens to middleware registered after Run? It is never reached.
Middleware and HttpModule: difference :: Modules were tied to IIS and events configured in web.config. Middleware is code, ordered explicitly and independent of the server.
  > Simple: Old modules hooked into IIS events configured in XML. Middleware is visible in code, so you can read the order from top to bottom.
  > 🎤 **Say it in the interview:** HttpModules are IIS specific and event based; middleware is server independent and ordered in code.
  > ❓ **Likely follow-up:** And HttpHandlers? Their role is now played by endpoints.
What is dependency injection and its advantages? :: A class receives what it needs instead of creating it. Gives loose coupling, testing with fakes and central configuration. public class OrderService(IOrderRepo repo, ILogger<OrderService> log) : IOrderService { } @inject IOrderService Orders @* in a view *@
  > Simple: Without DI a service writes new SqlRepo() and is stuck with it, including in tests. With DI it asks for IRepo and receives whatever was registered, like ordering a coffee without choosing the farm.
  > 🎤 **Say it in the interview:** DI supplies a class's dependencies from outside, giving loose coupling and testability; ASP.NET Core has a built in container.
  > ❓ **Likely follow-up:** What is inversion of control? The framework, not your class, creates and connects objects.
What are the service lifetimes? :: Do not inject a scoped service into a singleton.
  > _**Register with**: One instance per · Typical use_
  > **AddSingleton**: application · caches, configuration
  > **AddScoped**: request · DbContext, services
  > **AddTransient**: every resolve · small stateless services
  > Simple: Singleton: one office printer for everyone. Scoped: one shopping trolley per customer visit. Transient: a new paper cup every time. A singleton holding a scoped service keeps it alive forever, which breaks DbContext. // inside a singleton, create a scope when needed using var scope = scopeFactory.CreateScope(); var db = scope.ServiceProvider.GetRequiredService<AppDb>();
  > 🎤 **Say it in the interview:** Singleton per application, scoped per request and transient per resolution.
  > ❓ **Likely follow-up:** Why is DbContext scoped? One unit of work per request, and it is not thread safe.
What is the metapackage? :: Microsoft.AspNetCore.App: now a shared framework included with the runtime rather than a package you add.
  > Simple: You once referenced one package that pulled in all of ASP.NET Core. Now the web SDK references the shared framework installed with the runtime, so apps are smaller.
  > 🎤 **Say it in the interview:** The ASP.NET Core libraries come as the Microsoft.AspNetCore.App shared framework.
  > ❓ **Likely follow-up:** Which project SDK brings it? Microsoft.NET.Sdk.Web.
What are Kestrel and IIS? Hosting models :: Kestrel is the built in cross platform server. IIS is the Windows web server. In process: the app runs inside the IIS worker. Out of process: IIS forwards to Kestrel. Kestrel can also run alone or behind Nginx.
  > Simple: Kestrel is the engine that speaks HTTP for your app. IIS or Nginx in front can add certificates, load balancing and process management.
  > 🎤 **Say it in the interview:** Kestrel is the cross platform server; IIS can host the app in process or act as a reverse proxy out of process.
  > ❓ **Likely follow-up:** Which IIS model is faster? In process.
What are the Generic Host and Web Host? :: The host manages DI, configuration, logging and lifetime. The Generic Host serves any app (including workers); the old Web Host was only for web apps and is replaced by WebApplicationBuilder.
  > Simple: The host is the building manager: it switches on services, reads settings, starts the app and shuts it down gracefully.
  > 🎤 **Say it in the interview:** The host manages startup, DI, configuration, logging and lifetime; the Generic Host is used for web and non web apps.
  > ❓ **Likely follow-up:** How do you run background work? Register a hosted service.
What is the default project structure? :: Compare them side by side:
  > `MyApi`
  > _**Program.cs**: appsettings.json · Properties/ · Controllers/_
  > `launchSettings.json`
  > `wwwroot/`
  > `(static files)`
  > Simple: Only wwwroot is served directly to browsers. Everything else is code and configuration that stays on the server.
  > 🎤 **Say it in the interview:** Program.cs, appsettings files, launch settings, controllers and wwwroot for static content.
  > ❓ **Likely follow-up:** Are folder names mandatory? Mostly convention; wwwroot is the default web root.
How are static files served? :: From wwwroot with app.UseStaticFiles() or app.MapStaticAssets().
  > Simple: Images, CSS and scripts need no controller. Put static file handling before authorization if they are public. MapStaticAssets adds compression and fingerprinting at build time.
  > 🎤 **Say it in the interview:** Files in wwwroot are served by static file middleware or static asset mapping.
  > ❓ **Likely follow-up:** How do you protect a private file? Serve it through an authorised endpoint, not from wwwroot.
appsettings.json and launchSettings.json :: appsettings.json holds application settings. launchSettings.json holds local run profiles and is not deployed.
  > Simple: One describes how the application behaves wherever it runs; the other only how your developer machine starts it.
  > 🎤 **Say it in the interview:** appsettings.json is application configuration; launchSettings.json is for local launch profiles.
  > ❓ **Likely follow-up:** Should connection passwords be in appsettings in source control? No.
How does configuration work? Ways to store settings :: Sources are layered; later ones win. Secrets belong in user secrets or Azure Key Vault.
  > `appsettings.json`
  > `appsettings.`
  > `{Environment}.json`
  > `user secrets`
  > `(development)`
  > `environment`
  > Simple: Think of layers of transparent sheets: the top sheet with a value wins. So the same build runs everywhere and the environment supplies differences. In environment variables, __ stands for the : separator.
  > 🎤 **Say it in the interview:** Configuration combines several providers in order, with later ones overriding earlier ones.
  > ❓ **Likely follow-up:** How do you set Smtp:Host through an environment variable? Smtp__Host.
How do you read settings? What is the options pattern? :: Compare them side by side:
  > `var name = builder.Configuration["App:Name"];`
  > `builder.Services.Configure<SmtpOptions>(builder.Configuration.GetSection("Smtp"));`
  > `public class Mailer(IOptions<SmtpOptions> options) { }`
  > Simple: The options pattern turns loose string keys into a typed class, which can be validated at startup so a missing value fails early.
  > 🧩 **Example:**
  > `builder.Services.AddOptions<SmtpOptions>()`
  > `.BindConfiguration("Smtp").ValidateDataAnnotations().ValidateOnStart();`
  > 🎤 **Say it in the interview:** Through IConfiguration, or bound to classes consumed with IOptions.
  > ❓ **Likely follow-up:** IOptions, IOptionsSnapshot, IOptionsMonitor? Fixed, per request reload and live change notifications.
How do you use multiple environments? :: Set ASPNETCORE_ENVIRONMENT (Development, Staging, Production), use appsettings.{env}.json and app.Environment.IsDevelopment().
  > Simple: Development shows detailed errors for you; Production hides them from strangers. If the variable is not set, the app assumes Production, which is the safe choice.
  > 🎤 **Say it in the interview:** With the environment variable, environment specific settings files and environment checks.
  > ❓ **Likely follow-up:** Which file wins, appsettings.json or appsettings.Production.json? The environment specific one.
What are routing and attribute routing? :: Matching a URL to an endpoint; attributes such as [Route("api/[controller]")] and [HttpGet("{id:int}")] define it on the code.
  > Simple: [controller] is replaced by the class name without the suffix. Constraints and templates keep URLs predictable.
  > 🎤 **Say it in the interview:** Routing selects an endpoint from the URL and method; attribute routes are declared on controllers and actions.
  > ❓ **Likely follow-up:** What happens if two endpoints match equally? An ambiguous match exception.
What is CORS and how do you fix a CORS error? :: Browsers block pages from reading responses of another origin unless the server allows it. Fix on the server.
  > `builder.Services.AddCors(o => o.AddPolicy("ui", p =>`
  > `p.WithOrigins("https://app.example.com").AllowAnyHeader().AllowAnyMethod()));`
  > `app.UseCors("ui");`
  > Simple: Your React app on one port calling the API on another is "another origin". List the exact origins you trust; do not open everything to silence the error.
  > 🎤 **Say it in the interview:** CORS is the browser rule for cross origin access; configure an allowed origins policy on the server and enable it in the pipeline.
  > ❓ **Likely follow-up:** Why does Postman work when the browser fails? CORS is enforced by browsers only.
What is caching? In memory, distributed, response and output :: Compare them side by side:
  > _**Kind**: Stored · Use_
  > **IMemoryCache**: one server's memory · single instance
  > **IDistributedCache**: Redis, SQL · many instances
  > **HybridCache**: memory plus distributed · modern default choice
  > **Response caching**: client and proxies, by headers · public GET
  > **Output caching**: on the server · cache whole responses
  > Simple: Keep a copy of expensive answers near where they are needed. With two servers, each memory cache differs, so use a shared cache. Always decide when the copy becomes stale.
  > 🧩 **Example:**
  > `var item = await hybrid.GetOrCreateAsync($"product:{id}",`
  > `async ct => await repo.GetAsync(id, ct));`
  > 🎤 **Say it in the interview:** In memory for one instance, distributed for many, HybridCache combining both, and response or output caching for whole responses.
  > ❓ **Likely follow-up:** What is a cache stampede? Many requests recomputing an expired item at once; HybridCache guards against it.
How do you handle errors in ASP.NET Core? :: Developer exception page in development; UseExceptionHandler, IExceptionHandler, ProblemDetails and logging in production.
  > Simple: Users get a safe message and a trace id; logs get the details. Return one consistent error shape from the whole API.
  > 🎤 **Say it in the interview:** Developer pages locally and a central exception handler with ProblemDetails and logging in production.
  > ❓ **Likely follow-up:** Should validation failures be exceptions? Usually not; return 400 responses.
What are Razor Pages? :: Page focused model: each page has a .cshtml file and a PageModel class.
  > Simple: For screens such as forms, keeping the page and its handlers together is simpler than separate controller, action and view.
  > 🎤 **Say it in the interview:** Razor Pages is a page based model with a view file and a PageModel with handler methods.
  > ❓ **Likely follow-up:** What are the handler names? OnGet, OnPost and their async forms.
Session and state in ASP.NET Core :: Session (AddSession, UseSession), TempData, cookies, query strings, hidden fields, HttpContext.Items for one request, and caches.
  > Simple: HTTP forgets, so you choose where to remember. Session stores data on the server keyed by a cookie; with several servers it needs a distributed cache.
  > 🎤 **Say it in the interview:** Session, TempData, cookies, query strings, hidden fields, HttpContext.Items and caches.
  > ❓ **Likely follow-up:** Why can session break behind a load balancer? The next request may reach a server without that memory.
How do you access HttpContext? :: Directly in controllers and middleware; elsewhere inject IHttpContextAccessor (AddHttpContextAccessor).
  > Simple: Passing the needed value into a service (such as the user id) is cleaner than letting every service reach into the web request.
  > 🎤 **Say it in the interview:** Directly in controllers and middleware, otherwise through IHttpContextAccessor.
  > ❓ **Likely follow-up:** Can you use HttpContext in a background task after the response? No, copy the values you need first.
What is CSRF and how do you prevent it? :: Another site makes your signed in browser send a request. Prevent with anti forgery tokens ([ValidateAntiForgeryToken]) and SameSite cookies.
  > Simple: Your browser attaches cookies automatically, even when a different site triggers the request. A secret token that the other site cannot read proves the request came from your page. APIs that use bearer tokens in headers are much less exposed.
  > 🎤 **Say it in the interview:** CSRF abuses automatically sent credentials; anti forgery tokens and SameSite cookies prevent it.
  > ❓ **Likely follow-up:** CSRF or XSS: which runs script on your site? XSS.
Can ASP.NET apps run in Docker? :: Yes. ASP.NET Core runs in Linux or Windows containers; dotnet publish /t:PublishContainer can build the image.
  > Simple: A container packages the app with everything it needs, so it behaves the same everywhere.
  > 🧩 **Example:**
  > `FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build`
  > `WORKDIR /src`
  > `COPY . .`
  > `RUN dotnet publish -c Release -o /app`
  > `FROM mcr.microsoft.com/dotnet/aspnet:10.0`
  > 🎤 **Say it in the interview:** Yes, with official runtime images, typically using a multi stage build.
  > ❓ **Likely follow-up:** Why two stages? The final image has only the runtime, so it is smaller. CHAPTER 14
