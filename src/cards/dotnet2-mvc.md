# ASP.NET MVC, deeper
track: dotnet
order: 23
source: .NET Interview Questions Part II (reworded)

Which assembly holds MVC? :: System.Web.Mvc.
Can a view be shared across controllers? :: Yes, place it in the Views/Shared folder.
What is a route and the default route? :: A route maps a URL pattern to a controller action. The default is {controller}/{action}/{id} with Home/Index.
Where are routing rules defined? :: In RouteConfig (App_Start), plus attributes in code.
What is a validation summary? :: A helper that lists all validation errors in one place on the page.
Razor versus ASPX view engine? :: Razor uses a short @ syntax and is cleaner. ASPX uses <% %> tags.
Main Razor syntax rules? :: Code starts with @, blocks use @{ }, text is HTML-encoded by default and expressions need no closing tag.
How to implement forms authentication? :: Set authentication mode to Forms, sign in with FormsAuthentication and protect actions with [Authorize].
How to register an area? :: Add an AreaRegistration class and call AreaRegistration.RegisterAllAreas at startup.
Why display modes? :: To serve different views for different devices, such as Index.Mobile.cshtml.
What are route constraints? :: Rules that limit which values a route parameter may match, like only digits.
Folders in an MVC solution? :: Controllers, Models, Views, App_Start, Content, Scripts and App_Data.
Ways to handle errors in MVC? :: try/catch, HandleError filter, OnException, Application_Error and custom error pages.
What is _ViewStart? :: A file whose code runs before each view, usually setting the default layout.
How to make a custom error page? :: Set customErrors in config or add an error controller and view, then redirect to them on failure.
What is server-side validation? :: Checking input on the server (ModelState, data annotations) because client checks can be bypassed.
What is remote validation? :: A client-side style check that calls a controller action through AJAX, such as testing if a username is taken.
What is RenderSection? :: Declares a named place in a layout where views can inject their own content.
What is NonAction? :: An attribute that stops a public method from being treated as an action.
How is the route table created? :: Routes are added to RouteTable.Routes during application start.
Two places routing settings must exist? :: In web.config (the UrlRoutingModule) and in Global.asax (route registration).
What does the default route do? :: Maps unspecified URLs to Home/Index and parses the id.
Routes in WebForms versus MVC? :: WebForms routes map to a page file. MVC routes map to a controller and action.
In what order do filters run? :: Authorization, action, result, then exception filters when an error occurs.
Which filter runs first? :: Authorization filters.
At what levels can filters apply? :: Globally, per controller, or per action.
Can you create custom filters? :: Yes, derive from the filter attribute classes or implement the interfaces.
Which filters run last? :: Result filters (and exception filters only if something fails).
Can a filter cancel execution? :: Yes, by setting the filter context's Result, which short-circuits the action.
What filter type is OutputCache? :: An action and result filter that caches output.
Popular MVC view engines? :: Razor and ASPX (Web Forms engine).
Code block start in Razor? :: The @ symbol.
Code block start in ASPX? :: <% %> tags.
What are sections? :: Named regions in layouts, filled in by views.
Razor file extensions? :: .cshtml for C# and .vbhtml for VB.
Comments in Razor? :: @* comment *@
Can WebForms and MVC mix in one app? :: Yes, both can run in the same project with the right routing.
What is a ViewModel for? :: A class shaped to what a view needs, combining data and keeping domain models out of the UI.
What is bundle.config? :: A file defining groups of scripts and styles to bundle and minify in MVC 4.
How to handle exceptions per controller? :: Override OnException or apply an exception filter attribute.
Does TempData survive another request? :: It lasts until read, then is removed, usually surviving one redirect.
What does TempData.Keep do? :: Marks an item to stay for another request.
What does TempData.Peek do? :: Reads the value without marking it for deletion.
What are child actions? :: Actions called from a view with Html.Action, used for reusable parts of a page. Marked with [ChildActionOnly].
Unit testing tools for MVC? :: NUnit, xUnit or MSTest with a mocking library such as Moq.
Can you use Razor in JavaScript? :: Yes in a .cshtml page, since the server fills values in before the script reaches the browser.
How to return a string from an action? :: Return Content("text") or a string from a ContentResult.
How to return JSON from an action? :: Return Json(data) (JsonResult) or Ok(data) in Web API.
Authorization filter example? :: [Authorize], or a custom attribute that implements IAuthorizationFilter.
What are data annotation validators? :: Attributes like Required, StringLength, Range and RegularExpression that enforce rules on model properties.
What are exception filters? :: Filters that handle unhandled exceptions from actions, like HandleError.
MVC or WebForms for TDD? :: MVC, because controllers are plain classes and easier to test.
