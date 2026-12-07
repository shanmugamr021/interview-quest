# Book · Availability, performance and best practices
track: azure
order: 53
tags: book
source: Shan's Azure Book (Books section)

How do you design a highly available application? :: Multiple instances across zones, load balancing, health probes, resilient data and tested failover.
  > `Front Door  region A       database with`
  > `(zones)        replica in B`
  > Simple: Ask about two targets: RTO (how long can we be down) and RPO (how much data can we lose). They decide whether you need a second region. Untested failover is only a hope.
  > 🎤 **Say it in the interview:** Redundancy at every tier, health based routing, replicated data and rehearsed recovery matched to RTO and RPO.
  > ❓ **Likely follow-up:** Active active or active passive? Both regions serving, or one waiting.
What are best practices for developers on Azure? :: 1. Managed identity and Key Vault 2. Stateless services 3. Retry with backoff, timeouts 4. Asynchronous work through queues 5. Infrastructure as code and CI/CD 6. Monitoring and alerts 7. Cost awareness
  > Simple: These follow the Well-Architected Framework pillars: reliability, security, cost optimisation, operational excellence and performance efficiency.
  > 🎤 **Say it in the interview:** Secure by identity, design for failure, automate, observe and control cost.
  > ❓ **Likely follow-up:** Name the five pillars. Reliability, security, cost, operations and performance.
How do you improve performance and reduce latency? :: • Cache (Redis, CDN) • Put resources near users and near each other • Make work asynchronous • Optimise database queries • Scale out • Measure with Application Insights
  > Simple: Measure first. An app in one region calling a database in another pays that distance on every query.
  > 🎤 **Say it in the interview:** Find the bottleneck, then cache, co-locate, offload and scale.
  > ❓ **Likely follow-up:** What is the first thing you check? The slowest dependency in traces.
What matters when designing for scale? :: Statelessness, partitioning, loose coupling, caching, autoscale and limits of each service.
  > Simple: The system is only as scalable as its tightest part, often the database or a service quota. Load test to find it before users do.
  > 🎤 **Say it in the interview:** Design stateless tiers, partition data, decouple with messaging and respect service limits.
  > ❓ **Likely follow-up:** What is throttling? A service rejecting requests above its limit, often with 429. CHAPTER 15
