# System Design & Backend Engineering Roadmap (2027)
## Junior Backend Engineer 

**Target:** Prepare for backend engineering interviews , while developing the ability to design, implement, operate, and reason about real backend systems.

**Scope:** This roadmap combines High-Level Design (HLD), Low-Level Design (LLD), backend engineering practices, and the computer science fundamentals that directly support backend development. It is intentionally scoped for an engineer with around 1–2 years of experience. It does not aim to turn you into a distributed-systems specialist.

---

## 1. How to use this roadmap

Study the modules in order, but do not treat every topic as equally important. Use the depth column to decide how far to go.

### Depth levels

| Level | Meaning | What you should be able to do |
|---|---|---|
| **D1: Understand** | Know the purpose, terminology, and basic working. | Explain the concept in simple terms and identify where it is useful. |
| **D2: Apply** | Use the concept in ordinary backend development. | Implement it, choose sensible defaults, and explain common trade-offs. |
| **D3: Design and troubleshoot** | Reason about behaviour under load, concurrency, and failure. | Design with it, identify failure modes, and debug common problems. |
| **D4: Internals / specialist** | Understand implementation internals and advanced algorithms. | Usually not required for this target. Study only when a role or project demands it. |

**Default target:** D2 for most topics, D3 for core backend and system-design topics, and D1 for advanced or specialist topics.

### Priority labels

- **Core:** Prepare properly. These topics are likely to be useful across many backend interviews and real projects.
- **Important:** Learn and practise after the core topics.
- **Optional:** Understand the basics; go deeper only if time, role requirements, or project needs justify it.

### Practice rule

For each module:
1. Learn the concepts.
2. Explain them without notes.
3. Implement a small example where practical.
4. Apply them to a design problem or an existing project.
5. Record the trade-offs and failure cases.

Do not move on just because you have watched a lesson. Move on when you can complete the module's outcome checklist.

---

## 2. Roadmap overview

| # | Module | Main outcome | Priority |
|---|---|---|---|
| 1 | Backend foundations and request lifecycle | Understand how a backend request travels through a system | Core |
| 2 | HTTP, REST API design and networking | Design clear, reliable APIs and understand the network path | Core |
| 3 | Databases and data modelling | Model data, query it efficiently, and protect correctness | Core |
| 4 | Backend application architecture | Structure maintainable services and manage application state | Core |
| 5 | Production backend practices | Handle errors, retries, timeouts, security, validation and versioning | Core |
| 6 | Concurrency and asynchronous processing | Safely handle concurrent work and background jobs | Core |
| 7 | Caching and performance | Improve latency and throughput without breaking correctness | Core |
| 8 | Scaling and distributed systems | Understand how services and data scale across machines | Important |
| 9 | Reliability and observability | Detect, contain and recover from failures | Core |
| 10 | Real-time systems | Build and scale real-time features | Important |
| 11 | Low-Level Design (LLD) and machine coding | Translate requirements into maintainable code | Core |
| 12 | High-Level Design (HLD) interview practice | Design complete systems and explain trade-offs | Core |
| 13 | Deployment and production engineering | Build, deploy, load-test and operate a backend service | Important |

---

# Module 1: Backend Foundations and Request Lifecycle

**Goal:** Understand what happens between a client making a request and receiving a response.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Client-server architecture | Core | D2 | Explain clients, servers, requests, responses and responsibilities. |
| How a backend request is handled | Core | D3 | Trace a request through routing, middleware, business logic, database/cache calls and response handling. |
| Application process and runtime basics | Core | D2 | Understand how the application starts, handles requests and shuts down. |
| Middleware and request pipeline | Core | D2 | Use middleware for authentication, logging, validation, error handling and request IDs. |
| Configuration and environment variables | Core | D2 | Separate configuration from code; manage development, test and production settings. |
| Dependency management | Core | D2 | Understand packages, dependency versions, lockfiles and dependency updates. |
| Layered architecture | Core | D2 | Separate controllers/handlers, services/business logic and data-access code. |
| Monolith vs microservices | Important | D2 | Explain the trade-offs and why a modular monolith is often a sensible starting point. |
| Graceful startup and shutdown | Important | D2 | Stop accepting traffic, finish or cancel in-flight work, and close connections safely. |

**Practice:** Trace a request in one of your existing backend applications. Identify where validation, authentication, business logic, database access, logging and error handling happen.

**Outcome checklist**
- [ ] Explain the full request lifecycle.
- [ ] Identify responsibilities of each application layer.
- [ ] Explain why starting with microservices is not always beneficial.

---

# Module 2: HTTP, REST API Design and Networking

**Goal:** Design APIs that are predictable, consistent, secure and usable by other services or clients.

## 2.1 HTTP and networking

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| DNS | Core | D1 | Understand how a domain resolves to an IP address. |
| IP, ports and sockets | Core | D1 | Understand how a client reaches a service. |
| TCP vs UDP | Core | D2 | Explain reliability, ordering and common use cases. |
| HTTP request/response | Core | D3 | Understand methods, headers, body, status codes, connection behaviour and content types. |
| HTTPS and TLS | Core | D2 | Understand encryption in transit, certificates and the TLS handshake at a high level. |
| HTTP/1.1, HTTP/2 and HTTP/3 | Important | D1 | Know the broad differences and why newer versions exist. |
| Keep-alive and connection reuse | Important | D2 | Understand why reusing connections reduces overhead. |
| Cookies and browser sessions | Important | D2 | Understand cookies, session identifiers, SameSite, Secure and HttpOnly flags. |
| Forward proxy vs reverse proxy | Important | D2 | Explain their roles and common use cases. |

## 2.2 REST API design

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Resource-oriented API design | Core | D3 | Model resources and design predictable URI structures. |
| HTTP methods and semantics | Core | D3 | Use GET, POST, PUT, PATCH and DELETE correctly; understand safe and idempotent methods. |
| Status codes | Core | D3 | Use 2xx, 3xx, 4xx and 5xx responses appropriately; know common codes such as 200, 201, 204, 400, 401, 403, 404, 409, 422, 429 and 500. |
| Request and response contracts | Core | D3 | Define fields, types, required/optional values, response shapes and error formats. |
| Validation | Core | D3 | Validate type, format, range, length, allowed values and business rules at the correct boundary. |
| Pagination | Core | D3 | Implement offset pagination and understand its limitations; use cursor/keyset pagination for large or changing datasets. |
| Filtering, sorting and searching | Core | D2 | Design consistent query parameters and define allowed filters and sort fields. |
| API versioning | Important | D2 | Understand URL/header versioning, compatibility and deprecation. Avoid versioning without a reason. |
| Consistent error responses | Core | D3 | Return a stable error structure with a useful code/message and optional field-level details. Do not leak stack traces or secrets. |
| Idempotent API operations | Core | D3 | Design safe retries for operations such as payment or order creation using idempotency keys. |
| Rate limiting and quotas | Core | D2 | Understand per-user, per-IP and per-client limits; return 429 and communicate retry guidance. |
| API documentation | Important | D2 | Document contracts with OpenAPI/Swagger and keep documentation aligned with implementation. |
| REST vs gRPC | Important | D2 | Choose based on client needs, communication pattern, performance and ecosystem. |
| GraphQL | Optional | D1 | Understand its query model, strengths and trade-offs; go deeper only if the role uses it. |

**API design practice:** Design endpoints for a simple e-commerce service:
- Create an order.
- Fetch an order.
- List a user's orders with pagination and filters.
- Cancel an order.
- Update a user's profile.

For every endpoint, define the method, path, request, response, status codes, validation, authentication and failure responses.

**Outcome checklist**
- [ ] Design resource-oriented REST endpoints.
- [ ] Choose appropriate methods and status codes.
- [ ] Explain offset vs cursor pagination.
- [ ] Design a consistent error contract.
- [ ] Explain how an API remains safe when a client retries a request.

---

# Module 3: Databases and Data Modelling

**Goal:** Store data correctly, query it efficiently and understand the trade-offs behind database choices.

## 3.1 Relational databases and SQL

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Relational data modelling | Core | D3 | Design tables, primary keys, foreign keys and relationships from requirements. |
| Normalisation | Core | D2 | Understand 1NF, 2NF and 3NF at a practical level; know when denormalisation may help. |
| SQL fundamentals | Core | D3 | Write SELECT, INSERT, UPDATE, DELETE, JOIN, GROUP BY, HAVING and subqueries. |
| Constraints | Core | D2 | Use NOT NULL, UNIQUE, CHECK, PRIMARY KEY and FOREIGN KEY to protect data. |
| Indexes | Core | D3 | Choose indexes based on query patterns and understand their write/storage cost. |
| Composite and covering indexes | Core | D2 | Understand column order and how indexes support queries. |
| B-tree indexes | Important | D2 | Understand the high-level structure and why B-trees support efficient lookups and range queries. |
| Query execution plans / EXPLAIN | Core | D2 | Inspect scans, joins and index usage; identify common inefficient queries. |
| Transactions and ACID | Core | D3 | Explain atomicity, consistency, isolation and durability; use transactions correctly. |
| Isolation levels | Core | D3 | Understand dirty reads, non-repeatable reads and phantom reads at a practical level. |
| Locks and deadlocks | Core | D3 | Understand row-level locks, lock ordering, deadlock causes and basic mitigation. |
| MVCC | Important | D2 | Understand how databases allow concurrent readers and writers at a high level. |
| Connection pooling | Core | D2 | Understand why connections are expensive and how pools are configured and exhausted. |
| Schema migrations | Core | D2 | Apply migrations safely and understand backward-compatible expand-and-contract changes. |

## 3.2 NoSQL and storage choices

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| SQL vs NoSQL | Core | D3 | Choose based on access patterns, relationships, consistency, query needs and operational complexity. |
| Key-value stores | Important | D2 | Understand lookup-by-key use cases, commonly Redis-style workloads. |
| Document databases | Important | D2 | Understand document modelling, embedding vs referencing and query limitations. |
| Wide-column databases | Optional | D1 | Know the type of workloads they serve; no need for internals. |
| Object storage | Important | D2 | Understand object keys, metadata, access permissions and why files usually do not belong in relational rows. |
| Data modelling for access patterns | Core | D3 | Design schema around actual reads and writes, not just entities. |

## 3.3 Database scaling

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Read replicas | Important | D2 | Understand replication lag and when reads can be served from replicas. |
| Replication | Important | D2 | Understand primary-replica replication and synchronous vs asynchronous trade-offs. |
| Partitioning | Important | D2 | Understand why and how data is split within a database. |
| Sharding | Important | D2 | Understand shard keys, routing, rebalancing and operational costs. |
| Hot partitions / hot keys | Important | D2 | Recognise uneven traffic and discuss mitigation. |
| Consistent hashing | Optional | D1 | Understand the purpose and basic idea; do not study algorithm internals. |

**Practice:** Model users, products, inventory, orders and order items. Write the main queries, add indexes based on those queries, and inspect their query plans.

**Outcome checklist**
- [ ] Design a relational schema from requirements.
- [ ] Explain why a particular index is useful.
- [ ] Use transactions for multi-step changes.
- [ ] Identify common causes of slow queries and connection-pool exhaustion.
- [ ] Explain when SQL or NoSQL is a better fit.

---

# Module 4: Backend Application Architecture

**Goal:** Build services that remain understandable and maintainable as features grow.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Separation of concerns | Core | D3 | Keep transport, business rules and persistence responsibilities separate. |
| Controller/handler, service and repository layers | Core | D2 | Understand the responsibilities and avoid unnecessary abstraction. |
| Dependency injection | Core | D2 | Understand dependency inversion and how dependencies are provided and tested. |
| Modular monolith | Core | D2 | Organise a codebase by business capability with clear module boundaries. |
| Monolith vs microservices | Core | D2 | Understand deployment, data ownership, network failure and operational trade-offs. |
| Service-to-service communication | Important | D2 | Understand synchronous HTTP/gRPC calls and asynchronous messaging. |
| API gateway | Important | D2 | Understand routing, authentication, rate limiting and aggregation responsibilities. |
| Configuration management | Core | D2 | Manage environment-specific configuration and validate it at startup. |
| Feature flags | Important | D2 | Release features gradually and separate deployment from feature activation. |
| Background workers | Core | D2 | Move slow or non-interactive work out of request handling. |
| Code organisation and maintainability | Core | D3 | Keep modules cohesive, dependencies clear and business logic testable. |

**Practice:** Take a small backend application and organise it into modules such as users, catalog, orders and payments. Avoid splitting it into microservices unless there is a clear reason.

---

# Module 5: Production Backend Practices

**Goal:** Handle the ordinary problems that make backend services reliable in production.

## 5.1 Errors, retries and timeouts

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Error classification | Core | D3 | Separate validation, business, authentication, dependency and unexpected errors. |
| Exception handling | Core | D3 | Handle errors at the right boundary, preserve context and avoid swallowing failures. |
| Timeouts | Core | D3 | Set connection, request and operation timeouts; understand why every network call needs a timeout. |
| Retries | Core | D3 | Retry only suitable transient failures; avoid retrying validation or permanent errors. |
| Exponential backoff | Core | D3 | Increase the delay between retry attempts to reduce pressure on a failing dependency. |
| Jitter | Core | D2 | Add randomness to retry delays to avoid many clients retrying together. |
| Retry limits and retry budgets | Important | D2 | Bound attempts and prevent retries from amplifying an outage. |
| Idempotency | Core | D3 | Make repeated requests or message processing safe where required. |
| Circuit breakers | Important | D2 | Stop repeatedly calling a failing dependency and allow recovery. |
| Fallbacks | Important | D2 | Define safe degraded behaviour; do not return misleading success. |
| Bulkheads | Optional | D1 | Understand isolation of resources so one dependency does not consume everything. |
| Deadline propagation | Optional | D1 | Understand carrying a request deadline across service calls. |

**Important retry rules**
- Do not retry every error. Retry only failures that may be temporary.
- Use a timeout for each attempt and a maximum overall deadline.
- Use bounded exponential backoff with jitter.
- Make non-idempotent operations safe before retrying them.
- Avoid retries at multiple layers without coordination, as they can multiply traffic.
- For asynchronous jobs, combine retry limits with a dead-letter or failure-handling path.

## 5.2 Input handling and data correctness

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Input validation and sanitisation | Core | D3 | Validate untrusted input and encode output appropriately for its context. |
| Business-rule validation | Core | D3 | Enforce domain rules in the business layer, not only in the API handler. |
| Duplicate request prevention | Core | D3 | Use unique constraints, idempotency keys or deduplication where appropriate. |
| Data integrity | Core | D3 | Use database constraints and transactions instead of relying only on application checks. |
| Date, time and timezone handling | Important | D2 | Store instants consistently, distinguish local time from UTC and handle timezone conversion. |
| Money and decimal precision | Important | D2 | Avoid floating-point arithmetic for currency; use suitable decimal or integer representations. |
| File upload validation | Important | D2 | Validate size, type and permissions; do not trust a client-provided MIME type alone. |

## 5.3 Authentication and security

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Authentication vs authorisation | Core | D3 | Distinguish identity verification from permission checks. |
| Session-based authentication | Core | D2 | Understand session IDs, server-side session storage and cookie security. |
| JWT and token-based authentication | Core | D2 | Understand claims, signing, expiry and validation; know when JWT is not necessary. |
| Access and refresh tokens | Important | D2 | Understand token renewal, rotation and revocation considerations. |
| Password hashing | Core | D2 | Use a password-hashing algorithm such as Argon2id or bcrypt; never store plain-text passwords. |
| Role-based access control | Core | D2 | Enforce permissions on the server for every protected operation. |
| CORS and CSRF | Important | D2 | Understand browser origin rules and when CSRF protection is needed. |
| SQL injection and common web risks | Core | D2 | Use parameterised queries and understand common injection and access-control failures. |
| Secrets management | Core | D2 | Keep credentials out of source code and logs; use environment or secret-management facilities. |
| Encryption in transit and at rest | Important | D1 | Understand what each protects and where it is typically applied. |
| OWASP Top 10 | Important | D1 | Recognise common web application risks; go deeper on risks relevant to your application. |

## 5.4 API and service compatibility

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Backward-compatible API changes | Core | D2 | Add fields safely, avoid breaking existing clients and plan deprecations. |
| Database migration compatibility | Core | D2 | Deploy application and schema changes in a safe order. |
| Contract testing | Important | D1 | Understand how to detect incompatible service/API changes. |
| Request correlation IDs | Important | D2 | Follow one request across logs and services. |

---

# Module 6: Concurrency and Asynchronous Processing

**Goal:** Understand what happens when multiple requests or workers operate at the same time.

## 6.1 Concurrency fundamentals

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Process vs thread | Core | D2 | Explain their differences and basic resource model. |
| Concurrency vs parallelism | Core | D2 | Distinguish overlapping work from simultaneous execution. |
| Race conditions | Core | D3 | Identify shared-state races and reproduce simple examples. |
| Critical sections | Core | D2 | Understand code that must not be executed concurrently. |
| Mutexes and semaphores | Important | D2 | Know what they protect and when they are appropriate. |
| Atomic operations | Important | D1 | Understand atomicity for simple shared-state operations. |
| Thread pools and worker pools | Important | D2 | Understand bounded concurrency and resource management. |
| Optimistic vs pessimistic locking | Core | D3 | Choose a locking strategy for concurrent updates. |
| Deadlocks | Core | D2 | Understand the conditions that cause deadlocks and basic prevention. |
| Event loop and async I/O | Important | D2 | Understand how the language/runtime handles asynchronous operations. |

## 6.2 Queues and background jobs

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Why background jobs are needed | Core | D3 | Identify work that should not block an API response. |
| Queue vs event stream | Core | D2 | Understand task distribution versus retained event logs. |
| Producer, broker and consumer | Core | D2 | Understand the basic message flow. |
| Delivery semantics | Core | D3 | Understand at-most-once, at-least-once and why exactly-once claims need qualification. |
| Acknowledgements | Core | D2 | Understand when a message should be acknowledged. |
| Retries and dead-letter queues | Core | D3 | Handle repeatedly failing jobs without losing visibility. |
| Duplicate message processing | Core | D3 | Make consumers idempotent and handle redelivery. |
| Ordering and partitioning | Important | D2 | Understand when ordering is guaranteed and its throughput trade-offs. |
| Queue lag | Important | D2 | Measure backlog and consumer processing capacity. |
| Backpressure | Core | D3 | Prevent producers from overwhelming consumers and downstream services. |
| Delayed and scheduled jobs | Important | D2 | Understand delayed delivery, scheduling and duplicate execution risks. |
| Transactional outbox | Important | D2 | Understand how to reliably publish events associated with a database transaction. |
| Saga pattern | Optional | D1 | Understand the idea of coordinating multi-service workflows and compensating actions. |

**Practice:** Build an order-processing flow where an API stores an order and a worker sends a confirmation. Handle worker crashes, duplicate messages, retries and a failing email provider.

---

# Module 7: Caching and Performance

**Goal:** Reduce latency and database load while keeping cached data sufficiently correct.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Why caching works | Core | D2 | Understand latency, repeated reads and trade-offs. |
| Cache locations | Core | D2 | Understand browser/client, CDN, application and database caching. |
| Cache-aside | Core | D3 | Implement read-through-from-application behaviour and cache misses. |
| Write-through and write-behind | Important | D2 | Understand consistency and durability trade-offs. |
| TTL and expiry | Core | D2 | Set expiry based on data freshness requirements. |
| Cache invalidation | Core | D3 | Invalidate or refresh data after writes and understand stale-data risks. |
| Eviction policies | Important | D2 | Understand LRU and LFU at a practical level. |
| Cache stampede | Important | D2 | Understand how simultaneous misses overload the source and how to mitigate them. |
| Hot keys | Important | D2 | Identify heavily accessed keys and discuss mitigation. |
| Cache failure and fallback | Core | D3 | Prevent cache failure from overwhelming the database. |
| Redis data structures | Core | D2 | Use strings, hashes, sets, sorted sets and TTLs for suitable use cases. |
| Redis persistence and replication | Optional | D1 | Understand the broad options and their trade-offs. |
| CDN caching | Important | D2 | Understand cache headers, TTL, invalidation and static asset delivery. |
| Profiling and performance diagnosis | Core | D2 | Measure before optimising; identify slow endpoints and expensive queries. |

**Practice:** Add Redis caching to a product-listing API. Measure latency and database query volume before and after. Test stale data and Redis unavailability.

---

# Module 8: Scaling and Distributed Systems

**Goal:** Understand how an application behaves as traffic, data and the number of service instances grow.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Vertical vs horizontal scaling | Core | D2 | Explain the differences, limits and cost considerations. |
| Stateless services | Core | D3 | Keep instance-local state out of shared request flows where possible. |
| Load balancing | Core | D3 | Understand round-robin, least connections, health checks and sticky sessions. |
| Reverse proxies | Core | D2 | Understand TLS termination, routing and forwarding. |
| CDN | Important | D2 | Understand edge caching and content delivery. |
| Capacity estimation | Core | D3 | Estimate requests/second, storage, bandwidth and rough resource needs. |
| Replication | Important | D2 | Understand replicas, lag and failover basics. |
| Sharding and partitioning | Important | D2 | Understand shard keys, routing, hotspots and rebalancing at a conceptual level. |
| Distributed ID generation | Important | D2 | Understand UUIDs and time-based ID approaches, their trade-offs and ordering properties. |
| Consistent hashing | Optional | D1 | Explain why it can reduce remapping when nodes change. |
| CAP theorem | Important | D2 | Understand the consistency/availability trade-off during a network partition; avoid simplistic interpretations. |
| PACELC | Optional | D1 | Know the broad extension beyond partition scenarios. |
| Strong vs eventual consistency | Core | D3 | Choose consistency based on business requirements and explain stale-read consequences. |
| Distributed transactions | Optional | D1 | Understand why cross-service transactions are difficult and know the broad alternatives. |
| Distributed locks and leases | Optional | D1 | Understand common use cases and failure risks; avoid deep implementation study. |
| Leader election and consensus | Optional | D1 | Know what problem they solve; no algorithm-level study required. |
| Microservice data ownership | Important | D2 | Understand why services should own their data and why cross-service joins are difficult. |

**Practice:** Scale the URL shortener from one application instance to multiple instances. Add a load balancer, Redis and a read replica conceptually. Identify bottlenecks and failure points.

---

# Module 9: Reliability and Observability

**Goal:** Know how to detect failures, understand their impact and keep a service useful during dependency problems.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Single points of failure | Core | D3 | Identify components whose failure stops the system. |
| Health checks | Core | D2 | Distinguish liveness and readiness checks. |
| Failover | Important | D2 | Understand switching to a healthy instance or replica and its limitations. |
| Timeouts, retries and circuit breakers | Core | D3 | Apply the practices from Module 5 across service dependencies. |
| Graceful degradation | Important | D2 | Keep essential functionality available when optional dependencies fail. |
| Redundancy | Important | D2 | Understand redundancy at application, database and infrastructure levels. |
| Logs | Core | D3 | Use structured logs, severity levels and correlation IDs; avoid logging secrets. |
| Metrics | Core | D3 | Understand request rate, error rate, latency and saturation. |
| Distributed tracing | Important | D2 | Follow requests across service boundaries and interpret spans. |
| RED and USE metrics | Important | D1 | Know the basic frameworks for selecting useful metrics. |
| SLI, SLO and SLA | Important | D2 | Distinguish measurements, internal targets and external commitments. |
| Error budgets | Optional | D1 | Understand how reliability targets influence release decisions. |
| Alerting | Important | D2 | Alert on actionable symptoms, not every noisy metric. |
| Incident response and postmortems | Optional | D1 | Understand triage, communication, root-cause analysis and follow-up actions. |

**Practice:** Define basic dashboards and alerts for an API. Simulate high latency, elevated error rates and database unavailability. Explain what you would inspect first.

---

# Module 10: Real-Time Systems

**Goal:** Understand when real-time communication is needed and how to support many concurrent connections.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Polling and long polling | Important | D2 | Understand their request and resource trade-offs. |
| Server-Sent Events (SSE) | Important | D2 | Understand one-way server-to-client streaming and reconnection. |
| WebSockets | Important | D3 | Understand persistent, bidirectional communication, lifecycle and reconnection. |
| WebSocket vs SSE vs polling | Core | D2 | Choose based on communication direction, latency and infrastructure needs. |
| Connection lifecycle and heartbeats | Important | D2 | Handle disconnects, idle connections and liveness. |
| Authentication for real-time connections | Important | D2 | Authenticate the connection and enforce authorisation for messages. |
| Scaling WebSocket servers | Important | D2 | Understand why connections are tied to instances and how shared pub/sub helps. |
| Redis Pub/Sub | Important | D2 | Understand cross-instance message distribution and its delivery limitations. |
| Presence and online status | Optional | D1 | Understand heartbeats, expiry and approximate presence. |
| Message ordering and delivery | Important | D2 | Understand ordering scope, acknowledgements, duplicates and reconnect recovery. |

**Practice:** Design a chat service with WebSockets, message persistence and multiple application instances. Explain how a message reaches a user connected to another instance.

---

# Module 11: Low-Level Design (LLD) and Machine Coding

**Goal:** Convert requirements into clear object models and maintainable, testable code.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| OOP fundamentals | Core | D3 | Use encapsulation, abstraction, inheritance and polymorphism appropriately. |
| Composition vs inheritance | Core | D2 | Prefer composition when it keeps behaviour flexible and dependencies clear. |
| SOLID principles | Core | D3 | Apply the principles pragmatically; avoid adding abstractions without a need. |
| Interfaces and abstractions | Core | D3 | Define useful contracts and separate implementation from behaviour. |
| Class and object modelling | Core | D3 | Identify entities, value objects, services and relationships from requirements. |
| UML class diagrams | Important | D2 | Communicate classes, interfaces and relationships. |
| Sequence diagrams | Important | D2 | Show how objects collaborate for a use case. |
| Factory pattern | Important | D2 | Use when object creation needs to vary or be centralised. |
| Strategy pattern | Important | D2 | Encapsulate interchangeable behaviour. |
| Observer pattern | Important | D2 | Model event or subscription-based notification. |
| Builder pattern | Optional | D1 | Understand when complex object construction benefits from it. |
| Decorator and Adapter patterns | Important | D1 | Recognise common uses and avoid forcing patterns into simple code. |
| Repository pattern | Important | D2 | Understand its role and avoid unnecessary wrappers around an ORM. |
| Unit testing and mocking | Core | D3 | Test business rules and isolate dependencies appropriately. |
| Extensibility and maintainability | Core | D3 | Add a new requirement without rewriting unrelated components. |
| Machine coding | Core | D3 | Implement a working, readable solution within a time limit. |

**Practice designs**
1. Parking Lot
2. Splitwise
3. BookMyShow / ticket booking
4. Elevator System
5. Notification Service
6. Rate Limiter

For each problem:
- Clarify requirements and constraints.
- Identify entities and responsibilities.
- Define interfaces and important methods.
- Draw a class diagram if useful.
- Implement the main flows.
- Handle validation, errors and edge cases.
- Add tests for important behaviour.
- Explain how the design can be extended.

---

# Module 12: High-Level System Design Interview Practice

**Goal:** Solve unfamiliar design problems in a structured way and explain the reasoning behind each decision.

## 12.1 Interview approach

| Step | What to do | Target depth |
|---|---|---:|
| 1. Clarify requirements | Identify users, main use cases, scope and exclusions. | D3 |
| 2. Define non-functional requirements | Discuss latency, availability, consistency, durability, security and cost where relevant. | D3 |
| 3. Estimate scale | Estimate traffic, storage and bandwidth using reasonable assumptions. | D2 |
| 4. Define APIs | Specify the important operations and contracts. | D3 |
| 5. Design the data model | Choose entities, relationships, indexes and storage. | D3 |
| 6. Draw the high-level design | Show clients, services, databases, caches, queues and external dependencies. | D3 |
| 7. Deep dive into critical flows | Explain one or two important components or request flows. | D3 |
| 8. Discuss bottlenecks and failures | Identify likely limits, failure modes and recovery behaviour. | D3 |
| 9. Explain trade-offs | Give a reason for each major choice and mention its cost or drawback. | D3 |

Do not add a queue, cache, microservice or shard just because it is a familiar component. Introduce infrastructure only when a requirement or bottleneck justifies it.

## 12.2 Design problems

| Order | Design | Main concepts to practise |
|---|---|---|
| 1 | URL Shortener | REST APIs, key generation, database indexes, cache, redirects |
| 2 | Rate Limiter | Algorithms, Redis, atomicity, distributed enforcement |
| 3 | Notification System | Queues, workers, retries, DLQ, user preferences |
| 4 | E-commerce Order and Inventory | Transactions, concurrency, idempotency, consistency |
| 5 | Ticket Booking | Inventory locking, race conditions, expiration and payment flow |
| 6 | Chat and Messaging | WebSockets, persistence, ordering, delivery and presence |
| 7 | Social Feed | Fanout, push vs pull, caching and ranking basics |
| 8 | Payment System | Idempotency, state transitions, reconciliation and failure handling |
| 9 | File Upload and Storage | Object storage, presigned URLs, metadata, CDN and access control |
| 10 | Job Scheduler | Scheduling, workers, retries, duplicate execution and distributed coordination |
| 11 | Autocomplete | Prefix search, indexing and caching |
| 12 | File Sync | Change tracking, metadata, object storage and conflict basics |

### How to practise each design

Attempt each problem for **45 minutes before looking at a reference solution**.

For every design, answer:
- What are the core user journeys?
- What are the important APIs?
- What data must be stored?
- Which operations need strong consistency?
- Which operations can be asynchronous?
- What happens if a dependency is slow or unavailable?
- What happens if a request or message is processed twice?
- What is likely to become the first bottleneck?
- What would you change at 10x traffic?

---

# Module 13: Deployment and Production Engineering

**Goal:** Understand how a backend service is built, deployed, monitored and tested outside a local development environment.

| Topic | Priority | Depth | Expected learning |
|---|---|---:|---|
| Linux and shell basics | Core | D2 | Navigate processes, files, permissions, environment variables and logs. |
| Docker fundamentals | Core | D2 | Write a Dockerfile, build an image and run a container. |
| Container networking | Important | D1 | Understand ports, networks and service-to-service connectivity. |
| Reverse proxy with Nginx | Important | D2 | Configure basic proxying, routing and load balancing. |
| CI/CD fundamentals | Core | D2 | Understand build, test, artifact and deployment stages. |
| Deployment strategies | Important | D2 | Understand rolling, blue-green and canary deployments conceptually. |
| Environment and secret management | Core | D2 | Keep secrets out of images, source code and logs. |
| Database migrations during deployment | Important | D2 | Deploy compatible schema changes safely. |
| Load testing | Core | D2 | Use a tool such as k6 or Locust to measure throughput, latency and errors. |
| Performance testing | Important | D2 | Find bottlenecks and compare results before and after a change. |
| Resource limits | Important | D1 | Understand CPU, memory and connection limits. |
| Kubernetes | Optional | D1 | Understand pods, deployments and services conceptually; no cluster administration required for this roadmap. |
| Cloud fundamentals | Important | D1 | Understand compute, managed databases, object storage, networking and IAM at a high level. |

**Build task:** Implement and deploy the URL shortener described below. Use the deployment environment available to you; a local multi-container setup is sufficient for the first version.

---

# 3. Practical projects

Complete at least two projects. One should be a relatively small service that you can finish and operate; the other should demonstrate asynchronous processing or real-time behaviour.

## Project A: Production-style URL Shortener

**Core implementation**
- REST APIs to create and resolve short URLs.
- PostgreSQL for persistent storage.
- Redis for caching popular URL mappings.
- Input validation and consistent error responses.
- Unique short-code generation.
- Expiry support.
- Basic rate limiting.
- Unit and integration tests.

**Production improvements**
- Background worker for click analytics.
- Idempotency where appropriate.
- Timeouts and bounded retries for external dependencies.
- Structured logs and request IDs.
- Docker Compose for the application, database and Redis.
- Nginx as a reverse proxy.
- Load testing and a short report of bottlenecks.

**What you should be able to explain**
- Why you chose the schema and indexes.
- How cache invalidation works.
- What happens when Redis is unavailable.
- How you prevent duplicate short codes.
- What happens when analytics processing falls behind.
- What you would change if traffic increased significantly.

## Project B: Order Processing System

**Core implementation**
- APIs to create and retrieve orders.
- PostgreSQL transaction for order and order-item creation.
- Inventory validation and concurrency control.
- Background worker for order confirmation.
- Queue-based processing.
- Idempotent consumer.
- Retry policy and dead-letter handling.

**What you should be able to explain**
- How two customers competing for the last item are handled.
- What happens if the worker crashes.
- How duplicate messages are handled.
- How order state changes are kept consistent.
- What happens if a downstream service is unavailable.

## Optional Project C: Real-Time Chat

Build this only after completing the fundamentals:
- WebSocket connections.
- Message persistence.
- Reconnection handling.
- Authentication and authorisation.
- Multiple application instances.
- Redis Pub/Sub for cross-instance message delivery.
- Basic online presence.

---

# 4. Topics to keep at awareness level

These are useful to recognise, but they should not consume significant preparation time at this stage.

| Topic | Target depth | Why |
|---|---:|---|
| Consensus algorithms (Raft, Paxos) | D1 | Advanced distributed coordination; know the problem they solve. |
| Gossip protocols | D1 | Useful in some distributed systems, not a core junior interview topic. |
| Distributed hash tables | D1 | Specialist distributed-systems topic. |
| Redlock internals | D1 | Understand distributed-lock risks; do not focus on algorithm debates. |
| Database storage engine internals | D1 | Know pages, indexes and write-ahead logs at a broad level; no engine implementation. |
| Advanced query optimiser internals | D1 | Learn to read query plans rather than study optimiser implementation. |
| Multi-region architecture | D1 | Understand latency, replication and failover challenges. |
| Disaster recovery planning | D1 | Know backups, restore testing and recovery objectives. |
| Multi-tenant architecture | D1 | Understand shared vs isolated tenant data; go deeper if the target product uses it. |
| Video processing and search engine internals | D1 | Specialist areas; study only for relevant roles. |
| Kubernetes administration | D1 | Basic vocabulary is enough unless the job specifically requires it. |

---

# 5. What not to skip

These are common backend engineering practices, not optional system-design extras. Make sure you can use them in code.

| Practice | Minimum expected ability |
|---|---|
| REST API design | Design resource-based endpoints with correct methods, status codes, pagination and error contracts. |
| Validation | Validate request shape and business rules on the server. |
| Authentication and authorisation | Protect endpoints and check permissions for each operation. |
| Database transactions | Group related writes and understand rollback behaviour. |
| Indexing | Add indexes based on query patterns and inspect query plans. |
| Connection pooling | Configure and recognise pool exhaustion. |
| Timeouts | Set timeouts for database and network calls. |
| Retries and backoff | Retry transient failures with bounded exponential backoff and jitter. |
| Idempotency | Make retried operations safe where required. |
| Error handling | Return useful, consistent errors without exposing internal details. |
| Logging | Use structured logs with request/correlation IDs. |
| Testing | Write unit, integration and API tests for important flows. |
| API compatibility | Avoid breaking existing clients when changing contracts. |
| Database migrations | Make schema changes safely during deployment. |
| Rate limiting | Protect endpoints and dependencies from excessive traffic. |
| Graceful shutdown | Stop safely and close resources. |
| Monitoring | Track latency, traffic, errors and resource saturation. |

---

# 6. Suggested preparation sequence

Use this as a sequence, not a rigid calendar. Adjust the pace based on your available study time and current strengths.

| Phase | Focus | Exit criteria |
|---|---|---|
| Phase 1 | Modules 1–3: request lifecycle, HTTP/REST and databases | Build a small REST API with a sound schema, validation, pagination, tests and indexes. |
| Phase 2 | Modules 4–7: architecture, production practices, concurrency, queues and caching | Build a service with safe database updates, timeouts, retries, background jobs and caching. |
| Phase 3 | Modules 8–10: scaling, reliability and real-time systems | Explain multi-instance architecture, common failure modes and real-time communication choices. |
| Phase 4 | Module 11: LLD and machine coding | Solve common LLD problems in code and explain design decisions. |
| Phase 5 | Modules 12–13: HLD interviews and production implementation | Complete timed designs and deploy/load-test at least one backend project. |

## Suggested weekly routine

A balanced week could look like this:

| Activity | Suggested time |
|---|---:|
| Learn and revise concepts | 3–4 hours |
| Implement backend practices | 2–3 hours |
| HLD or LLD problem practice | 2–3 hours |
| Review notes and explain concepts aloud | 1 hour |

Keep DSA preparation separate. This roadmap covers backend engineering and system design, not the full interview syllabus.

---

# 7. Final readiness checklist

You are making good progress when you can do the following without relying heavily on notes.

## Backend engineering
- [ ] Design and implement a clean REST API.
- [ ] Validate inputs and return consistent errors.
- [ ] Implement authentication and authorisation.
- [ ] Model relational data and write useful SQL queries.
- [ ] Choose indexes based on query patterns.
- [ ] Use transactions and handle concurrent updates.
- [ ] Configure timeouts, retries, backoff and idempotency.
- [ ] Implement a background worker with safe message processing.
- [ ] Use caching and explain invalidation and failure behaviour.
- [ ] Write unit and integration tests.
- [ ] Log and monitor a service meaningfully.

## System design
- [ ] Clarify functional and non-functional requirements.
- [ ] Estimate basic traffic and storage.
- [ ] Design APIs and data models.
- [ ] Draw a clear high-level architecture.
- [ ] Explain why each major component is needed.
- [ ] Identify bottlenecks and single points of failure.
- [ ] Explain consistency and concurrency choices.
- [ ] Discuss retries, duplicate requests and dependency failures.
- [ ] Explain how the design changes as traffic grows.

## LLD
- [ ] Translate requirements into classes and interfaces.
- [ ] Apply SOLID principles pragmatically.
- [ ] Use common design patterns when they solve a real problem.
- [ ] Implement a working solution within a time limit.
- [ ] Write tests and explain how the design can be extended.

## Interview readiness
- [ ] Complete a familiar HLD problem in 45 minutes.
- [ ] Make reasonable assumptions for an unfamiliar problem.
- [ ] Explain trade-offs instead of listing technologies.
- [ ] Discuss failure cases without being prompted.
- [ ] Explain the architecture and important decisions in your own projects.

---

## 8. Guidance for this experience level

Prioritise being able to **apply and explain** backend concepts over memorising advanced distributed-systems terminology.

For most core topics, aim for:
1. A clear conceptual understanding.
2. One practical implementation.
3. Knowledge of common failure cases.
4. The ability to explain trade-offs in an interview.

Do not spend weeks on consensus algorithms, database engine internals or complex multi-region architecture while REST API design, SQL, concurrency, retries, testing or project explanations remain weak.

A good junior-to-mid-level backend engineer should be able to build a well-structured service, protect its data, handle ordinary failures, measure its behaviour and explain how it could scale. That is the standard this roadmap is designed to help you reach.

---

## Reference to the original Fanout.sh roadmap

The original roadmap used Fanout.sh module and lesson references. Retain those references as pointers when using the original course:

| Original area | Related modules in this roadmap |
|---|---|
| Foundations and requirements | Modules 1 and 12 |
| APIs and databases | Modules 2 and 3 |
| Traffic and scaling | Modules 7 and 8 |
| Asynchronous and real-time systems | Modules 6 and 10 |
| Reliability and consistency | Modules 5, 8 and 9 |
| Interview designs | Module 12 |

The original lesson numbers are not repeated against every topic here because this expanded roadmap includes additional backend engineering and LLD topics that may not map to a separate Fanout.sh lesson. Use the original file as the lesson index where a matching lesson exists.
