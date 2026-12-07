# Book · Asynchronous work, RxJS and HTTP
track: angular
order: 46
tags: book
source: Shan's Angular Book (Books section)

What are asynchronous operations? :: Work that completes later (HTTP calls, timers, events) while the rest of the program keeps running.
  > Simple: JavaScript runs your code on one thread. If it waited three seconds for a server, clicks and animations would freeze. So slow work is handed to the browser, and your callback is run when the result is ready. console.log('A'); setTimeout(() => console.log('B'), 0);
  > 🎤 **Say it in the interview:** Asynchronous operations are tasks that finish later, such as HTTP requests, timers and user events. The program does not block; it handles the result through promises, observables or async await.
  > ❓ **Likely follow-up:** Why does B print last with zero delay? The callback waits in a queue until the current code finishes.
What is the difference between a Promise and an Observable? :: Compare them side by side:
  > _**Point**: Promise · Observable_
  > **Values**: one · zero, one or many over time
  > **Starts**: immediately · when subscribed (lazy)
  > **Cancel**: not built in · unsubscribe
  > **Operators**: then, catch · map, filter, retry and many more
  > Simple: A Promise is a single parcel: ordered now, delivered once. An Observable is a pipe: it can deliver nothing, one thing or a stream, and you can close the tap. Laziness matters: http.get() sends nothing until someone subscribes. Subscribing twice sends two requests.
  > 🎤 **Say it in the interview:** A promise handles one future value and starts immediately, while an observable can emit many values, starts only on subscription, can be cancelled and has rich operators. Angular's HttpClient returns observables.
  > ❓ **Likely follow-up:** How do you convert one to the other? from() turns a promise into an observable, and firstValueFrom() turns an observable into a promise.
What is RxJS? :: A library for working with streams of values using Observables and operators.
  > _**Operator**: Use_
  > **map**: change each value
  > **filter**: keep some values
  > **switchMap**: cancel the previous request, use the latest (search box)
  > **mergeMap**: run inner requests in parallel
  > **concatMap**: run them one after another
  > **Operator**: Use
  > **exhaustMap**: ignore new ones while busy (login button)
  > **debounceTime**: wait for a pause in typing
  > **catchError, retry**: handle failures
  > Simple: Operators are the stations a value passes through before reaching you. The classic interview example is a search box: this.query.valueChanges.pipe( switchMap(q => this.api.search(q)) // drop the older request ).subscribe(r => this.results.set(r)); Typing "ang" quickly sends one request instead of three, and an old slow answer can never overwrite a newer one.
  > 🎤 **Say it in the interview:** RxJS is a library for reactive programming with observables. Operators such as map, filter, switchMap and catchError let me transform, combine and control streams of events and data.
  > ❓ **Likely follow-up:** Why switchMap for search? It cancels the previous request when a new value arrives, so only the latest result is used.
What is an Observable and how do you create one? :: A source that sends values to subscribers. A Subject is both an Observable and an observer; a BehaviorSubject also keeps the latest value. Avoid leaks with the async pipe or takeUntilDestroyed().
  > `const numbers$ = new Observable<number>(sub => {`
  > `sub.next(1);`
  > `sub.next(2);`
  > `sub.complete();`
  > `return () => console.log('cleanup');`
  > `});`
  > _**producer**: next(value) · next(value) · complete()_
  > Simple: Three messages can be sent: next (here is a value), error (it failed, nothing more) and complete (finished, nothing more). The function returned is the cleanup run on unsubscribe. A memory leak happens when a component subscribes to a long living stream and is destroyed without unsubscribing: the stream still holds the component and keeps running its code.
  > 🎤 **Say it in the interview:** An observable is a stream that delivers values over time to subscribers through next, error and complete. I can create one with the Observable constructor or functions like of, from and interval, and I must manage unsubscription for long running streams.
  > ❓ **Likely follow-up:** Do HTTP observables need unsubscribing? They complete after the response, but unsubscribing on destroy still cancels a request that is no longer needed.
What is the role of HttpClient? :: Angular's service for calling APIs. It returns Observables, supports types, interceptors, parameters and headers. Register it with provideHttpClient(). From Angular 22 it uses the browser Fetch API by default.
  > Simple: It is the messenger between your app and the server. Compared with using fetch directly, it gives typed responses, automatic JSON handling, errors for failure status codes, interceptors and easy testing.
  > 🎤 **Say it in the interview:** HttpClient is Angular's service for HTTP communication. It supports GET, POST, PUT and DELETE, returns typed observables, and works with interceptors for cross cutting concerns.
  > ❓ **Likely follow-up:** Does get<User[]> validate the data? No, it only tells TypeScript what to expect.
What are the steps to fetch data with HttpClient? :: 1. Provide HttpClient. 2. Create a model interface. 3. Write a service method. 4. Subscribe (or use the async pipe) in the component. Angular also offers httpResource() for loading data as signals.
  > `interface User { id: number; name: string; }`
  > `@Injectable({ providedIn: 'root' })`
  > `export class UserApi {`
  > `private http = inject(HttpClient);`
  > `list() { return this.http.get<User[]>('/api/users', { params: { page: 1 } }); }`
  > `add(u: User) { return this.http.post<User>('/api/users', u); }`
  > Simple: Why put the call in a service? If the URL changes you edit one place, several components can reuse it, and tests can replace the service. The component only asks "give me users" and shows loading, error and data states.
  > 🎤 **Say it in the interview:** I provide HttpClient, define an interface for the data, create a service method that calls the API, and consume it in the component with the async pipe, toSignal or httpResource, handling loading and errors.
  > ❓ **Likely follow-up:** Why is nothing happening after calling the method? HttpClient observables are cold; without a subscription no request is sent.
How do you handle HTTP errors? :: list() { } Handle common cases (401, 403, 500) in one interceptor.
  > `return this.http.get<User[]>('/api/users').pipe(`
  > `retry(2),`
  > `catchError((err: HttpErrorResponse) => {`
  > `console.error(err.status, err.message);`
  > `return of([]);  // or throwError(() => err)`
  > `})`
  > Simple: Decide at three levels. In the service, turn the failure into something sensible. In the component, show a message and a retry button. In an interceptor, handle what is common to all calls, such as signing out on 401. Status 0 means the request never got a reply: network down, server unreachable or blocked by CORS.
  > 🎤 **Say it in the interview:** I use catchError to handle HttpErrorResponse, return a fallback or rethrow, show a friendly message, and centralise common handling such as authentication errors and logging in an interceptor.
  > ❓ **Likely follow-up:** What is the danger of returning an empty list on error? The user may believe there is no data. Show an error state as well.
How do you retry automatically? :: Use retry, optionally with a delay: retry({ count: 3, delay: 1000 }). Retry only safe requests such as GET.
  > _**request**: fails · wait, try · success or_
  > `again (max 3)  final error`
  > Simple: Some failures are temporary, such as a brief network drop. Retrying helps there. It does not help for 400 or 403, which will fail every time. Retrying a POST can create duplicate records.
  > 🎤 **Say it in the interview:** I use the retry operator with a count and delay, only for safe, repeatable requests and temporary errors.
  > ❓ **Likely follow-up:** What is exponential backoff? Waiting longer after each failure, for example 1, 2, 4 seconds, so a struggling server is not flooded. CHAPTER 8
