# Book · Advanced: DevOps, monitoring and cost
track: azure
order: 59
tags: book
source: Shan's Azure Book (Books section)

How do you structure Bicep for several environments? :: Modules plus parameter files.
  > `module app 'modules/web.bicep' = {`
  > `name: 'web'`
  > `params: { env: env, sku: env == 'prod' ? 'P1v3' : 'B1' }`
  > `}`
  > `az deployment group what-if -g rg-shop-prod -f main.bicep -p prod.bicepparam`
  > Simple: Same templates, different parameters. Run what-if in the pipeline and require approval for production.
  > 🎤 **Say it in the interview:** Reusable modules, per environment parameters and previewed deployments.
  > ❓ **Likely follow-up:** Where do secrets go in parameters? Referenced from Key Vault, never committed.
How do you secure a CI/CD pipeline? :: Protected branches, least privilege connections, federation, secret scanning, dependency checks, pinned actions and approvals.
  > Simple: A pipeline can change production, so whoever controls it controls production. Treat pipeline files as sensitive code.
  > 🎤 **Say it in the interview:** Restrict who and what can deploy, remove long lived secrets and verify dependencies.
  > ❓ **Likely follow-up:** Why pin a third party action to a commit? So its content cannot change under you.
What alerts would you set for a web API? :: Error rate, latency percentile, availability, saturation, queue depth and cost.
  > Simple: Alert on what users feel and what needs action. Too many noisy alerts get ignored. Give every alert an owner and a short runbook.
  > 🎤 **Say it in the interview:** Symptom based alerts on errors, latency and availability, plus capacity signals.
  > ❓ **Likely follow-up:** What is an SLO? A target such as 99.9 percent successful requests.
Write KQL to find slow dependencies :: Compare them side by side:
  > `dependencies`
  > `| where timestamp > ago(24h)`
  > `| summarize calls = count(), p95 = percentile(duration, 95), failed = countif(success == false)`
  > `by target, name`
  > `| where calls > 100`
  > `| order by p95 desc`
  > Simple: Percentiles show the slow tail that averages hide. Filtering by call count avoids noise.
  > 🎤 **Say it in the interview:** Group dependency calls and rank by 95th percentile.
  > ❓ **Likely follow-up:** How do you follow one request? Filter by operation_Id across tables.
How do you control Application Insights cost? :: Sampling, log levels, daily cap, retention settings and removing noisy telemetry.
  > Simple: Find what produces the volume first, using usage queries by table. A cap stops ingestion, so you may lose data during an incident.
  > 🎤 **Say it in the interview:** Reduce noise and sample, while keeping errors and key signals.
  > ❓ **Likely follow-up:** Which table is often the largest? Traces, from verbose logging.
How do you reduce an Azure bill? :: Find, remove, right size, commit and automate.
  > `Cost Analysis`
  > `delete`
  > `unused`
  > `right size`
  > `reservations`
  > `or savings plan`
  > Simple: Look for stopped but not deallocated VMs, orphaned disks and addresses, oversized tiers and chatty cross region traffic. Shut development environments at night.
  > 🎤 **Say it in the interview:** Visibility with tags, remove waste, size correctly, use commitments for steady load and set budgets.
  > ❓ **Likely follow-up:** What are spot VMs? Cheap capacity that can be taken back at short notice.
What is the Well-Architected Framework and the Cloud Adoption :: Well-Architected guides the design of a workload; Cloud Adoption guides an organisation's move to the cloud.
  > Simple: A landing zone is a prepared set of subscriptions, networking, identity and policy where teams deploy safely.
  > 🎤 **Say it in the interview:** One is for workload quality, the other for organisational adoption.
  > ❓ **Likely follow-up:** What is Azure Advisor? A service giving recommendations on cost, security, reliability and performance.
What migration strategies are there? :: Rehost, refactor, rearchitect, rebuild, replace or retire.
  > Simple: Lift and shift (rehost) is quickest but keeps old problems. Choose per application by value and effort. Assess with Azure Migrate.
  > 🎤 **Say it in the interview:** I choose per workload, balancing speed with long term benefit.
  > ❓ **Likely follow-up:** What is the first step? Inventory and dependency assessment.
How do you do disaster recovery drills? :: Rehearse failover on a schedule, measure actual RTO and RPO and fix gaps.
  > Simple: Include DNS, secrets, permissions and people. Backups are proven only by restoring them. Azure Chaos Studio can inject failures.
  > 🎤 **Say it in the interview:** Regular tested failover and restore with documented runbooks.
  > ❓ **Likely follow-up:** Backup or replication? Both; replication copies mistakes too.
How do you use AI models safely in an Azure app? :: Compare them side by side:
  > _**user**: your API · content · model with · filter and log_
  > `safety   retrieved data`
  > Simple: Authenticate with managed identity, apply user permissions during retrieval, limit tokens per user, treat model output as untrusted, guard against prompt injection and monitor quality and cost.
  > 🎤 **Say it in the interview:** Server side mediation, least privilege data access, safety filters, quotas and monitoring.
  > ❓ **Likely follow-up:** How do you handle 429 from a model deployment? Backoff using Retry-After, queue work or add capacity.
How does API Management cache and rate limit? :: With policies.
  > `<inbound>`
  > `<validate-jwt header-name="Authorization">...</validate-jwt>`
  > `<rate-limit-by-key calls="100" renewal-period="60" counter-key="@(context.Subscription.Id)" />`
  > `<cache-lookup vary-by-developer="false" vary-by-developer-groups="false" />`
  > `</inbound>`
  > `<outbound><cache-store duration="60" /></outbound>`
  > Simple: Policies run in inbound, backend, outbound and error sections. Vary the cache correctly so one caller never receives another's data.
  > 🎤 **Say it in the interview:** Declarative policies apply security, limits and caching at the gateway.
  > ❓ **Likely follow-up:** Where do you handle errors? The on-error section.
What are health probes and why do they matter? :: The platform asks "are you healthy?" and stops sending traffic or restarts.
  > Simple: A probe that always returns 200 hides failures; one that checks every dependency can take all instances out when one shared service blips. Choose what truly prevents serving.
  > 🎤 **Say it in the interview:** Probes drive routing and restarts, so they must reflect real ability to serve.
  > ❓ **Likely follow-up:** Liveness or readiness for a database check? Readiness, with care.
How do you manage configuration across environments? :: Same artifact, different configuration supplied by the environment.
  > _**one build**: dev settings · test settings · prod settings_
  > Simple: Use app settings, App Configuration with labels and Key Vault references. Never rebuild per environment, or you test one thing and ship another.
  > 🎤 **Say it in the interview:** Externalise configuration and promote an unchanged artifact.
  > ❓ **Likely follow-up:** What is a Key Vault reference in App Service? An app setting whose value is read from the vault.
How do you handle transient faults in cloud applications? :: Retry with exponential backoff and jitter, with timeouts and a circuit breaker.
  > `builder.Services.AddHttpClient<PaymentClient>().AddStandardResilienceHandler();`
  > _**call fails**: wait, longer · retry a few · open circuit,_
  > `each time        times        fail fast`
  > Simple: Brief failures are normal in the cloud. Retrying instantly and forever makes an outage worse. Jitter adds randomness so clients do not retry together. Only retry operations that are safe to repeat. Azure SDKs already retry, so avoid stacking retries at several layers.
  > 🎤 **Say it in the interview:** Bounded retries with backoff and jitter for safe operations, protected by timeouts and a circuit breaker.
  > ❓ **Likely follow-up:** Should you retry a 400 response? No, the request itself is wrong.
How do you change a database schema without downtime? :: Expand, migrate, then contract.
  > `add new column`
  > `write to both`
  > `backfill old rows`
  > `read new`
  > `remove old later`
  > Simple: During a rolling release or slot swap, old and new code run together, so the schema must satisfy both. Renaming a column in one step breaks the old version.
  > 🎤 **Say it in the interview:** Make backward compatible changes in stages and remove old structures only after all code has moved.
  > ❓ **Likely follow-up:** Why not run migrations at app startup? Several instances may run them at once, and the app would need schema change rights.
What is cache stampede and how do you prevent it? :: Many requests miss the cache together and all hit the database.
  > `popular key  1000 misses     database`
  > `expires                  overloaded`
  > Simple: Let one caller rebuild the value while others wait or get the old one, add random variation to expiry times and refresh popular keys early. .NET HybridCache helps with this.
  > 🎤 **Say it in the interview:** Protect the database with single rebuild, staggered expiry and early refresh.
  > ❓ **Likely follow-up:** What is cache penetration? Repeated requests for data that does not exist; cache the empty result briefly.
How do you deliver real-time updates to browsers on Azure? :: Azure SignalR Service or Web PubSub manages the connections.
  > _**worker finishes**: API publishes · SignalR · connected_
  > `Service     browsers`
  > Simple: Holding thousands of open connections on your own web servers makes scaling hard. The managed service holds them, so your app only sends messages. Handle reconnection and authorise who joins which group.
  > 🎤 **Say it in the interview:** A managed real-time service offloads connections and fan out.
  > ❓ **Likely follow-up:** SignalR Service or Web PubSub? SignalR for apps using the SignalR library; Web PubSub for plain WebSockets.
How do scaling and identity work in AKS? :: Pods scale with the Horizontal Pod Autoscaler or KEDA; nodes with the cluster autoscaler; pods reach Azure through workload identity.
  > _**more load**: more pods · pods pending · more nodes_
  > Simple: Pod scaling relies on resource requests being set. Workload identity links a Kubernetes service account to a managed identity, so no secret is stored in the cluster.
  > 🎤 **Say it in the interview:** Scale pods and nodes separately and use workload identity for access.
  > ❓ **Likely follow-up:** Why do pods stay Pending? No node has enough resources or a rule blocks scheduling.
How do you manage connections to Azure Database for :: Pool and reuse connections.
  > `many app   PgBouncer or  few database`
  > `instances     app pool   connections`
  > Simple: Each PostgreSQL connection uses server memory, so hundreds of instances can exhaust it. Use the built in PgBouncer on supported tiers, keep transactions short and register one data source in the app.
  > 🎤 **Say it in the interview:** Connection pooling keeps connection counts within server limits.
  > ❓ **Likely follow-up:** What happens during failover? Connections drop, so the app must reconnect and retry. CHAPTER 21 Quick scenarios: resources and compute Short situation questions. Name the service, then give one reason.
