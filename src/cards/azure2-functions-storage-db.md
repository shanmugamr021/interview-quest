# Azure Functions, Storage and Databases
track: azure
order: 11
source: Azure Top 200 Interview Questions (reworded)

What are Azure Functions? :: Small pieces of code that run in response to events without you managing servers.
Why keep function code out of the main app? :: Independent scaling and deployment, separate failure and cost, and less coupling.
What does serverless mean? :: Servers still exist but Azure manages them and you pay only for what runs.
What are triggers? :: What starts a function: HTTP, Timer, Queue, Blob, Service Bus, Event Hub and Cosmos DB.
Steps to write a function? :: Create a Function App, choose a trigger, write the handler, add bindings and configuration, test locally, then deploy.
How to deploy a function? :: From Visual Studio or VS Code, Azure DevOps, GitHub Actions, or ZIP/Core Tools publish.
Which Azure services are serverless? :: Functions, Logic Apps, Event Grid, Cosmos DB serverless and Azure SQL serverless.
Function versus Function App? :: A function is one unit of code. A Function App is the host that groups and runs them.
What are Logic Apps? :: A low-code service to build workflows with ready-made connectors.
Logic Apps versus Functions? :: Logic Apps are designer-based orchestration. Functions are code for custom logic.
Email when a blob is uploaded? :: A Blob or Event Grid trigger with a Function or Logic App.
Risk of function code inside the main app? :: Tight coupling and the whole app scaling and failing together.
Store credentials for SQL in a function? :: Key Vault with managed identity, never in code.
Run every day at 9 AM? :: A Timer trigger with a CRON expression.
Can a function return JSON? :: Yes, an HTTP trigger can return any content type.
Serverless billing benefit? :: Pay only for executions and resources used, nothing when idle.
Logic Apps versus Functions in error handling? :: Logic Apps have built-in retries and run-after settings. Functions need code or retry policies.
Can a Logic App call a Function? :: Yes, through the Azure Functions connector or HTTP action.
Quick automation on a queue message? :: A Queue-triggered Function.
What is Azure Storage? :: A cloud storage platform with Blob, Files, Queue and Table services plus disks.
What is Blob Storage? :: Object storage for unstructured data like images, video and backups.
What is Azure Files? :: Managed file shares reachable over SMB or NFS.
What is Table Storage? :: A cheap NoSQL key-value store.
What is Queue Storage? :: A simple message queue for decoupling app parts.
Message format in Queue Storage? :: Text up to 64 KB (often JSON or base64).
What is Azure Disk Storage? :: Managed block disks that VMs use as OS and data volumes.
Disk types? :: Standard HDD, Standard SSD, Premium SSD and Ultra Disk.
Store and stream user videos? :: Blob Storage, often with a CDN.
Shared drive across VMs? :: Azure Files.
Millions of logs with key-based access? :: Table Storage or Cosmos DB.
Background task queue for microservices? :: Storage Queues for simple needs, or Service Bus for richer features.
Encrypt storage automatically? :: Storage service encryption is on by default. Add customer-managed keys if needed.
Can blobs be read over HTTPS from a browser? :: Yes, with public access or a SAS URL.
What is Azure SQL Database? :: A managed SQL Server database service with built-in backups, scaling and high availability.
SQL Database versus Managed Instance? :: Managed Instance has near-full SQL Server compatibility for migrations. SQL Database is simpler and per-database.
What is Cosmos DB? :: A globally distributed, multi-model NoSQL database with low latency.
What is NoSQL? :: Non-relational databases for flexible schemas, scale-out and large data.
NoSQL versus RDBMS? :: RDBMS uses fixed schemas, joins and ACID. NoSQL trades some of that for flexible schema and horizontal scale.
SQL or Cosmos? :: SQL for structured, relational and transactional data. Cosmos for global scale and flexible JSON.
Relational DB with autoscale and backups? :: Azure SQL Database.
Key benefit of Managed Instance? :: Lift-and-shift of SQL Server with minimal change.
Global NoSQL with great response times? :: Cosmos DB.
Real use case for NoSQL? :: Product catalogues, IoT telemetry and user profiles.
SQL-like queries on Cosmos DB? :: Yes, its SQL (NoSQL) API supports SQL-style queries.
When prefer Azure SQL over Cosmos? :: Complex joins, transactions and strong relational integrity.
Migrate on-prem SQL with minimal change? :: Azure Database Migration Service to Managed Instance.
