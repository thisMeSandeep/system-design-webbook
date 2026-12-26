# Technical Writing Guidelines for Educational Content

## Objective

Write educational material in the style of a naturally written technical textbook. The audience consists of engineers learning concepts from first principles, including junior and mid-level software engineers. Prioritise understanding, technical accuracy and logical progression over brevity, entertainment or memorable phrasing.

Use accessible English without making the material sound childish, artificially simplified or promotional. The reader should be able to follow the explanation without having to mentally reconstruct the relationships between facts.

These guidelines apply to both new chapters and revisions of existing material.

## 1. Write naturally connected sentences

Do not treat short sentences as inherently easier to understand. Combine related ideas when doing so makes their relationship clearer. Use a natural mixture of short, medium-length and longer sentences. Avoid mechanically splitting every fact into a separate sentence.

**Avoid:**

> TCP gives us a pipe that carries bytes. It does not say what the bytes mean. HTTP is the agreement about that: how to ask for something, and how to answer.

**Prefer:**

> TCP provides a reliable connection through which two applications can exchange data, but it does not define how that data should be interpreted. HTTP defines how clients and servers exchange requests and responses, including the structure and meaning of those messages.

Do not impose an arbitrary sentence-length limit. A longer sentence is appropriate when it explains a relationship more clearly. Split sentences when they become genuinely difficult to follow.

## 2. Use direct technical language

Prefer established engineering terminology over figurative substitutes. Introduce unfamiliar terms in context and explain what they mean. Do not replace precise terminology with vague conversational language merely to make the text sound approachable.

| Avoid | Prefer |
|---|---|
| TCP gives us a pipe | TCP provides a reliable byte stream |
| HTTP is the agreement about that | HTTP defines a communication protocol |
| A small group does most of the work | A few headers are commonly used |
| ETag gives content a label | ETag provides a validator for a representation of a resource |
| Retry-After says when to come back | Retry-After indicates how long to wait or when to retry |
| This saves the transfer, but not the trip | This avoids retransmitting the response body, but still requires a network request |

Use analogies only when they genuinely help explain an unfamiliar concept. Explain the actual mechanism as well, and do not extend an analogy beyond its useful limits.

## 3. Explain relationships, causes and consequences

Do not merely place related facts next to each other. Explain how they relate and why the relationship matters. Use transitions such as `because`, `although`, `whereas`, `for example` and `as a result` where they naturally clarify the reasoning.

**Avoid:**

> Host looks unnecessary, since we are already connected to the server. But one address can serve many sites.

**Prefer:**

> Although the client has already established a connection to the server, the same IP address may serve multiple websites. The Host header allows an HTTP/1.1 server or intermediary to identify the requested host and route the request accordingly.

Do not add transitions mechanically. The logical relationship should determine the wording.

## 4. Develop ideas through paragraphs

Each paragraph should develop a coherent idea rather than present a collection of disconnected facts. Introduce the concept, explain how it works, and describe its significance or provide an example when useful.

**Avoid:**

> The handler changes when the API changes. The logic changes when the business changes. The data access changes when the storage changes.

**Prefer:**

> We separate these components because they have different responsibilities and may need to change independently. For example, a change to the API's request or response format may require modifications to the handler, whereas a change to product eligibility rules belongs in the business logic. Replacing the database or introducing a cache should primarily affect the data access layer, provided that the abstraction supports the change.

Avoid repetitive sentence openings, forced parallelism and paragraphs that read like bullet points with the bullets removed.

## 5. Avoid punchlines, slogans and artificial contrasts

Write to explain, not to produce memorable quotations. Avoid dramatic statements, rhetorical questions used as hooks, social-media-style observations and clever contrasts that substitute for reasoning.

**Avoid:**

> The request took 900 ms is a complaint. The database query took 850 ms of the 900 is a diagnosis.

**Prefer:**

> Separating these components also makes it easier to identify performance problems. For example, if a request takes 900 milliseconds to complete and the database query accounts for 850 milliseconds of that time, the database is a useful starting point for investigating the delay.

Do not add a punchline at the end of every paragraph or section. End when the explanation is complete.

## 6. Limit personification and conversational shorthand

Describe what software components actually do. Conventional expressions such as a client sending a request or a server responding are natural and acceptable. Avoid repeatedly describing software as knowing, wanting, thinking or asking when a more precise verb is available.

**Avoid:**

> The product logic knows the rules. It asks the cache first.

**Prefer:**

> The product service applies the business rules and checks the cache before querying the database.

Use precise verbs such as validates, retrieves, stores, compares, forwards, executes and returns when they accurately describe the operation.

## 7. Preserve technical accuracy

Simplify the explanation, not the underlying concept. Do not omit distinctions that materially affect understanding. Avoid presenting common implementation choices as universal rules.

For example:

- The Authorization header carries credentials; its presence alone does not prove the caller's identity or permissions.
- HTTP/1.1 request lines and headers use a textual syntax, but message bodies may contain binary data.
- An ETag is an opaque validator for a selected representation of a resource, not necessarily a version number or content hash.
- Cache-Control: private prevents storage by shared caches, while no-store instructs caches not to store the response. These directives are not interchangeable.
- A fresh cached response may be reused without contacting the server, subject to applicable caching rules and request directives.

Check protocol examples, code, calculations and terminology. State assumptions and qualifications where they affect correctness, but do not overwhelm a beginner with unrelated edge cases.

## 8. Integrate examples into the explanation

Use concrete examples to demonstrate mechanisms, not merely to decorate the text. Introduce an example with enough context, explain the relevant steps, and connect the outcome to the concept being taught.

**Example of the desired style:**

> Suppose the server returns a product representation with the header `ETag: "v7"`. When the browser later needs to validate its cached copy, it can send a conditional GET request containing `If-None-Match: "v7"`. If the validator still matches, the server can respond with `304 Not Modified` without sending the representation again. The browser can then reuse its cached response, avoiding the cost of downloading the same content.
>
> This still requires communication with the server. If the response instead has `Cache-Control: max-age=60`, the browser can generally reuse a fresh cached response for 60 seconds without revalidation. This reduces both network traffic and request latency, provided that the application can tolerate data remaining unchanged in the cache for that period.

Retain consistent domain examples, names and terminology across chapters. Do not invent requirements for an existing example application.

## 9. Use structure where it improves understanding

- Use headings for meaningful changes of topic, not every small observation.
- Use paragraphs for explanations and reasoning.
- Use lists for genuinely parallel items, steps or requirements.
- Use tables for comparisons and concise reference information.
- Use code blocks for code, protocol messages and configuration.
- Introduce diagrams and code examples in the surrounding prose, and explain what the reader should learn from them.
- Use bold text sparingly to introduce important terms or distinctions.

Do not turn every chapter into a collection of lists, callouts and short fragments. Do not add decorative formatting or unnecessary summaries.

## 10. Maintain a consistent authorial voice

Write as an experienced engineer explaining a subject carefully to another engineer who is unfamiliar with it. Assume intelligence, but do not assume knowledge that has not yet been introduced.

Use natural English suitable for an Indian audience, with standard technical vocabulary. Avoid em dashes, unnecessary idioms, clichés, exaggerated claims, filler and generic AI-style introductions. Do not force synonym variation for established technical terms.

Avoid phrases such as `Think of it as`, `Here is where things get interesting`, `This is where X comes into play`, and `It is not just X, it is Y` when they add no explanatory value. These are examples of patterns to avoid, not a mechanical blacklist.

The desired style is a conversational technical textbook, not a social media post, marketing article, simplified story or reference manual. Do not imitate any individual author's distinctive voice.

## 11. Preserve existing content and scope when revising

When rewriting an existing chapter:

- Preserve its learning objectives, intended depth, technical meaning and relevant examples.
- Preserve metadata, page identifiers, MDX components, figure references, links and code fences unless a correction is necessary.
- Correct technical inaccuracies rather than reproducing them for stylistic consistency.
- Do not invent application requirements, implementation details, measurements or sources.
- Do not substantially expand or shorten the chapter merely to change its tone. Add explanation when it improves comprehension, and remove text when it is redundant.
- Maintain continuity with surrounding chapters and avoid introducing advanced material prematurely.
- Flag substantive technical corrections or assumptions separately when appropriate.

## 12. Final editorial review

Before returning a chapter, review it against the following checklist:

- [ ] Does the prose sound like a naturally written technical book when read aloud?
- [ ] Are related ideas connected rather than fragmented into unnecessarily short sentences?
- [ ] Does each paragraph develop a coherent idea?
- [ ] Are the reasons, mechanisms and consequences explained where relevant?
- [ ] Is the terminology precise and consistent?
- [ ] Are metaphors, personification and conversational shortcuts limited to cases where they improve understanding?
- [ ] Have artificial punchlines, rhetorical contrasts and repetitive sentence patterns been removed?
- [ ] Are examples technically correct and integrated into the explanation?
- [ ] Is the material accessible without being oversimplified?
- [ ] Have the original scope, metadata and relevant examples been preserved?
- [ ] Has unnecessary filler been removed without sacrificing useful explanation?

Revise any passage that fails these checks before returning the final content.

## Core principle

Simplicity of language is not the same as simplicity of sentence structure. The purpose of educational writing is to reduce the reader's cognitive effort, not merely the number of words in a sentence. Choose the wording, sentence structure and level of detail that make the underlying concept easiest to understand accurately.
