# Messaging and events
track: azure
order: 50
source: Azure Top 200 Interview Questions (reworded)

What is clickstream analysis? :: Studying user clicks and navigation to understand behaviour.
~~ duplicate, kept as: What are Event Hubs? (book-azure-12-real-time-analytics.md)
~~ duplicate, kept as: What is Stream Analytics? (book-azure-12-real-time-analytics.md)
~~ duplicate, kept as: What is Data Lake Storage? (book-azure-12-real-time-analytics.md)
~~ duplicate, kept as: What is big data analytics? Where do Synapse and Fabric fit? (book-azure-12-real-time-analytics.md)
Clickstream pipeline steps? :: Ingest with Event Hubs, process with Stream Analytics, store in Data Lake or Synapse, then visualise.
~~ duplicate, kept as: Capture high speed events from many sources: which service? (book-azure-24-quick-scenarios-security-data-flow-and-d.md)
~~ duplicate, kept as: How do you analyse Event Hub data in real time? (book-azure-24-quick-scenarios-security-data-flow-and-d.md)
Big data plus SQL? :: Synapse Analytics.
Where to keep raw events for batch? :: Data Lake Storage.
~~ duplicate, kept as: What are DevOps and Azure DevOps? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: What is CI/CD? (devops1-containers-git.md)
~~ duplicate, kept as: What are the components of Azure DevOps? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: How are Boards and Repos used? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: What are Azure Pipelines? Show a simple one (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: What are Test Plans and Artifacts? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: What is Infrastructure as Code? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
~~ duplicate, kept as: What are the benefits of IaC? When might you not use it? (book-azure-09-devops-ci-cd-and-infrastructure-as-code.md)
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
~~ duplicate, kept as: What is Azure Service Bus? (book-azure-11-messaging-and-events.md)
~~ duplicate, kept as: What does a Service Bus message look like? (book-azure-11-messaging-and-events.md)
What is pub-sub? :: Publishers send to a topic and many subscribers each receive their own copy.
Topic versus queue? :: A queue delivers each message to one consumer. A topic delivers to every subscription.
~~ duplicate, kept as: What is Event Grid and when do you use it? (book-azure-11-messaging-and-events.md)
~~ duplicate, kept as: Functions, Event Grid, Event Hubs and Service Bus: differenc (book-azure-11-messaging-and-events.md)
Notify 3 microservices of a new invoice? :: A Service Bus topic with three subscriptions.
~~ duplicate, kept as: What is Event Grid and when do you use it? (book-azure-11-messaging-and-events.md)
Event Grid versus Service Bus? :: Event Grid is for notifications. Service Bus is for guaranteed, ordered business messages.
High-speed IoT telemetry? :: Event Hubs (or IoT Hub).
~~ duplicate, kept as: What are Azure AI services (formerly Cognitive Services)? (book-azure-13-ai-services.md)
~~ duplicate, kept as: Name some of these services (book-azure-13-ai-services.md)
~~ duplicate, kept as: What is Azure Machine Learning? (azure5-ai.md)
~~ duplicate, kept as: How do you design a highly available application? (book-azure-14-availability-performance-and-best-practi.md)
~~ duplicate, kept as: What are best practices for developers on Azure? (book-azure-14-availability-performance-and-best-practi.md)
~~ duplicate, kept as: How do you improve performance and reduce latency? (book-azure-14-availability-performance-and-best-practi.md)
Factors for scalable design? :: Stateless services, autoscaling, partitioned data, queues for load levelling and caching.
