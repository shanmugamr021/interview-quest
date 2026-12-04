# System Design & Lead-Level Scenarios

## Q: How would you design a URL shortener that handles 100 million redirects per day?
id: sd-001
level: expert
tags: system-design, scalability
- [ ] One SQL table with a full table scan per redirect
- [x] Generate short keys (base62 of a unique id or pre-generated key ranges), store key to URL in a highly available key-value store, cache hot keys in Redis/CDN, and serve redirects from stateless instances behind a global load balancer
- [ ] Store URLs in the browser's localStorage
- [ ] Use a single server with a big CPU

### Explanation
Back-of-envelope: 100M/day ≈ **1,160 reads/sec** average, peaks ~5x. Writes much lower (say 1M/day).

```mermaid
flowchart LR
    U[User] --> FD[Front Door / CDN]
    FD --> API[Stateless redirect service]
    API --> R[(Redis cache)]
    R -- miss --> DB[(Cosmos DB / key-value store)]
    W[Create API] --> KG[Key generator: id ranges] --> DB
```

Design points:
- **Key generation**: base62 encoding of a 64-bit id (7 chars = 3.5 trillion keys); allocate id ranges per instance to avoid coordination.
- **Read-heavy**: cache-aside, 301 vs 302 (302 keeps analytics).
- **Analytics** asynchronously via Event Hubs.
- Abuse protection: rate limits, malicious URL scanning.

## Q: How do you approach any system design interview question?
id: sd-002
level: advanced
tags: system-design, approach
- [ ] Start drawing microservices immediately
- [x] Clarify functional and non-functional requirements, estimate scale, define APIs and data model, draw a high-level design, deep-dive bottlenecks, then discuss trade-offs, failure modes, security and cost
- [ ] Pick the newest technology for each box
- [ ] Only discuss the database

### Explanation
A reliable structure (about 45 minutes):
1. **Requirements** (5 min): users, core features, out of scope; NFRs: latency, availability, consistency, data size, security, compliance.
2. **Estimates**: QPS, storage/year, bandwidth.
3. **API** design: key endpoints and payloads.
4. **Data model**: entities, SQL vs NoSQL, partition keys.
5. **High-level diagram**: clients, gateway, services, data stores, queues, caches.
6. **Deep dives**: the hardest parts (scaling writes, hot partitions, consistency).
7. **Trade-offs + operations**: monitoring, deployment, DR, cost.

Interviewers grade reasoning and trade-offs more than a "correct" diagram.

## Q: How would you design a notification service (email, SMS, push) for millions of users?
id: sd-003
level: expert
tags: system-design, messaging
- [ ] Send emails synchronously inside each API request
- [x] Producers publish notification requests to a queue/topic; channel-specific workers render templates, apply user preferences and rate limits, call providers with retries, and record delivery status; dead-letter failures
- [ ] Store all notifications in a text file
- [ ] Use one thread per user

### Explanation
```mermaid
flowchart LR
    S[Services] --> API[Notification API]
    API --> SB[Service Bus topic]
    SB --> E[Email worker] --> P1[Email provider]
    SB --> SMS[SMS worker] --> P2[SMS provider]
    SB --> PU[Push worker] --> P3[FCM / APNs]
    E & SMS & PU --> ST[(Status store)]
    SB -. failures .-> DLQ[Dead-letter queue]
```

Key concerns:
- **Async + durable**: never block business requests on providers.
- **Idempotency** to avoid duplicates on retries.
- **Preferences** and opt-out (legal compliance), quiet hours, priority lanes (OTP vs marketing).
- **Rate limiting** per provider and per user; batching for bulk campaigns.
- Templates with localization; delivery tracking webhooks.

## Q: How do you choose between SQL and NoSQL for a new service?
id: sd-004
level: advanced
tags: databases, trade-offs
- [ ] NoSQL is always faster
- [x] Decide by data shape and access patterns: relational data with complex queries and transactions suits SQL; known key-based access at massive scale, flexible schemas or global distribution suit NoSQL
- [ ] SQL cannot scale at all
- [ ] Always use both for every service

### Explanation
| Consider | SQL (Azure SQL / PostgreSQL) | NoSQL (Cosmos DB) |
| --- | --- | --- |
| Data | Relational, normalized | Documents, key-value, denormalized |
| Queries | Ad-hoc joins, reporting | Known access patterns by key |
| Transactions | Multi-table ACID | Within a partition |
| Scale | Vertical + read replicas, sharding is hard | Horizontal by partition key |
| Schema | Enforced | Flexible |

Senior nuance: most business apps (insurance policies, claims, billing) fit SQL well; add NoSQL for specific needs (user activity feeds, telemetry, global low-latency reads). Model NoSQL around queries, not entities.

## Q: Explain the CAP theorem in practical terms.
id: sd-005
level: advanced
tags: distributed-systems, cap
- [ ] You can always have all three properties
- [x] During a network partition a distributed system must choose between consistency (reject/serve errors) and availability (serve possibly stale data); without partitions you trade latency vs consistency (PACELC)
- [ ] CAP is about CPU, Availability and Price
- [ ] CAP only applies to single-server databases

### Explanation
- **C**onsistency: every read sees the latest write.
- **A**vailability: every request gets a non-error response.
- **P**artition tolerance: the system keeps working despite network splits.

Partitions are unavoidable in distributed systems, so the real choice during a partition is **CP** (e.g. refuse writes to keep consistency: banking balance) or **AP** (accept writes and reconcile: shopping cart, likes).

**PACELC** adds: Else (no partition), choose **L**atency or **C**onsistency. Cosmos DB's consistency levels are a practical example of tuning this.

## Q: How do you design a system to handle a sudden 10x traffic spike (e.g. results day or a sale)?
id: sd-006
level: expert
tags: scalability, resilience
- [ ] Hope autoscaling reacts in time without preparation
- [x] Pre-scale and load test, put static content on a CDN, cache aggressively, queue writes to smooth load, autoscale stateless tiers, protect dependencies with rate limits/circuit breakers, and degrade gracefully (waiting room, disable non-critical features)
- [ ] Increase the database timeout to 10 minutes
- [ ] Disable monitoring to save resources

### Explanation
Layers of defence:
1. **Edge**: CDN + Front Door caching; WAF to block bots.
2. **App**: stateless instances, pre-warmed scale-out before the event, autoscale rules on CPU/queue length.
3. **Data**: read replicas, cache-aside (Redis), avoid N+1 queries; increase RU/vCores ahead of time.
4. **Async writes**: accept the request, enqueue (Service Bus), process at a sustainable rate (**queue-based load leveling**).
5. **Protection**: rate limiting, bulkheads, circuit breakers, timeouts.
6. **Graceful degradation**: virtual waiting room, feature flags to switch off recommendations/analytics.
7. **Load testing** with Azure Load Testing and observing bottlenecks beforehand.

## Q: How would you design a real-time chat or live-updates feature for a web app?
id: sd-007
level: advanced
tags: real-time, signalr, websockets
- [ ] Poll the API every 100 ms from every browser
- [x] Use WebSockets via SignalR (Azure SignalR Service / Web PubSub to scale connections), persist messages in a store, fan out through groups, and use a backplane/managed service so any instance can reach any connection
- [ ] Email each message
- [ ] Use FTP

### Explanation
```mermaid
flowchart LR
    C1[React client] <-- WebSocket --> SR[Azure SignalR Service]
    C2[Angular client] <-- WebSocket --> SR
    API[ASP.NET Core hub servers] <--> SR
    API --> DB[(Messages store: Cosmos DB / SQL)]
    API --> SB[Service Bus: moderation, notifications]
```

- **SignalR** abstracts WebSockets with fallbacks (SSE, long polling), groups, and auth.
- **Azure SignalR Service** offloads connection management so app servers scale independently.
- Persist first, then broadcast; clients fetch missed messages on reconnect using the last message id.
- For one-way updates (dashboards), **Server-Sent Events** are simpler.

## Q: How do you approach a production incident as a technical lead?
id: sd-008
level: advanced
tags: leadership, incidents
- [ ] Start rewriting the failing module immediately
- [x] Stabilize first (mitigate: rollback, scale, feature flag off), communicate status regularly, use telemetry to find the cause, then do a blameless post-mortem with action items to prevent recurrence
- [ ] Wait for the next sprint planning
- [ ] Blame the person who deployed last

### Explanation
Use **STAR** when answering behavioural versions of this question.

Incident flow:
1. **Detect**: alerts, user reports.
2. **Triage & assign roles**: incident commander, communicator, investigators.
3. **Mitigate first**: roll back (slot swap), disable a feature flag, scale out, fail over. Restoring service beats finding root cause.
4. **Communicate**: regular updates to stakeholders with impact and ETA.
5. **Root cause**: logs, traces, recent changes, dependency health.
6. **Post-mortem (blameless)**: timeline, root cause (5 whys), what went well, action items with owners (tests, alerts, runbooks).

Interviewers look for calmness, ownership and systemic fixes, not heroics.

## Q: How do you review AI-generated code (Copilot, Claude, ChatGPT) responsibly in a team?
id: sd-009
level: advanced
tags: ai-assisted-development, code-review, security
- [ ] Merge it directly because AI is always correct
- [x] Treat it like code from a new teammate: understand every line, verify with tests, check security (injection, secrets, auth, dependencies), licensing and performance, keep prompts free of confidential data, and follow team standards
- [ ] Ban all AI tools
- [ ] Only check that it compiles

### Explanation
A strong answer for a resume that lists AI-assisted development:

- **Ownership**: the developer is accountable; never merge code you can't explain.
- **Correctness**: write/extend unit tests; AI often misses edge cases (null, time zones, concurrency).
- **Security**: look for SQL concatenation, disabled certificate validation, hard-coded secrets, over-permissive CORS, missing authorization, vulnerable or hallucinated packages.
- **Quality**: consistent with architecture, naming and error handling; no dead code.
- **Data protection**: use enterprise tools with approved data policies; no customer data or secrets in prompts.
- **Productivity**: great for boilerplate, tests, refactors, documentation, explaining legacy code; combine with static analysis (SonarQube, CodeQL) in CI.

## Q: How do you design an audit trail for an insurance or banking application?
id: sd-010
level: expert
tags: auditing, compliance
- [ ] Rely on application logs only
- [x] Record who did what, when, from where, and old/new values in an append-only store (EF Core SaveChanges interceptor, SQL temporal tables or an event log), protect it from tampering, and make it queryable with retention policies
- [ ] Store audit data in the same row being changed
- [ ] Auditing is unnecessary in regulated industries

### Explanation
Options:
- **SQL Server temporal tables**: automatic history table with period columns; query `FOR SYSTEM_TIME AS OF '2026-11-01'`.
- **EF Core interceptor**: capture changes from `ChangeTracker` with user id from claims and write `AuditEntries`.
- **Event sourcing**: the event log itself is the audit trail.

Requirements: immutable (append-only, restricted permissions, ledger tables / immutable blob storage for tamper evidence), correlation id per request, PII handling and retention aligned with regulation, and efficient querying (index by entity + time).

## Q: How do you estimate storage and throughput in a design interview? (Example: 10 million users upload 2 photos a day.)
id: sd-011
level: advanced
tags: estimation
- [ ] Estimation is not needed
- [x] 20M uploads/day ≈ 230 uploads/sec average (≈ 1,000 at peak); at 2 MB each ≈ 40 TB/day, about 14.6 PB/year before replication, so you need blob storage, CDN, tiering and async processing
- [ ] About 20 GB per year
- [ ] 1 upload per second

### Explanation
Useful constants: 1 day ≈ 86,400 s (≈ 10^5 for quick math); 1 million/day ≈ 12/s.

- Uploads: 10M × 2 = 20M/day ÷ 86,400 ≈ **231/s**; peak factor 3-5x.
- Storage: 20M × 2 MB = **40 TB/day**; × 365 ≈ **14.6 PB/year**; × 3 for redundancy if self-managed.
- Implications: object storage (Blob), thumbnails generated asynchronously, CDN for reads, lifecycle tiering to Cool/Archive, metadata in a database (much smaller: 20M rows/day × ~1 KB ≈ 20 GB/day).

State assumptions out loud; round numbers are fine.

## Q: How would you break a monolith into microservices, and when should you NOT?
id: sd-012
level: expert
tags: microservices, architecture
- [ ] Always split every class into a service
- [x] Split along business capabilities/bounded contexts with their own data, starting with modules that change independently or need separate scaling; avoid it when the team is small, domain boundaries are unclear, or a modular monolith solves the problem
- [ ] Split by technical layer (UI service, DB service)
- [ ] Share one database across all services

### Explanation
Microservices trade code complexity for **operational complexity** (network calls, distributed data, observability, deployment).

Good reasons: independent deployability for multiple teams, different scaling needs, fault isolation, different tech needs.

Approach:
1. Build a **modular monolith** first: clear module boundaries, no shared tables between modules.
2. Identify **bounded contexts** (DDD): Policy, Claims, Billing.
3. Extract one service via **strangler fig**; give it its **own database**.
4. Communicate via events (Service Bus) and well-defined APIs; handle consistency with outbox/sagas.

Anti-pattern: "distributed monolith" with a shared database and synchronous chains.

## Q: How do you ensure quality and consistency across a team as a Lead developer?
id: sd-013
level: advanced
tags: leadership, engineering-practices
- [ ] Review every line personally and never delegate
- [x] Set clear standards (coding guidelines, architecture decision records), automate checks in CI (lint, tests, coverage, SAST, dependency scanning), use PR templates and pairing, mentor through reviews, and track quality metrics
- [ ] Let everyone choose their own conventions
- [ ] Skip tests to meet deadlines

### Explanation
Concrete practices:
- **Definition of Done** includes tests, docs, security checks.
- **Branch policies**: required reviewers, successful build, linked work items.
- **Automation**: formatters (dotnet format, Prettier), analyzers, unit/integration tests, SonarQube/CodeQL, Dependabot/Renovate.
- **ADRs** to document decisions and trade-offs.
- **Code review culture**: kind, specific, focused on correctness and maintainability; reviewers rotate to spread knowledge.
- **Mentoring**: pair programming, brown-bag sessions, clear growth feedback.
- **Metrics**: DORA (deployment frequency, lead time, change failure rate, MTTR).

## Q: How do you design a secure file processing pipeline (e.g. claim documents)?
id: sd-014
level: expert
tags: security, architecture, storage
- [ ] Save uploads to the web server's disk and open them immediately
- [x] Upload to a quarantine container via short-lived SAS, scan for malware, validate type/size, process asynchronously with event triggers, move clean files to a protected container, encrypt at rest, and restrict access with RBAC and private endpoints
- [ ] Allow any file type and execute it to check content
- [ ] Email documents to the processing team

### Explanation
```mermaid
flowchart LR
    UI[Client] -- SAS upload --> Q[(Quarantine container)]
    Q -- BlobCreated --> EG[Event Grid]
    EG --> SCAN[Defender for Storage malware scan]
    SCAN -- clean --> FN[Function: validate, OCR / Document Intelligence]
    FN --> CLEAN[(Clean container, private endpoint)]
    SCAN -- malicious --> QUAR[Quarantine + alert]
    FN --> DB[(Metadata DB)]
```

Also: allow-list file types by content (magic bytes, not just extension), size limits, randomised blob names, no public access, signed short-lived download URLs, audit access, retention/legal-hold policies.

## Q: How do you answer "Tell me about a challenging project" using STAR?
id: sd-015
level: advanced
tags: behavioral, star, mock-interview
- [ ] Describe the technology stack for 10 minutes
- [x] Situation (context, stakes), Task (your responsibility), Action (specific steps you took, decisions and trade-offs, using "I"), Result (measurable outcome and what you learned)
- [ ] Talk only about what the team did
- [ ] Say you never faced challenges

### Explanation
Example outline based on in-transit encryption work:

- **Situation**: Enterprise insurance applications had security findings around unencrypted service-to-service traffic, with a compliance deadline.
- **Task**: As Lead II engineer, I owned remediation for several components across .NET and React apps.
- **Action**: I inventoried endpoints and connection strings, enforced HTTPS + TLS 1.2 and HSTS, enabled `Encrypt=True` for SQL connections, removed disabled certificate validation, updated YAML pipelines with security checks, and used AI-assisted tools to speed up code analysis and test creation while reviewing every change.
- **Result**: Findings closed before the deadline with no production incidents; checks added to CI prevent regressions; documented a playbook for other teams.

Prepare 4-5 stories (conflict, failure, leadership, tight deadline, technical depth) and keep each to about 2 minutes. Use real numbers where you can.
