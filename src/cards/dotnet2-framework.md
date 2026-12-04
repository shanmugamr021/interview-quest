# .NET runtime and threading, deeper
track: dotnet
order: 21
source: .NET Interview Questions Part II (reworded)

What is JIT? :: The just-in-time compiler that turns IL into native machine code the first time a method runs.
What is MSIL? :: Microsoft Intermediate Language: the CPU-independent code your compiler produces.
Managed versus unmanaged code? :: Managed code runs under the CLR with memory management and safety. Unmanaged runs directly on the OS and you manage memory.
Namespace versus assembly? :: A namespace is a logical grouping of names. An assembly is the physical file you deploy.
What is a manifest? :: Metadata in an assembly listing its name, version, files and referenced assemblies.
Where is the version stored? :: In the assembly manifest.
Does versioning apply to private assemblies? :: Not enforced. Only strong-named shared assemblies use version checks.
What is an application domain? :: A lightweight isolation boundary inside a process. .NET Core uses AssemblyLoadContext instead.
Sync versus async operations? :: Sync blocks until done. Async lets the caller carry on while the work completes.
What is multitasking? :: The OS running several tasks at once by sharing CPU time or using several cores.
Thread states? :: Unstarted, Running, WaitSleepJoin, Stopped, Aborted and Suspended.
Can one app domain have many threads? :: Yes.
Which namespace has threading? :: System.Threading (and System.Threading.Tasks).
What does Thread.Sleep do? :: Pauses the current thread for a set time.
Suspend and resume? :: Obsolete ways to pause and continue a thread. Use signalling such as ManualResetEvent instead.
How to stop a long-running thread? :: Cooperative cancellation with CancellationToken. Abort is not supported in modern .NET.
Why multithreading? :: Keep the UI responsive, use multiple cores and overlap slow I/O.
How to start a thread? :: new Thread(Method).Start(), or better Task.Run for pooled work.
What is a race condition? :: A bug where the result depends on the timing of threads touching shared data.
What is livelock? :: Threads keep reacting to each other and change state but make no progress, unlike a deadlock where they just wait.
What is an immutable object? :: One that cannot change after creation, like string. It is naturally thread-safe.
How is managed code executed? :: Compiler makes IL, the CLR JIT-compiles it to native code, and the runtime manages execution and memory.
System versus application exceptions? :: System exceptions come from the runtime. Application exceptions are your own custom ones, derived from Exception.
What is XSD? :: XML Schema Definition, a file describing the allowed structure of an XML document.
