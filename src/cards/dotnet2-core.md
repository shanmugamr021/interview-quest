# ASP.NET Core, deeper
track: dotnet
order: 25
source: .NET Interview Questions Part II (reworded)

What is a host in ASP.NET Core? :: The object that owns the app's lifetime, configuration, DI, logging and server.
~~ duplicate, kept as: What are the Generic Host and Web Host? (book-dotnet-07-web-services-and-wcf.md)
What are servers in ASP.NET Core? :: Kestrel (default), HTTP.sys on Windows, and IIS integration. They receive requests and pass them to the app.
How does configuration work? :: Providers (JSON, env vars, command line, secrets) are layered, and later ones override earlier ones.
How to read values from appsettings.json? :: Inject IConfiguration and use configuration["Key"] or GetSection.
~~ duplicate, kept as: What is the Options pattern? (dotnet3-modern-csharp.md)
~~ duplicate, kept as: How do you use multiple environments? (book-dotnet-07-web-services-and-wcf.md)
~~ duplicate, kept as: How are static files served? (book-dotnet-07-web-services-and-wcf.md)
Session and state management? :: Use session (with distributed cache), cookies, TempData, query strings and the cache.
Can ASP.NET Core run in Docker? :: Yes, and it is a common way to deploy it.
What is response caching? :: Sets cache headers so browsers and proxies reuse responses, plus optional server-side caching middleware.
What is in-memory cache? :: IMemoryCache, a cache in the app server's own memory.
What is distributed caching? :: A cache shared by all servers, such as Redis or SQL Server through IDistributedCache.
~~ duplicate, kept as: What is CSRF and how do you prevent it? (book-dotnet-07-web-services-and-wcf.md)
~~ duplicate, kept as: How do you access HttpContext? (book-dotnet-07-web-services-and-wcf.md)
