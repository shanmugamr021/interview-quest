# More design patterns, Web API and WCF
track: dotnet
order: 26
source: .NET Interview Questions Part II (reworded)

What is the Prototype pattern? :: Create new objects by cloning an existing one instead of building from scratch.
What is the Builder pattern? :: Builds a complex object step by step, separating construction from the final representation.
What is the Adapter pattern? :: Wraps one class so it matches the interface another part expects.
What is the Bridge pattern? :: Separates an abstraction from its implementation so each can change independently.
What is the Composite pattern? :: Treats single objects and groups of objects the same way in a tree.
What is the Decorator pattern? :: Adds behaviour to an object by wrapping it, without changing its class.
What is the Facade pattern? :: One simple interface in front of a complex subsystem.
What is the Flyweight pattern? :: Shares common state between many small objects to save memory.
What is the Proxy pattern? :: A stand-in object that controls access to another, for lazy loading, caching or security.
Has Web API replaced WCF? :: Not entirely. Web API suits HTTP and REST services. WCF still serves SOAP and non-HTTP transports.
Which protocol does Web API support? :: HTTP.
Which .NET versions support Web API? :: .NET Framework 4.0 and above, and ASP.NET Core.
Which library does Web API use for JSON? :: Json.NET (Newtonsoft), and System.Text.Json in ASP.NET Core.
What is the default status for an uncaught exception? :: 500 Internal Server Error.
What is SOAP? :: A strict XML messaging protocol for web services with a defined envelope format.
Benefit of REST in Web API? :: Simple, lightweight, cacheable and works with any HTTP client.
Can Web API be used with Web Forms? :: Yes, in the same project by adding routes for the API.
How to return a view from Web API? :: You don't. Web API returns data. Use an MVC controller for views.
How to register an exception filter globally? :: Add it to the filters collection in HttpConfiguration (GlobalConfiguration.Configuration.Filters).
How to limit an action to HTTP verbs? :: Use attributes like [HttpGet] and [HttpPost].
Who can consume Web API? :: Any client that speaks HTTP: browsers, mobile apps, desktop apps and other services.
What are web services? :: Software functions exposed over a network that other applications call using standard protocols.
Features of web services? :: Platform-independent, language-neutral, use XML or JSON, and work over standard protocols.
Components of a web service? :: SOAP, WSDL, UDDI and the transport.
How does a web service work? :: A client sends a request message to an endpoint and the service replies with a response.
Purpose of XML in web services? :: A neutral format that any platform can read for messages and descriptions.
Benefits of web services? :: Reuse, interoperability, loose coupling and easy integration.
What is interoperability? :: Different systems and technologies can exchange data and work together.
What is loosely coupled architecture? :: Parts depend on contracts, not on each other's internals, so one can change without breaking the rest.
What is HTTP? :: The request-response protocol of the web, built on methods, headers and status codes.
What is WSDL? :: An XML description of a service: its operations, messages and endpoints.
What is UDDI? :: A directory for publishing and finding web services. Rarely used today.
What is WCF? :: Windows Communication Foundation: a framework for building service-oriented apps over many protocols.
Main components of WCF? :: Service contract, data contract, endpoints (address, binding, contract) and a host.
How does WCF work? :: Clients call an endpoint using a binding, and the service model dispatches the call to the service class.
ASMX versus WCF? :: ASMX is HTTP and SOAP only. WCF supports many transports, security options and hosting choices.
Transport schemes in WCF? :: HTTP, TCP, named pipes, MSMQ and peer-to-peer.
Ways to host WCF? :: IIS, WAS, a self-hosting console or Windows service.
WCF address formats? :: Scheme://host:port/path, for example http://localhost:8080/service or net.tcp://host:808/service.
What are duplex contracts? :: Two-way communication where both client and service can call each other.
Instance modes in WCF? :: PerCall, PerSession and Single.
What is SOA? :: Service-oriented architecture: building software from independent, reusable services.
Types of data contracts? :: DataContract with DataMember for serialisation, and the older serialisable and message contracts.
Transaction managers in WCF? :: Lightweight, OleTx and WS-AtomicTransaction.
Namespace used to access WCF? :: System.ServiceModel.
