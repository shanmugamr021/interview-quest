# Azure Data, Messaging, Security & AI

## Q: Service Bus vs Event Grid vs Event Hubs: which should you choose?
id: azure-016
level: advanced
tags: messaging, service-bus, event-grid, event-hubs
- [ ] They are interchangeable
- [x] Service Bus for reliable business messages/commands (queues, topics, sessions, transactions); Event Grid for reactive discrete events (push, pub/sub); Event Hubs for high-throughput telemetry streams
- [ ] Event Hubs is for emails
- [ ] Event Grid guarantees ordered delivery

### Explanation
| Service | Model | Typical use |
| --- | --- | --- |
| **Service Bus** | Message broker (pull), FIFO with sessions, DLQ, duplicate detection | Order processing, commands between services |
| **Event Grid** | Event routing (push), filtering, retries | "Blob created", resource events, webhooks |
| **Event Hubs** | Partitioned log, consumer groups, replay | Telemetry, clickstreams, IoT, Kafka endpoint |

Rule of thumb: **message** = sender expects processing (command); **event** = notification that something happened.

```mermaid
flowchart LR
    B[Blob uploaded] --> EG[Event Grid] --> F[Function: generate thumbnail]
    API[Order API] --> SB[Service Bus topic] --> S1[Billing subscription] & S2[Shipping subscription]
    IoT[Devices] --> EH[Event Hubs] --> SA[Stream Analytics / Fabric]
```

## Q: What do Service Bus sessions provide?
id: azure-017
level: expert
tags: service-bus, ordering
- [ ] User login sessions
- [x] FIFO ordering and exclusive processing for all messages sharing a SessionId, while different sessions are processed in parallel
- [ ] Encryption of messages
- [ ] Unlimited message size

### Explanation
Set `SessionId` (e.g. `orderId` or `customerId`) on messages. A receiver locks a session and gets its messages **in order**; other receivers process other sessions concurrently.

Use when the order of events for an entity matters (Created, Updated, Cancelled). Also supports session state for workflow progress.

```csharp
await sender.SendMessageAsync(new ServiceBusMessage(body) { SessionId = order.Id.ToString() });

var processor = client.CreateSessionProcessor("orders", new ServiceBusSessionProcessorOptions
{
    MaxConcurrentSessions = 8
});
```

Related features: **duplicate detection** (MessageId window), **dead-letter queue**, **scheduled messages**, **transactions** across send/complete.

## Q: How do Cosmos DB partition keys affect performance and cost?
id: azure-018
level: expert
tags: cosmos-db, partitioning
- [ ] Partition keys only affect backups
- [x] Data and throughput are spread by partition key; a high-cardinality, evenly accessed key avoids hot partitions, and queries including the key are single-partition (cheap), others fan out (expensive)
- [ ] You can change the partition key anytime without migration
- [ ] Partition keys must be the id field

### Explanation
Each logical partition (all items with the same key) lives in one physical partition, which has max ~10,000 RU/s and 50 GB.

Good key: **high cardinality**, even read/write distribution, used in most queries (`/tenantId`, `/userId`). Bad: `/country` (hot partition), `/date` (all writes hit today).

- Point read by id + partition key: ~1 RU for 1 KB.
- Cross-partition queries cost more and are slower.
- **Hierarchical partition keys** help multi-tenant scenarios with very large tenants.
- Changing the key requires migrating to a new container.

## Q: What are Cosmos DB consistency levels?
id: azure-019
level: advanced
tags: cosmos-db, consistency
- [ ] Only strong consistency exists
- [x] Strong, Bounded staleness, Session (default), Consistent prefix, Eventual: trading consistency for latency, availability and throughput
- [ ] Consistency is configured per document
- [ ] They control backup frequency

### Explanation
From strongest to weakest:
1. **Strong**: linearizable reads; higher latency, not available with multi-region writes.
2. **Bounded staleness**: reads lag by at most K versions or T time.
3. **Session** (default): read-your-own-writes within a client session; ideal for most user-facing apps.
4. **Consistent prefix**: never see out-of-order writes.
5. **Eventual**: cheapest, may see older data.

Weaker levels cost fewer RUs for reads and give lower latency in global distribution.

## Q: How should an Azure SQL connection be secured in a modern .NET app?
id: azure-020
level: advanced
tags: azure-sql, security, entra
- [ ] Use the sa account with a password in appsettings.json
- [x] Entra ID authentication with managed identity (no password), encrypted connection, private endpoint, least-privilege database roles, and firewall rules disabling public access
- [ ] Disable TLS for performance
- [ ] Share one admin login across apps

### Explanation
```text
Server=tcp:claims-sql.database.windows.net,1433;Database=claims;
Authentication=Active Directory Default;Encrypt=True;TrustServerCertificate=False;
```

```sql
CREATE USER [claims-api] FROM EXTERNAL PROVIDER;      -- the app's managed identity
ALTER ROLE db_datareader ADD MEMBER [claims-api];
ALTER ROLE db_datawriter ADD MEMBER [claims-api];
```

Also: **Microsoft Entra-only authentication** on the server, **private endpoint** with public network access disabled, auditing, Defender for SQL, TDE (on by default), Always Encrypted for sensitive columns, and transient-fault retry (`EnableRetryOnFailure` in EF Core).

## Q: What are Blob Storage access tiers and lifecycle management?
id: azure-021
level: advanced
tags: storage, cost
- [ ] Tiers control replication only
- [x] Hot, Cool, Cold and Archive trade storage cost vs access cost/latency; lifecycle policies automatically move or delete blobs based on age or last access
- [ ] Archive blobs can be read instantly
- [ ] Tiers apply only to queues

### Explanation
| Tier | Storage cost | Access cost | Minimum retention |
| --- | --- | --- | --- |
| Hot | highest | lowest | none |
| Cool | lower | higher | 30 days |
| Cold | lower still | higher | 90 days |
| Archive | lowest | highest, rehydration takes hours | 180 days |

```json
{ "rules": [{ "name": "age-out", "type": "Lifecycle", "definition": {
  "filters": { "blobTypes": ["blockBlob"], "prefixMatch": ["claims-docs/"] },
  "actions": { "baseBlob": {
    "tierToCool": { "daysAfterModificationGreaterThan": 30 },
    "tierToArchive": { "daysAfterModificationGreaterThan": 180 },
    "delete": { "daysAfterModificationGreaterThan": 2555 } } } } }] }
```

## Q: How do you let a browser upload a file directly to Blob Storage securely?
id: azure-022
level: advanced
tags: storage, sas, security
- [ ] Put the storage account key in the React app
- [x] The API issues a short-lived, narrowly scoped SAS (ideally a user delegation SAS signed with Entra credentials) for one blob with create/write permission; the browser uploads directly
- [ ] Make the container public
- [ ] Stream all files through the API always

### Explanation
```csharp
var service = new BlobServiceClient(new Uri(accountUrl), new DefaultAzureCredential());
var key = await service.GetUserDelegationKeyAsync(DateTimeOffset.UtcNow, DateTimeOffset.UtcNow.AddMinutes(15));

var sas = new BlobSasBuilder
{
    BlobContainerName = "uploads",
    BlobName = $"{userId}/{Guid.NewGuid()}.pdf",
    Resource = "b",
    ExpiresOn = DateTimeOffset.UtcNow.AddMinutes(10),
};
sas.SetPermissions(BlobSasPermissions.Create | BlobSasPermissions.Write);
var uri = new BlobUriBuilder(blobUri) { Sas = sas.ToSasQueryParameters(key, accountName) }.ToUri();
```

Benefits: API doesn't carry large payloads. Add CORS on the storage account, validate files afterwards (Event Grid "BlobCreated" + malware scanning with Defender for Storage).

## Q: What is the difference between Azure RBAC and Microsoft Entra roles?
id: azure-023
level: advanced
tags: identity, rbac, entra
- [ ] They are the same thing
- [x] Azure RBAC controls access to Azure resources (subscriptions, storage, Key Vault data) at a scope; Entra roles control directory administration (users, app registrations, Global Admin)
- [ ] Entra roles control VM access only
- [ ] RBAC only applies to SQL Server

### Explanation
- **Azure RBAC**: role assignment = security principal + role definition + **scope** (management group, subscription, RG, resource). Examples: Owner, Contributor, Reader, `Storage Blob Data Reader`, `Key Vault Secrets User`. Control plane vs **data plane** roles matter: Contributor on storage does not automatically read blob data via Entra auth.
- **Entra ID roles**: Global Administrator, Application Administrator, User Administrator.

Best practice: least privilege, groups instead of individuals, **PIM** for just-in-time elevation, custom roles when built-ins are too broad.

## Q: How does the OAuth 2.0 Authorization Code flow with PKCE work for a SPA calling an API protected by Entra ID?
id: azure-024
level: expert
tags: oauth, pkce, entra, spa
- [ ] The SPA sends the user's password to the API
- [x] The SPA redirects to Entra with a code_challenge, receives an authorization code, exchanges it with the code_verifier for tokens, then calls the API with the access token whose audience is the API
- [ ] The SPA uses the client credentials flow with a secret
- [ ] Implicit flow is the recommended modern approach

### Explanation
```mermaid
sequenceDiagram
    participant U as User
    participant SPA as React SPA (MSAL)
    participant ID as Entra ID
    participant API as .NET API
    SPA->>SPA: create code_verifier and code_challenge (SHA-256)
    SPA->>ID: /authorize?code_challenge=...&scope=api://claims/read
    U->>ID: sign in + MFA
    ID-->>SPA: redirect with authorization code
    SPA->>ID: /token with code + code_verifier
    ID-->>SPA: access token (aud=api://claims) + id token
    SPA->>API: Authorization: Bearer access token
    API-->>SPA: data
```

PKCE prevents stolen authorization codes being redeemed. The **implicit flow** is deprecated. The API validates `aud`, `iss`, signature and **scopes/roles**. For server-to-server calls use **client credentials** with managed identity; for API-to-API on behalf of the user use **On-Behalf-Of** flow.

## Q: What is Azure Key Vault used for and how should apps access it?
id: azure-025
level: advanced
tags: key-vault, secrets
- [ ] Storing large files
- [x] Centralised storage of secrets, keys and certificates with RBAC, auditing, soft-delete and rotation; apps access it via managed identity (Key Vault references or the configuration provider)
- [ ] Hosting databases
- [ ] Only storing passwords of users

### Explanation
```csharp
builder.Configuration.AddAzureKeyVault(
    new Uri("https://claims-kv.vault.azure.net/"), new DefaultAzureCredential());
// secret "ConnectionStrings--Sql" becomes ConnectionStrings:Sql
```

Or in App Service settings: `@Microsoft.KeyVault(SecretUri=https://claims-kv.vault.azure.net/secrets/SqlPwd/)`.

Best practices: **RBAC permission model**, one vault per app per environment, enable **soft-delete + purge protection**, private endpoint, rotate secrets (Event Grid near-expiry events), prefer **managed identity** so fewer secrets exist at all. Keys can be HSM-backed for encryption scenarios (customer-managed keys).

## Q: What is the difference between Azure Front Door, Application Gateway, Load Balancer and Traffic Manager?
id: azure-026
level: advanced
tags: networking, load-balancing
- [ ] They are identical products
- [x] Front Door: global layer-7 entry with CDN + WAF; Application Gateway: regional layer-7 with WAF; Load Balancer: regional layer-4 TCP/UDP; Traffic Manager: DNS-based global routing
- [ ] Load Balancer supports URL path routing
- [ ] Traffic Manager proxies HTTP traffic

### Explanation
| Service | Scope | Layer | Key features |
| --- | --- | --- | --- |
| Front Door | Global | 7 (HTTP) | Anycast edge, CDN caching, WAF, TLS offload, path routing |
| Application Gateway | Regional | 7 | WAF, path routing, private backends in VNet |
| Load Balancer | Regional | 4 | Very high performance TCP/UDP |
| Traffic Manager | Global | DNS | Priority/weighted/geo routing, any protocol |

Multi-region web app: **Front Door** in front of App Services in two regions with health probes. Internal microservices in a VNet: **Application Gateway** or internal load balancer.

## Q: What are private endpoints vs service endpoints?
id: azure-027
level: advanced
tags: networking, private-endpoint, security
- [ ] They are identical
- [x] A private endpoint gives a PaaS resource a private IP inside your VNet (traffic never uses the public endpoint, needs private DNS); service endpoints keep the public IP but restrict access to your subnet over the Azure backbone
- [ ] Service endpoints provide a private IP
- [ ] Private endpoints only work for VMs

### Explanation
**Private endpoint (Private Link)**:
- NIC with a private IP in your subnet mapped to one resource (e.g. a specific storage account).
- Public network access can be **disabled** completely.
- Requires **Private DNS zone** (e.g. `privatelink.blob.core.windows.net`) so the normal hostname resolves to the private IP.
- Works from on-premises over VPN/ExpressRoute.

**Service endpoint**: simpler and free, but the resource still has a public endpoint (locked by firewall rules to the subnet), and it is not resource-specific for data exfiltration protection.

Security-focused enterprises usually standardize on private endpoints.

## Q: How do you monitor a distributed .NET + React application on Azure?
id: azure-028
level: advanced
tags: monitoring, application-insights, opentelemetry
- [ ] Read log files on each server
- [x] Application Insights (via the Azure Monitor OpenTelemetry distro) for requests, dependencies, exceptions and distributed traces correlated by trace id; browser SDK for the SPA; Log Analytics KQL queries, dashboards and alerts
- [ ] Only use Console.WriteLine
- [ ] Monitoring is automatic without configuration

### Explanation
```csharp
builder.Services.AddOpenTelemetry().UseAzureMonitor(); // traces, metrics, logs
```

- **W3C traceparent** headers correlate SPA, API, Service Bus and Functions into one end-to-end transaction view.
- **KQL** example:

```kusto
requests
| where timestamp > ago(1h) and success == false
| summarize failures = count() by name, resultCode
| order by failures desc
```

- Alerts on failure rate, latency P95, dependency failures; **Availability tests**; **Application Map** to see the topology.
- Use structured logging (`ILogger` with message templates) and sampling to control cost.

## Q: What is the difference between Azure Monitor metrics and logs?
id: azure-029
level: advanced
tags: monitoring
- [ ] Metrics and logs are stored in the same table
- [x] Metrics are lightweight numeric time series (near real-time, good for alerts and autoscale); logs are rich records in Log Analytics queried with KQL for investigation
- [ ] Logs are only for VMs
- [ ] Metrics can store stack traces

### Explanation
- **Metrics**: CPU %, request count, queue length. 1-minute granularity, 93-day retention, cheap, fast alerts, autoscale input.
- **Logs**: requests, traces, exceptions, diagnostic settings from resources. Queried with KQL, correlated across resources, cost by GB ingested.

Send resource **diagnostic settings** to a Log Analytics workspace, use **Workbooks** for dashboards, and set **log-based alerts** for complex conditions.

## Q: What does Azure API Management provide in front of your APIs?
id: azure-030
level: advanced
tags: apim, api-gateway
- [ ] It hosts the API code
- [x] A gateway with policies (auth validation, rate limits, quotas, caching, transformations), a developer portal, versioning/revisions, and analytics
- [ ] A database for APIs
- [ ] A replacement for Entra ID

### Explanation
```xml
<inbound>
  <validate-jwt header-name="Authorization" failed-validation-httpcode="401">
    <openid-config url="https://login.microsoftonline.com/{tenant}/v2.0/.well-known/openid-configuration" />
    <audiences><audience>api://claims</audience></audiences>
  </validate-jwt>
  <rate-limit-by-key calls="100" renewal-period="60" counter-key="@(context.Subscription.Id)" />
  <set-backend-service backend-id="claims-api" />
</inbound>
```

Use cases: exposing internal APIs to partners, consistent security, strangler-fig migrations, and as an **AI gateway** in front of Azure OpenAI (token rate limits, load balancing across deployments, semantic caching).

## Q: How do you design a highly available, multi-region web application on Azure?
id: azure-031
level: expert
tags: architecture, high-availability, dr
- [ ] Deploy one VM with a big disk
- [x] Active-active or active-passive App Services in two regions behind Front Door with health probes, geo-replicated data (Azure SQL failover groups / Cosmos multi-region), zone-redundant services, and tested failover runbooks with defined RTO/RPO
- [ ] Use a single region with backups only
- [ ] Rely on DNS caching

### Explanation
```mermaid
flowchart TB
    U[Users] --> FD[Front Door + WAF]
    FD --> R1[Region A: App Service zone-redundant]
    FD --> R2[Region B: App Service zone-redundant]
    R1 --> SQL1[(Azure SQL primary)]
    R2 --> SQL2[(Azure SQL secondary)]
    SQL1 -- failover group geo-replication --> SQL2
    R1 & R2 --> KV[Key Vault per region]
```

Key concepts:
- **Availability zones** protect against datacenter failure; **regions** against regional outages.
- **RTO** (time to recover) and **RPO** (data loss window) drive design and cost.
- Stateless apps, externalised session (Redis), idempotent messaging.
- Practice failover (chaos testing with Azure Chaos Studio).

## Q: When would you use Azure Cache for Redis and what caching patterns apply?
id: azure-032
level: advanced
tags: redis, caching
- [ ] As the primary database for all data
- [x] For low-latency shared cache across instances: cache-aside for reads, session state, distributed locks, rate limiting and pub/sub, with TTLs and invalidation strategy
- [ ] Only for caching images
- [ ] Redis replaces SQL transactions

### Explanation
**Cache-aside** pattern:
1. Read cache; on hit return.
2. On miss read DB, write to cache with TTL, return.
3. On update, write DB then **invalidate** the key.

```csharp
builder.Services.AddStackExchangeRedisCache(o => o.Configuration = cfg["Redis"]);

var json = await cache.GetStringAsync($"policy:{id}");
if (json is null)
{
    var policy = await db.Policies.FindAsync(id);
    await cache.SetStringAsync($"policy:{id}", JsonSerializer.Serialize(policy),
        new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10) });
}
```

Watch for **cache stampede** (use locking or `HybridCache`), large keys, and use Entra ID auth instead of access keys.

## Q: What is Azure Static Web Apps and when would you use it for a React app?
id: azure-033
level: advanced
tags: static-web-apps, spa, hosting
- [ ] It only hosts plain HTML without JavaScript
- [x] Managed hosting for SPAs with global distribution, GitHub/Azure DevOps CI integration, preview environments per PR, built-in auth, and optional linked APIs (Functions, App Service, Container Apps)
- [ ] It requires a VM
- [ ] It only supports Angular

### Explanation
Features:
- Free/Standard tiers, custom domains, free TLS.
- `staticwebapp.config.json` for routes, **navigationFallback** (SPA deep links), headers like CSP.
- **Preview environments** for each pull request.
- Built-in auth providers and role-based route protection.
- Linked backend so `/api/*` routes to Functions/App Service without CORS.

```json
{
  "navigationFallback": { "rewrite": "/index.html", "exclude": ["/assets/*"] },
  "globalHeaders": { "Content-Security-Policy": "default-src 'self'" }
}
```

Alternative: Storage static website + Front Door.

## Q: What is Azure OpenAI / Microsoft Foundry and how do you build a RAG application with it?
id: azure-034
level: expert
tags: ai, rag, openai, ai-search
- [ ] Fine-tune the model on every document daily
- [x] Index documents into Azure AI Search (chunks + vector embeddings), retrieve the most relevant chunks for a question (hybrid + semantic ranking), and send them with the question to a chat model to generate a grounded, cited answer
- [ ] Paste the whole database into every prompt
- [ ] RAG means using only keyword search

### Explanation
**Retrieval-Augmented Generation**:

```mermaid
flowchart LR
    D[Policy documents] --> C[Chunk + embed] --> IX[(Azure AI Search vector index)]
    Q[User question] --> E[Embed question] --> IX
    IX -- top-k chunks --> P[Prompt: system + context + question]
    P --> LLM[Chat model deployment in Foundry]
    LLM --> A[Grounded answer with citations]
```

Key points:
- **Microsoft Foundry** (formerly Azure AI Foundry/Studio) hosts model deployments (Azure OpenAI and others), agents, evaluations and content safety.
- **Hybrid search** (BM25 + vector) + semantic ranker improves relevance.
- Security: managed identity to AI Search/OpenAI, document-level security trimming, private endpoints.
- Evaluate groundedness/relevance; add **content safety** filters and prompt-injection defences.

## Q: What are tokens, temperature and context window in LLM APIs?
id: azure-035
level: advanced
tags: ai, llm
- [ ] Tokens are API keys
- [x] Tokens are text pieces used for billing and limits; temperature controls randomness of sampling; the context window is the maximum tokens of input + output per request
- [ ] Temperature is the GPU temperature
- [ ] The context window is the browser window size

### Explanation
- **Tokens**: roughly 4 characters of English per token. You pay per input and output token; rate limits are tokens-per-minute (TPM).
- **Temperature** (0 to 2): low (0-0.3) for deterministic tasks like extraction/classification/code; higher for creative text.
- **Context window**: total tokens the model can attend to (system prompt + history + retrieved docs + answer). Exceeding it truncates or errors; long contexts cost more and can dilute attention.
- **Max output tokens** caps response length.

Useful for AI-900/AI-200-style questions and for designing cost-efficient AI features.

## Q: How do you secure and govern Azure OpenAI usage in an enterprise app?
id: azure-036
level: expert
tags: ai, security, governance
- [ ] Put the API key in the frontend
- [x] Call it only from the backend with managed identity, private endpoints, APIM as an AI gateway for quotas/logging, content safety filters, prompt-injection defences, and no sensitive data leakage in prompts/logs
- [ ] Disable all content filters
- [ ] Let every user call the model directly with shared keys

### Explanation
- **Auth**: Entra ID + managed identity (`Cognitive Services OpenAI User` role), disable local key auth.
- **Network**: private endpoint, public access off.
- **Gateway**: APIM `azure-openai-token-limit`, `emit-token-metric`, load balancing across regions/PTU.
- **Safety**: content filters, Prompt Shields for jailbreak/indirect injection, groundedness detection.
- **Data**: redact PII before prompts, define retention, Microsoft does not use your data to train base models.
- **Responsible AI**: human review for high-impact decisions, evaluation pipelines, transparency to users.

## Q: What is Azure App Configuration and why use it with feature flags?
id: azure-037
level: advanced
tags: app-configuration, feature-flags
- [ ] It stores application binaries
- [x] Central configuration store with labels per environment, Key Vault references and feature flags, allowing runtime toggles (percentage rollout, targeting) without redeploying
- [ ] It replaces Key Vault for secrets
- [ ] Only for Azure Functions

### Explanation
```csharp
builder.Configuration.AddAzureAppConfiguration(o =>
    o.Connect(new Uri(cfg["AppConfig:Endpoint"]!), new DefaultAzureCredential())
     .Select("Claims:*", labelFilter: builder.Environment.EnvironmentName)
     .ConfigureRefresh(r => r.Register("Claims:Sentinel", refreshAll: true))
     .UseFeatureFlags());

builder.Services.AddFeatureManagement();

if (await featureManager.IsEnabledAsync("NewClaimsWizard")) { /* new flow */ }
```

Benefits: decouple **deploy** from **release**, gradual rollouts (targeting filter: 10% of users or specific groups), kill switches during incidents, and consistent config across microservices.

## Q: How do you control and optimise Azure costs for an application?
id: azure-038
level: advanced
tags: cost, finops
- [ ] Always buy the largest SKU
- [x] Right-size and autoscale, use reservations/savings plans for steady workloads, serverless/scale-to-zero for spiky ones, storage tiering, budgets and alerts, tags for cost allocation, and Azure Advisor recommendations
- [ ] Cost cannot be controlled in cloud
- [ ] Delete monitoring to save cost

### Explanation
Practical levers:
- **Budgets + alerts** per subscription/resource group; **tags** (`costCenter`, `env`) for chargeback.
- **Right-size**: Advisor shows under-utilised App Service plans/VMs.
- **Autoscale** with scale-in rules; shut down dev/test at night (automation).
- **Reservations / Savings plans** (1-3 years) for baseline compute and SQL.
- **Serverless**: Functions Flex, Cosmos serverless, SQL serverless auto-pause for dev.
- **Data**: lifecycle tiers, Log Analytics retention + sampling (logging is often a surprise cost).
- **AI**: prompt caching, smaller models where possible, token limits.

## Q: What is the shared responsibility model?
id: azure-039
level: advanced
tags: security, fundamentals
- [ ] Microsoft is responsible for everything in the cloud
- [x] Microsoft secures the cloud infrastructure; the customer always owns data, identities, devices and access; responsibility for OS, network controls and apps shifts to Microsoft as you move from IaaS to PaaS to SaaS
- [ ] The customer secures Microsoft's datacenters
- [ ] Responsibility is identical across IaaS, PaaS and SaaS

### Explanation
| Responsibility | On-prem | IaaS | PaaS | SaaS |
| --- | --- | --- | --- | --- |
| Data, identities, devices | You | You | You | You |
| Application | You | You | You/shared | Microsoft |
| OS, patching | You | You | Microsoft | Microsoft |
| Physical hosts, network, datacenter | You | Microsoft | Microsoft | Microsoft |

Even on PaaS (App Service), **you** must configure TLS, authentication, secrets, network restrictions and patch your code dependencies (e.g. vulnerable NuGet/npm packages).

## Q: What is Zero Trust and how does it apply to an Azure application?
id: azure-040
level: advanced
tags: security, zero-trust
- [ ] Trust everything inside the corporate network
- [x] Verify explicitly, use least privilege, assume breach: strong identity (MFA, conditional access), managed identities, private networking, encryption everywhere, segmentation and continuous monitoring
- [ ] Remove all authentication to reduce friction
- [ ] Only use firewalls at the perimeter

### Explanation
Three principles:
1. **Verify explicitly**: authenticate and authorize every request based on identity, device, location and risk (Entra Conditional Access, MFA).
2. **Least privilege**: RBAC with minimal roles, PIM just-in-time admin, scoped tokens and SAS.
3. **Assume breach**: segment networks (private endpoints, NSGs), encrypt in transit and at rest, monitor with Defender for Cloud and Sentinel, limit blast radius.

For apps: no long-lived secrets (managed identity), validate tokens in every service, mTLS or private links for service-to-service traffic, WAF at the edge.
