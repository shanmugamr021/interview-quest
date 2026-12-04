# Azure AI, generative AI and AI-200 topics
track: azure
order: 31
source: written for AI-900/AI-901/AI-200 study and AI-assisted development questions

What is generative AI? :: Models that create new content (text, code, images) from a prompt, based on patterns learned from large training data.
What is a large language model? :: A neural network trained on huge text data to predict the next token. It can answer, summarise, translate and write code.
What is a token? :: A chunk of text (about 4 characters of English). Models have token limits for context and output, and pricing is per token.
What is the context window? :: The maximum number of tokens a model can consider at once, including the prompt, history, retrieved documents and the answer.
What is Azure OpenAI / Azure AI Foundry? :: Azure's platform to use OpenAI and other models with enterprise security, private networking, content safety and regional data control. Foundry is the portal and SDK for building AI apps and agents.
What is a deployment in Azure OpenAI? :: A named instance of a model version in your resource, with its own quota. Your code calls the deployment name.
What is prompt engineering? :: Designing instructions to get reliable output: clear role and task, context, examples, output format and constraints.
System message versus user message? :: The system message sets the assistant's behaviour and rules. User messages carry the requests. The model gives the system message more weight.
Zero-shot versus few-shot prompting? :: Zero-shot gives only instructions. Few-shot adds examples of input and desired output to guide format and style.
What does temperature control? :: Randomness. Low (0 to 0.3) for factual, repeatable answers. Higher for creative variety.
What is a hallucination? :: A confident but wrong answer. Reduce it with grounding (RAG), instructions to say "I don't know", citations and lower temperature.
What is RAG? :: Retrieval-Augmented Generation: search your own data for relevant passages, add them to the prompt, and the model answers grounded in them.
What are embeddings? :: Numeric vectors representing meaning. Similar texts have close vectors, which enables semantic search.
What is a vector database or vector index? :: A store that finds nearest vectors quickly. Options: Azure AI Search, Cosmos DB vector search, PostgreSQL pgvector.
What is chunking in RAG? :: Splitting documents into smaller passages (with overlap) before embedding, so search returns focused, relevant text within token limits.
What is hybrid search? :: Combining keyword (BM25) and vector search, often with semantic re-ranking, for better relevance than either alone.
What is Azure AI Search? :: A managed search service with indexers, skillsets (OCR, chunking, embeddings), vector and hybrid search and semantic ranking. The usual RAG backbone on Azure.
What is fine-tuning versus RAG? :: Fine-tuning changes model behaviour or style with training examples. RAG adds fresh, private knowledge at query time. Prefer RAG for facts that change.
What is function (tool) calling? :: The model returns a structured request to call a function you defined (with JSON arguments). Your code runs it and returns the result to the model.
What is an AI agent? :: A system where a model plans steps, calls tools, observes results and continues until the goal is reached, within limits you set.
What is Semantic Kernel? :: Microsoft's open-source SDK for .NET, Python and Java to orchestrate AI models, plugins (functions), memory and agents.
What is Microsoft.Extensions.AI? :: .NET abstractions (`IChatClient`, `IEmbeddingGenerator`) so app code works with different AI providers and middleware such as caching and telemetry.
What is the Model Context Protocol (MCP)? :: An open protocol for connecting AI apps to tools and data sources through standard servers, so one integration works with many clients.
What is Azure AI Content Safety? :: A service that detects harmful text and images (hate, violence, self-harm, sexual) and prompt-injection attempts, with configurable thresholds.
What is prompt injection? :: Untrusted text (user input or retrieved documents) containing instructions that try to override the system prompt. Mitigate by separating data from instructions, limiting tool permissions and filtering.
Responsible AI principles at Microsoft? :: Fairness, reliability and safety, privacy and security, inclusiveness, transparency and accountability.
How do you evaluate an AI app? :: Test sets with expected answers, metrics for groundedness, relevance, coherence and safety, human review, and monitoring in production (Foundry evaluations).
How do you secure an Azure OpenAI app? :: Managed identity instead of keys, private endpoints, content filters, no secrets or personal data in prompts and logs, and per-user authorization on retrieved data.
How do you control AI cost? :: Pick the smallest model that meets quality, cache answers, trim prompts and history, limit output tokens and monitor token usage per feature.
What is provisioned throughput (PTU)? :: Reserved model capacity with predictable latency, versus pay-as-you-go standard deployments with rate limits.
How do you handle 429 errors from Azure OpenAI? :: Respect the retry-after header with exponential backoff, spread load across deployments or regions with APIM, and request more quota.
Name Azure AI services beyond OpenAI. :: AI Vision (image analysis, OCR), Document Intelligence (forms and invoices), Speech (speech to text, text to speech), Language (sentiment, entities, PII) and Translator.
What is Document Intelligence? :: Extracts text, key-value pairs and tables from documents with prebuilt models (invoice, receipt, ID) or custom-trained models.
Classification versus regression versus clustering? :: Classification predicts a category, regression predicts a number, clustering groups unlabelled data. Classic AI-900 machine learning types.
What is Azure Machine Learning? :: A platform to train, track, deploy and monitor machine learning models, including AutoML and designer pipelines.
How do you use GitHub Copilot or Claude well as a developer? :: Give clear context, ask for small changes, review and test all output, ask for explanations, and never paste secrets or confidential data.
