# Book · SOLID and design principles
track: dotnet
order: 47
tags: book
source: Shan's .NET Book (Books section)

What are SOLID principles? How do they differ from design :: Principles are general guidance; patterns are concrete reusable solutions.
  > Simple: Principles are like "keep the kitchen clean"; patterns are particular recipes. Apply them where change is likely, not everywhere.
  > 🎤 **Say it in the interview:** SOLID is five object oriented design principles; patterns are reusable solutions that often follow them.
  > ❓ **Likely follow-up:** Can you over apply SOLID? Yes, with needless interfaces and layers.
Single responsibility :: A class should have one reason to change: separate Invoice, InvoicePrinter and InvoiceRepository.
  > Simple: If tax rules, PDF layout and database code share a class, three different people have reasons to edit it and can break each other's work.
  > 🎤 **Say it in the interview:** A class should have one reason to change.
  > ❓ **Likely follow-up:** What is a warning sign? A class name with "Manager" doing unrelated things.
Open closed :: Open for extension, closed for modification.
  > `interface IDiscount { decimal Apply(decimal total); }`
  > `class Festival : IDiscount { public decimal Apply(decimal t) => t * 0.9m; } // new rule, no edits`
  > Simple: Adding a new festival discount should mean adding a class, not editing a growing switch and retesting everything.
  > 🎤 **Say it in the interview:** Software should be open for extension and closed for modification, often through interfaces.
  > ❓ **Likely follow-up:** Which pattern shows this well? Strategy.
Liskov substitution :: A child must work wherever the parent is expected. A Penguin : Bird that throws on Fly() breaks it.
  > Simple: Code that accepts a Bird should not need to ask "are you a penguin?". If it does, the model is wrong: separate Bird from IFlyingBird.
  > 🎤 **Say it in the interview:** Subtypes must be usable in place of their base types without breaking expectations.
  > ❓ **Likely follow-up:** What is a sign of violation? Overrides that throw NotSupportedException.
Interface segregation :: Many small interfaces are better than one large one: IPrinter, IScanner.
  > Simple: A simple printer should not be forced to implement Scan and Fax with empty methods.
  > 🎤 **Say it in the interview:** Clients should not depend on methods they do not use.
  > ❓ **Likely follow-up:** How do you fix a fat interface? Split it by role.
Dependency inversion :: High level code depends on abstractions, not concrete classes; DI supplies them.
  > Simple: The order logic is the important part; the database is a detail. So the detail should depend on a contract that the logic defines, not the other way round.
  > 🎤 **Say it in the interview:** High and low level modules should both depend on abstractions.
  > ❓ **Likely follow-up:** Is it the same as dependency injection? No; DI is a technique that helps achieve it.
What is DRY? :: Do not repeat yourself: keep each piece of knowledge in one place.
  > Simple: If the GST calculation is written in three places, a rate change must find all three. But code that merely looks alike and means different things need not be merged.
  > 🎤 **Say it in the interview:** Each piece of knowledge should have a single authoritative representation.
  > ❓ **Likely follow-up:** What are KISS and YAGNI? Keep it simple, and do not build what you do not yet need. CHAPTER 15
