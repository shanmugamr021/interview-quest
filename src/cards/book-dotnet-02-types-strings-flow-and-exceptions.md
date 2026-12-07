# Book · Types, strings, flow and exceptions
track: dotnet
order: 41
tags: book
source: Shan's .NET Book (Books section)

What is boxing and unboxing? Which is explicit? Is it good for :: int n = 5; object o = n; // boxing (implicit), copies to heap Both cost time and memory; generics avoid them.
  > _**int m = (int)o;**: // unboxing (explicit)_
  > Simple: Boxing puts a small value into a gift box on the heap so it can be treated as an object. Each box is an allocation the GC must later clean. In a loop of millions this is visible. List<int> stores integers directly, while the old ArrayList boxes every one.
  > 🎤 **Say it in the interview:** Boxing converts a value type to object, implicitly; unboxing extracts it with an explicit cast. Both cost performance.
  > ❓ **Likely follow-up:** What if you unbox to the wrong type? InvalidCastException.
What are common string operations? :: Length, Substring, IndexOf, Contains, Replace, Split, Join, Trim, ToUpper, and string.Concat or + to join.
  > Simple: All of them return a new string and leave the original as it was, a common trap in interviews. var s = " shan "; s = s.Trim().ToUpper();
  > 🧩 **Example:**
  > `string.Equals(a, b, StringComparison.OrdinalIgnoreCase);`
  > 🎤 **Say it in the interview:** Typical operations are length, substring, search, replace, split, join, trim and case conversion, and each returns a new string.
  > ❓ **Likely follow-up:** How do you compare ignoring case? With a StringComparison option, not by converting both to upper case.
string and StringBuilder: difference and use :: string is immutable: each change makes a new object. StringBuilder changes a buffer. Use it for many changes in a loop.
  > Simple: Adding to a string in a loop is like rewriting the whole page to add one word. A builder is a whiteboard you keep writing on.
  > 🧩 **Example:**
  > `var sb = new StringBuilder();`
  > `foreach (var line in lines) sb.AppendLine(line);`
  > `var text = sb.ToString();`
  > 🎤 **Say it in the interview:** string is immutable, StringBuilder is mutable; I use the builder for repeated concatenation.
  > ❓ **Likely follow-up:** Is it always faster? No, for a few fixed parts plain interpolation is fine.
What is string interpolation? Escape sequences? :: $"Hi {name}, total {total:N2}". Escapes: \n new line, \t tab, \\ backslash, \" quote. @"C:\temp" is a verbatim string.
  > Simple: Interpolation places values inside text, with formats after a colon. Raw string literals with three quotes are handy for JSON or SQL blocks.
  > 🧩 **Example:**
  > `$"{price:C} {date:dd-MM-yyyy} {name,-10}|"`
  > 🎤 **Say it in the interview:** Interpolation uses $ to embed expressions; backslash escapes represent special characters and @ gives verbatim strings.
  > ❓ **Likely follow-up:** Should you build SQL with interpolation? Not as plain strings; use parameters.
What are regular expressions? :: Patterns for searching and validating text: Regex.IsMatch(pin, @"^\d{6}$").
  > Simple: A mini language for patterns: ^ start, $ end, \d digit, {6} exactly six, + one or more. Test patterns with bad input, set a timeout for user supplied text, and consider [GeneratedRegex] for speed.
  > 🎤 **Say it in the interview:** Regular expressions match, validate and extract text by pattern using the Regex class.
  > ❓ **Likely follow-up:** What is catastrophic backtracking? A pattern taking extremely long on certain input.
What is parsing? How do you parse a date? :: Converting text to a type. Prefer TryParse.
  > `DateTime.TryParseExact("07-12-2026", "dd-MM-yyyy",`
  > `CultureInfo.InvariantCulture, DateTimeStyles.None, out var d);`
  > Simple: User input arrives as text. Parse throws on bad text; TryParse returns false, which is better for input you do not control. Always know the expected format and culture. Store instants as DateTimeOffset or UTC.
  > 🎤 **Say it in the interview:** Parsing converts text into a typed value; I use TryParse or TryParseExact with an explicit culture.
  > ❓ **Likely follow-up:** Which types hold only a date or only a time? DateOnly and TimeOnly.
Which loops exist and when? :: for (known count), foreach (collections), while (condition first), do while (runs at least once).
  > Simple: Pick the one that states your intent. foreach cannot be used to add or remove items from the collection it is walking; that throws InvalidOperationException.
  > 🧩 **Example:**
  > `list.RemoveAll(x => x.IsExpired); // safe way to remove`
  > 🎤 **Say it in the interview:** for, foreach, while and do while; do while runs its body at least once.
  > ❓ **Likely follow-up:** How do you loop asynchronously over a stream? await foreach.
break and continue: difference :: break leaves the loop; continue skips to the next pass.
  > Simple: In a search, break stops once you have found the item; continue ignores an item you do not care about and moves on. C# 15 also allows labelled break and continue for nested loops.
  > 🎤 **Say it in the interview:** break exits the nearest loop or switch; continue jumps to the next iteration.
  > ❓ **Likely follow-up:** Which leaves the whole method? return.
What are the alternatives to if else? :: switch statement or expression, ternary ?:, ??, ?., dictionary lookup, or polymorphism.
  > `var grade = score switch { >= 90 => "A", >= 75 => "B", _ => "C" };`
  > Simple: Long if chains are hard to read. A switch expression reads like a table, and pattern matching can check shape and values together.
  > 🧩 **Example:**
  > `var fee = order switch {`
  > `{ Total: > 1000, IsMember: true } => 0,`
  > `{ Total: > 1000 } => 40,`
  > `_ => 80`
  > `};`
  > 🎤 **Say it in the interview:** switch expressions, the ternary operator, null operators, lookup tables or polymorphism, depending on the case.
  > ❓ **Likely follow-up:** What is the underscore? The discard pattern matching anything else.
How is exception handling done? Can there be many catch blocks? :: Several catch blocks are allowed, most specific first; only one runs.
  > `try { Save(); }`
  > `catch (SqlException ex) when (ex.Number == 2627) { /* duplicate key */ }`
  > `catch (Exception ex) { log.LogError(ex, "Save failed"); throw; }`
  > `finally { connection.Close(); }`
  > Simple: try holds risky code, catch handles what you can actually deal with, finally cleans up. Catching everything and doing nothing hides bugs. The when filter lets a catch apply only in certain cases.
  > 🎤 **Say it in the interview:** With try, catch and finally. Several catch blocks are allowed from specific to general and only the matching one runs.
  > ❓ **Likely follow-up:** Where should you catch in a web API? Mostly in one global exception handler.
When to use finally? Can try exist without catch? :: finally for cleanup. try with only finally is allowed. finally runs even when try returns.
  > Simple: finally is for "whatever happens, do this": close, release, reset a flag.
  > 🧩 **Example:**
  > `isBusy = true;`
  > `try { await SaveAsync(); }`
  > `finally { isBusy = false; }`
  > 🎤 **Say it in the interview:** finally runs whether or not an exception occurs, and try can be used with finally alone.
  > ❓ **Likely follow-up:** When might finally not run? If the process is killed or crashes hard.
finally and finalize: difference :: finally is a block in exception handling; Finalize is the method the garbage collector calls before reclaiming an object.
  > Simple: Only the names look alike. One belongs to error handling in your code, the other to memory clean up by the runtime.
  > 🎤 **Say it in the interview:** finally is a code block that always executes after try; Finalize is a GC invoked clean up method.
  > ❓ **Likely follow-up:** And the final keyword? It is from Java; C# uses sealed, readonly or const.
throw and throw ex: difference :: throw; keeps the original stack trace; throw ex; resets it. Use throw;.
  > Simple: The stack trace is the trail of footprints showing where the error started. throw ex; starts a new trail from the catch block, losing the origin.
  > 🎤 **Say it in the interview:** throw rethrows preserving the original stack trace; throw ex resets it.
  > ❓ **Likely follow-up:** How do you rethrow later from another place and keep the trace? ExceptionDispatchInfo.Capture(ex).Throw().
What is an inner exception? System and application exceptions? :: An inner exception keeps the original cause: throw new OrderException("Save failed", ex);. System exceptions come from the runtime; custom ones should derive from Exception (deriving from ApplicationException is no longer advised).
  > Simple: Wrapping adds business meaning without destroying the cause: "Order could not be saved" with the database error inside. Create custom exceptions only when a caller will treat them differently.
  > 🎤 **Say it in the interview:** InnerException holds the original error when wrapping. Custom exceptions should derive from Exception.
  > ❓ **Likely follow-up:** Should exceptions control normal flow? No, they are costly and obscure intent.
Name common exceptions :: NullReferenceException, ArgumentNullException, IndexOutOfRangeException, InvalidOperationException, DivideByZeroException, FormatException, InvalidCastException, IOException, TimeoutException.
  > Simple: Know the cause of each. NullReference: using a null variable. ArgumentNull: a method rejected a null input. InvalidOperation: the object is in the wrong state, such as changing a list inside foreach.
  > 🎤 **Say it in the interview:** NullReference, ArgumentNull, IndexOutOfRange, InvalidOperation, Format, InvalidCast, IO and Timeout exceptions are common.
  > ❓ **Likely follow-up:** How do nullable reference types help? The compiler warns about possible nulls before running.
What are strong and weak typing? :: Strong typing enforces types and rejects unsafe mixing (C#); weak typing converts values implicitly (JavaScript).
  > Simple: In C#, "5" + 1 gives the text "51" by a defined rule, but "5" * 1 does not compile. JavaScript converts silently in many cases. Do not confuse this with static typing, which means types are checked at compile time.
  > 🎤 **Say it in the interview:** Strongly typed languages restrict implicit conversions; weakly typed ones convert freely. C# is strongly and mostly statically typed.
  > ❓ **Likely follow-up:** Which C# feature defers checks to run time? dynamic. CHAPTER 3
