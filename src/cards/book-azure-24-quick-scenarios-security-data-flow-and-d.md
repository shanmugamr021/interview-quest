# Book · Quick scenarios: security, data flow and DevOps
track: azure
order: 63
tags: book
source: Shan's Azure Book (Books section)

A user enters a password and then a one time code. What is this? :: Multi factor authentication.
  > Simple: Two different kinds of proof: something known and something held.
  > 🎤 **Say it in the interview:** MFA, which protects against a stolen password.
  > ❓ **Likely follow-up:** Stronger than SMS? Authenticator apps and passkeys.
Managed identity or service principal? :: Managed identity is a service principal whose credentials Azure handles.
  > Simple: Use managed identity for resources running in Azure. Use a service principal, ideally with federation, for things outside Azure.
  > 🎤 **Say it in the interview:** Prefer managed identity where it is supported.
  > ❓ **Likely follow-up:** Can your laptop use a managed identity? No.
Can Key Vault alert you when a secret is accessed? :: Yes, through diagnostic logs and an alert rule.
  > Simple: Send audit logs to Log Analytics and alert on a query. Event Grid covers lifecycle events such as near expiry, not every read.
  > 🎤 **Say it in the interview:** Enable logging and alert on access queries.
  > ❓ **Likely follow-up:** Why watch access? To spot misuse early.
How do you give access to just one secret? :: Assign the role at the scope of that secret.
  > Simple: With RBAC authorisation, Key Vault Secrets User can be granted on a single secret. Many teams prefer a vault per application and environment.
  > 🎤 **Say it in the interview:** Scope the role assignment narrowly.
  > ❓ **Likely follow-up:** Which model is recommended? Azure RBAC.
Capture high speed events from many sources: which service? :: Event Hubs.
  > Simple: It is built to ingest very large streams and let consumers read at their own pace.
  > 🎤 **Say it in the interview:** Event Hubs as the ingestion layer.
  > ❓ **Likely follow-up:** For IoT devices needing management? IoT Hub.
How do you analyse Event Hub data in real time? :: Stream Analytics, Functions or Fabric and Databricks streaming.
  > Simple: Pick by complexity: a SQL like query for windows, code for custom logic.
  > 🎤 **Say it in the interview:** A stream processor reading from Event Hubs.
  > ❓ **Likely follow-up:** Where does raw data go for later? Data Lake Storage, for example using Event Hubs Capture.
How do you deploy automatically after every commit? :: A pipeline with a trigger on the branch.
  > Simple: Tests must pass before deployment, and production usually has an approval.
  > 🎤 **Say it in the interview:** CI/CD triggered by commits with quality gates.
  > ❓ **Likely follow-up:** What if a test fails? The pipeline stops and nothing is released.
It works in dev but fails in production because infrastructure :: Define both with infrastructure as code.
  > Simple: The same templates with different parameters remove silent differences.
  > 🎤 **Say it in the interview:** Use one template per system and parameterise environments.
  > ❓ **Likely follow-up:** How do you find existing differences? Compare settings and run a what-if.
Azure Monitor and Application Insights: difference? :: Monitor is the whole platform; Application Insights is its application monitoring part.
  > Simple: Monitor covers resources and infrastructure too.
  > 🎤 **Say it in the interview:** Application Insights is a feature of Azure Monitor focused on apps.
  > ❓ **Likely follow-up:** Where is the data queried? In Log Analytics with KQL.
Three services must react when an invoice is created. What do :: A Service Bus topic with three subscriptions.
  > Simple: Each gets its own copy and can fail and retry independently. Event Grid fits if it is a lightweight notification.
  > 🎤 **Say it in the interview:** Publish once to a topic, one subscription per service.
  > ❓ **Likely follow-up:** Why not one queue? Only one consumer would get each message. CHAPTER 25 Three more topics interviewers may ask These are short, and often come up as "have you heard of it, and when would you use it?".
