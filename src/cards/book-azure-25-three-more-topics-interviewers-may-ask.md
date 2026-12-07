# Book · Three more topics interviewers may ask
track: azure
order: 64
tags: book
source: Shan's Azure Book (Books section)

Availability set and availability zone: difference :: A set spreads VMs across racks and update groups inside a data center; zones spread them across physically separate locations in a region.
  > `Protection`
  > `Availability set   Availability zones`
  > `rack and maintenance     building level`
  > Simple: A set protects against a rack failure or planned maintenance restarting every VM at once. It does not protect against the whole data center failing. For new designs, prefer zones where the region supports them.
  > 🎤 **Say it in the interview:** Sets protect within a data center; zones protect against the loss of one location.
  > ❓ **Likely follow-up:** Is one VM in a set highly available? No, you need at least two.
What is Azure Static Web Apps? :: Hosting for static front ends such as React or Angular builds, with an optional serverless API.
  > _**push to Git**: build · global static · API calls to_
  > `hosting     Functions`
  > Simple: You get HTTPS, custom domains, built in sign in options and preview environments for pull requests. It suits a single page application. A server rendered or heavy back end application may fit App Service or Container Apps better.
  > 🎤 **Say it in the interview:** Static Web Apps hosts front ends with built in CI/CD and an optional API.
  > ❓ **Likely follow-up:** How do you handle a refresh on a client side route? Configure a navigation fallback to index.html.
What is Azure Data Factory? :: A managed service that moves and transforms data on a schedule or trigger.
  > _**sources**: pipeline · transform · warehouse_
  > `copy activity              or lake`
  > Simple: It is the delivery lorry of data: connectors pick data up from many systems and pipelines move it. An integration runtime does the work, and a self hosted one reaches on-premises sources. Microsoft Fabric includes its own Data Factory experience.
  > 🎤 **Say it in the interview:** Data Factory orchestrates data movement and transformation (ETL and ELT).
  > ❓ **Likely follow-up:** ETL and ELT? Transform before loading, or load first and transform inside the target. CHAPTER 26
