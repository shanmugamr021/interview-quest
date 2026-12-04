# ASP.NET Core, deeper
track: dotnet
order: 25
source: .NET Interview Questions Part II (reworded)

What is a host in ASP.NET Core? :: The object that owns the app's lifetime, configuration, DI, logging and server.
Generic host versus web host? :: The generic host runs any app type (workers and web). The web host was the web-only predecessor.
What are servers in ASP.NET Core? :: Kestrel (default), HTTP.sys on Windows, and IIS integration. They receive requests and pass them to the app.
How does configuration work? :: Providers (JSON, env vars, command line, secrets) are layered, and later ones override earlier ones.
How to read values from appsettings.json? :: Inject IConfiguration and use configuration["Key"] or GetSection.
What is the options pattern? :: Bind a config section to a strongly typed class and inject it via IOptions<T>.
How to use multiple environments? :: Set ASPNETCORE_ENVIRONMENT and use appsettings.{Environment}.json and env checks.
How are static files served? :: UseStaticFiles middleware over the wwwroot folder.
Session and state management? :: Use session (with distributed cache), cookies, TempData, query strings and the cache.
Can ASP.NET Core run in Docker? :: Yes, and it is a common way to deploy it.
What is response caching? :: Sets cache headers so browsers and proxies reuse responses, plus optional server-side caching middleware.
What is in-memory cache? :: IMemoryCache, a cache in the app server's own memory.
What is distributed caching? :: A cache shared by all servers, such as Redis or SQL Server through IDistributedCache.
What is CSRF and how to prevent it? :: A forged request that rides on a user's logged-in session. Prevent with anti-forgery tokens and SameSite cookies.
How to access HttpContext? :: Inject IHttpContextAccessor, or use the HttpContext property in controllers and middleware.
