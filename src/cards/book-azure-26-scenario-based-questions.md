# Book · Scenario based questions
track: azure
order: 65
tags: book
source: Shan's Azure Book (Books section)

Your App Service returns 500 errors after a deployment. :: Swap back or roll back first, then investigate.
  > Simple: Check Application Insights exceptions, application logs and missing settings or secrets. Compare configuration between slots.
  > 🎤 **Say it in the interview:** Restore service, find the exception, fix and add a smoke test before swapping.
  > ❓ **Likely follow-up:** What prevents it next time? Warm up checks and a staged rollout.
An application is slow only for users in another continent. :: The distance is the problem.
  > Simple: Add Front Door and caching, serve static files from the edge, then consider a regional deployment with data replicas.
  > 🎤 **Say it in the interview:** Measure where time goes, cache at the edge and move compute or reads closer.
  > ❓ **Likely follow-up:** What cannot be cached? Personal or rapidly changing data without care.
A function processes the same order twice. :: Delivery is at least once.
  > Simple: Make the handler idempotent with a unique processed key; check lock duration and processing time, since a lock expiring causes redelivery.
  > 🎤 **Say it in the interview:** Add idempotency and fix lock renewal or long processing.
  > ❓ **Likely follow-up:** Would duplicate detection solve it? Only duplicate sends, not redelivery.
Messages pile up in a queue. :: Consumers are slower than producers or failing.
  > Simple: Check errors, dead letters, processing time and downstream limits, then scale consumers within what the database can take.
  > 🎤 **Say it in the interview:** Find whether it is failure or capacity, then scale or fix.
  > ❓ **Likely follow-up:** Which metric to alert on? Queue length and age of oldest message.
A secret was committed to Git. :: Rotate it immediately.
  > Simple: Removing the commit is not enough, because copies exist. Rotate, check access logs, then move to Key Vault or managed identity and enable secret scanning.
  > 🎤 **Say it in the interview:** Revoke first, investigate use, then remove the root cause.
  > ❓ **Likely follow-up:** Why rotate before cleaning history? The value is already exposed.
Users upload large videos and the API times out. :: Upload directly to storage.
  > `client asks API`
  > `API returns`
  > `short SAS`
  > `client uploads`
  > `blocks`
  > `event`
  > Simple: This keeps the API light and supports retry of blocks.
  > 🎤 **Say it in the interview:** Valet key pattern with asynchronous processing.
  > ❓ **Likely follow-up:** How do you learn the upload finished? A blob created event or a client confirmation.
The database CPU is at 100 percent. :: Find the expensive queries before scaling.
  > Simple: Use query performance insight or the query store, add indexes, fix N+1 and cache hot reads. Scale up briefly if users are affected now.
  > 🎤 **Say it in the interview:** Mitigate, identify top queries, tune and then size.
  > ❓ **Likely follow-up:** What if reads dominate? Replicas or caching.
Cosmos DB returns 429 errors. :: You exceed provisioned request units.
  > Simple: Check whether one partition is hot. Raising throughput will not fix a bad key well. Tune queries, use autoscale and respect retry delays.
  > 🎤 **Say it in the interview:** Check distribution and request charges, then adjust design or throughput.
  > ❓ **Likely follow-up:** How is a hot partition seen? In metrics by partition key range.
Your serverless API is slow on the first call. :: Cold start.
  > Simple: Use always ready or pre warmed instances, reduce startup work and dependencies, reuse clients.
  > 🎤 **Say it in the interview:** Keep instances warm and make startup lighter.
  > ❓ **Likely follow-up:** Do scheduled ping calls solve it? Only partly, and not when scaling out.
The monthly bill doubled. :: Compare by service, resource and day.
  > Simple: Look for new resources, log ingestion spikes, data transfer or a runaway loop. Set budgets and anomaly alerts.
  > 🎤 **Say it in the interview:** Use Cost Analysis to locate the change, fix it and add guard rails.
  > ❓ **Likely follow-up:** Who should see cost? The team that creates it.
A region has an outage. :: Follow the recovery plan.
  > Simple: Route traffic to the secondary, promote the data replica knowing possible loss, communicate and plan failback. If there is no plan, be honest about RTO and RPO choices.
  > 🎤 **Say it in the interview:** Fail over as rehearsed, communicate and reconcile data afterwards.
  > ❓ **Likely follow-up:** Who decides to fail over? A named owner, per the runbook.
An app gets 403 when reading a blob with managed identity. :: Probably a missing data role or a network rule.
  > Simple: Check the identity is enabled, the right client id is used, the role is Storage Blob Data Reader at a suitable scope, and the storage firewall allows the app.
  > 🎤 **Say it in the interview:** Verify identity, data role, scope and network, and allow time for propagation.
  > ❓ **Likely follow-up:** Why is Owner not enough for data? Management roles do not necessarily grant data access.
Move an on-premises .NET app with SQL Server to Azure. :: Compare them side by side:
  > `assess`
  > `pick targets`
  > `migrate data`
  > `test`
  > `cut over`
  > `optimise`
  > Simple: Likely App Service plus Azure SQL or Managed Instance. Check dependencies: file system writes, Windows features, scheduled jobs, authentication.
  > 🎤 **Say it in the interview:** Assess compatibility, migrate in stages with rollback and improve after.
  > ❓ **Likely follow-up:** Where do local files go? Blob Storage or Azure Files.
Design a notification system for email, SMS and push. :: Compare them side by side:
  > `API`
  > `Service Bus topic`
  > `one subscription`
  > `per channel`
  > `workers`
  > `status store`
  > Simple: Handle retries, provider limits, user preferences, duplicates and dead letters.
  > 🎤 **Say it in the interview:** Publish once, process each channel independently with tracking.
  > ❓ **Likely follow-up:** How do you add WhatsApp later? Add a subscription and worker.
Design an image or video processing pipeline for AI jobs. :: Compare them side by side:
  > `upload`
  > `blob`
  > `queue job`
  > `GPU worker`
  > `or external API`
  > `result blob`
  > Simple: Jobs are long, so return a job id, report progress, retry safely, cap concurrency to control cost and store only references in messages.
  > 🎤 **Say it in the interview:** Asynchronous jobs with durable queues, status tracking and bounded workers.
  > ❓ **Likely follow-up:** How does the browser get progress? Polling, server sent events or SignalR.
Design a chatbot over company documents. :: Compare them side by side:
  > `documents`
  > `chunk and embed`
  > `search index`
  > `question`
  > `retrieve with`
  > `permissions`
  > Simple: Discuss updates, access control, evaluation of answers, cost and what to say when nothing relevant is found.
  > 🎤 **Say it in the interview:** A RAG design with permission aware retrieval and cited answers.
  > ❓ **Likely follow-up:** How do you reduce made up answers? Ground in retrieved text, instruct to say when unsure and evaluate.
A container keeps restarting. :: Read its logs and events.
  > Simple: Common causes: missing configuration, wrong port, failed probe, out of memory or an image pull problem.
  > 🎤 **Say it in the interview:** Inspect events and logs, then check config, probes, resources and image.
  > ❓ **Likely follow-up:** Which exit hint suggests memory? OOMKilled.
Two teams keep changing the same infrastructure by hand. :: Introduce infrastructure as code with review.
  > Simple: Import or describe what exists, restrict manual changes through roles and locks and detect drift.
  > 🎤 **Say it in the interview:** One source of truth in Git, deployed by pipeline.
  > ❓ **Likely follow-up:** Emergency manual change? Allowed with a rule to bring it back into code.
An external partner needs access to some APIs. :: Put them behind API Management with their own identity and limits.
  > Simple: Give per partner credentials (OAuth client credentials), quotas, versioning, logging and a way to revoke.
  > 🎤 **Say it in the interview:** Controlled, least privilege access through a gateway.
  > ❓ **Likely follow-up:** Would you share one key among partners? No.
Production works but you see nothing in monitoring. :: Check instrumentation and configuration.
  > Simple: Connection string, sampling, log level, network access to the ingestion endpoint and a reached daily cap are the usual reasons.
  > 🎤 **Say it in the interview:** Verify the telemetry path end to end and add a test that it arrives.
  > ❓ **Likely follow-up:** Why alert on missing data? Silence can mean the system or monitoring is down. CHAPTER 27
