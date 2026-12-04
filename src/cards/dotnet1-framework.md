# .NET runtime, GC and threading
track: dotnet
order: 11
source: .NET Interview Questions Part I (reworded)

Main components of .NET? :: The runtime (CLR), the base class library, language compilers and the app models on top.
What is an assembly? :: The compiled unit (DLL or EXE) with code, metadata and a manifest. It can be private or shared (strong-named).
What is the GAC? :: The machine-wide store for shared strong-named assemblies in .NET Framework. .NET Core does not use it.
What is reflection? :: Reading type metadata at runtime, and creating or invoking members dynamically.
  > Simple: Code looking at its own types at runtime, listing members, reading attributes and calling methods by name.
  > Example: Opening the box and reading the label instead of knowing what is inside from the start.
  > Remember: Powerful but slower. Prefer source generators when you can.
Serialization versus deserialization? :: Serialization turns an object into bytes or text (JSON, XML). Deserialization rebuilds the object from it.
Globalization versus localization? :: Globalization makes an app work for any culture. Localization adapts it to one culture with translated text and formats.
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
Finalize versus finally? :: Finalize is a destructor run by the GC. finally is a block that runs after try code.
Can you force the GC to run? :: Yes with GC.Collect(), but it is rarely a good idea because it hurts performance.
Process versus thread? :: A process owns memory and resources. Threads inside it share that memory and run code.
  > Simple: A process is a running program with its own memory. Threads are workers inside it that share that memory.
  > Example: A company (process) with several employees (threads) sharing the same office and files.
  > Remember: Process = separate home, thread = shared home.
What is multithreading? :: Running multiple threads at once to keep an app responsive or use many cores.
Synchronous versus asynchronous? :: Synchronous waits for each step to finish. Asynchronous starts work and continues, resuming when it completes.
  > Simple: Synchronous waits for a task to finish before moving on. Asynchronous starts it and does other work meanwhile.
  > Example: Waiting at the kettle versus starting it and cutting vegetables meanwhile.
  > Remember: Async frees the thread while you wait for I/O.
Threads versus Tasks? :: A Task is a higher-level promise of work that uses the thread pool and supports results, continuations and cancellation.
  > Simple: A thread is a worker. A Task is a promise of a result that the runtime runs on a pool of workers for you.
  > Example: A thread is hiring a person. A Task is placing a job order and letting the agency pick who does it.
  > Remember: Prefer Task and async/await. Rarely create threads by hand.
Role of async and await? :: async allows await inside a method. await pauses the method without blocking the thread until the task completes.
