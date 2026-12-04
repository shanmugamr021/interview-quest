# Testing: xUnit, Moq, integration and frontend tests
track: dotnet
order: 31
source: written for senior full-stack interviews

What is the test pyramid? :: Many fast unit tests at the base, fewer integration tests in the middle and a few end-to-end tests on top. Fast feedback with enough confidence that parts work together.
Unit versus integration versus end-to-end test? :: Unit: one class in isolation with fakes. Integration: real collaborators such as a database or the HTTP pipeline. E2E: the whole system through the UI or public API.
What is the Arrange-Act-Assert pattern? :: Set up inputs and fakes, call the code under test once, then check the result. It keeps tests readable and focused.
xUnit `[Fact]` versus `[Theory]`? :: A Fact is one test case. A Theory runs the same test with data from `[InlineData]`, `[MemberData]` or `[ClassData]`.
How does xUnit create test classes? :: A new instance per test, so the constructor is setup and `Dispose` is teardown. Shared setup goes in `IClassFixture<T>` or `ICollectionFixture<T>`.
What is `IAsyncLifetime`? :: An xUnit interface with `InitializeAsync` and `DisposeAsync` for async setup, such as starting a test container.
xUnit versus NUnit versus MSTest? :: All are mature. xUnit is the default in .NET templates, has no `[SetUp]` attributes and runs test classes in parallel by default.
Mock versus stub versus fake? :: Stub returns canned answers. Mock also verifies that calls happened. Fake is a working lightweight implementation, such as an in-memory repository.
How do you set up a Moq mock? :: `var repo = new Mock<IOrderRepo>(); repo.Setup(r => r.GetAsync(1)).ReturnsAsync(order);` then pass `repo.Object` to the class under test.
How do you verify a call with Moq? :: `repo.Verify(r => r.SaveAsync(It.Is<Order>(o => o.Total > 0)), Times.Once);`
What is NSubstitute? :: A mocking library with simpler syntax: `repo.GetAsync(1).Returns(order); repo.Received(1).SaveAsync(Arg.Any<Order>());`.
Why not mock everything? :: Over-mocking couples tests to implementation details, so refactoring breaks tests that should still pass. Mock boundaries (I/O, external services), not your own value objects.
What is FluentAssertions? :: A library for readable assertions: `result.Should().BeEquivalentTo(expected);`. Gives clear failure messages. (Shouldly is a free alternative.)
How do you test code that uses `DateTime.Now`? :: Inject `TimeProvider` (or an `IClock`) and use `FakeTimeProvider` in tests to control time.
How do you integration-test an ASP.NET Core API? :: Use `WebApplicationFactory<Program>` to host the app in memory and call it with `factory.CreateClient()`. Override services with `WithWebHostBuilder`.
How do you replace the database in integration tests? :: Prefer a real engine in a container with Testcontainers (SQL Server, Postgres). EF Core InMemory or SQLite are faster but behave differently from the real database.
What is Testcontainers? :: A library that starts disposable Docker containers (databases, Redis, brokers) from test code, so integration tests use real dependencies.
What is Respawn? :: A library that quickly resets database tables between tests without dropping the schema.
How do you test authorization in integration tests? :: Register a test authentication handler that creates a ClaimsPrincipal from headers, then assert 401/403/200 per role.
What is code coverage and is 100% a good goal? :: The percentage of code executed by tests. Useful to find untested areas, but high coverage does not prove good tests. Aim for meaningful coverage of business logic.
What is mutation testing? :: Tools like Stryker change your code (flip a condition) and check that a test fails. Surviving mutants reveal weak tests.
What is TDD? :: Write a failing test, write the minimum code to pass, then refactor. It drives design toward small, testable units.
What is BDD? :: Behaviour-driven development: describe behaviour in business language (Given-When-Then), often with tools like SpecFlow/Reqnroll.
What are contract tests? :: Tests that verify a consumer and provider agree on an API contract (for example with Pact), so microservices can deploy independently.
How do you test a BackgroundService or queue consumer? :: Extract the message-handling logic into a class and unit test it. Integration-test the host with Testcontainers for the broker.
How do you make flaky tests reliable? :: Remove shared state and real time, await properly instead of sleeping, isolate data per test and fix the root cause rather than adding retries.
What is snapshot (approval) testing? :: Store a known-good output (for example JSON) and compare later runs against it. Verify is a popular .NET library.
What is Jest? :: A JavaScript test runner with assertions, mocking and snapshots. Vitest is a faster, Vite-native alternative with the same API.
What is React Testing Library's philosophy? :: Test what the user sees and does, not implementation details. Query by role, label and text, then interact with `userEvent`.
`getBy` versus `queryBy` versus `findBy`? :: getBy throws if missing. queryBy returns null (use it to assert absence). findBy returns a promise and waits for async elements.
How do you mock API calls in React tests? :: Use MSW (Mock Service Worker) to intercept fetch at the network level, so components use their real data-fetching code.
How do you test an Angular component? :: Use TestBed to configure the module, create the component fixture, call `fixture.detectChanges()` and query the DOM. Provide fakes for services.
How do you test an Angular service with HttpClient? :: Use `provideHttpClientTesting()` and `HttpTestingController` to expect a request and flush a fake response.
What are Jasmine spies? :: `spyOn(service, 'load').and.returnValue(of(data))` replaces a method, records calls and lets you assert `toHaveBeenCalledWith`.
What is Playwright? :: A cross-browser end-to-end testing tool with auto-waiting, tracing and parallel runs. Cypress is a popular alternative.
How do tests fit into CI/CD? :: Unit tests on every commit, integration tests on pull requests, E2E and smoke tests after deploy to a test environment. Failing tests block the merge or release.
What is a smoke test? :: A quick check after deployment that the main paths work (health endpoint, login, one key page).
What is load testing and which tools? :: Simulating many users to find limits and bottlenecks. Tools: k6, JMeter, Azure Load Testing, NBomber for .NET.
What is BenchmarkDotNet? :: A .NET micro-benchmarking library that runs code many times, handles warm-up and reports time and allocations. Use it before optimising.
