# Web Forms and ADO.NET, deeper
track: dotnet
order: 24
source: .NET Interview Questions Part II (reworded)

Use of Response.Output.Write? :: Writes formatted text straight to the response, like String.Format.
In which event is ViewState available? :: After Init, loaded during LoadViewState before Load.
Base class of all web forms? :: System.Web.UI.Page.
Which validator compares two controls? :: CompareValidator.
What is ViewState? :: A hidden field that keeps control values across postbacks.
How long does ViewState last? :: Only for that page across its postbacks. It is lost when you navigate away.
Types of validators? :: Required, Compare, Range, RegularExpression, Custom and ValidationSummary.
How to add an event handler? :: Wire it in markup (OnClick="Handler") or in code with +=.
Cache part of a page? :: Fragment caching, using a user control with an OutputCache directive.
Can a web app run without web.config? :: Yes, defaults from machine.config apply.
Different language files in App_Code? :: Not directly. Use sub-folders registered per language in config.
What is protected configuration? :: Encrypting sections of web.config, such as connection strings.
How to send email in ASP.NET? :: Use SmtpClient and MailMessage (or a library like MailKit) with SMTP settings.
How to stop browser caching of a page? :: Set Response.Cache to NoCache and NoStore, or use no-cache headers.
Best way to validate on a page? :: Validate on the client for speed and again on the server for safety.
Events in global.asax? :: Application_Start, Session_Start, Application_Error, Session_End, Application_End and request events.
Which protocol calls a web service? :: SOAP over HTTP (or REST over HTTP for newer ones).
What is role-based security? :: Granting access by the roles a user belongs to.
How to apply themes? :: Set the Theme attribute on the page or in web.config.
What is RedirectPermanent? :: A redirect that sends HTTP 301, telling browsers and search engines the move is permanent.
Advantages of Passport authentication? :: Single sign-on across sites with one account. It is now retired.
ASP.NET security controls? :: Login, LoginView, LoginStatus, LoginName, PasswordRecovery and CreateUserWizard.
How to register JavaScript for controls? :: Use ClientScript.RegisterStartupScript or RegisterClientScriptBlock.
Built-in objects in ASP.NET? :: Request, Response, Server, Session, Application and Cache.
What is the appSettings section? :: Key-value settings in web.config that code reads through ConfigurationManager.
Namespaces for localisation? :: System.Globalization and System.Resources.
Types of cookies? :: Session (temporary) and persistent cookies.
Web service file extension? :: .asmx.
Can one app mix WebForms and MVC? :: Yes.
Multiple web.config files? :: Yes, one per folder, and child settings override parent ones.
web.config versus machine.config? :: web.config applies to one app. machine.config applies to all .NET apps on the machine.
What is cross-page posting? :: A page posting its data to a different page through PostBackUrl.
What is object pooling? :: Reusing created objects instead of making new ones each time.
What is connection pooling? :: Keeping open database connections ready for reuse so opening one is cheap.
DataReader versus DataSet? :: DataReader is a fast, forward-only, connected stream. DataSet is an in-memory, disconnected copy that can hold many tables.
Parts of an ADO.NET data provider? :: Connection, Command, DataReader and DataAdapter.
Can a DataSet load several tables? :: Yes, it holds a collection of DataTables with relations.
Layers of ADO.NET? :: The connected layer (provider objects) and disconnected layer (DataSet).
Key System.Data classes? :: DataSet, DataTable, DataRow, DataColumn, DataView and DataRelation.
Data providers in ADO.NET? :: SqlClient, OleDb, Odbc and Oracle (plus others).
ExecuteScalar versus ExecuteNonQuery? :: ExecuteScalar returns the first value of the first row. ExecuteNonQuery returns the number of rows affected.
Which method returns a single value? :: ExecuteScalar.
