# Book · Advanced: compute and architecture
track: azure
order: 56
tags: book
source: Shan's Azure Book (Books section)

How do you choose between App Service, Functions, Container :: Compare them side by side:
  > `need an event`
  > `handler? Functions`
  > `web app, no`
  > `container? App Service`
  > `containers, less`
  > `ops? Container Apps`
  > Simple: Also weigh team skill, startup latency, networking and cost at your expected load. AKS gives most control and the most work.
  > 🎤 **Say it in the interview:** I choose the simplest platform that satisfies scaling, networking and operational needs.
  > ❓ **Likely follow-up:** When is AKS justified? Many services, custom networking or Kubernetes tooling with a team able to run it.
What are the Functions hosting plans and their trade offs? :: Compare them side by side:
  > _**Plan**: Strength · Watch_
  > **Flex Consumption**: pay per use, VNet, scale · regional availability
  > **Premium**: warm instances, long runs · baseline cost
  > **Dedicated**: use existing App Service plan · no event scaling like serverless
  > **Container Apps**: functions as containers · more setup
  > Simple: Timeouts differ per plan, and an HTTP request is also limited by the front end load balancer to about 230 seconds.
  > 🎤 **Say it in the interview:** I pick by latency, networking, duration and cost.
  > ❓ **Likely follow-up:** How do you handle a 10 minute HTTP job? Return 202 and process asynchronously.
What is Durable Functions? :: Stateful workflows in code: chaining, fan out and fan in, waiting for people.
  > `[Function("Order")]`
  > `public static async Task Run([OrchestrationTrigger] TaskOrchestrationContext ctx) {`
  > `var id = ctx.GetInput<int>();`
  > `await ctx.CallActivityAsync("Reserve", id);`
  > `await ctx.CallActivityAsync("Charge", id);`
  > `await ctx.CallActivityAsync("Notify", id);`
  > _**start**: activity 1 · checkpoint · activity 2 · done_
  > Simple: The orchestrator replays its code to rebuild state, so it must be deterministic: no current time, random values or direct I/O inside it. Put those in activities.
  > 🎤 **Say it in the interview:** Durable Functions orchestrates long running processes with automatic state and checkpoints.
  > ❓ **Likely follow-up:** How do you get the current time in an orchestrator? From the context, not DateTime.Now.
How do Functions scale and how do you control it? :: The platform adds instances based on the trigger's load.
  > `// host.json`
  > `{ "version": "2.0", "extensions": { "serviceBus": { "maxConcurrentCalls": 8 } } }`
  > Simple: Unlimited scale can crush a small database. Limit concurrency and maximum instances to protect downstream systems.
  > 🎤 **Say it in the interview:** Scaling is event driven; I cap concurrency and instances where dependencies are limited.
  > ❓ **Likely follow-up:** What is batch size for? How many messages are processed together.
How do you make a function idempotent? :: Record what has been processed.
  > `try { await db.Processed.AddAsync(new(msg.MessageId)); await db.SaveChangesAsync(); }`
  > `catch (DbUpdateException) { return; } // unique key: already handled`
  > Simple: Messages can be delivered again after a timeout or crash. Do the marker and the business change in one transaction where possible, otherwise a crash between them loses work.
  > 🎤 **Say it in the interview:** A unique key for each message and atomic recording prevent double effects.
  > ❓ **Likely follow-up:** Why not check with a SELECT first? Two instances can pass the check together.
What is App Service VNet integration and private endpoint? :: VNet integration is for outbound calls from the app into a network. A private endpoint is for inbound access to the app.
  > _**client**: private · app · VNet · private DB_
  > `endpoint       integration`
  > Simple: People often enable one and expect the other. Remember which direction each handles.
  > 🎤 **Say it in the interview:** Integration gives the app outbound private access; private endpoint exposes it privately.
  > ❓ **Likely follow-up:** How do you block public access? Disable public network access and use the private endpoint.
How does App Service autoscale differ from automatic scaling? :: Rule based autoscale follows metrics and schedules you define; automatic scaling lets the platform add instances based on HTTP traffic.
  > Simple: Rules give control; automatic is simpler for spiky web load. Either way the app must be stateless and start quickly.
  > 🎤 **Say it in the interview:** Autoscale is rules driven, automatic scaling is platform driven.
  > ❓ **Likely follow-up:** Which metric besides CPU? Memory, HTTP queue length or request count.
What are blue green, canary and rolling deployments? :: Compare them side by side:
  > _**Strategy**: Idea_
  > **Blue green**: two environments, switch traffic
  > **Canary**: small share first
  > **Rolling**: replace instances gradually
  > Simple: Slots give blue green, Container Apps revisions give canary and Kubernetes does rolling by default. All need old and new versions to work with the same database.
  > 🎤 **Say it in the interview:** Choose by risk and cost; always keep database changes compatible.
  > ❓ **Likely follow-up:** What triggers rollback? Error rate or latency beyond a threshold.
How do you run background jobs on Azure? :: Functions, Container Apps jobs, WebJobs, or a worker service.
  > _**Job**: Option_
  > **on a schedule**: timer function, scheduled job
  > **on messages**: queue trigger, KEDA worker
  > **long batch**: Container Apps job, Batch
  > Simple: Consider duration, retries and whether only one copy may run.
  > 🎤 **Say it in the interview:** I match the job's trigger and duration to a managed runner.
  > ❓ **Likely follow-up:** How do you ensure a single run? A singleton trigger, lease or lock.
How do you design a multi region application? :: Compare them side by side:
  > _**Front Door**: region A active · replicate data · region B_
  > `standby or active`
  > Simple: Compute is easy to duplicate; data is the hard part. Decide RPO, replication method, who writes and how failover and failback happen. Also duplicate secrets, configuration and pipelines.
  > 🎤 **Say it in the interview:** Global routing, duplicated stateless tiers and a deliberate data replication and failover plan.
  > ❓ **Likely follow-up:** What limits active active writes? Conflict handling and latency.
What is the difference between RTO, RPO and SLA? :: RTO is allowed downtime, RPO is allowed data loss, SLA is the provider's availability commitment.
  > Simple: SLAs of chained services multiply: two services at 99.9% in series give about 99.8%. Redundancy in parallel improves it.
  > 🎤 **Say it in the interview:** RTO and RPO are my objectives; SLA is the contract of a service.
  > ❓ **Likely follow-up:** Does an SLA mean it never fails? No, it defines credits when targets are missed.
What are common cloud design patterns? :: Retry, circuit breaker, queue based load levelling, competing consumers, cache aside, strangler fig, saga, throttling and valet key.
  > `spike of         queue  steady`
  > `requests                workers`
  > Simple: Name the problem each solves. Valet key is giving a client a SAS so it uploads straight to storage.
  > 🎤 **Say it in the interview:** These patterns address resilience, scale and migration problems.
  > ❓ **Likely follow-up:** Which smooths traffic spikes? Queue based load levelling. CHAPTER 18
