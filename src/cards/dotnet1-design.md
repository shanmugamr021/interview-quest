# SOLID and design patterns
track: system-design
order: 15
source: .NET Interview Questions Part I (reworded)

What are SOLID principles? :: Five design rules: single responsibility, open-closed, Liskov substitution, interface segregation and dependency inversion.
  > Simple: Five habits that keep code easy to change: one job per class, extend without editing, honour the base type, small interfaces, depend on abstractions.
  > Example: A kitchen with one station per job. Adding a dish does not mean rebuilding the kitchen.
  > Remember: S-O-L-I-D: Single job, Open to extension, Liskov swap, Interface small, Depend on abstractions.
Single responsibility? :: A class should have one reason to change.
Open-closed? :: Open to extension, closed to modification, so add behaviour without editing tested code.
Liskov substitution? :: A subtype must work wherever its base type is used without breaking correctness.
Interface segregation? :: Prefer small, focused interfaces over one big one that forces unused methods.
Dependency inversion? :: Depend on abstractions, not concrete classes. High-level code should not depend on low-level details.
What is DRY? :: Don't repeat yourself: keep each piece of knowledge in one place.
SOLID versus design patterns? :: SOLID is a set of principles for good design. Patterns are reusable solutions to common problems.
What are design patterns? :: Proven, named solutions to recurring design problems.
Types of design patterns? :: Creational, structural and behavioural.
Creational patterns? :: Control object creation: Singleton, Factory, Abstract Factory, Builder and Prototype.
Structural patterns? :: Compose classes and objects: Adapter, Decorator, Facade, Proxy and Composite.
Behavioural patterns? :: Define how objects interact: Observer, Strategy, Command, State and Mediator.
What is Singleton? :: Guarantees one instance with a global access point.
  > Simple: Only one object of a class exists, and everyone shares it.
  > Example: One principal's office in a school. Everybody goes to the same place.
  > Remember: One instance, one door. Make it thread-safe.
How to make a singleton thread-safe? :: Use Lazy<T>, a static readonly instance, or double-checked locking.
What is the Factory pattern? :: A method or class that creates objects so callers don't depend on concrete types.
  > Simple: A helper creates the right object for you so callers never write `new` for the concrete class.
  > Example: You order 'a coffee' and the barista decides how to make it. You do not touch the machine.
  > Remember: Ask for the idea, get the object.
How to implement Factory Method? :: Define an interface, create implementing classes, and have a factory return the right one based on input.
What is Abstract Factory? :: An interface for creating families of related objects without naming their concrete classes.
