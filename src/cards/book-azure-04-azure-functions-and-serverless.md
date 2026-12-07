# Book · Azure Functions and serverless
track: azure
order: 43
tags: book
source: Shan's Azure Book (Books section)

What are Azure Functions and why use them? :: Event driven code that runs on demand and scales automatically.
  > Simple: Typical uses: resize an image when it is uploaded, process a queue message, run a nightly job, or expose a small API. You avoid keeping a server running for work that happens occasionally.
  > 🎤 **Say it in the interview:** Functions is serverless compute for event driven tasks with automatic scaling.
  > ❓ **Likely follow-up:** Where would you not use it? Long running, constant heavy workloads or very latency sensitive paths without warm instances.
Why not put that code inside the main application? :: Separate scaling, isolation and independent deployment.
  > Simple: If report generation runs inside your website, a big report steals CPU from users. As a function it scales on its own and a crash does not take the site down. The cost is one more thing to deploy and monitor, so do not split tiny logic without a reason.
  > 🎤 **Say it in the interview:** To decouple background or bursty work from the main app.
  > ❓ **Likely follow-up:** How do they communicate? Usually through a queue or event.
What is serverless? Is it really without servers? :: Servers are there; the provider provisions, patches and scales them.
  > Simple: The signs of serverless are no server management, automatic scaling (often to zero) and billing by use. A new instance takes time to start, called a cold start.
  > 🎤 **Say it in the interview:** Serverless hides infrastructure and charges for consumption; it is not the absence of servers.
  > ❓ **Likely follow-up:** How do you reduce cold starts? Always ready or pre warmed instances.
What are triggers and bindings? :: A trigger starts the function (exactly one). Bindings connect inputs and outputs without plumbing code. Event Grid, Event Hubs events
  > _**Trigger**: Starts on_
  > **HTTP**: web request
  > **Timer**: schedule
  > **Queue, Service Bus**: message
  > **Blob**: file change
  > **Cosmos DB**: change feed
  > Simple: The trigger is the doorbell. A binding is like having the parcel already placed on your table: you receive the object instead of writing code to fetch it.
  > 🎤 **Say it in the interview:** A function has one trigger and optional input and output bindings.
  > ❓ **Likely follow-up:** Which expression runs every day at 2 am? 0 0 2 * * * in the six field format.
How do you write a function? Show an example :: .NET isolated worker model:
  > `public class Orders(ILogger<Orders> log) {`
  > `[Function("GetOrder")]`
  > `public IActionResult Run(`
  > `[HttpTrigger(AuthorizationLevel.Function, "get", Route = "orders/{id:int}")] HttpRequest req, int id)`
  > `{`
  > `log.LogInformation("Order {Id}", id);`
  > Simple: The attribute names the function, the trigger attribute says what starts it and the method is the work. Use dependency injection for services, and keep secrets in settings or Key Vault.
  > 🎤 **Say it in the interview:** I write a method with a trigger attribute, inject dependencies, test locally with Core Tools and deploy through a pipeline.
  > ❓ **Likely follow-up:** What is the isolated worker model? Your code runs in its own process, separate from the Functions host. Support for the older in-process model ended on 10 November 2026.
How do you deploy a function? :: Compare them side by side:
  > `func azure functionapp publish my-func-app`
  > Simple: In teams, a pipeline builds, tests and deploys, and the function app and its storage are created with Bicep or Terraform. Application settings supply configuration per environment.
  > 🎤 **Say it in the interview:** Through CI/CD, or Core Tools and IDE publishing for development.
  > ❓ **Likely follow-up:** Where do local settings live? local.settings.json, which should not be committed with secrets.
Which Azure services are serverless? :: Functions, Logic Apps (consumption), Event Grid, Container Apps (scale to zero), the serverless tiers of Azure SQL Database and Cosmos DB.
  > Simple: "Serverless" is a way of consuming a service, so one product may offer both serverless and provisioned options.
  > 🎤 **Say it in the interview:** Compute, workflow, eventing and some data services offer serverless consumption.
  > ❓ **Likely follow-up:** When is provisioned cheaper? With steady, high use.
Function and Function App: difference :: A function is one piece of code with a trigger. A function app hosts one or more functions that share settings, plan and deployment.
  > `Function App`
  > _**Function: HTTP**: Function: Timer · Function: Queue_
  > Simple: Group functions that belong together and scale similarly. Hosting plans include Flex Consumption (recommended for new serverless apps), Premium, Dedicated and Container Apps.
  > 🎤 **Say it in the interview:** The app is the deployment and scaling unit; functions are the individual handlers inside it.
  > ❓ **Likely follow-up:** Do functions in one app share environment variables? Yes.
What are Azure Logic Apps? :: Low code workflows built from triggers, steps and many ready connectors.
  > `email        save   update  notify`
  > `arrives  attachment  record  Teams`
  > Simple: You design the flow visually instead of coding every connection. Useful for integrating systems such as mail, ERP and SaaS tools.
  > 🎤 **Say it in the interview:** Logic Apps automates workflows and integrations with connectors and little code.
  > ❓ **Likely follow-up:** Consumption or Standard? Pay per action, or a hosted plan with more control and networking.
