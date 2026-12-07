# Book · Monitoring and logs
track: azure
order: 49
tags: book
source: Shan's Azure Book (Books section)

What is Azure Monitor? :: The platform that collects and analyses telemetry from Azure resources and applications.
  > Simple: It gives metrics charts, logs in a Log Analytics workspace, alerts with action groups (mail, SMS, webhook) and dashboards or workbooks.
  > 🎤 **Say it in the interview:** Azure Monitor is the central service for metrics, logs and alerts.
  > ❓ **Likely follow-up:** How are resource logs enabled? Through diagnostic settings.
What is Application Insights? :: Application performance monitoring, part of Azure Monitor.
  > `builder.Services.AddOpenTelemetry().UseAzureMonitor();`
  > `request  API            SQL call       external call`
  > Simple: It records requests, dependencies, exceptions and traces, and draws an application map. You can open one slow request and see which call took the time. OpenTelemetry is the recommended way to instrument. Sampling reduces data volume and cost.
  > 🎤 **Say it in the interview:** Application Insights monitors performance, failures, dependencies and usage of applications.
  > ❓ **Likely follow-up:** What is a live metrics view for? Watching behaviour during a deployment.
What problems can you troubleshoot with it? :: Failures, slow requests, slow dependencies, exceptions, availability and usage.
  > Simple: Work from the symptom: find failed or slow operations, open a sample trace, find the slow dependency or exception, check whether it started with a release, then set an alert.
  > 🎤 **Say it in the interview:** It helps diagnose errors, latency and dependency problems across a distributed request.
  > ❓ **Likely follow-up:** What is an availability test? A scheduled external check of a URL.
What is KQL? :: Kusto Query Language, used to search logs.
  > `requests`
  > `| where timestamp > ago(1h) and success == false`
  > `| summarize failures = count(), p95 = percentile(duration, 95) by name`
  > `| order by failures desc`
  > Simple: Read it as a pipeline: start with a table, filter, summarise, sort. In workspace tables the names are AppRequests, AppExceptions and so on with capitalised columns.
  > 🎤 **Say it in the interview:** KQL is a read only query language for analysing telemetry.
  > ❓ **Likely follow-up:** Which operator charts the result? render. CHAPTER 11
