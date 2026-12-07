# Book · Scenario based questions
track: dotnet
order: 51
tags: book
source: Shan's .NET Book (Books section)

An API that was fast is now taking 10 seconds. What do you do? :: 1. Which endpoints, since when, what changed? 2. Check traces for where time goes. 3. Check database queries, plans and locks. 4. Check dependencies and resources.
  > Simple: Do not guess "add caching" first. A common finding is data growth that exposed a missing index or an N+1 query.
  > 🎤 **Say it in the interview:** I narrow it with traces and recent changes, fix the measured bottleneck and add an alert.
  > ❓ **Likely follow-up:** What if it only happens at peak time? Look at pool exhaustion, locking and throttling.
Memory keeps rising until the service restarts. :: Capture dumps over time, compare object counts and follow the roots.
  > Simple: Suspects: unbounded cache, static lists, event subscriptions, long lived DbContext, undisposed streams. In containers, also check the memory limit and GC settings.
  > 🎤 **Say it in the interview:** I compare heap snapshots to find what grows and what holds it, then bound or release it.
  > ❓ **Likely follow-up:** Is high memory always a leak? No, the GC may simply not need to collect yet.
You get "Timeout expired. All pooled connections were in use." :: Connections are not being returned quickly enough.
  > Simple: Look for missing using, long transactions, slow queries, blocking calls on async code and a burst of parallel database work. Increasing the pool size only delays the failure.
  > 🎤 **Say it in the interview:** I find where connections are held too long and fix disposal and query duration.
  > ❓ **Likely follow-up:** Which logging helps? Slow query logs and connection pool counters.
CPU is low but requests are timing out. :: Suspect thread pool starvation or waiting on a dependency.
  > Simple: Check thread count and queue length with dotnet-counters, take a dump and look for many threads blocked on .Result or locks.
  > 🎤 **Say it in the interview:** Low CPU with latency points to waiting; I inspect blocked threads and downstream calls.
  > ❓ **Likely follow-up:** Typical fix? Remove sync over async.
Two users edited the same record and one change vanished. :: Add optimistic concurrency.
  > Simple: Use a row version, return 409 or 412 on conflict and show the user the current data to decide. For counters, use atomic updates.
  > 🎤 **Say it in the interview:** A concurrency token detects stale writes, and the UI handles the conflict.
  > ❓ **Likely follow-up:** Could locking while editing work? It blocks others and fails if the user walks away.
Customers were charged twice. :: Make the payment operation idempotent.
  > Simple: Disable the button in the UI, but rely on the server: an idempotency key with a unique constraint, and pass a key to the payment provider. Reconcile affected orders and refund.
  > 🎤 **Say it in the interview:** Fix the data first, then enforce idempotency end to end.
  > ❓ **Likely follow-up:** Why is disabling the button not enough? Retries happen in networks and servers too.
A third party API you depend on is slow or down. :: Timeouts, retries with backoff, circuit breaker and a fallback.
  > Simple: Without a timeout, your threads and memory pile up and your system fails with theirs. Queue the work if it need not be immediate and tell users honestly.
  > 🎤 **Say it in the interview:** Isolate the failure so it does not cascade, and degrade gracefully.
  > ❓ **Likely follow-up:** What is a bulkhead? Limiting resources per dependency so one cannot consume all.
Send 100,000 emails after a user clicks a button. :: Do not do it in the request.
  > `API saves`
  > `campaign`
  > `queue batches`
  > `workers send`
  > `with limits`
  > `record status`
  > Simple: Handle provider rate limits, retries, duplicates, unsubscribes and progress.
  > 🎤 **Say it in the interview:** Accept the request, process asynchronously with a durable queue and track results.
  > ❓ **Likely follow-up:** How to avoid sending twice? Record each send under a unique key.
Import a 2 GB CSV file. :: Stream it, validate in batches and bulk insert.
  > `await foreach (var line in File.ReadLinesAsync(path)) { batch.Add(Parse(line)); if (batch.Count == 5000) await Flush(batch); }`
  > Simple: Load into a staging table, validate, then merge. Report bad rows instead of failing everything, and make the job resumable.
  > 🎤 **Say it in the interview:** Stream, batch, stage and merge in a background job with error reporting.
  > ❓ **Likely follow-up:** Why a staging table? To keep bad data out of live tables.
Design a URL shortener. :: Compare them side by side:
  > `POST long URL`
  > `make unique`
  > `code`
  > `store`
  > `GET code`
  > `cache then`
  > Simple: Discuss code generation and collisions, a unique index, caching hot links, 301 versus 302, abuse protection and analytics through a queue.
  > 🎤 **Say it in the interview:** A key value mapping with a unique short code, heavy read caching and asynchronous analytics.
  > ❓ **Likely follow-up:** Why base62? Short codes using letters and digits.
Design an order system with stock and payment. :: Compare them side by side:
  > `create order`
  > `reserve stock`
  > `take payment`
  > `confirm`
  > `notify`
  > Simple: Say what happens when each step fails: release stock if payment fails (a compensating action). Use an outbox for events, idempotent consumers and clear order states.
  > 🎤 **Say it in the interview:** A state machine with atomic stock reservation, idempotent payment and compensation.
  > ❓ **Likely follow-up:** Synchronous or queued? Confirm what the user needs now; queue the rest.
A deployment broke production. What now? :: Restore service first, investigate after.
  > Simple: Roll back or swap back, communicate, then find the cause. Write a blameless review with actions: a test, a health gate, a gradual rollout or a feature flag.
  > 🎤 **Say it in the interview:** Mitigate, communicate, diagnose and prevent.
  > ❓ **Likely follow-up:** What if the release changed the database? Use backward compatible migrations so rollback stays possible.
Users report random 401 errors after some time. :: Check token expiry and refresh, clock differences and keys.
  > Simple: Also: several instances with different data protection keys cause cookie failures behind a load balancer; share the key ring.
  > 🎤 **Say it in the interview:** I correlate failures with expiry and instance, then fix refresh or key sharing.
  > ❓ **Likely follow-up:** What is clock skew? A time difference between servers that affects token validity.
It works locally but fails on the server. :: Compare configuration, environment, permissions, versions and paths.
  > Simple: Frequent causes: missing settings, case sensitive file names on Linux, time zones, culture differences, firewall rules and a different runtime version. Read the server logs before guessing.
  > 🎤 **Say it in the interview:** I read the real error and compare the environments systematically.
  > ❓ **Likely follow-up:** How do containers help? The same image runs in each environment.
You must add a column to a table with 50 million rows without :: Expand, migrate, contract.
  > _**add nullable**: write both · backfill · read new · drop old_
  > `column                   in batches`
  > Simple: Avoid operations that rewrite the whole table while locking. Test the script on a copy of realistic size.
  > 🎤 **Say it in the interview:** Backward compatible steps with batched backfill across several releases.
  > ❓ **Likely follow-up:** Why not rename directly? Old application instances would break during rollout.
A report query slows the whole application. :: Move or reshape the work.
  > Simple: Options: index it, run on a read replica, precompute summaries, schedule off peak or export asynchronously.
  > 🎤 **Say it in the interview:** Separate analytical load from transactional load.
  > ❓ **Likely follow-up:** What is a materialised view? A stored query result refreshed as needed.
You inherit a .NET Framework 4.x application. How do you :: Incrementally.
  > `add tests`
  > `upgrade`
  > `libraries`
  > `extract shared`
  > `logic`
  > `move piece`
  > Simple: Use the strangler pattern: put a proxy in front and move routes one at a time to ASP.NET Core. Web Forms pages need rewriting. Avoid a big bang rewrite.
  > 🎤 **Say it in the interview:** Stabilise with tests, then migrate in slices behind a proxy.
  > ❓ **Likely follow-up:** Which proxy library can help? YARP.
A junior developer's pull request works but is poorly written. :: Be kind and specific.
  > Simple: Praise what is good, explain the two or three most important issues with reasons and examples, offer to pair and automate style rules.
  > 🎤 **Say it in the interview:** I give prioritised, respectful feedback focused on learning.
  > ❓ **Likely follow-up:** Would you block the merge? For correctness or security issues, yes.
You are given a deadline you believe is impossible. :: Raise it early with options.
  > Simple: Break the work down, show the estimate and risks, propose a smaller first release. Silence followed by a miss is the worst path.
  > 🎤 **Say it in the interview:** I communicate early, with data and alternatives.
  > ❓ **Likely follow-up:** What if they insist? Agree what is cut and record the risk.
Logs show errors but you cannot reproduce them. :: Improve what you capture.
  > Simple: Add correlation ids, inputs (without sensitive data), versions and timing. Look for patterns by user, time, instance or data shape.
  > 🎤 **Say it in the interview:** I enrich telemetry, find the pattern and build a reproduction from it.
  > ❓ **Likely follow-up:** What is a correlation id? An id carried across all logs of one request. CHAPTER 23
