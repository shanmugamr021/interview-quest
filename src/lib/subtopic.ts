import type { Question } from '../content/questions'

/** Ordered keyword rules per track: the first match names the subtopic. Cards have no tags, so the text decides. */
const RULES: Record<string, [RegExp, string][]> = {
  dotnet: [
    [/\blinq\b|\bienumerable\b|deferred execution/i, 'LINQ'],
    [/\basync\b|\bawait\b|\btask\b|thread|lock\b|deadlock|concurren|parallel|synchroniz|\bmutex|semaphore/i, 'Async & threading'],
    [/garbage|\bgc\b|\bheap\b|\bstack\b|memory|dispose|finaliz|\bspan<|boxing|clr\b|jit\b|assembly/i, 'Memory & runtime'],
    [/entity framework|\befcore\b|\bef\b|dbcontext|migration|ado\.net|dataset|sqlconnection|sqlcommand/i, 'Data access'],
    [/middleware|dependency injection|\bdi\b|minimal api|kestrel|appsettings|configuration|logging|health check|routing|filter|model binding/i, 'ASP.NET Core'],
    [/\bmvc\b|razor|viewbag|viewdata|partial view|web forms|postback|viewstate|page life/i, 'MVC & Web Forms'],
    [/web api|rest\b|http|soap|wcf|grpc|swagger|openapi|cors|jwt|auth/i, 'APIs & web services'],
    [/solid|design pattern|singleton|factory|repository|decorator|observer|strategy|adapter|builder|dry\b|cqrs|ddd/i, 'Design patterns & SOLID'],
    [/delegate|event\b|lambda|generic|extension method|attribute|reflection|record\b|nullable|pattern matching|tuple|indexer|property|struct|enum|string|immutab/i, 'C# language'],
    [/overload|parameter|catch|exception|try\b|jagged|array|pars(e|ing)|loop|switch|operator|casting|conversion|namespace|using\b|ref\b|out\b/i, 'C# language'],
    [/validat|session|cookie|viewstate|tempdata|server\.transfer|response\.redirect|web\.config|machine\.config|default route|display mode|cach|postback|master page|user control/i, 'ASP.NET & web'],
    [/clean architecture|dependency inversion|layer|onion|hexagonal|circuit breaker|retry|rate limit|resilien/i, 'Design patterns & SOLID'],
    [/oop|class|object|inherit|polymorph|encapsulat|abstract|interface|constructor|static|virtual|override|sealed|partial/i, 'OOP & classes'],
  ],
  react: [
    [/\buse[A-Z]\w+|hook/i, 'Hooks'],
    [/redux|zustand|context|state manag|reducer|store/i, 'State management'],
    [/virtual dom|reconcil|render|memo|performance|lazy|suspense|concurrent|key\b|fiber/i, 'Rendering & performance'],
    [/router|routing|ssr|server component|next\.?js|hydrat/i, 'Routing & SSR'],
    [/test|jest|testing library/i, 'Testing'],
    [/promise|closure|hoist|prototype|\bthis\b|event loop|async|var\b|let\b|const\b|javascript|\bjs\b|es6|array|object/i, 'JavaScript'],
    [/error boundar|fragment|constructor|fetch|axios|function|pure|impure|batch|chunk|bundle|devtools|profiler|slow/i, 'React internals & tooling'],
    [/props|component|jsx|lifecycle|controlled|portal|ref\b/i, 'Components & props'],
  ],
  azure: [
    [/function|logic app|durable|app service|container|aks|kubernetes|vm\b|virtual machine|scale set|batch|compute|aci\b/i, 'Compute'],
    [/storage|blob|queue|table|file share|cosmos|sql database|redis|data lake|database|synapse|data factory/i, 'Storage & data'],
    [/vnet|network|load balancer|gateway|front door|firewall|dns|expressroute|vpn|nsg|traffic manager/i, 'Networking'],
    [/entra|active directory|\bad\b|rbac|identity|key vault|managed identity|security|defender|policy|sentinel|conditional/i, 'Identity & security'],
    [/service bus|event hub|event grid|messaging|stream|apim|api management/i, 'Messaging & integration'],
    [/static web app|app configuration|feature flag|ci\/cd|region|availability zone|serverless|high.?availab|disaster|cdn|cache/i, 'Architecture & delivery'],
    [/devops|pipeline|bicep|arm template|terraform|monitor|insights|log analytics|alert|deploy|slot|cost/i, 'DevOps & monitoring'],
  ],
  angular: [
    [/signal|computed|effect\(/i, 'Signals'],
    [/rxjs|observable|subject|operator|subscribe|switchmap|async pipe/i, 'RxJS'],
    [/dependency injection|injector|provider|inject\(|service/i, 'Dependency injection'],
    [/route|guard|resolver|lazy|navigation/i, 'Routing'],
    [/form|validator|formcontrol|formgroup|reactive form|template-driven/i, 'Forms'],
    [/change detection|onpush|zone|ngzone|ssr|hydrat|universal|performance|aot|ivy/i, 'Rendering & performance'],
    [/test|karma|jasmine|jest|e2e/i, 'Testing'],
    [/typescript|decorator|interface|generic|enum|type\b/i, 'TypeScript'],
    [/component|directive|pipe|module|template|binding|lifecycle|ng\w+|input|output|viewchild|content/i, 'Components & templates'],
  ],
  sql: [
    [/index|execution plan|statistics|query store|tuning|performance|parameter sniffing|deadlock|blocking|wait stat|partition|slow/i, 'Performance & indexes'],
    [/transaction|isolation|lock|acid|rcsi|snapshot|concurrency|latch/i, 'Transactions & locking'],
    [/rank|dense_rank|row_number|window|partition by|lead\b|lag\b|nth|highest|second highest|top \d|pivot|cte\b|recursive|cursor|merge\b/i, 'Advanced querying'],
    [/join|union|intersect|except|subquery|group by|having|where|select|distinct|aggregate|case\b|null/i, 'Querying & joins'],
    [/stored procedure|function|trigger|view\b|temp table|table variable|dynamic sql|error handling|try.?catch|synonym/i, 'Programmability'],
    [/normaliz|primary key|foreign key|constraint|identity|schema|data type|design|er diagram|surrogate|temporal|ddl/i, 'Design & constraints'],
    [/backup|restore|recovery|always on|replication|mirroring|log shipping|high availability|security|encrypt|permission|login/i, 'Administration & HA'],
  ],
  'system-design': [
    [/cache|redis|cdn|ttl|eviction/i, 'Caching'],
    [/microservice|saga|outbox|event|queue|kafka|broker|message|async|pub.?sub|cqrs/i, 'Messaging & microservices'],
    [/scal|shard|partition|replica|consisten|cap\b|load balanc|availab|latency|throughput|rate limit|idempot/i, 'Scalability & reliability'],
    [/database|sql|nosql|index|storage|schema/i, 'Data & storage'],
    [/security|auth|oauth|jwt|encrypt|owasp|threat|zero trust/i, 'Security'],
    [/lead|mentor|team|review|estimate|stakeholder|conflict|hiring|agile|scrum|sprint|incident|postmortem|tech debt|roadmap|decision/i, 'Leadership & process'],
    [/design|architecture|pattern|api|rest|ddd|clean|hexagonal|monolith|url short|chat|feed|ride|booking/i, 'Architecture & design'],
  ],
  coding: [
    [/palindrome|anagram|string|char|vowel|reverse|substring|word/i, 'Strings'],
    [/array|list|sort|duplicate|missing|rotate|merge|two sum|sum|max|min|prime|fibonacci|factorial|number|digit/i, 'Arrays & numbers'],
    [/linq|group|select|where|aggregate|join|flatten/i, 'LINQ'],
    [/salary|employee|nth|rank|join|query|table|sql|index|duplicate rows|delete|pivot|running total/i, 'SQL queries'],
  ],
  dsa: [
    [/tree|bst|trie|ancestor|diameter|traversal|inorder|preorder|postorder/i, 'Trees & tries'],
    [/graph|bfs|dfs|dijkstra|shortest|spanning|topological|island/i, 'Graphs'],
    [/dp|dynamic programming|knapsack|memo|climb|coin|subsequence/i, 'Dynamic programming'],
    [/linked list|node|cycle|lru|reverse list/i, 'Linked lists'],
    [/stack|queue|monotonic|parenthes|histogram/i, 'Stacks & queues'],
    [/heap|priority|kth|median/i, 'Heaps & greedy'],
    [/binary search|sorted|peak|rotated|upper bound/i, 'Binary search'],
    [/hash|anagram|subarray|prefix|sliding window|two pointer/i, 'Hashing & arrays'],
    [/bit|xor|set bit|power of/i, 'Bit manipulation'],
    [/recursion|backtrack|permut|subset|n-queen/i, 'Recursion & backtracking'],
    [/sort|merge|quick|inversion/i, 'Sorting'],
    [/matrix|grid|spiral|2d/i, 'Matrices'],
    [/string|palindrome|prefix|suffix|pattern/i, 'Strings'],
  ],
}

/** Subtopic used when no rule matches, so the column stays meaningful for basics. */
const DEFAULTS: Record<string, string> = {
  dotnet: '.NET platform', react: 'React fundamentals', azure: 'Cloud fundamentals', angular: 'Angular fundamentals', sql: 'SQL fundamentals', 'system-design': 'Design fundamentals', dsa: 'DSA fundamentals',
}

const pretty = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Finer grouping inside a topic, e.g. "LINQ" or "Caching". Falls back to the first tag, then "General". */
export function subtopicOf(q: Question): string {
  const rules = RULES[q.track] ?? []
  const own = `${q.question} ${q.tags.join(' ')}`
  const hit = rules.find(([re]) => re.test(own)) ?? rules.find(([re]) => re.test((q.explanation ?? '').slice(0, 200)))
  if (hit) return hit[1]
  const tag = q.tags.find(t => t !== 'program' && t !== 'flashcard' && t !== 'book' && t !== 'dsa')
  return tag ? pretty(tag) : (DEFAULTS[q.track] ?? 'Other')
}
