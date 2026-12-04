# Azure Compute, Functions & DevOps

## Q: What are the main Azure Functions hosting plans and how do they differ?
id: azure-001
level: advanced
tags: functions, hosting
- [ ] All plans have identical scaling and cold start
- [x] Flex Consumption / Consumption (serverless, scale to zero, cold starts), Premium (pre-warmed instances, VNet, no cold start), Dedicated App Service plan (fixed VMs), and Container Apps hosting
- [ ] Functions only run on Dedicated plans
- [ ] Premium plan has a 5-minute hard timeout

### Explanation
| Plan | Scale | Cold start | VNet | Notes |
| --- | --- | --- | --- | --- |
| Consumption (legacy) | event-driven, to zero | yes | no | 5 min default / 10 min max timeout |
| **Flex Consumption** | fast per-function scaling, to zero | reduced with always-ready instances | yes | recommended serverless option |
| Premium (EP) | elastic, pre-warmed | no | yes | unbounded duration, bigger instances |
| Dedicated (App Service) | manual/autoscale | no (Always On) | yes | predictable cost |
| Container Apps | KEDA scaling | configurable | yes | containerized functions |

Choose based on latency sensitivity, networking needs (private endpoints) and cost profile.

## Q: What is the isolated worker model for .NET Azure Functions and why is it now required?
id: azure-002
level: advanced
tags: functions, dotnet
- [ ] It runs functions inside IIS
- [x] Functions run in a separate .NET process from the host, so you can use any .NET version, full DI/middleware control, and avoid assembly conflicts; the in-process model reaches end of support in November 2026
- [ ] It isolates each function in its own VM
- [ ] It only supports JavaScript

### Explanation
**In-process** functions ran inside the Functions host process and were locked to the host's .NET version (LTS only). **Isolated worker**:

```csharp
var host = new HostBuilder()
    .ConfigureFunctionsWebApplication()
    .ConfigureServices(s => s.AddApplicationInsightsTelemetryWorkerService())
    .Build();
host.Run();

public class ProcessOrder(ILogger<ProcessOrder> log)
{
    [Function(nameof(ProcessOrder))]
    public async Task Run([ServiceBusTrigger("orders", Connection = "SB")] OrderMessage msg)
    {
        log.LogInformation("Processing {Id}", msg.Id);
    }
}
```

Benefits: .NET 8/9/10 support, custom middleware, standard DI, ASP.NET Core integration for HTTP triggers. Migration from in-process is a common real-world task.

## Q: How do Durable Functions orchestrations survive restarts?
id: azure-003
level: expert
tags: durable-functions, orchestration
- [ ] They keep state in memory only
- [x] Event sourcing: every action and result is stored in a history table; on resume the orchestrator replays from the start using recorded results, so orchestrator code must be deterministic
- [ ] They pin a VM until completion
- [ ] They use SQL transactions across activities

### Explanation
The orchestrator **replays** its code each time it wakes up. Completed activity calls return cached results from history instead of executing again.

Rules for orchestrator code: deterministic only. No `DateTime.Now` (use `context.CurrentUtcDateTime`), no `Guid.NewGuid()` (`context.NewGuid()`), no direct I/O or `Task.Delay` (use activities and durable timers).

```csharp
[Function(nameof(ClaimOrchestrator))]
public static async Task<string> ClaimOrchestrator([OrchestrationTrigger] TaskOrchestrationContext ctx)
{
    var claim = ctx.GetInput<Claim>();
    var score = await ctx.CallActivityAsync<int>(nameof(ScoreFraud), claim);
    if (score > 80)
        await ctx.WaitForExternalEvent<bool>("ManagerApproval", TimeSpan.FromDays(3));
    return await ctx.CallActivityAsync<string>(nameof(PayClaim), claim);
}
```

Patterns: function chaining, fan-out/fan-in, human interaction, monitors, durable entities.

```mermaid
flowchart LR
    S[Start claim] --> A[ScoreFraud activity]
    A --> D{score > 80?}
    D -- yes --> H[Wait for ManagerApproval event]
    D -- no --> P[PayClaim activity]
    H --> P
```

## Q: How do you reduce cold start latency for Azure Functions?
id: azure-004
level: advanced
tags: functions, cold-start, performance
- [ ] Increase the function timeout
- [x] Use Premium or Flex Consumption always-ready instances, keep deployment packages small (run from package), avoid heavy startup work, use lazy initialization and static/singleton clients
- [ ] Use more functions per app
- [ ] Disable Application Insights

### Explanation
Cold start = allocating an instance, loading the runtime and your code after scale-to-zero.

Mitigations:
- **Premium plan** (pre-warmed) or **Flex Consumption always-ready**.
- `WEBSITE_RUN_FROM_PACKAGE=1`, trimmed dependencies; ReadyToRun compilation.
- Reuse clients: register `HttpClient`, `ServiceBusClient`, `CosmosClient` as singletons (also avoids socket exhaustion).
- Avoid heavy synchronous startup (loading big config, warming caches in constructors).
- For latency-critical APIs, App Service or Container Apps with min replicas >= 1.

## Q: What are App Service deployment slots and how do they enable zero-downtime deployment?
id: azure-005
level: advanced
tags: app-service, deployment
- [ ] Slots are separate subscriptions
- [x] Slots are live apps with their own hostnames in the same plan; deploy to staging, warm it up, then swap with production (routing switch with warm-up), and swap back to roll back
- [ ] Slots copy the database
- [ ] Slots only work for Functions

### Explanation
Flow:
1. Deploy build to **staging** slot.
2. Run smoke tests against `myapp-staging.azurewebsites.net`.
3. **Swap**: Azure warms staging instances (calls `/` or the `applicationInitialization` paths), then switches routing.
4. Rollback = swap again.

**Slot-specific (sticky) settings**: mark connection strings/app settings as "deployment slot setting" so they don't move with the swap (e.g. staging points to a test DB). Swap with preview allows validation with production settings applied.

```mermaid
flowchart LR
    CI[Pipeline] --> ST[Staging slot]
    ST -- warm up + tests --> SW{Swap}
    SW --> PR[Production slot]
    PR -. rollback swap .-> ST
```

## Q: How do you write a multi-stage YAML pipeline in Azure DevOps with approvals?
id: azure-006
level: advanced
tags: devops, yaml, ci-cd
- [ ] Approvals are configured inside the YAML file with `approve: true`
- [x] Define stages (Build, DeployDev, DeployProd) with deployment jobs targeting Environments; approvals and checks are configured on the Environment in Azure DevOps
- [ ] Use classic release pipelines only
- [ ] YAML pipelines cannot deploy

### Explanation
```yaml
trigger: [main]
stages:
- stage: Build
  jobs:
  - job: build
    pool: { vmImage: ubuntu-latest }
    steps:
    - task: UseDotNet@2
      inputs: { version: 8.x }
    - script: dotnet test --configuration Release
    - script: dotnet publish src/Api -c Release -o $(Build.ArtifactStagingDirectory)
    - publish: $(Build.ArtifactStagingDirectory)
      artifact: api

- stage: DeployProd
  dependsOn: Build
  condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))
  jobs:
  - deployment: deploy
    environment: production        # approvals + checks configured here
    strategy:
      runOnce:
        deploy:
          steps:
          - task: AzureWebApp@1
            inputs:
              azureSubscription: prod-wif-connection
              appName: claims-api
              deployToSlotOrASE: true
              slotName: staging
              package: $(Pipeline.Workspace)/api
```

Use **templates** for reuse, **variable groups** linked to Key Vault, and **workload identity federation** service connections (no stored secrets).

## Q: What is workload identity federation in Azure DevOps / GitHub Actions service connections?
id: azure-007
level: expert
tags: devops, security, oidc
- [ ] Storing a client secret in the pipeline
- [x] The pipeline gets a short-lived OIDC token that Entra ID trusts via a federated credential, so no secrets or certificates need to be stored or rotated
- [ ] Sharing one user's password across pipelines
- [ ] A VPN between DevOps and Azure

### Explanation
Old approach: service principal + **client secret** stored in the service connection; secrets expire, leak and need rotation.

**Workload identity federation (OIDC)**:
1. Entra app registration or user-assigned managed identity gets a **federated credential** trusting the Azure DevOps organisation/project/service connection (or GitHub repo/branch/environment).
2. At runtime the pipeline requests an OIDC token from its issuer.
3. It exchanges it for an Azure access token.

No secret anywhere. Recommended default for Azure DevOps and GitHub Actions (`azure/login` with `client-id`, `tenant-id`, `subscription-id`).

## Q: Bicep vs ARM templates vs Terraform: what would you recommend for Azure IaC?
id: azure-008
level: advanced
tags: iac, bicep, terraform
- [ ] Click-ops in the portal is enough
- [x] Bicep for Azure-only teams (concise, first-class ARM support, no state file); Terraform for multi-cloud or existing Terraform skills (state management needed); raw ARM JSON is verbose and rarely hand-written now
- [ ] ARM JSON is the most readable
- [ ] Terraform cannot deploy Azure resources

### Explanation
```bicep
param location string = resourceGroup().location
param appName string

resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: '${appName}-plan'
  location: location
  sku: { name: 'P1v3' }
}

resource app 'Microsoft.Web/sites@2023-12-01' = {
  name: appName
  location: location
  identity: { type: 'SystemAssigned' }
  properties: {
    serverFarmId: plan.id
    httpsOnly: true
    siteConfig: { minTlsVersion: '1.2', ftpsState: 'Disabled' }
  }
}
```

Bicep compiles to ARM; Azure is the state. Use `what-if` for previews, modules for reuse, and deploy from pipelines. Terraform needs a remote state backend (Storage Account with locking).

## Q: How do you scale App Service vs Azure Container Apps vs AKS?
id: azure-009
level: advanced
tags: compute, scaling, containers
- [ ] They all scale only manually
- [x] App Service: scale up (SKU) or out with autoscale rules; Container Apps: serverless containers with KEDA event-driven scaling including to zero; AKS: full Kubernetes control with HPA/cluster autoscaler and the highest operational overhead
- [ ] AKS is always the cheapest
- [ ] Container Apps require managing Kubernetes nodes

### Explanation
| Service | Best for | Ops effort |
| --- | --- | --- |
| App Service | web apps/APIs, quick PaaS | Low |
| Container Apps | microservices, background workers, Dapr, scale to zero | Low-medium |
| AKS | complex platforms needing full Kubernetes APIs | High |
| Functions | event-driven snippets | Low |

Decision questions: do you need containers? Kubernetes APIs? Scale to zero? Team skills? Start with the simplest service that meets requirements.

## Q: What is the difference between a system-assigned and a user-assigned managed identity?
id: azure-010
level: advanced
tags: identity, managed-identity
- [ ] System-assigned identities can be shared across many resources
- [x] System-assigned is tied to one resource's lifecycle (deleted with it); user-assigned is a standalone resource that can be attached to many resources and survives their deletion
- [ ] User-assigned identities require passwords
- [ ] There is no difference

### Explanation
Managed identities give Azure resources an Entra ID identity with **no secrets** in code.

- **System-assigned**: enable on the App Service/Function; 1:1; good for single apps.
- **User-assigned**: create once, assign to multiple resources (e.g. all instances of a microservice, or pre-create role assignments before deploying the app).

```csharp
var credential = new DefaultAzureCredential();   // managed identity in Azure, your login locally
var blob = new BlobServiceClient(new Uri("https://mystorage.blob.core.windows.net"), credential);
var secrets = new SecretClient(new Uri("https://my-kv.vault.azure.net"), credential);
```

Then grant RBAC roles: `Storage Blob Data Contributor`, `Key Vault Secrets User`.

## Q: How do you set up blue-green or canary releases on Azure?
id: azure-011
level: expert
tags: deployment, canary
- [ ] It is not possible on Azure
- [x] Use App Service slot traffic routing (% to staging), Container Apps revisions with traffic splitting, or Front Door/Traffic Manager weighted routing, monitored by App Insights before full rollout
- [ ] Deploy to all servers at once
- [ ] Use DNS TTL of 0 only

### Explanation
- **App Service**: "Traffic %" on a slot sends a percentage of users to staging (sticky via cookie). Increase gradually, then swap.
- **Container Apps**: multiple **revisions**; `traffic: [{revisionName: v2, weight: 10}, {revisionName: v1, weight: 90}]`.
- **AKS**: service mesh or ingress weights (Flagger, Argo Rollouts).
- **Global**: Front Door weighted origins.

Combine with **feature flags** (Azure App Configuration) to separate deploy from release, and automated rollback on error-rate alerts.

## Q: What are Azure Policy and management groups used for in governance?
id: azure-012
level: advanced
tags: governance, policy
- [ ] Policy is for billing only
- [x] Management groups organize subscriptions hierarchically; Azure Policy enforces or audits rules (allowed regions, required tags, HTTPS only, no public storage) at any scope
- [ ] Policy replaces RBAC
- [ ] They only apply to virtual machines

### Explanation
- **RBAC** controls *who* can do things.
- **Azure Policy** controls *what* configurations are allowed: effects `Deny`, `Audit`, `Modify`, `DeployIfNotExists`, `Append`.

Examples: deny public network access on storage, require `minTlsVersion 1.2` on App Service, enforce `environment` tags, restrict SKUs to control cost.

Hierarchy: **Management groups**, subscriptions, resource groups, resources. Policies and RBAC inherit downward. Initiatives group policies (e.g. Microsoft cloud security benchmark).

## Q: What causes "Azure Function runs twice" for a queue message, and how do you handle it?
id: azure-013
level: advanced
tags: functions, idempotency, messaging
- [ ] A bug in Azure that cannot be handled
- [x] Triggers give at-least-once delivery: timeouts, crashes or lock expiry cause redelivery, so handlers must be idempotent and failures go to poison/dead-letter queues after max retries
- [ ] Functions always run twice by design
- [ ] Because of Application Insights sampling

### Explanation
Storage Queue and Service Bus triggers guarantee **at-least-once** processing. Redelivery happens if:
- The function throws (message returns to the queue).
- Execution exceeds the visibility timeout / lock duration.
- The instance is recycled mid-execution.

Handle by:
- **Idempotent** processing: check a processed-id table or use upserts.
- Respect `maxDequeueCount` (Storage, default 5 then `-poison` queue) or `MaxDeliveryCount` (Service Bus dead-letter queue).
- Monitor and replay poison/DLQ messages.

## Q: How would you design CI/CD for a React SPA + .NET API on Azure?
id: azure-014
level: advanced
tags: devops, architecture
- [ ] Deploy both manually via FTP
- [x] Separate build stages; React built once and deployed to Static Web Apps or Storage + Front Door; API published to App Service staging slot, smoke tested, swapped; environment config injected at deploy, secrets in Key Vault
- [ ] Bundle the React app inside the DLL
- [ ] Rebuild the app for every environment with secrets embedded

### Explanation
```mermaid
flowchart LR
    PR[Pull request] --> CI[CI: lint, unit tests, build]
    CI --> ART[Artifacts: spa.zip, api.zip]
    ART --> DEV[Deploy Dev]
    DEV --> QA[Deploy QA + E2E tests]
    QA --> APR{Approval}
    APR --> STG[Prod staging slot] --> SWAP[Swap to production]
```

Key practices: **build once, deploy many**; runtime config for the SPA (e.g. `config.json` served per environment) since Vite env vars are baked in at build time; infrastructure via Bicep in the same pipeline; database migrations as an idempotent script step; branch policies requiring successful CI.

## Q: Which App Service security settings should be enabled for a production API?
id: azure-015
level: advanced
tags: app-service, security
- [ ] Only enable FTP
- [x] HTTPS only, minimum TLS 1.2, FTP/basic auth disabled, managed identity, Key Vault references, access restrictions or private endpoint, and Defender for App Service
- [ ] Public SCM site with basic auth
- [ ] Store secrets in app settings in plain text without restrictions

### Explanation
Checklist:
- `httpsOnly: true`, `minTlsVersion: '1.2'` (or 1.3), HTTP/2 on.
- **Disable FTP** and SCM basic auth publishing credentials; deploy via pipeline identity.
- **Managed identity** + **Key Vault references** (`@Microsoft.KeyVault(SecretUri=...)`) instead of plain secrets.
- **Access restrictions** (only Front Door / APIM), or **private endpoint** + VNet integration for outbound.
- Remove server headers, enable **Defender for Cloud** recommendations, Easy Auth if appropriate.

These map directly to typical vulnerability remediation tickets.
