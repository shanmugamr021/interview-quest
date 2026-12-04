# Azure analytics, messaging, DevOps and monitoring
track: azure
order: 13
source: Azure Top 200 Interview Questions (reworded)

What is clickstream analysis? :: Studying user clicks and navigation to understand behaviour.
What are Event Hubs? :: A high-throughput service to ingest millions of events per second.
What is Stream Analytics? :: Real-time processing of streaming data with SQL-like queries.
What is Data Lake Storage? :: Scalable storage for large raw data used in analytics.
What is Synapse Analytics? :: A unified service for big data and data warehousing with SQL and Spark.
Clickstream pipeline steps? :: Ingest with Event Hubs, process with Stream Analytics, store in Data Lake or Synapse, then visualise.
Capture high-speed events? :: Event Hubs.
Analyse real-time data from Event Hub? :: Stream Analytics.
Big data plus SQL? :: Synapse Analytics.
Where to keep raw events for batch? :: Data Lake Storage.
What is DevOps? :: Practices joining development and operations for faster, reliable delivery. Azure DevOps is Microsoft's toolset for it.
What is CI/CD? :: Continuous integration builds and tests each commit. Continuous delivery or deployment releases it automatically.
Main parts of Azure DevOps? :: Boards, Repos, Pipelines, Test Plans and Artifacts.
Boards and Repos? :: Boards track work items. Repos hold Git code and pull requests.
What are Pipelines? :: Automated build, test and deploy workflows defined in YAML or classic editor.
Test Plans and Artifacts? :: Test Plans manage manual and exploratory tests. Artifacts host packages like NuGet and npm.
What is Infrastructure as Code? :: Defining infrastructure in files (Bicep, ARM, Terraform) so it can be versioned and repeated.
Benefits of IaC? :: Consistency, repeatability, faster setup, review and rollback. Avoid it for one-off experiments.
Automate deployment after each commit? :: A CI/CD pipeline triggered by the commit.
Dev works, prod fails from infra mismatch? :: Define both with the same IaC templates.
IaC tools for Azure? :: Bicep, ARM templates, Terraform and Pulumi.
What is Azure Monitor? :: The platform for collecting metrics and logs, with alerts and dashboards.
What is Application Insights? :: Application performance monitoring for requests, dependencies, exceptions and traces.
What can Application Insights troubleshoot? :: Slow requests, failures, slow dependencies, exceptions and user flows.
What is KQL? :: Kusto Query Language for querying logs in Azure Monitor and Log Analytics.
Random slowdowns? :: Application Insights, with Application Map and performance views.
Can Monitor alert automatically? :: Yes, through alert rules and action groups.
Application Insights versus Monitor? :: Application Insights monitors your app. Azure Monitor is the wider platform that includes it.
What is Service Bus? :: An enterprise message broker with queues and topics.
Service Bus message format? :: Brokered messages with a body (often JSON) and properties.
What is pub-sub? :: Publishers send to a topic and many subscribers each receive their own copy.
Topic versus queue? :: A queue delivers each message to one consumer. A topic delivers to every subscription.
What is Event Grid? :: A lightweight event routing service for reacting to things that happened, like a blob created.
Functions, Event Grid, Event Hubs and Service Bus? :: Functions run code. Event Grid routes discrete events. Event Hubs ingests streams. Service Bus carries business messages with reliability.
Notify 3 microservices of a new invoice? :: A Service Bus topic with three subscriptions.
When use Event Grid? :: React to Azure or custom events with low latency, no polling.
Event Grid versus Service Bus? :: Event Grid is for notifications. Service Bus is for guaranteed, ordered business messages.
High-speed IoT telemetry? :: Event Hubs (or IoT Hub).
What are Cognitive Services? :: Ready-made AI APIs for vision, speech, language and decisions.
Some Cognitive Services? :: Vision, Speech, Language, Translator, Face and Document Intelligence.
What is Azure Machine Learning? :: A platform to build, train, deploy and manage ML models.
Design highly available apps? :: Use zones or regions, load balancing, health probes, redundancy and autoscale.
Best practices for developers on Azure? :: Use managed services, IaC, managed identities, Key Vault, monitoring, retry logic, and least privilege.
Ways to reduce latency? :: Use CDN, caching (Redis), nearby regions, async calls and optimised queries.
Factors for scalable design? :: Stateless services, autoscaling, partitioned data, queues for load levelling and caching.
