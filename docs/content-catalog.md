# Content Catalog

What this book covers. The [roadmap](./system-design-roadmap-2027.md) is everything a backend developer should learn; this catalog is only the system design part of it.

- **Included:** concepts that affect how a system is structured, scaled, kept correct, or kept running.
- **Not included:** how to write the code inside one service, and tool usage. See [Left to the roadmap](#left-to-the-roadmap).
- **Order:** each chapter uses only ideas from earlier chapters, apart from brief mentions.
- **Size:** one entry is one concept, explained in full over as many pages as its depth needs. D3 entries get the most explanation, D1 the least.
- **Depth:** taken from the roadmap. D1 = know what it is and when it matters. D2 = use it with sensible defaults. D3 = design with it and reason about failures. Where an entry combines topics, it takes the deepest level.

## Chapters

| # | Chapter | Question it answers |
|---|---|---|
| 1 | Approaching a design | How do I start when the problem is open-ended? |
| 2 | The request path | What happens between a client and a server? |
| 3 | API design | How do clients and services talk to the system? |
| 4 | Storing data | Where does the data live, and how does it stay correct? |
| 5 | Scaling data | What do we do when one database is not enough? |
| 6 | Caching | How do we avoid repeating expensive reads? |
| 7 | Scaling services | How do we run more than one server or service? |
| 8 | Reliability | What happens when a part fails? |
| 9 | Asynchronous processing | What work can happen after the response? |
| 10 | Consistency and coordination | How do several machines agree? |
| 11 | Real-time systems | How does the server push updates to clients? |
| 12 | Security in the architecture | Who can do what, and where is it checked? |
| 13 | Observability and capacity | How do we know the system is healthy? |
| 14 | Design walkthroughs | How do the concepts fit together in a full design? |

---

## 1. Approaching a design

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 1.1 | The design process | The nine steps from requirements to trade-offs, and how to spend 45 minutes | D3 |
| 1.2 | Functional requirements | Users, main use cases, scope, exclusions | D3 |
| 1.3 | Non-functional requirements | Latency, availability, consistency, durability, security, cost | D3 |
| 1.4 | Capacity estimation | Requests per second, storage, bandwidth, rough resource needs | D3 |
| 1.5 | From requirements to a diagram | APIs, then data model, then components; adding a component only when a requirement needs it | D3 |
| 1.6 | Bottlenecks and trade-offs | Finding the first limit, what changes at 10x traffic, stating the cost of each choice | D3 |

## 2. The request path

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 2.1 | Client-server architecture | Clients, servers, and what each is responsible for | D2 |
| 2.2 | Life of a request | Routing, middleware, business logic, cache and database calls, response | D3 |
| 2.3 | DNS | How a domain name becomes an IP address | D1 |
| 2.4 | IP, ports and sockets | How a client reaches one service on one machine | D1 |
| 2.5 | TCP vs UDP | Reliability, ordering, when each fits | D2 |
| 2.6 | HTTP | Methods, headers, body, status codes, connection behaviour | D3 |
| 2.7 | Connection reuse | Keep-alive and the cost of opening connections | D2 |
| 2.8 | HTTP/1.1, HTTP/2 and HTTP/3 | What each version changed and why | D1 |
| 2.9 | HTTPS and TLS | Encryption in transit, certificates, the handshake | D2 |
| 2.10 | Forward and reverse proxies | Who each one acts for; TLS termination, routing and forwarding | D2 |

## 3. API design

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 3.1 | Resource-oriented APIs | Modelling resources, predictable URIs | D3 |
| 3.2 | Method semantics | GET, POST, PUT, PATCH, DELETE; safe and idempotent methods | D3 |
| 3.3 | Contracts, status codes and errors | Request and response shapes, a stable error format | D3 |
| 3.4 | Pagination | Offset vs cursor, and where offset breaks down | D3 |
| 3.5 | Filtering, sorting and searching | Consistent query parameters, allowed fields | D2 |
| 3.6 | Idempotency keys | Making order and payment creation safe to retry | D3 |
| 3.7 | Rate limiting and quotas | Limits per user, IP and client; 429 and retry guidance | D2 |
| 3.8 | Versioning and compatibility | Backward-compatible changes, deprecation | D2 |
| 3.9 | REST vs gRPC | Choosing by client, communication pattern and performance | D2 |
| 3.10 | GraphQL | Query model, strengths, trade-offs | D1 |

## 4. Storing data

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 4.1 | Relational data modelling | Tables, keys, relationships, constraints | D3 |
| 4.2 | Modelling for access patterns | Designing around real reads and writes | D3 |
| 4.3 | Normalisation and denormalisation | 1NF to 3NF, and when to duplicate data | D2 |
| 4.4 | Indexes | Choosing by query; write and storage cost | D3 |
| 4.5 | How a B-tree index works | Structure, lookups, range queries | D2 |
| 4.6 | Composite and covering indexes | Column order; answering a query from the index alone | D2 |
| 4.7 | Reading a query plan | Scans, joins, index usage, common slow queries | D2 |
| 4.8 | Transactions and ACID | Grouping writes, rollback, what each letter guarantees | D3 |
| 4.9 | Race conditions | Lost updates and overselling the last item | D3 |
| 4.10 | Isolation levels | Dirty, non-repeatable and phantom reads | D3 |
| 4.11 | Locks and deadlocks | Row locks, lock ordering, mitigation | D3 |
| 4.12 | Optimistic vs pessimistic locking | Choosing a strategy for concurrent updates | D3 |
| 4.13 | MVCC | How readers and writers work at the same time | D2 |
| 4.14 | Connection pooling | Why connections are expensive; pool exhaustion | D2 |
| 4.15 | SQL vs NoSQL | Choosing by access pattern, consistency and operating cost | D3 |
| 4.16 | Key-value stores | Lookup by key and suitable workloads | D2 |
| 4.17 | Document databases | Embedding vs referencing, query limits | D2 |
| 4.18 | Wide-column databases | The workloads they serve | D1 |
| 4.19 | Object storage | Keys, metadata, permissions; why files stay out of tables | D2 |
| 4.20 | Inside a storage engine | Pages and write-ahead logs, at overview level | D1 |

## 5. Scaling data

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 5.1 | Replication | Primary and replicas; synchronous vs asynchronous | D2 |
| 5.2 | Read replicas and lag | Which reads can go to a replica, and stale reads | D2 |
| 5.3 | Partitioning | Splitting data within one database | D2 |
| 5.4 | Sharding | Shard keys, routing, rebalancing, operating cost | D2 |
| 5.5 | Hot partitions and hot keys | Recognising uneven traffic and spreading it | D2 |
| 5.6 | Consistent hashing | Moving less data when nodes change | D1 |
| 5.7 | Distributed ID generation | UUIDs vs time-based IDs, ordering | D2 |
| 5.8 | Schema changes without downtime | Expand-and-contract migrations, safe deployment order | D2 |

## 6. Caching

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 6.1 | Why caching works | Latency, repeated reads, what you give up | D2 |
| 6.2 | Where caches live | Browser, CDN, application, database | D2 |
| 6.3 | Cache-aside | The hit path and the miss path | D3 |
| 6.4 | Write-through and write-behind | Consistency vs durability | D2 |
| 6.5 | TTL and expiry | Setting expiry from freshness needs | D2 |
| 6.6 | Cache invalidation | Updating after writes, stale-data risks | D3 |
| 6.7 | Eviction policies | LRU and LFU | D2 |
| 6.8 | Cache stampede | Many misses at once, and how to prevent them | D2 |
| 6.9 | Hot cache keys | Finding and relieving one overloaded key | D2 |
| 6.10 | When the cache fails | Protecting the database | D3 |
| 6.11 | Redis data structures | Strings, hashes, sets, sorted sets, and what each suits | D2 |
| 6.12 | Redis persistence and replication | The options and their trade-offs | D1 |
| 6.13 | CDN | Edge caching, cache headers, invalidation | D2 |

## 7. Scaling services

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 7.1 | Vertical vs horizontal scaling | Limits and cost of each | D2 |
| 7.2 | Stateless services | Moving state out of the instance | D3 |
| 7.3 | Load balancing | Round-robin, least connections, health checks, sticky sessions | D3 |
| 7.4 | Monolith, modular monolith, microservices | Trade-offs, and why to start with a modular monolith | D2 |
| 7.5 | Service-to-service communication | Synchronous calls vs messages | D2 |
| 7.6 | API gateway | Routing, authentication, rate limiting, aggregation | D2 |
| 7.7 | Data ownership | One owner per dataset; why cross-service joins are hard | D2 |

## 8. Reliability

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 8.1 | Single points of failure | Finding components whose failure stops the system | D3 |
| 8.2 | Redundancy | Spare capacity at application, database and infrastructure level | D2 |
| 8.3 | Health checks | Liveness vs readiness | D2 |
| 8.4 | Failover | Switching to a healthy instance or replica, and its limits | D2 |
| 8.5 | Timeouts | Connection, request and operation timeouts | D3 |
| 8.6 | Retries, backoff and jitter | What to retry, how long to wait, when to stop | D3 |
| 8.7 | Retry storms and retry budgets | How layered retries multiply traffic | D2 |
| 8.8 | Circuit breakers | Stopping calls to a failing dependency, then recovering | D2 |
| 8.9 | Fallbacks and graceful degradation | Keeping the essential parts working, without false success | D2 |
| 8.10 | Bulkheads | Isolating resources per dependency | D1 |
| 8.11 | Deadline propagation | Passing the remaining time along a call chain | D1 |
| 8.12 | Graceful shutdown | Draining in-flight work before stopping | D2 |
| 8.13 | Deployment strategies | Rolling, blue-green, canary | D2 |
| 8.14 | Multi-region architecture | Latency, replication and failover challenges | D1 |
| 8.15 | Disaster recovery | Backups, restore testing, recovery objectives | D1 |

## 9. Asynchronous processing

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 9.1 | Background jobs | Which work should not block a response | D3 |
| 9.2 | Producer, broker, consumer | The message flow and acknowledgements | D2 |
| 9.3 | Queue vs event stream | Distributing tasks vs keeping a log of events | D2 |
| 9.4 | Delivery semantics | At-most-once, at-least-once, and the limits of "exactly-once" | D3 |
| 9.5 | Idempotent consumers | Handling the same message twice | D3 |
| 9.6 | Retries and dead-letter queues | Handling jobs that keep failing | D3 |
| 9.7 | Ordering and partitioning | When order is guaranteed, and its throughput cost | D2 |
| 9.8 | Queue lag | Measuring backlog against consumer capacity | D2 |
| 9.9 | Backpressure | Slowing producers before consumers are overwhelmed | D3 |
| 9.10 | Delayed and scheduled jobs | Delayed delivery and the risk of running twice | D2 |
| 9.11 | Transactional outbox | Saving data and publishing its event reliably | D2 |

## 10. Consistency and coordination

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 10.1 | Strong vs eventual consistency | Choosing from business needs; effects of stale reads | D3 |
| 10.2 | CAP theorem | The choice during a network partition, and common misreadings | D2 |
| 10.3 | PACELC | The latency trade-off when there is no partition | D1 |
| 10.4 | Distributed transactions | Why they are difficult, and the alternatives | D1 |
| 10.5 | Saga pattern | Multi-service workflows and compensating actions | D1 |
| 10.6 | Distributed locks and leases | Use cases and failure risks | D1 |
| 10.7 | Leader election and consensus | The problem Raft and Paxos solve, without the algorithms | D1 |

## 11. Real-time systems

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 11.1 | Polling and long polling | Request and resource costs | D2 |
| 11.2 | Server-Sent Events | One-way streaming and reconnection | D2 |
| 11.3 | WebSockets | Two-way persistent connections and their lifecycle | D3 |
| 11.4 | Choosing between them | Direction, latency, infrastructure | D2 |
| 11.5 | Heartbeats and reconnection | Detecting dead connections and recovering | D2 |
| 11.6 | Scaling WebSocket servers | Connections tied to instances; Redis Pub/Sub and its delivery limits | D2 |
| 11.7 | Message ordering and delivery | Ordering scope, acknowledgements, duplicates, missed messages | D2 |
| 11.8 | Presence | Online status from heartbeats and expiry | D1 |

## 12. Security in the architecture

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 12.1 | Authentication vs authorisation | Identity vs permission, and where each is checked | D3 |
| 12.2 | Sessions vs tokens | Server-side sessions, JWTs, and how each scales | D2 |
| 12.3 | Access and refresh tokens | Renewal, rotation, revocation | D2 |
| 12.4 | Role-based access control | Checking permissions on every protected operation | D2 |
| 12.5 | Authenticating real-time connections | Checking the connection and each message | D2 |
| 12.6 | Secrets management | Keeping credentials out of code, images and logs | D2 |
| 12.7 | Encryption in transit and at rest | What each protects | D1 |
| 12.8 | Multi-tenancy | Shared vs isolated tenant data | D1 |

## 13. Observability and capacity

| # | Concept | What it covers | Depth |
|---|---|---|---|
| 13.1 | Structured logs and correlation IDs | Following one request across services | D3 |
| 13.2 | Metrics | Request rate, error rate, latency, saturation | D3 |
| 13.3 | RED and USE | Two checklists for choosing metrics | D1 |
| 13.4 | Distributed tracing | Spans, and where the time goes | D2 |
| 13.5 | SLI, SLO and SLA | Measurement, internal target, external commitment | D2 |
| 13.6 | Error budgets | Using reliability targets in release decisions | D1 |
| 13.7 | Alerting | Alerting on symptoms someone can act on | D2 |
| 13.8 | Load testing and finding bottlenecks | Throughput, latency and errors, before and after a change | D2 |
| 13.9 | Incidents and postmortems | Triage, communication, root cause, follow-up | D1 |

## 14. Design walkthroughs

Each walkthrough follows the process in 1.1 and is a full worked design over many pages.

| # | Design | Main concepts applied | Chapters used most |
|---|---|---|---|
| 14.1 | URL Shortener | Key generation, indexes, cache, redirects | 3, 4, 5, 6 |
| 14.2 | Rate Limiter | Limiting algorithms, Redis, atomicity, distributed enforcement | 3, 6, 7 |
| 14.3 | Notification System | Queues, workers, retries, dead-letter queue, user preferences | 8, 9 |
| 14.4 | E-commerce Order and Inventory | Transactions, concurrency, idempotency, consistency | 3, 4, 9, 10 |
| 14.5 | Ticket Booking | Inventory locking, race conditions, expiration, payment flow | 4, 6, 10 |
| 14.6 | Chat and Messaging | WebSockets, persistence, ordering, delivery, presence | 5, 9, 11 |
| 14.7 | Social Feed | Fanout, push vs pull, caching, ranking basics | 5, 6, 9 |
| 14.8 | Payment System | Idempotency, state transitions, reconciliation, failure handling | 3, 4, 8, 10 |
| 14.9 | File Upload and Storage | Object storage, presigned URLs, metadata, CDN, access control | 4, 6, 12 |
| 14.10 | Job Scheduler | Scheduling, workers, retries, duplicate execution, coordination | 9, 10 |
| 14.11 | Autocomplete | Prefix search, indexing, caching | 4, 6 |
| 14.12 | File Sync | Change tracking, metadata, object storage, conflict basics | 4, 9, 10 |

## Back matter

The unnumbered pages after chapter 14: the final version of Pantry and its decisions, questions for every design, values for estimates, topics beyond this book, and closing remarks.

---

## Left to the roadmap

A developer still needs these, but this book does not teach them.

| Area | Roadmap topics | Roadmap module |
|---|---|---|
| Low-level design | OOP, SOLID, design patterns, UML, machine coding, unit testing | 11 |
| Code structure | Layers, dependency injection, repositories, configuration, packages, feature flags | 1, 4 |
| Writing SQL | SELECT, JOIN, GROUP BY, subqueries | 3 |
| Application-level correctness | Validation, exception handling, dates and timezones, money, file checks | 5 |
| Application security | Password hashing, CORS, CSRF, SQL injection, OWASP Top 10 | 5 |
| Concurrency inside one process | Threads, mutexes, semaphores, atomics, thread pools, event loop | 6 |
| Tools and operations | Linux, Docker, Nginx setup, CI/CD, Kubernetes, cloud services | 13 |
| API tooling | OpenAPI documentation, contract testing | 2, 5 |
| Specialist internals | Gossip protocols, distributed hash tables, Redlock, query optimisers, video processing, search engines | Section 4 |
| Hands-on projects | URL shortener, order processing and chat builds | Section 3 |
