# Book · Collections, generics and LINQ
track: dotnet
order: 42
tags: book
source: Shan's .NET Book (Books section)

What are generics and why use them? :: Code with a type parameter: type safety, reuse and no boxing.
  > `T Max<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) >= 0 ? a : b;`
  > Simple: List<int> and List<string> share one design, and the compiler stops you putting text into the number list. A constraint (where T : ...) says what T must be able to do.
  > 🎤 **Say it in the interview:** Generics parameterise types and methods by type, giving type safety, reuse and performance without boxing.
  > ❓ **Likely follow-up:** Name some constraints. class, struct, new(), a base class or an interface.
What are collections and their types? :: Objects holding groups of items: generic (System.Collections.Generic), non generic (old), concurrent, immutable and frozen.
  > Simple: Choose by need: ordered list, lookup by key, uniqueness or processing order. For multiple threads use ConcurrentDictionary and friends; for data that is built once and read often use FrozenDictionary.
  > 🎤 **Say it in the interview:** .NET provides generic, concurrent, immutable and frozen collections, plus legacy non generic ones.
  > ❓ **Likely follow-up:** Is List thread safe? No.
Array and ArrayList: difference :: Compare them side by side:
  > _**Array**: ArrayList_
  > **fixed size**: grows
  > **one type**: any object (boxing)
  > **fast and type safe**: old; use List instead
  > Simple: An array is an egg tray with a fixed number of holes. ArrayList is a bag that grows but accepts anything, so you must cast when taking items out. List<T> gives both growth and type safety.
  > 🎤 **Say it in the interview:** Arrays are fixed size and strongly typed; ArrayList is a legacy resizable list of objects.
  > ❓ **Likely follow-up:** How does List grow? It allocates a larger internal array and copies the items.
ArrayList and Hashtable? List and Dictionary? :: Compare them side by side:
  > _**Type**: Access · Note_
  > **ArrayList**: index · non generic
  > **Hashtable**: key · non generic
  > **List of T**: index, search O(n) · duplicates allowed
  > **Dictionary of K,V**: key, O(1) average · unique keys
  > Simple: Finding a value in a list means checking items one by one. A dictionary computes a hash of the key and jumps near the answer, like going straight to a numbered locker.
  > 🧩 **Example:**
  > `var byId = users.ToDictionary(u => u.Id);`
  > `if (byId.TryGetValue(7, out var u)) { }`
  > 🎤 **Say it in the interview:** Lists are accessed by index, dictionaries by key with average constant time lookup.
  > ❓ **Likely follow-up:** What must a key type implement well? Equals and GetHashCode.
Stack and Queue: difference :: Stack is LIFO (Push, Pop). Queue is FIFO (Enqueue, Dequeue).
  > Simple: A stack is a pile of plates: last on, first off, as in undo. A queue is a ticket counter: first come, first served, as in background jobs. PriorityQueue serves by priority.
  > 🎤 **Say it in the interview:** Stack is last in first out; Queue is first in first out.
  > ❓ **Likely follow-up:** What does Peek do? Reads the next item without removing it.
What are jagged and multidimensional arrays? :: int[][] jagged = [[1], [2, 3, 4]]; // rows of different length int[,] grid = new int[3, 4]; // rectangle
  > Simple: Jagged is a building where each floor has a different number of rooms; each row is its own array. A multidimensional array is a perfect grid such as a chess board.
  > 🎤 **Say it in the interview:** A jagged array is an array of arrays with varying lengths; a multidimensional array is rectangular.
  > ❓ **Likely follow-up:** How do you read a cell in each? jagged[1][2] and grid[1, 2].
Array.Clone and CopyTo: difference :: Clone returns a new shallow copy; CopyTo copies into an array you already have, from a given index.
  > Simple: Both are shallow: for reference types the new array points to the same objects. var b = (int[])a.Clone(); var c = new int[5]; a.CopyTo(c, 2);
  > 🎤 **Say it in the interview:** Clone creates a new shallow copy; CopyTo copies elements into an existing array at an index.
  > ❓ **Likely follow-up:** How do you deep copy? Copy each element explicitly or serialize and deserialize.
IEnumerable and IEnumerator: difference :: IEnumerable says "can be looped" and returns an enumerator. IEnumerator does the walking with MoveNext and Current.
  > Simple: The enumerable is a book; the enumerator is the bookmark that remembers where you are. foreach asks for an enumerator and calls MoveNext until it returns false. Two loops get two bookmarks.
  > 🎤 **Say it in the interview:** IEnumerable exposes GetEnumerator; IEnumerator maintains the iteration position with MoveNext and Current.
  > ❓ **Likely follow-up:** What is IAsyncEnumerable? The asynchronous version consumed with await foreach.
IEnumerable and IQueryable: difference :: Compare them side by side:
  > _**Point**: IEnumerable · IQueryable_
  > **Runs**: in memory · translated at the source
  > **Filter on database data**: loads rows then filters · becomes SQL WHERE
  > **Use**: lists · EF Core queries
  > Simple: Asking a shop assistant for "red shirts, size M" (IQueryable: the filter goes to the source) versus carrying the whole stock home and sorting it yourself (IEnumerable). Calling AsEnumerable or ToList too early moves work into memory. db.Users.Where(u => u.Active) // WHERE in SQL db.Users.ToList().Where(u => u.Active) // loads every row first
  > 🎤 **Say it in the interview:** IQueryable builds an expression tree the provider translates, for example to SQL; IEnumerable operates on objects in memory.
  > ❓ **Likely follow-up:** When does an IQueryable run? When enumerated or on calls such as ToListAsync or CountAsync.
What is yield? :: Returns items one at a time, producing them only when asked.
  > `IEnumerable<int> Evens(int max) { for (int i = 0; i <= max; i += 2) yield return i; }`
  > Simple: A method with yield return pauses after each item and resumes when the next is requested. Nothing runs until you loop. This allows huge or even endless sequences without holding them in memory.
  > 🎤 **Say it in the interview:** yield creates an iterator that produces items lazily one at a time.
  > ❓ **Likely follow-up:** What does yield break do? Ends the sequence.
What is LINQ? Advantages and disadvantages? :: Query syntax for objects, databases and XML. Readable and type checked; but can hide costly queries and is harder to debug. Most queries run only when enumerated (deferred execution).
  > `var names = people.Where(p => p.Age > 18).OrderBy(p => p.Name).Select(p => p.Name).ToList();`
  > Simple: Deferred execution matters: the query is a recipe, cooked each time you loop over it. If the source changes, results change; if you loop twice, work runs twice. var q = nums.Where(n => n > 1); // nothing runs yet nums.Add(5);
  > 🎤 **Say it in the interview:** LINQ gives a uniform, type safe query syntax. Its costs are hidden work and possible repeated or inefficient execution.
  > ❓ **Likely follow-up:** Which methods force execution? ToList, ToArray, Count, First, Sum and similar.
What is a lambda expression? :: An inline anonymous function: x => x * x.
  > Simple: Read => as "goes to". It saves writing a named method for a tiny job. A lambda can use surrounding variables (a closure). EF receives lambdas as expression trees that it can read and translate.
  > 🧩 **Example:**
  > `people.Where(p => p.Age >= minAge)`
  > 🎤 **Say it in the interview:** A lambda is a concise anonymous function convertible to a delegate or expression tree.
  > ❓ **Likely follow-up:** What is a static lambda? One marked static so it cannot capture variables.
First, FirstOrDefault, Single: differences :: Compare them side by side:
  > _**Method**: Nothing found · Two found_
  > **First**: throws · returns first
  > **FirstOrDefault**: default value · returns first
  > **Single**: throws · throws
  > **SingleOrDefault**: default value · throws
  > Simple: Choose by what should be true. If an id must be unique, Single tells you when data is broken. If "any one will do", use First. Remember the default for a class is null, for int it is 0.
  > 🎤 **Say it in the interview:** First takes the first match, Single insists on exactly one, and the OrDefault forms return a default when nothing matches.
  > ❓ **Likely follow-up:** Which can stop earlier? First; Single must look for a second match. CHAPTER 4
