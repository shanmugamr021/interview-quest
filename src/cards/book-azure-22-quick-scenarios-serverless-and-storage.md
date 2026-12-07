# Book · Quick scenarios: serverless and storage
track: azure
order: 61
tags: book
source: Shan's Azure Book (Books section)

Send an email when a file is uploaded to Blob Storage. How? :: Blob event through Event Grid to a Logic App or Function.
  > Simple: Logic Apps has ready email connectors, so little code is needed. Handle repeated events so nobody gets two mails.
  > 🎤 **Say it in the interview:** Blob created event, then a workflow that sends the mail.
  > ❓ **Likely follow-up:** Why Event Grid and not polling? It reacts quickly without repeatedly checking.
How does a function read SQL without storing a password? :: Managed identity.
  > Simple: Enable identity on the function app, create a database user for it and grant only the needed rights. The connection string names Entra authentication, not a password.
  > 🎤 **Say it in the interview:** I use managed identity with a least privilege database user.
  > ❓ **Likely follow-up:** If a password is unavoidable? Keep it in Key Vault and reference it.
How do you run a function every day at 9 AM? :: A timer trigger with 0 0 9 * * *.
  > Simple: The schedule is in UTC by default. 9 AM in India is 03:30 UTC, so use 0 30 3 * * *, or set a time zone where the plan supports it.
  > 🎤 **Say it in the interview:** A timer trigger with an NCRONTAB expression, minding the time zone.
  > ❓ **Likely follow-up:** What are the six fields? Second, minute, hour, day, month, day of week.
Can an HTTP triggered function return JSON? :: Yes.
  > Simple: Return an object result and it is serialised, with a suitable status code.
  > 🎤 **Say it in the interview:** Yes, it behaves like a small API endpoint.
  > ❓ **Likely follow-up:** How do you protect it? Entra authentication or API Management; function keys alone are weak protection.
What is the billing benefit of serverless functions? :: You pay for executions and resource use rather than an always running server.
  > Simple: It is cheapest for occasional or bursty work. Steady heavy load or always ready instances can cost more.
  > 🎤 **Say it in the interview:** Pay per use suits intermittent workloads.
  > ❓ **Likely follow-up:** What still costs money? Storage, monitoring and any warm instances.
How does error handling differ between Logic Apps and :: Logic Apps configures retries and run-after paths; Functions uses code and trigger retry settings.
  > Simple: In a workflow you see each step's input and failure in run history. In code you write try and catch, and let messages go to a poison or dead letter queue.
  > 🎤 **Say it in the interview:** Declarative in Logic Apps, programmatic in Functions.
  > ❓ **Likely follow-up:** Should you swallow exceptions? No, or the message looks successful.
Can a Logic App call a Function? :: Yes, as an action.
  > Simple: The workflow handles connections and approvals while the function does custom calculation.
  > 🎤 **Say it in the interview:** Yes, they are often combined.
  > ❓ **Likely follow-up:** Another way to call it? Over HTTP or by putting a message on a queue.
Store and stream user videos: which storage? :: Blob Storage, delivered through a CDN such as Front Door.
  > Simple: Blobs hold large objects and support range requests for streaming. Use tiers for old content.
  > 🎤 **Say it in the interview:** Blob Storage with edge delivery.
  > ❓ **Likely follow-up:** How do users upload safely? With a short lived SAS.
Several VMs need a shared drive. Which storage? :: Azure Files.
  > Simple: It mounts over SMB or NFS like a network folder.
  > 🎤 **Say it in the interview:** Azure Files provides a managed share.
  > ❓ **Likely follow-up:** Why not a data disk? A normal disk attaches to one VM; shared disks are a special case.
Millions of log records with fast key lookup. Which storage? :: Table Storage.
  > Simple: Design the partition and row keys around how you will search. For rich log analysis use Log Analytics or Data Explorer instead.
  > 🎤 **Say it in the interview:** Table Storage for cheap key based access.
  > ❓ **Likely follow-up:** What is a bad partition key? One value for everything.
Which service manages background task queues for :: Service Bus; Queue Storage for simple needs.
  > Simple: Service Bus adds topics, dead lettering, sessions and duplicate detection.
  > 🎤 **Say it in the interview:** Service Bus for reliable inter service messaging.
  > ❓ **Likely follow-up:** When is Queue Storage enough? Simple, large backlogs without advanced features.
How is stored data encrypted? :: Azure Storage encrypts at rest by default.
  > Simple: There is nothing to switch on. You may use your own keys in Key Vault if policy requires control. HTTPS protects data in transit.
  > 🎤 **Say it in the interview:** Encryption at rest is automatic, with optional customer managed keys.
  > ❓ **Likely follow-up:** Does encryption stop a leaked SAS? No, access control is separate.
Can a browser read a blob directly over HTTPS? :: Azure SQL Database, or Azure Database for PostgreSQL.
  > Simple: Choose by the engine your application needs. High availability options depend on the tier.
  > 🎤 **Say it in the interview:** A managed relational PaaS database.
  > ❓ **Likely follow-up:** What do you still manage? Schema, indexes, queries and access.
