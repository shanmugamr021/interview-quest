# Book · Advanced: RxJS, HTTP and routing
track: angular
order: 55
tags: book
source: Shan's Angular Book (Books section)

switchMap, mergeMap, concatMap, exhaustMap :: Compare them side by side:
  > _**Operator**: Behaviour · Use_
  > **switchMap**: cancel previous · search
  > **mergeMap**: run all together · independent saves
  > **concatMap**: one after another · ordered writes
  > **exhaustMap**: ignore while busy · login button
  > Simple: All four turn each incoming value into a new request. They differ only in what happens when a new value arrives while one is still running. switchMap: drop the old. mergeMap: run both. concatMap: queue it. exhaustMap: ignore it.
  > 🎤 **Say it in the interview:** They are flattening operators. I choose switchMap for search where only the latest matters, mergeMap for parallel independent work, concatMap where order matters and exhaustMap to ignore repeated submits.
  > ❓ **Likely follow-up:** Which is risky for saving data? switchMap, because cancelling may leave you unsure whether the server saved it.
Cold and hot Observables: difference :: Cold starts work for each subscriber (HttpClient). Hot shares one source (Subject, DOM events).
  > Simple: Cold is a video you play: each viewer starts from the beginning. Hot is live television: you see what is on air from the moment you tune in.
  > 🎤 **Say it in the interview:** A cold observable creates a new execution per subscriber, such as an HTTP call. A hot observable shares one execution among subscribers, such as a Subject.
  > ❓ **Likely follow-up:** How do you make cold hot? With share or shareReplay.
Subject, BehaviorSubject, ReplaySubject, AsyncSubject :: Compare them side by side:
  > _**Type**: New subscriber gets_
  > **Subject**: only future values
  > **BehaviorSubject**: current value
  > **ReplaySubject**: last N values
  > **AsyncSubject**: last value, on complete
  > Simple: The only difference is what a late subscriber receives. For "current logged in user", a late subscriber must know the current value, so BehaviorSubject (or a signal).
  > 🎤 **Say it in the interview:** A Subject multicasts future values, a BehaviorSubject holds and emits the current value, a ReplaySubject replays a number of past values and an AsyncSubject emits only the last value on completion.
  > ❓ **Likely follow-up:** Why expose asObservable()? So consumers cannot call next on your Subject.
What does shareReplay do and what is the risk? :: It shares one execution and replays values. Without refCount: true the source can stay subscribed forever.
  > Simple: It is a cache in front of a request: the first subscriber triggers it, later ones receive the stored answer.
  > 🧩 **Example:**
  > `config$ = this.http.get<Config>('/config').pipe(shareReplay({ bufferSize: 1, refCount: true }));`
  > 🎤 **Say it in the interview:** shareReplay multicasts a source and replays recent values to new subscribers. Without refCount the inner subscription can live after all subscribers leave.
  > ❓ **Likely follow-up:** What about errors? The error is delivered to current subscribers; plan how a retry creates a new request.
forkJoin, combineLatest, withLatestFrom, zip :: forkJoin waits for all to complete; combineLatest emits on any change; withLatestFrom emits when the main source does; zip pairs by position.
  > Simple: Examples: load user and orders then show the page (forkJoin); filter a list whenever either the search text or the category changes (combineLatest); on Save click, take the current form value (withLatestFrom).
  > 🎤 **Say it in the interview:** forkJoin emits once when all complete, combineLatest emits whenever any source emits after all have emitted once, withLatestFrom samples others when the main one emits and zip pairs values by index.
  > ❓ **Likely follow-up:** Why might forkJoin never emit? One of the sources never completes.
Where should catchError be placed? :: Inside the inner pipe of a flattening operator, so one failed request does not end the outer stream.
  > Simple: An error ends a stream. If the search stream itself fails, typing stops working until reload. Catching inside the inner request keeps the outer stream alive.
  > 🧩 **Example:**
  > `query$.pipe(switchMap(q => api.search(q).pipe(catchError(() => of([])))));`
  > 🎤 **Say it in the interview:** I place catchError on the inner observable inside switchMap or similar, so a failed request does not terminate the outer stream.
  > ❓ **Likely follow-up:** What does returning EMPTY do? Completes without a value, silently skipping that result.
How would you retry with backoff? :: Retry only safe requests.
  > `http.get(url).pipe(retry({ count: 3, delay: (_, n) => timer(2 ** n * 500) }));`
  > Simple: Waiting 1, 2 then 4 seconds gives a struggling server room to recover. Do it for network errors and 503, not for 400 or 401.
  > 🎤 **Say it in the interview:** I use retry with a count and a delay function that grows exponentially, only for idempotent requests and temporary errors.
  > ❓ **Likely follow-up:** What is jitter? A small random addition so many clients do not retry at the same instant.
How do functional interceptors chain? :: They run in the order registered for requests, and in reverse for responses. Requests are immutable, so use req.clone.
  > Simple: Like nested envelopes: the request passes interceptor 1 then 2 on the way out; the response is handled by 2 then 1 on the way back. Put logging or error handling where it can see what you need.
  > 🎤 **Say it in the interview:** Interceptors run in registration order for the request and reverse order for the response, each calling next, and they clone requests to modify them.
  > ❓ **Likely follow-up:** How do you skip an interceptor for one request? Pass an HttpContext token that the interceptor checks.
How do you refresh an expired token safely? :: On 401, start one refresh call, let other failed requests wait for it, retry them, and sign out if it fails.
  > Simple: If ten requests fail together and each refreshes, nine refresh tokens may become invalid and the user is signed out. Share one refresh: the first starts it, others wait for its result, then all retry once.
  > 🎤 **Say it in the interview:** On a 401 I start a single shared refresh, queue the other requests, retry them with the new token and log out if refresh fails, avoiding loops by excluding the refresh call itself.
  > ❓ **Likely follow-up:** How do you avoid an infinite loop? Retry only once and never intercept the refresh endpoint the same way.
CanActivate, CanMatch, CanDeactivate, resolvers :: canMatch decides if a route (and its lazy chunk) is considered; canActivate allows entry; canDeactivate protects unsaved changes; a resolver loads data before navigation.
  > Simple: Timeline of a navigation: should this route even be considered (canMatch), may I leave the current page (canDeactivate), may I enter (canActivate), fetch data (resolve), then show.
  > 🎤 **Say it in the interview:** canMatch controls whether a route is considered, canActivate whether it can be entered, canDeactivate whether the user can leave, and resolvers fetch data before activation.
  > ❓ **Likely follow-up:** Give a canMatch use. Two routes with the same path showing different components for admins and users.
Is a route guard real security? :: No. It only improves the user experience; the API must authorise every request.
  > Simple: The code runs in the user's browser, where it can be changed. Anyone can call your API with a tool. Guards hide screens; only the server protects data.
  > 🎤 **Say it in the interview:** No. Guards are for user experience. Authorisation must be enforced by the backend on every request.
  > ❓ **Likely follow-up:** What if the API is secure but there is no guard? Data stays safe, but users reach screens that only show errors.
What is a RouteReuseStrategy? :: It controls whether a component is kept and reused when navigating, for example to preserve a list page.
  > Simple: By default leaving a list destroys it, so returning loses the scroll position and filters. A reuse strategy can store the component and reattach it.
  > 🎤 **Say it in the interview:** RouteReuseStrategy lets me decide whether a route's component is destroyed, stored or reused, for example to keep list state.
  > ❓ **Likely follow-up:** What is the risk? Stale data and memory use, so refresh and limit what you store. CHAPTER 17 Advanced: performance, SSR, testing and security Topics that separate senior candidates. The topic from zero These questions check that you can keep an application fast, correct and safe in production. A strong answer has the shape: how I would measure, what I would change, how I would confirm it.
