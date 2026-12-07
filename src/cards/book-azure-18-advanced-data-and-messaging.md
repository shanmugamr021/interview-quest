# Book · Advanced: data and messaging
track: azure
order: 57
tags: book
source: Shan's Azure Book (Books section)

How do you choose a Cosmos DB partition key? :: A property with many values, spreading load evenly and appearing in most queries.
  > Simple: tenantId is good if tenants are similar and bad if one is huge. A date is bad: all today's writes hit one partition. A logical partition has a size limit of 20 GB; hierarchical partition keys help with large tenants.
  > 🎤 **Say it in the interview:** High cardinality, even distribution and alignment with query patterns.
  > ❓ **Likely follow-up:** What is a cross partition query? One that must check many partitions, costing more.
How do you reduce RU consumption? :: Point reads by id and partition key, narrow queries, tuned indexing and suitable consistency.
  > `var res = await container.ReadItemAsync<Order>(id, new PartitionKey(customerId));`
  > `log.LogInformation("RU {Ru}", res.RequestCharge);`
  > Simple: A point read of 1 KB costs about 1 RU. Exclude unused paths from indexing to make writes cheaper. On 429, the SDK retries; persistent 429s mean you need more throughput or a better key.
  > 🎤 **Say it in the interview:** Measure the request charge, prefer point reads and tune indexing and partitioning.
  > ❓ **Likely follow-up:** Which consistency costs more to read? Strong and bounded staleness.
Explain the Cosmos consistency levels with an example :: Bounded staleness at most a set lag Consistent prefix no gaps in order
  > _**Level**: A reader sees_
  > **Strong**: always the latest
  > **Session**: own writes, in order
  > **Eventual**: latest, sometime
  > Simple: Session is the default and fits most apps: you always see your own change, even if others see it a moment later.
  > 🎤 **Say it in the interview:** Stronger consistency trades latency and cost for freshness.
  > ❓ **Likely follow-up:** Which is default? Session.
How do you secure and scale Azure SQL? :: Entra authentication, private endpoint, auditing, and scaling by tier, replicas or Hyperscale.
  > Simple: Use read scale out or geo replicas for reporting, serverless for intermittent use and elastic pools for many small databases. Always index and tune before buying more.
  > 🎤 **Say it in the interview:** Identity based access and private networking, with tuning first and the right tier or replicas for scale.
  > ❓ **Likely follow-up:** What does failover group give? A stable listener name with automatic or manual regional failover.
What are SAS types and best practices? :: Compare them side by side:
  > _**SAS**: Signed with_
  > **user delegation**: Entra credentials (preferred)
  > **service**: account key
  > **account**: account key, wider
  > Simple: Give least permission, short expiry and HTTPS only. A SAS is a bearer token: whoever has the link can use it.
  > 🎤 **Say it in the interview:** Prefer user delegation SAS with minimal scope and lifetime.
  > ❓ **Likely follow-up:** How do you revoke a service SAS early? Through a stored access policy or by rotating the key.
How do you protect data in a storage account? :: Disable public and shared key access where possible, use data roles, soft delete, versioning and private endpoints.
  > Simple: Encryption at rest is on by default. The common breach is not broken encryption but an open container or leaked key.
  > 🎤 **Say it in the interview:** Identity based access, no anonymous access, recovery features and network restriction.
  > ❓ **Likely follow-up:** What protects against deletion by mistake? Soft delete and resource locks.
How do Service Bus sessions give ordering? :: Messages with the same session id are handled in order by one consumer at a time.
  > `order 42 messages  session 42  one worker`
  > `in order`
  > Simple: Without sessions, competing consumers may finish out of order. Different sessions still run in parallel.
  > 🎤 **Say it in the interview:** Sessions provide first in first out processing per key.
  > ❓ **Likely follow-up:** Should everything share one session? No, that removes parallelism.
How do you handle dead letter messages? :: A message goes there after too many delivery attempts, expiry or an explicit decision.
  > `var dlq = client.CreateReceiver("orders", new ServiceBusReceiverOptions { SubQueue = SubQueue.DeadLetter });`
  > `var m = await dlq.ReceiveMessageAsync();`
  > `Console.WriteLine($"{m?.DeadLetterReason}: {m?.DeadLetterErrorDescription}");`
  > `fails repeatedly`
  > `dead letter`
  > `alert`
  > Simple: A dead letter queue nobody watches is lost work. Alert on its count.
  > 🎤 **Say it in the interview:** I monitor it, diagnose the reason, fix and replay safely.
  > ❓ **Likely follow-up:** What is a poison message? One that fails every time.
What are Service Bus duplicate detection, TTL and scheduled :: Duplicate detection drops repeats of the same MessageId within a window; TTL expires old messages; scheduling delays delivery.
  > `await sender.ScheduleMessageAsync(msg, DateTimeOffset.UtcNow.AddMinutes(30));`
  > Simple: Duplicate detection protects the sender side; the consumer still needs idempotency.
  > 🎤 **Say it in the interview:** Built in features cover repeats on send, expiry and delayed delivery.
  > ❓ **Likely follow-up:** Which tier supports topics? Standard and Premium.
How do Event Grid filters, retries and custom events work? :: Subscribers filter by type or subject; failed pushes are retried with backoff and can be dead lettered.
  > `await publisher.SendEventAsync(new EventGridEvent("orders/42", "Shop.OrderPaid", "1.0", new { id = 42 }));`
  > Simple: Include an id and enough data, but do not use events as large data transfer. Webhook subscribers must pass a validation handshake.
  > 🎤 **Say it in the interview:** Filtering, retry and dead lettering make delivery targeted and reliable.
  > ❓ **Likely follow-up:** Which schema is the open standard? CloudEvents.
How do you size Event Hubs? :: By throughput and the parallelism you need: partitions and throughput or processing units.
  > Simple: One consumer instance per partition per group is the usual maximum parallelism. Choose a partition key that spreads load while keeping related events together.
  > 🎤 **Say it in the interview:** Plan partitions for consumer parallelism and capacity units for throughput.
  > ❓ **Likely follow-up:** What happens with a skewed key? One hot partition.
How do you implement the outbox pattern on Azure? :: Compare them side by side:
  > _**outbox together**: poller · Service Bus_
  > Simple: In Cosmos DB, write both items in one transactional batch within a partition and let the change feed publish. In SQL, use one transaction and a worker.
  > 🎤 **Say it in the interview:** Store state and event atomically, then relay reliably.
  > ❓ **Likely follow-up:** Why do consumers still need idempotency? The relay may send twice. CHAPTER 19 Advanced: security, identity and network Security answers should be layered: identity, network, data and monitoring.
