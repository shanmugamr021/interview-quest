# System design and tech lead cards
track: system-design
order: 20
source: written for this app

How do you start a system design interview? :: Clarify requirements, estimate scale, define APIs and data, sketch a simple design, then dig into bottlenecks.
Functional versus non-functional requirements? :: Functional ones say what the system does. Non-functional ones cover speed, scale, availability, security and cost.
What is horizontal scaling? :: Adding more machines. It needs stateless services and a load balancer.
  > Simple: Adding more machines to share the work.
  > Example: Opening more billing counters in the shop.
  > Remember: Scale out: more boxes. Needs stateless services and a load balancer.
What is vertical scaling? :: Giving one machine more CPU or memory. Simple but has a ceiling and is a single point of failure.
  > Simple: Making one machine bigger: more CPU, more RAM.
  > Example: Giving the same cashier a faster computer.
  > Remember: Scale up: simple, but there is a ceiling and one point of failure.
What does a load balancer do? :: Spreads requests across servers and removes unhealthy ones using health checks.
  > Simple: Spreads incoming requests across several servers and skips the ones that are down.
  > Example: A queue manager at a bank sending each customer to a free counter.
  > Remember: One front door, many workers behind it.
Load balancing algorithms? :: Round robin, least connections, weighted and consistent hashing.
What is caching and where can you cache? :: Keeping results close for reuse: browser, CDN, API gateway, application (Redis) and database.
Cache strategies? :: Cache-aside, read-through, write-through, write-behind and refresh-ahead.
Cache invalidation approaches? :: TTL expiry, explicit delete on write, versioned keys and event-driven invalidation.
What is a cache stampede? :: Many requests hit the database when a hot key expires. Prevent with locking, jitter and early refresh.
  > Simple: A popular cached item expires and hundreds of requests all hit the database at the same moment to rebuild it.
  > Example: A shop's last bottle sells out and 500 customers all rush to the warehouse together.
  > Remember: Fix: lock so one rebuilds, add jitter to expiry, or refresh early.
What is a CDN? :: Edge servers that cache static and some dynamic content near users.
  > Simple: A network of servers around the world that keeps copies of your files close to users.
  > Example: Local warehouses in every city instead of shipping everything from one factory.
  > Remember: Static files from the nearest edge, not your server.
SQL versus NoSQL choice? :: SQL for relations, transactions and ad hoc queries. NoSQL for flexible schema, huge scale and simple access patterns.
What is CAP theorem? :: In a network partition a distributed system must choose consistency or availability.
  > Simple: When the network splits, a distributed system must choose between staying consistent and staying available.
  > Example: Two bank branches lose their phone line: either refuse customers until it is back (consistent) or keep serving and fix the books later (available).
  > Remember: Partitions happen, so pick C or A.
What is eventual consistency? :: Replicas may differ briefly but converge if no new writes arrive.
What is strong consistency? :: Every read sees the latest committed write, at the cost of latency or availability.
What is database replication? :: Copying data to other nodes for availability and read scaling, as leader-follower or multi-leader.
What is sharding and its problems? :: Splitting data by key across nodes. Problems are hot shards, cross-shard queries and resharding.
What is consistent hashing? :: A hashing scheme where adding or removing a node moves only a small share of keys.
What is a message queue for? :: Decoupling producers and consumers, smoothing spikes and retrying work.
Queue versus pub-sub? :: A queue gives each message to one consumer. Pub-sub sends it to every subscriber.
What is idempotency? :: Repeating an operation gives the same result. Essential for safe retries, usually via an idempotency key.
At-most-once, at-least-once, exactly-once? :: At-most-once may lose messages. At-least-once may duplicate them. Exactly-once is achieved by idempotent consumers.
What is the outbox pattern? :: Save the event in the same database transaction as the data, then publish it separately, avoiding lost messages.
What is the saga pattern? :: A chain of local transactions with compensating actions to undo steps when one fails.
Orchestration versus choreography? :: Orchestration uses a central coordinator. Choreography has services react to each other's events.
What is CQRS? :: Separating the write model from the read model so each can be optimised and scaled.
What is event sourcing? :: Storing every change as an event and rebuilding state by replaying them.
Monolith versus microservices? :: A monolith is simpler to build and deploy. Microservices give independent scaling and teams but add distributed-system complexity.
What is an API gateway? :: A single entry point handling routing, auth, rate limiting and aggregation.
What is rate limiting? :: Capping requests per client to protect the system. Common algorithms are token bucket and sliding window.
What is a circuit breaker? :: Stops calls to a failing service for a while so failures don't cascade.
What are retries with backoff? :: Retrying failed calls with growing delays and jitter to avoid overloading a recovering service.
What is a bulkhead? :: Isolating resources so a failure in one part doesn't drain the whole system.
What is the difference between availability and reliability? :: Availability is the share of time the system is up. Reliability is correct behaviour over time.
What does 99.9% availability allow? :: About 8.8 hours of downtime a year, roughly 43 minutes a month.
What are SLI, SLO and SLA? :: SLI is a measured indicator, SLO the internal target, SLA the contract with penalties.
What is RTO and RPO? :: RTO is how fast you must recover. RPO is how much data loss you can accept.
What is blue-green deployment? :: Two identical environments, switching traffic from old to new for instant rollback.
What is canary release? :: Rolling a change to a small share of users first and watching metrics.
What are feature flags? :: Switches that turn features on or off without redeploying.
How do you design a URL shortener? :: Generate unique short IDs (base62 of a counter or hash), store in a key-value store, cache hot links and redirect with 301 or 302.
How do you design a rate limiter? :: Keep counters per client in Redis using token bucket or sliding window, and return 429 when exceeded.
How do you design a chat system? :: WebSockets for real-time delivery, a message queue, per-user storage and presence tracking.
How do you design a news feed? :: Fan-out on write for most users, fan-out on read for celebrities, with a cache of ready feeds.
How do you design a notification system? :: A queue, per-channel workers (email, SMS, push), templates, retries and user preferences.
What is a distributed lock? :: A lock shared across servers, for example in Redis or a database, with expiry to avoid stuck locks.
What is leader election? :: Choosing one node to coordinate work, using tools like etcd, ZooKeeper or lease-based locks.
How do you handle hot partitions? :: Better keys, adding a random suffix, caching or splitting the hot key.
What is back pressure? :: Slowing or rejecting input when consumers can't keep up, instead of letting queues grow forever.
How do you secure a system? :: HTTPS, authentication and authorisation, secrets in a vault, least privilege, input validation and audit logs.
What is zero trust? :: Never trust a request because of its network location. Verify identity and permission every time.
How do you design for observability? :: Structured logs, metrics, distributed traces and correlation IDs.
What are the three pillars of observability? :: Logs, metrics and traces.
How do you handle technical debt as a lead? :: Make it visible, size it, tie it to risk and delivery speed, and reserve steady capacity to pay it down.
How do you run a good code review? :: Keep changes small, focus on correctness, design and readability, and be specific and kind.
How do you make an architecture decision? :: Write the options, trade-offs and decision in an ADR, so the reasoning is kept.
How do you mentor developers? :: Give clear goals, regular feedback, pair on hard work and let them own decisions with a safety net.
How do you estimate work? :: Break it into small parts, include risk and unknowns, give ranges and revisit as you learn.
How do you handle a production incident? :: Stabilise first, communicate clearly, find root cause, then write a blameless post-mortem with actions.
How do you balance speed and quality? :: Agree what must not break, automate tests and checks, and ship small increments.
