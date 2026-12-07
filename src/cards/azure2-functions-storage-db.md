# Azure Functions, Storage and Databases
track: azure
order: 11
source: Azure Top 200 Interview Questions (reworded)

What are Azure Functions? :: Small pieces of code that run in response to events without you managing servers.
Why keep function code out of the main app? :: Independent scaling and deployment, separate failure and cost, and less coupling.
What does serverless mean? :: Servers still exist but Azure manages them and you pay only for what runs.
What are triggers? :: What starts a function: HTTP, Timer, Queue, Blob, Service Bus, Event Hub and Cosmos DB.
Steps to write a function? :: Create a Function App, choose a trigger, write the handler, add bindings and configuration, test locally, then deploy.
~~ duplicate, kept as: How do you deploy a function? (book-azure-04-azure-functions-and-serverless.md)
~~ duplicate, kept as: Which Azure services are serverless? (book-azure-04-azure-functions-and-serverless.md)
~~ duplicate, kept as: Function and Function App: difference (book-azure-04-azure-functions-and-serverless.md)
What are Logic Apps? :: A low-code service to build workflows with ready-made connectors.
Logic Apps versus Functions? :: Logic Apps are designer-based orchestration. Functions are code for custom logic.
Email when a blob is uploaded? :: A Blob or Event Grid trigger with a Function or Logic App.
Risk of function code inside the main app? :: Tight coupling and the whole app scaling and failing together.
Store credentials for SQL in a function? :: Key Vault with managed identity, never in code.
~~ duplicate, kept as: How do you run a function every day at 9 AM? (book-azure-22-quick-scenarios-serverless-and-storage.md)
Can a function return JSON? :: Yes, an HTTP trigger can return any content type.
~~ duplicate, kept as: What is the billing benefit of serverless functions? (book-azure-22-quick-scenarios-serverless-and-storage.md)
Logic Apps versus Functions in error handling? :: Logic Apps have built-in retries and run-after settings. Functions need code or retry policies.
~~ duplicate, kept as: Can a Logic App call a Function? (book-azure-22-quick-scenarios-serverless-and-storage.md)
Quick automation on a queue message? :: A Queue-triggered Function.
What is Azure Storage? :: A cloud storage platform with Blob, Files, Queue and Table services plus disks.
~~ duplicate, kept as: What is Blob Storage and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Azure Files and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Table Storage and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Queue Storage and when do you use it? (book-azure-05-storage-services.md)
Message format in Queue Storage? :: Text up to 64 KB (often JSON or base64).
What is Azure Disk Storage? :: Managed block disks that VMs use as OS and data volumes.
Disk types? :: Standard HDD, Standard SSD, Premium SSD and Ultra Disk.
~~ duplicate, kept as: Store and stream user videos: which storage? (book-azure-22-quick-scenarios-serverless-and-storage.md)
Shared drive across VMs? :: Azure Files.
Millions of logs with key-based access? :: Table Storage or Cosmos DB.
Background task queue for microservices? :: Storage Queues for simple needs, or Service Bus for richer features.
Encrypt storage automatically? :: Storage service encryption is on by default. Add customer-managed keys if needed.
Can blobs be read over HTTPS from a browser? :: Yes, with public access or a SAS URL.
What is Azure SQL Database? :: A managed SQL Server database service with built-in backups, scaling and high availability.
~~ duplicate, kept as: Azure SQL Managed Instance or SQL Database? (book-azure-06-databases.md)
~~ duplicate, kept as: What is Cosmos DB and when do you use it? (book-azure-06-databases.md)
~~ duplicate, kept as: What is NoSQL? (book-azure-06-databases.md)
NoSQL versus RDBMS? :: RDBMS uses fixed schemas, joins and ACID. NoSQL trades some of that for flexible schema and horizontal scale.
SQL or Cosmos? :: SQL for structured, relational and transactional data. Cosmos for global scale and flexible JSON.
Relational DB with autoscale and backups? :: Azure SQL Database.
Key benefit of Managed Instance? :: Lift-and-shift of SQL Server with minimal change.
Global NoSQL with great response times? :: Cosmos DB.
Real use case for NoSQL? :: Product catalogues, IoT telemetry and user profiles.
SQL-like queries on Cosmos DB? :: Yes, its SQL (NoSQL) API supports SQL-style queries.
When prefer Azure SQL over Cosmos? :: Complex joins, transactions and strong relational integrity.
Migrate on-prem SQL with minimal change? :: Azure Database Migration Service to Managed Instance.
