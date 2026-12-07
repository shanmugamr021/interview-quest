# .NET runtime, GC and threading
track: dotnet
order: 11
source: .NET Interview Questions Part I (reworded)

~~ duplicate, kept as: What are the main components of .NET Framework? (book-dotnet-04-methods-delegates-and-keywords.md)
What is an assembly? :: The compiled unit (DLL or EXE) with code, metadata and a manifest. It can be private or shared (strong-named).
What is the GAC? :: The machine-wide store for shared strong-named assemblies in .NET Framework. .NET Core does not use it.
~~ duplicate, kept as: What is reflection? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What are serialization and deserialization? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What are globalization and localization? (book-dotnet-04-methods-delegates-and-keywords.md)
What is a Windows service? :: A long-running background process with no UI that starts with the OS. In .NET use a Worker Service.
What is garbage collection? :: Automatic reclaiming of memory from heap objects no longer reachable.
  > Simple: The runtime finds objects nobody can reach any more and frees their memory automatically.
  > Example: A cleaner who throws away only the cups no guest is holding.
  > Remember: You allocate, the GC cleans. You still clean unmanaged things yourself.
What are GC generations? :: Gen 0 for new short-lived objects, Gen 1 as a buffer, Gen 2 for long-lived ones. Younger generations are collected more often.
  > Simple: New objects go to Gen 0 and are checked often. Survivors move to Gen 1 then Gen 2 and are checked rarely.
  > Example: New joiners are reviewed weekly. Veterans only once a year.
  > Remember: Most objects die young, so check the young often.
Dispose versus Finalize? :: Dispose is called by you for deterministic cleanup. Finalize is called by the GC at an unspecified time as a fallback.
  > Simple: Dispose is you releasing a resource on purpose, right now. Finalize is the GC's last-chance cleanup at some unknown time.
  > Example: Dispose: you return the library book yourself. Finalize: the library sends someone to collect it months later.
  > Remember: Use `using` and Dispose. Treat Finalize as a safety net only.
~~ duplicate, kept as: finally and finalize: difference (book-dotnet-02-types-strings-flow-and-exceptions.md)
Can you force the GC to run? :: Yes with GC.Collect(), but it is rarely a good idea because it hurts performance.
~~ duplicate, kept as: Process and thread: difference (book-dotnet-05-threading-and-async.md)
What is multithreading? :: Running multiple threads at once to keep an app responsive or use many cores.
~~ duplicate, kept as: Synchronous and asynchronous: difference (book-dotnet-05-threading-and-async.md)
~~ duplicate, kept as: Threads and tasks: difference, and why tasks? (book-dotnet-05-threading-and-async.md)
~~ duplicate, kept as: What is the role of async and await? (book-dotnet-05-threading-and-async.md)
