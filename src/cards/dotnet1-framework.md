# .NET runtime, GC and threading
track: dotnet
order: 11
source: .NET Interview Questions Part I (reworded)

~~ duplicate, kept as: What are the main components of .NET Framework? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is an assembly and its types? What is the manifest? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is the GAC? Does versioning apply to private assemblies? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is reflection? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What are serialization and deserialization? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What are globalization and localization? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What are Windows services? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is garbage collection and what are generations? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is garbage collection and what are generations? (book-dotnet-04-methods-delegates-and-keywords.md)
Dispose versus Finalize? :: Dispose is called by you for deterministic cleanup. Finalize is called by the GC at an unspecified time as a fallback.
  > Simple: Dispose is you releasing a resource on purpose, right now. Finalize is the GC's last-chance cleanup at some unknown time.
  > Example: Dispose: you return the library book yourself. Finalize: the library sends someone to collect it months later.
  > Remember: Use `using` and Dispose. Treat Finalize as a safety net only.
~~ duplicate, kept as: finally and finalize: difference (book-dotnet-02-types-strings-flow-and-exceptions.md)
~~ duplicate, kept as: Can you force garbage collection? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: Process and thread: difference (book-dotnet-05-threading-and-async.md)
~~ duplicate, kept as: What is multithreading and why use it? What is multitasking? (book-dotnet-05-threading-and-async.md)
~~ duplicate, kept as: Synchronous and asynchronous: difference (book-dotnet-05-threading-and-async.md)
~~ duplicate, kept as: Threads and tasks: difference, and why tasks? (book-dotnet-05-threading-and-async.md)
~~ duplicate, kept as: What is the role of async and await? (book-dotnet-05-threading-and-async.md)
