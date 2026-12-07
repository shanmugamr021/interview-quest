# Book · Containers, AI data and configuration
track: azure
order: 55
tags: book
source: Shan's Azure Book (Books section)

What are containers and images? :: An image is a packaged app with everything it needs; a container is a running instance.
  > `FROM mcr.microsoft.com/dotnet/aspnet:10.0`
  > `WORKDIR /app`
  > `COPY ./publish .`
  > `ENTRYPOINT ["dotnet", "Api.dll"]`
  > Simple: It is a sealed lunch box: the same food wherever you open it. This removes "works on my machine" problems.
  > 🎤 **Say it in the interview:** Containers package application and dependencies for consistent execution.
  > ❓ **Likely follow-up:** Container or VM? A container shares the host kernel and is lighter.
What is Azure Container Registry? :: A private store for container images.
  > `az acr build -r myregistry -t shop-api:1.4 .`
  > Simple: az acr build builds in Azure, so you need no local Docker. Tag images with versions, avoid relying on latest and pull with managed identity.
  > 🎤 **Say it in the interview:** ACR stores and builds images, with tasks for automation.
  > ❓ **Likely follow-up:** Why not use latest? You cannot tell or reproduce what is running.
What are Azure Container Apps and revisions? :: A managed way to run containers and microservices without operating Kubernetes.
  > _**new image**: new revision · send 10% · watch · 100%_
  > `traffic`
  > Simple: Each change creates a revision, so you can split traffic and roll back. Apps in one environment share a network and logging. It can scale to zero.
  > 🎤 **Say it in the interview:** Container Apps offers serverless containers with revisions, traffic splitting and scaling.
  > ❓ **Likely follow-up:** Where do secrets go? In app secrets or Key Vault references.
What is KEDA scaling? :: Scaling on events, such as the number of messages waiting.
  > `az containerapp update -n worker -g rg --min-replicas 0 --max-replicas 20 \`
  > `--scale-rule-name sb --scale-rule-type azure-servicebus \`
  > `--scale-rule-metadata queueName=orders messageCount=20`
  > Simple: CPU is a poor signal for a queue worker that mostly waits. KEDA adds workers when the queue grows and removes them when it empties. The scale rule also needs authentication settings.
  > 🎤 **Say it in the interview:** KEDA scales containers based on external event sources.
  > ❓ **Likely follow-up:** Can it scale to zero? Yes, with event based rules.
What is AKS and what is in a manifest? :: Managed Kubernetes. A manifest describes what you want running.
  > `apiVersion: apps/v1`
  > `kind: Deployment`
  > `metadata: { name: api }`
  > `spec:`
  > `replicas: 3`
  > `selector: { matchLabels: { app: api } }`
  > Simple: Know the words: pod (running unit), deployment (how many and which version), service (stable address), ingress (entry from outside). Troubleshoot with kubectl get pods, describe and logs.
  > 🎤 **Say it in the interview:** AKS runs containers under Kubernetes, declared by manifests.
  > ❓ **Likely follow-up:** What does CrashLoopBackOff mean? The container keeps starting and failing; read its logs.
What are embeddings and vector search? :: An embedding is a list of numbers that captures meaning. Vector search finds the closest ones.
  > _**documents**: embedding · vector store · question · nearest_
  > `model                 embedded  results`
  > Simple: Imagine placing sentences on a map where similar meanings sit close. "Reset my password" lands near "cannot log in" although they share few words.
  > 🎤 **Say it in the interview:** Embeddings represent content numerically so that similarity search can retrieve by meaning.
  > ❓ **Likely follow-up:** What measures closeness? Often cosine similarity.
What is RAG? :: Retrieval augmented generation: fetch relevant content and give it to a language model with the question.
  > `question`
  > `search your`
  > `data`
  > `add passages`
  > `to prompt`
  > `model answers`
  > Simple: It is an open book exam. The model answers from your documents rather than memory alone, and you can update documents without retraining. Apply the user's permissions when retrieving, or the answer may leak data.
  > 🎤 **Say it in the interview:** RAG grounds model responses in retrieved data.
  > ❓ **Likely follow-up:** Why split documents into chunks? To retrieve precise passages within size limits.
How do you do vector search in Cosmos DB? :: Store the vector in the item, define a vector index and order by distance.
  > `SELECT TOP 5 c.title, VectorDistance(c.embedding, @q) AS score`
  > `FROM c`
  > `WHERE c.tenantId = @tenant`
  > `ORDER BY VectorDistance(c.embedding, @q)`
  > Simple: The container needs a vector embedding policy and index. Filtering by partition key keeps cost low. Watch the RU charge returned with each response.
  > 🎤 **Say it in the interview:** Cosmos DB for NoSQL stores embeddings beside data and queries them with VectorDistance.
  > ❓ **Likely follow-up:** Why use TOP? To limit cost and results.
What is the Cosmos DB change feed? :: An ordered record of inserts and updates that you can process.
  > _**item written**: change feed · processor or · update search,_
  > `Function                     cache, events`
  > Simple: Use it to react without polling, for example to recompute an embedding when a document changes. A lease container tracks progress and shares work. Handlers should tolerate repeats. By default deletes are not included.
  > 🎤 **Say it in the interview:** The change feed enables event driven processing of data changes.
  > ❓ **Likely follow-up:** What is a soft delete workaround? Mark an item deleted and let TTL remove it.
How do you use pgvector in Azure Database for PostgreSQL? :: Compare them side by side:
  > `CREATE EXTENSION IF NOT EXISTS vector;`
  > `CREATE TABLE doc (id bigserial PRIMARY KEY, tenant int, body text, embedding vector(1536));`
  > `CREATE INDEX ON doc USING hnsw (embedding vector_cosine_ops);`
  > `SELECT id, body FROM doc WHERE tenant = $1 ORDER BY embedding <=> $2 LIMIT 5;`
  > Simple: The extension must first be allowed in server settings. HNSW gives fast, accurate search with more memory; IVFFlat builds faster. The dimension must match your embedding model. Use connection pooling such as PgBouncer.
  > 🎤 **Say it in the interview:** pgvector adds vector types and indexes so relational data and semantic search live together.
  > ❓ **Likely follow-up:** Which operator is cosine distance? <=>.
What is Azure Managed Redis used for? :: In memory caching, session data, rate limiting and vector search.
  > `await db.StringSetAsync($"product:{id}", json, TimeSpan.FromMinutes(10));`
  > `var cached = await db.StringGetAsync($"product:{id}");`
  > `app  cache hit?  miss: read  store with`
  > `return    database      expiry`
  > Simple: This is cache aside. Always set expiry, delete the entry when data changes and make sure the app still works if the cache is down.
  > 🎤 **Say it in the interview:** Redis is a low latency in memory store used for caching and more.
  > ❓ **Likely follow-up:** What is an eviction policy? The rule for removing keys when memory is full.
What is Azure App Configuration? :: A central store for settings and feature flags.
  > `builder.Configuration.AddAzureAppConfiguration(o =>`
  > `o.Connect(new Uri(endpoint), new DefaultAzureCredential())`
  > `.ConfigureKeyVault(kv => kv.SetCredential(new DefaultAzureCredential()))`
  > `.UseFeatureFlags());`
  > Simple: Key Vault holds secrets; App Configuration holds ordinary settings and can reference vault secrets. Labels separate environments, and values can refresh without redeploying.
  > 🎤 **Say it in the interview:** App Configuration centralises settings and feature management, complementing Key Vault.
  > ❓ **Likely follow-up:** Should passwords be stored in it directly? No, reference Key Vault.
What is OpenTelemetry? :: A vendor neutral standard for traces, metrics and logs.
  > `using var activity = source.StartActivity("ProcessOrder");`
  > `activity?.SetTag("order.id", orderId);`
  > Simple: A trace follows one request; each step is a span. Context is passed between services in headers, so the whole journey appears as one picture.
  > 🎤 **Say it in the interview:** OpenTelemetry instruments applications for distributed tracing and exports to Azure Monitor and others.
  > ❓ **Likely follow-up:** What is context propagation? Passing trace identifiers with calls and messages. CHAPTER 17
