# NoSQL, MongoDB, Cosmos DB, Redis and Oracle
track: sql
order: 30
source: written for senior full-stack interviews

SQL versus NoSQL? :: SQL: fixed schema, joins, strong ACID transactions, great for relational data. NoSQL: flexible schema, horizontal scale, models built around access patterns (document, key-value, column, graph).
What is the CAP theorem? :: During a network partition a distributed store must choose between consistency and availability. Partition tolerance is not optional in practice.
What is eventual consistency? :: Replicas may briefly disagree after a write but converge if no new writes arrive. Faster and more available than strong consistency.
  > Simple: Copies of the data may differ for a short while, but they all agree if no new writes arrive.
  > Example: You post a photo and a friend's phone shows it a few seconds later.
  > Remember: Not instantly the same, but the same in the end.
ACID versus BASE? :: ACID: atomic, consistent, isolated, durable transactions. BASE: basically available, soft state, eventually consistent, typical of distributed NoSQL.
What is MongoDB? :: A document database storing JSON-like BSON documents in collections, with rich queries, indexes, aggregation and replication.
Embed versus reference in MongoDB? :: Embed data read together and bounded in size (order lines in an order). Reference when data is shared, large or grows without limit.
What is the MongoDB aggregation pipeline? :: A sequence of stages such as `$match`, `$group`, `$project`, `$sort`, `$lookup` that transform documents, similar to SQL GROUP BY and joins.
How do indexes work in MongoDB? :: B-tree indexes on fields, including compound, multikey (arrays), text and TTL indexes. Use `explain()` to check the plan.
What is a replica set? :: A primary and secondaries holding copies of data, with automatic failover. Reads can go to secondaries with a read preference.
What is sharding? :: Splitting data across servers by a shard (partition) key for horizontal scale. A bad key causes hot shards.
Does MongoDB support transactions? :: Yes, multi-document ACID transactions since 4.0, but design to need them rarely because they cost performance.
What is Azure Cosmos DB? :: Microsoft's globally distributed, multi-model database with single-digit millisecond latency, automatic indexing and several APIs (NoSQL, MongoDB, Cassandra, Gremlin, Table).
What is a Request Unit in Cosmos DB? :: The currency for throughput: a 1 KB point read costs about 1 RU. Writes, queries and large items cost more.
How do you choose a Cosmos DB partition key? :: High cardinality, even spread of storage and traffic, and present in most queries, so reads stay in one partition. Hierarchical keys help with large tenants.
Cosmos DB consistency levels? :: Strong, Bounded staleness, Session (default), Consistent prefix and Eventual. Stronger consistency means higher latency and cost.
Provisioned versus serverless versus autoscale throughput? :: Provisioned: fixed RU/s. Autoscale: scales between 10% and max. Serverless: pay per request, for spiky or low traffic.
What is the Cosmos DB change feed? :: An ordered log of changes in a container, used to trigger Azure Functions, update projections or sync other stores.
Point read versus query in Cosmos DB? :: A point read by id and partition key is the cheapest operation. Cross-partition queries cost more RUs and latency.
What is Redis? :: An in-memory key-value store with rich data types (strings, hashes, lists, sets, sorted sets, streams), used for caching, sessions, rate limits and pub/sub.
Cache-aside pattern? :: Read from cache. On a miss, load from the database, store in the cache with a TTL and return. On update, write to the database and remove the cache entry.
What is a cache stampede and how do you prevent it? :: Many requests miss the same expired key and hit the database together. Use locking or single-flight loading (HybridCache), jittered TTLs or early refresh.
How do you choose cache expiration? :: Based on how stale the data can be. Use absolute expiry for correctness, sliding expiry for sessions, and explicit invalidation when data changes.
Redis persistence options? :: RDB snapshots and AOF append-only logs. Azure Cache for Redis Premium adds persistence and geo-replication.
What is a distributed lock in Redis? :: `SET key value NX PX 30000` claims a lock with a timeout. Release only if you still own it. For strong guarantees use a proper coordination service.
Redis sorted set use case? :: Leaderboards and priority queues: members ordered by score with fast range queries.
Key-value versus wide-column versus graph database? :: Key-value: simple fast lookups (Redis). Wide-column: huge write-heavy tables (Cassandra). Graph: relationships first (Neo4j, Gremlin).
What is polyglot persistence? :: Using different databases for different needs in one system, for example SQL for orders, Redis for cache and Cosmos DB for a catalogue.
Oracle versus SQL Server differences worth knowing? :: Oracle uses sequences (SQL Server has IDENTITY and sequences), `NVL` versus `ISNULL`, `ROWNUM`/`FETCH FIRST` versus `TOP`, PL/SQL versus T-SQL, and packages for grouping procedures.
What is a PL/SQL package? :: A named container with a specification (public procedures, functions, types) and a body (implementation). It organises code and keeps state per session.
What is a cursor in PL/SQL? :: A pointer to a query result processed row by row. Prefer set-based SQL or `BULK COLLECT` with `FORALL` for performance.
How does Oracle handle read consistency? :: Multi-version concurrency with undo data: readers never block writers and see data as of the statement start.
What is a materialised view? :: A stored query result refreshed on a schedule or on commit. SQL Server's equivalent is an indexed view.
How do you call Oracle from .NET? :: With `Oracle.ManagedDataAccess.Core` (ODP.NET) or EF Core's Oracle provider, using bind variables for parameters.
