# .NET runtime, GC and threading
track: dotnet
order: 11
source: .NET Interview Questions Part I (reworded)

Main components of .NET? :: The runtime (CLR), the base class library, language compilers and the app models on top.
What is an assembly? :: The compiled unit (DLL or EXE) with code, metadata and a manifest. It can be private or shared (strong-named).
What is the GAC? :: The machine-wide store for shared strong-named assemblies in .NET Framework. .NET Core does not use it.
What is reflection? :: Reading type metadata at runtime, and creating or invoking members dynamically.
Serialization versus deserialization? :: Serialization turns an object into bytes or text (JSON, XML). Deserialization rebuilds the object from it.
Globalization versus localization? :: Globalization makes an app work for any culture. Localization adapts it to one culture with translated text and formats.
What is a Windows service? :: A long-running background process with no UI that starts with the OS. In .NET use a Worker Service.
What is garbage collection? :: Automatic reclaiming of memory from heap objects no longer reachable.
What are GC generations? :: Gen 0 for new short-lived objects, Gen 1 as a buffer, Gen 2 for long-lived ones. Younger generations are collected more often.
Dispose versus Finalize? :: Dispose is called by you for deterministic cleanup. Finalize is called by the GC at an unspecified time as a fallback.
Finalize versus finally? :: Finalize is a destructor run by the GC. finally is a block that runs after try code.
Can you force the GC to run? :: Yes with GC.Collect(), but it is rarely a good idea because it hurts performance.
Process versus thread? :: A process owns memory and resources. Threads inside it share that memory and run code.
What is multithreading? :: Running multiple threads at once to keep an app responsive or use many cores.
Synchronous versus asynchronous? :: Synchronous waits for each step to finish. Asynchronous starts work and continues, resuming when it completes.
Threads versus Tasks? :: A Task is a higher-level promise of work that uses the thread pool and supports results, continuations and cancellation.
Role of async and await? :: async allows await inside a method. await pauses the method without blocking the thread until the task completes.
