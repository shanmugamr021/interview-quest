# Book · Databases
track: azure
order: 45
tags: book
source: Shan's Azure Book (Books section)

What is Azure SQL Database? How is it different from SQL Server? :: A managed SQL Server engine as a service.
  > _**Point**: SQL Server · Azure SQL Database_
  > **Patching, backups**: you · automatic
  > **Scaling**: hardware · change tier
  > **Server features**: all · some missing
  > Simple: You get a database without managing the machine. High availability and point in time restore are built in. Connections should retry, because brief transient errors are normal in the cloud.
  > 🎤 **Say it in the interview:** Azure SQL Database is a fully managed PaaS relational database based on SQL Server.
  > ❓ **Likely follow-up:** DTU and vCore? Two purchasing models: bundled units or chosen cores.
Azure SQL Managed Instance or SQL Database? :: Managed Instance is closer to a full SQL Server instance, for migrations that need instance level features. SQL Database is for cloud applications using individual databases.
  > Simple: If an old system relies on SQL Agent jobs, cross database queries or similar, Managed Instance reduces changes. SQL Server on a VM gives total control.
  > 🎤 **Say it in the interview:** Managed Instance for high compatibility migration; SQL Database for modern managed databases.
  > ❓ **Likely follow-up:** What is an elastic pool? Several databases sharing resources.
What is Cosmos DB and when do you use it? :: A globally distributed NoSQL database with low latency and elastic scale.
  > Simple: Data is JSON items in containers, spread by a partition key. Throughput is measured in Request Units (RU). Use it for large scale, flexible schema, global users or AI applications needing vector search. A poor partition key causes hot spots and high cost.
  > 🎤 **Say it in the interview:** Cosmos DB is a managed multi region NoSQL database with tunable consistency.
  > ❓ **Likely follow-up:** Name the consistency levels. Strong, bounded staleness, session, consistent prefix and eventual.
What is NoSQL? :: Databases that do not use the fixed relational table model.
  > `NoSQL`
  > _**Document**: Key value · Column family · Graph_
  > `JSON                                      relationships`
  > Simple: A document store keeps a whole order, with its lines, as one item, so reading it needs no joins. The price is that you model around your queries and may duplicate data.
  > 🎤 **Say it in the interview:** NoSQL covers document, key value, column and graph stores designed for flexibility and scale.
  > ❓ **Likely follow-up:** Does NoSQL mean no schema? The application still expects a shape.
NoSQL and relational: difference :: Compare them side by side:
  > _**Point**: Relational · NoSQL_
  > **Structure**: tables, fixed schema · flexible
  > **Relations**: joins · embed or reference
  > **Scaling**: mainly up, plus replicas · out by partition
  > **Consistency**: strong transactions · tunable
  > Simple: These are tendencies, not laws. Many NoSQL stores offer transactions within a partition and relational ones can shard.
  > 🎤 **Say it in the interview:** Relational suits structured, related data; NoSQL suits flexible, high scale access patterns.
  > ❓ **Likely follow-up:** Which for bank transfers? Relational.
When do you choose Azure SQL and when Cosmos DB? :: Compare them side by side:
  > _**Choose SQL**: Choose Cosmos_
  > **complex joins and reporting**: key based access at huge scale
  > **strict transactions**: global low latency
  > **stable schema**: evolving documents
  > Simple: A shop might keep orders and payments in SQL and the product catalogue or activity feed in Cosmos. Using two stores is normal if each has a clear reason.
  > 🎤 **Say it in the interview:** I decide from access patterns, consistency needs, scale and cost.
  > ❓ **Likely follow-up:** What is polyglot persistence? Using different databases for different needs. CHAPTER 7
