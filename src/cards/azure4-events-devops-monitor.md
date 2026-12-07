# Azure analytics, messaging, DevOps and monitoring
track: azure
order: 13
source: Azure Top 200 Interview Questions (reworded)

What is clickstream analysis? :: Studying user clicks and navigation to understand behaviour.
~~ duplicate, kept as: What are Event Hubs? (book-azure-12-real-time-analytics.md)
~~ duplicate, kept as: What is Stream Analytics? (book-azure-12-real-time-analytics.md)
~~ duplicate, kept as: What is Data Lake Storage? (book-azure-12-real-time-analytics.md)
What is Synapse Analytics? :: A unified service for big data and data warehousing with SQL and Spark.
Clickstream pipeline steps? :: Ingest with Event Hubs, process with Stream Analytics, store in Data Lake or Synapse, then visualise.
Capture high-speed events? :: Event Hubs.
~~ duplicate, kept as: How do you analyse Event Hub data in real time? (book-azure-24-quick-scenarios-security-data-flow-and-d.md)
Big data plus SQL? :: Synapse Analytics.
Where to keep raw events for batch? :: Data Lake Storage.
What is DevOps? :: Practices joining development and operations for faster, reliable delivery. Azure DevOps is Microsoft's toolset for it.
~~ duplicate, kept as: What is CI/CD? (devops1-containers-git.md)
Main parts of Azure DevOps? :: Boards, Repos, Pipelines, Test Plans and Artifacts.
~~ duplicate, kept as: How are Boards and Repos used? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
What are Pipelines? :: Automated build, test and deploy workflows defined in YAML or classic editor.
~~ duplicate, kept as: What are Test Plans and Artifacts? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: What is Infrastructure as Code? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
Benefits of IaC? :: Consistency, repeatability, faster setup, review and rollback. Avoid it for one-off experiments.
Automate deployment after each commit? :: A CI/CD pipeline triggered by the commit.
Dev works, prod fails from infra mismatch? :: Define both with the same IaC templates.
IaC tools for Azure? :: Bicep, ARM templates, Terraform and Pulumi.
~~ duplicate, kept as: What is Azure Monitor? (book-azure-10-monitoring-and-logs.md)
~~ duplicate, kept as: What is Application Insights? (book-azure-10-monitoring-and-logs.md)
What can Application Insights troubleshoot? :: Slow requests, failures, slow dependencies, exceptions and user flows.
~~ duplicate, kept as: What is KQL? (book-azure-10-monitoring-and-logs.md)
Random slowdowns? :: Application Insights, with Application Map and performance views.
Can Monitor alert automatically? :: Yes, through alert rules and action groups.
~~ duplicate, kept as: Azure Monitor and Application Insights: difference? (book-azure-24-quick-scenarios-security-data-flow-and-d.md)
What is Service Bus? :: An enterprise message broker with queues and topics.
Service Bus message format? :: Brokered messages with a body (often JSON) and properties.
What is pub-sub? :: Publishers send to a topic and many subscribers each receive their own copy.
Topic versus queue? :: A queue delivers each message to one consumer. A topic delivers to every subscription.
~~ duplicate, kept as: What is Event Grid and when do you use it? (book-azure-11-messaging-and-events.md)
~~ duplicate, kept as: Functions, Event Grid, Event Hubs and Service Bus: differenc (book-azure-11-messaging-and-events.md)
Notify 3 microservices of a new invoice? :: A Service Bus topic with three subscriptions.
~~ duplicate, kept as: What is Event Grid and when do you use it? (book-azure-11-messaging-and-events.md)
Event Grid versus Service Bus? :: Event Grid is for notifications. Service Bus is for guaranteed, ordered business messages.
High-speed IoT telemetry? :: Event Hubs (or IoT Hub).
What are Cognitive Services? :: Ready-made AI APIs for vision, speech, language and decisions.
Some Cognitive Services? :: Vision, Speech, Language, Translator, Face and Document Intelligence.
~~ duplicate, kept as: What is Azure Machine Learning? (azure5-ai.md)
Design highly available apps? :: Use zones or regions, load balancing, health probes, redundancy and autoscale.
~~ duplicate, kept as: What are best practices for developers on Azure? (book-azure-14-availability-performance-and-best-practi.md)
Ways to reduce latency? :: Use CDN, caching (Redis), nearby regions, async calls and optimised queries.
Factors for scalable design? :: Stateless services, autoscaling, partitioned data, queues for load levelling and caching.
