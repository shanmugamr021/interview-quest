# Azure Functions and serverless
track: azure
order: 43
source: Azure Top 200 Interview Questions (reworded)

~~ duplicate, kept as: What are Azure Functions and why use them? (book-azure-04-azure-functions-and-serverless.md)
Why keep function code out of the main app? :: Independent scaling and deployment, separate failure and cost, and less coupling.
What does serverless mean? :: Servers still exist but Azure manages them and you pay only for what runs.
~~ duplicate, kept as: What are triggers and bindings? (book-azure-04-azure-functions-and-serverless.md)
Steps to write a function? :: Create a Function App, choose a trigger, write the handler, add bindings and configuration, test locally, then deploy.
~~ duplicate, kept as: How do you deploy a function? (book-azure-04-azure-functions-and-serverless.md)
~~ duplicate, kept as: Which Azure services are serverless? (book-azure-04-azure-functions-and-serverless.md)
~~ duplicate, kept as: Function and Function App: difference (book-azure-04-azure-functions-and-serverless.md)
~~ duplicate, kept as: What are Azure Logic Apps? (book-azure-04-azure-functions-and-serverless.md)
Logic Apps versus Functions? :: Logic Apps are designer-based orchestration. Functions are code for custom logic.
~~ duplicate, kept as: Send an email when a file is uploaded to Blob Storage. How? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: Why keep function code out of the main app? (azure2-functions-storage-db.md)
Store credentials for SQL in a function? :: Key Vault with managed identity, never in code.
~~ duplicate, kept as: How do you run a function every day at 9 AM? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: Can an HTTP triggered function return JSON? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: What is the billing benefit of serverless functions? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: How does error handling differ between Logic Apps and Functions? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: Can a Logic App call a Function? (book-azure-22-quick-scenarios-serverless-and-storage.md)
Quick automation on a queue message? :: A Queue-triggered Function.
~~ duplicate, kept as: What is Azure Storage and its types? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Blob Storage and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Azure Files and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Table Storage and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What is Queue Storage and when do you use it? (book-azure-05-storage-services.md)
~~ duplicate, kept as: What format are queue messages? (book-azure-05-storage-services.md)
What is Azure Disk Storage? :: Managed block disks that VMs use as OS and data volumes.
Disk types? :: Standard HDD, Standard SSD, Premium SSD and Ultra Disk.
~~ duplicate, kept as: Store and stream user videos: which storage? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: Several VMs need a shared drive. Which storage? (book-azure-22-quick-scenarios-serverless-and-storage.md)
Millions of logs with key-based access? :: Table Storage or Cosmos DB.
Background task queue for microservices? :: Storage Queues for simple needs, or Service Bus for richer features.
Encrypt storage automatically? :: Storage service encryption is on by default. Add customer-managed keys if needed.
~~ duplicate, kept as: Can a browser read a blob directly over HTTPS? (book-azure-22-quick-scenarios-serverless-and-storage.md)
~~ duplicate, kept as: What is Azure SQL Database? How is it different from SQL Server? (book-azure-06-databases.md)
~~ duplicate, kept as: Azure SQL Managed Instance or SQL Database? (book-azure-06-databases.md)
~~ duplicate, kept as: What is Cosmos DB and when do you use it? (book-azure-06-databases.md)
~~ duplicate, kept as: What is NoSQL? (book-azure-06-databases.md)
NoSQL versus RDBMS? :: RDBMS uses fixed schemas, joins and ACID. NoSQL trades some of that for flexible schema and horizontal scale.
~~ duplicate, kept as: When do you choose Azure SQL and when Cosmos DB? (book-azure-06-databases.md)
Relational DB with autoscale and backups? :: Azure SQL Database.
Key benefit of Managed Instance? :: Lift-and-shift of SQL Server with minimal change.
Global NoSQL with great response times? :: Cosmos DB.
Real use case for NoSQL? :: Product catalogues, IoT telemetry and user profiles.
~~ duplicate, kept as: Can Cosmos DB be queried with SQL like syntax? (book-azure-23-quick-scenarios-data-and-networking.md)
~~ duplicate, kept as: When do you choose Azure SQL and when Cosmos DB? (book-azure-06-databases.md)
Migrate on-prem SQL with minimal change? :: Azure Database Migration Service to Managed Instance.
