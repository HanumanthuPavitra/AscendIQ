import type { RawSeedQuestion } from './seedServiceCompaniesQuestions';

const q = (
  category: RawSeedQuestion['category'],
  difficulty: RawSeedQuestion['difficulty'],
  question: string,
  answer: string,
  explanation: string
): RawSeedQuestion => ({
  category,
  difficulty,
  question,
  answer,
  explanation
});

export const IBM_QUESTIONS: RawSeedQuestion[] = [
  // Basic HR Questions
  q('HR Questions', 'Easy', 'Tell me about yourself.', 'Present a structured 60-second summary covering your academic background, core programming skills, flagship project, and career interest in IBM.', 'Evaluates communication clarity, confidence, and alignment with IBM engineering roles.'),
  q('Company Specific', 'Easy', 'Why do you want to join IBM?', 'Highlight IBM’s leadership in hybrid cloud, enterprise AI (watsonx), open-source/Red Hat innovation, and strong engineering research culture.', 'Tests genuine research into IBM’s product and consulting ecosystem.'),
  q('Company Specific', 'Easy', 'What do you know about IBM?', 'Mention IBM (International Business Machines, founded 1911) is a global leader in hybrid cloud (IBM Cloud & Red Hat), enterprise AI (watsonx), consulting, infrastructure, and quantum research.', 'Checks awareness of IBM’s transformation and core pillars.'),
  q('HR Questions', 'Easy', 'What are your strengths and weaknesses?', 'Share 2 proven strengths backed by project outcomes alongside one real growth area paired with concrete steps you take to improve.', 'Measures honesty and self-awareness.'),
  q('HR Questions', 'Easy', 'Why should we hire you?', 'Connect your solid CS/DSA fundamentals, hands-on full-stack or cloud project work, and quick learning agility to IBM’s delivery teams.', 'Tests ability to pitch your value concisely.'),
  q('HR Questions', 'Easy', 'What motivates you?', 'Explain how solving complex technical problems, learning emerging cloud/AI technologies, and shipping dependable software drives you.', 'Uncovers intrinsic engineering motivation.'),
  q('Behavioral', 'Easy', 'Describe a challenge you faced.', 'Use STAR framing to walk through a concrete academic or technical hurdle, the diagnostic steps you took, and the final measurable outcome.', 'Assesses composure and problem-solving grit.'),
  q('Behavioral', 'Easy', 'How do you handle pressure?', 'Break urgent tasks into prioritized milestones, focus calmly on root causes, avoid rushing quality checks, and communicate progress early.', 'Evaluates stress management during deadlines.'),
  q('HR Questions', 'Easy', 'Where do you see yourself in 5 years?', 'Describe growing into a strong cloud/software engineer or technical lead architecting scalable IBM enterprise solutions and mentoring peers.', 'Checks long-term ambition and stability.'),
  q('Behavioral', 'Easy', 'Are you comfortable working in teams?', 'Confirm enthusiasm for agile teamwork—highlighting Git collaboration, peer code reviews, and shared ownership in past projects.', 'Verifies collaborative engineering mindset.'),

  // Programming Questions
  q('Programming', 'Easy', 'Difference between C, C++, Java, and Python?', 'C is procedural with manual memory; C++ adds OOP and STL with manual control; Java runs OOP bytecode on the JVM with GC; Python is dynamically typed and concise for rapid/AI development.', 'Tests cross-language literacy across paradigms and memory models.'),
  q('Programming', 'Easy', 'What is OOP?', 'Object-Oriented Programming models software as objects encapsulating data and behavior via Encapsulation, Abstraction, Inheritance, and Polymorphism.', 'Core software design foundation.'),
  q('Programming', 'Easy', 'Explain inheritance and polymorphism.', 'Inheritance lets subclasses reuse parent attributes/methods; polymorphism allows one interface or method name to adapt via compile-time overloading or runtime overriding.', 'Evaluates key OOP mechanisms.'),
  q('Programming', 'Easy', 'What is encapsulation?', 'Bundling fields and methods inside a class while restricting direct external mutation via access modifiers (`private`, getters/setters).', 'Checks data-protection design.'),
  q('Programming', 'Medium', 'Difference between abstract class and interface?', 'Abstract classes can hold state, constructors, and concrete/abstract methods for single inheritance; interfaces define behavioral contracts supporting multiple implementation.', 'Classic OOP architecture distinction.'),
  q('Programming', 'Easy', 'What is exception handling?', 'Structured runtime error handling (`try`, `catch`, `finally`, `throw`) that catches faults gracefully and frees resources cleanly.', 'Ensures fault-tolerant coding habits.'),
  q('Programming', 'Medium', 'Explain multithreading.', 'Running multiple lightweight concurrent threads within a single process sharing heap memory to speed up parallel compute or non-blocking I/O.', 'Checks concurrency basics.'),
  q('Programming', 'Medium', 'Difference between stack and heap memory?', 'Stack holds local variables and call frames automatically in LIFO order; heap stores dynamically allocated objects managed manually or via garbage collection.', 'Key runtime memory management check.'),
  q('Programming', 'Medium', 'What is garbage collection?', 'Automated runtime memory reclamation (e.g., JVM/Python) that detects unreachable heap objects and frees their space without manual `free()`.', 'Tests memory lifecycle understanding.'),
  q('Programming', 'Easy', 'What are pointers?', 'Variables storing the memory address of another variable or heap allocation, enabling indirect access and dynamic structures in C/C++.', 'Foundational low-level memory check.'),

  // Data Structures & Algorithms
  q('DSA', 'Easy', 'Difference between array and linked list?', 'Arrays store elements contiguously with O(1) random access and fixed size; linked lists connect non-contiguous nodes via pointers with O(1) head/known-node edits.', 'Classic memory and complexity trade-off.'),
  q('DSA', 'Easy', 'Explain stack and queue.', 'Stack follows LIFO (push/pop at top); Queue follows FIFO (enqueue at rear, dequeue at front).', 'Fundamental linear ADTs.'),
  q('DSA', 'Easy', 'What is recursion?', 'Solving a problem by having a function invoke itself on smaller subproblems until reaching a base termination case.', 'Checks call stack and base-case reasoning.'),
  q('DSA', 'Medium', 'What is hashing?', 'Mapping arbitrary keys to array bucket indices using a hash function for O(1) average lookup, insert, and delete.', 'Foundation of HashMaps and Sets.'),
  q('DSA', 'Medium', 'Difference between BFS and DFS?', 'BFS explores level-by-level with a Queue (shortest unweighted path); DFS explores depth-first with Recursion/Stack (cycles, backtracking).', 'Core graph and tree traversal comparison.'),
  q('DSA', 'Medium', 'Explain trees and graphs.', 'Trees are acyclic connected hierarchies with one root; graphs are general networks of vertices and edges that may contain cycles or disconnected components.', 'Checks structural taxonomy.'),
  q('DSA', 'Easy', 'What is binary search?', 'Divide-and-conquer search on sorted arrays halving the search interval each step in O(log N) time.', 'Standard search efficiency check.'),
  q('DSA', 'Easy', 'What is time complexity?', 'Asymptotic growth measure describing how an algorithm’s operation count scales as input size N increases.', 'Essential algorithmic analysis tool.'),
  q('DSA', 'Medium', 'Reverse a linked list.', 'Iterate with `prev`, `curr`, and `next` pointers rewiring `curr.next = prev` in O(N) time and O(1) space.', 'Top linked list pointer test.'),
  q('DSA', 'Medium', 'Detect cycle in linked list.', 'Use Floyd’s Tortoise and Hare slow/fast pointers; collision indicates a cycle in O(N) time and O(1) space.', 'Optimal O(1)-space cycle detection.'),

  // Coding Questions
  q('DSA', 'Easy', 'Reverse a string.', 'Swap left and right pointers moving inward until `left >= right` in O(N) time and O(1) extra space.', 'Classic coding warm-up.'),
  q('DSA', 'Easy', 'Check palindrome.', 'Compare outer characters moving inward (`str[left++] === str[right--]`) in O(N) time and O(1) space.', 'Verify case/number edge handling.'),
  q('DSA', 'Easy', 'Fibonacci series.', 'Compute sequentially with two rolling variables (`a, b = b, a + b`) in O(N) time and O(1) space.', 'Avoid O(2^N) naive recursion.'),
  q('DSA', 'Easy', 'Two sum problem.', 'Scan once with a HashMap storing `value -> index` and check if `target - num` exists in O(N) time and O(N) space.', 'Top hash-lookup optimization.'),
  q('DSA', 'Medium', 'Merge two sorted arrays.', 'Advance two pointers comparing elements from both arrays in O(N + M) time.', 'Core Merge Sort subroutine.'),
  q('DSA', 'Medium', 'Find duplicates in array.', 'Track seen numbers in a HashSet in O(N) time and O(N) space (or sort for O(1) extra space).', 'Tests time-space trade-offs.'),
  q('DSA', 'Medium', 'Check balanced parentheses.', 'Push expected closing brackets onto a Stack and validate exact LIFO pops in O(N) time.', 'Classic stack coding benchmark.'),
  q('DSA', 'Medium', 'Find missing number in array.', 'Subtract array sum from `n * (n + 1) / 2` or XOR indices `0..n` with elements in O(N) time, O(1) space.', 'XOR avoids integer overflow.'),
  q('DSA', 'Hard', 'Longest substring without repeating characters.', 'Maintain a sliding window `[left, right]` with a last-seen character map jumping `left` past duplicates in O(N) time.', 'High-frequency sliding-window problem.'),
  q('DSA', 'Medium', 'Find maximum subarray sum.', 'Apply Kadane’s algorithm tracking `curr = Math.max(num, curr + num)` and `best = Math.max(best, curr)` in O(N) time, O(1) space.', 'Handle all-negative arrays cleanly.'),

  // DBMS Questions
  q('Databases', 'Medium', 'What is normalization?', 'Organizing relational tables across normal forms (1NF, 2NF, 3NF, BCNF) to remove redundancy and modification anomalies.', 'Top SQL schema question.'),
  q('Databases', 'Medium', 'Difference between SQL and NoSQL?', 'SQL databases store fixed-schema relational tables with ACID joins; NoSQL stores flexible documents, key-values, or graphs optimized for horizontal scale.', 'Core storage selection trade-off.'),
  q('Databases', 'Easy', 'Explain joins in SQL.', 'Combining records across tables on matching keys via INNER, LEFT, RIGHT, FULL OUTER, and CROSS joins.', 'Essential relational querying skill.'),
  q('Databases', 'Medium', 'What is indexing?', 'Auxiliary B-Tree/Hash structures accelerating read filtering and sorting while adding slight storage and write overhead.', 'Core query tuning lever.'),
  q('Databases', 'Easy', 'Difference between DELETE, DROP, and TRUNCATE?', 'DELETE removes targeted rows (DML, rollbackable); TRUNCATE clears all rows rapidly keeping schema; DROP deletes both data and table definition.', 'Must-know SQL command trio.'),
  q('Databases', 'Medium', 'What are ACID properties?', 'Atomicity, Consistency, Isolation, Durability—guaranteeing reliable database transactions despite failures or concurrency.', 'Core transactional reliability standard.'),
  q('Databases', 'Medium', 'What is transaction management?', 'Coordinating concurrent transactions via COMMIT, ROLLBACK, locking, and isolation levels to prevent dirty/phantom reads.', 'Tests data integrity mechanisms.'),
  q('Databases', 'Easy', 'Explain primary key and foreign key.', 'Primary key uniquely identifies rows (`UNIQUE`, `NOT NULL`); foreign key links to another table’s primary key for referential integrity.', 'Foundational relational keys.'),
  q('Databases', 'Hard', 'What is database optimization?', 'Analyzing `EXPLAIN` query plans, adding composite/covering indexes, avoiding N+1 queries, optimizing joins, and using connection pooling or partitioning.', 'Checks production DB tuning.'),
  q('Databases', 'Medium', 'What are stored procedures?', 'Precompiled named SQL blocks saved inside the DB server for reusable business logic, security, and reduced round-trips.', 'Enterprise RDBMS familiarity.'),

  // Operating Systems Questions
  q('Operating Systems', 'Easy', 'What is a process?', 'An active executing program instance owning isolated virtual memory, PCB metadata, and OS resources.', 'Baseline OS definition.'),
  q('Operating Systems', 'Easy', 'Difference between process and thread?', 'Processes have separate address spaces; threads execute concurrently within one process sharing code, heap, and files.', 'Top OS concurrency check.'),
  q('Operating Systems', 'Medium', 'What is deadlock?', 'Circular wait stall where processes hold resources indefinitely waiting for resources held by peers under the 4 Coffman conditions.', 'Checks concurrency hazard theory.'),
  q('Operating Systems', 'Medium', 'Explain virtual memory.', 'Abstracting physical RAM + disk swap so processes access larger uniform virtual addresses safely with isolation.', 'Core OS memory management.'),
  q('Operating Systems', 'Medium', 'What is paging?', 'Mapping fixed-size virtual pages onto physical RAM frames via page tables to eliminate external fragmentation.', 'Tests virtual memory translation.'),
  q('Operating Systems', 'Medium', 'What is context switching?', 'Saving CPU registers and state of the running process into its PCB and restoring the next scheduled process’s state.', 'Explains multitasking overhead.'),
  q('Operating Systems', 'Medium', 'Explain CPU scheduling.', 'Allocating CPU time across ready processes using FCFS, SJF, Priority, or Round Robin policies balancing throughput and latency.', 'Tests OS scheduling trade-offs.'),
  q('Operating Systems', 'Medium', 'What are semaphores?', 'Integer synchronization primitives supporting atomic `wait()` and `signal()` operations to guard shared resources.', 'Key OS concurrency mechanism.'),
  q('Operating Systems', 'Medium', 'Difference between multitasking and multithreading?', 'Multitasking switches OS CPU time across separate programs/processes; multithreading runs concurrent threads within one process.', 'Clarifies concurrency granularity.'),
  q('Operating Systems', 'Medium', 'Explain synchronization.', 'Coordinating thread/process access to shared critical sections with mutexes, locks, or semaphores to prevent race conditions.', 'Prevents corrupted shared state.'),

  // Networking Questions
  q('Computer Networks', 'Easy', 'What is TCP/IP?', '4-layer internet protocol suite (Link, Internet/IP, Transport TCP/UDP, Application) powering modern network communication.', 'Foundational networking suite.'),
  q('Computer Networks', 'Easy', 'Difference between TCP and UDP?', 'TCP is connection-oriented, reliable, and ordered via handshakes/ACKs; UDP is connectionless, faster, and suited for streaming/DNS.', 'Top networking comparison.'),
  q('Computer Networks', 'Easy', 'Explain OSI model.', '7-layer reference architecture: Physical, Data Link, Network, Transport, Session, Presentation, and Application.', 'Standard protocol layering check.'),
  q('Computer Networks', 'Easy', 'What is DNS?', 'Domain Name System resolving human-readable domain names into IP addresses.', 'Key web lookup mechanism.'),
  q('Computer Networks', 'Easy', 'Difference between HTTP and HTTPS?', 'HTTP transmits plaintext web payloads; HTTPS encrypts and authenticates traffic via TLS/SSL certificates.', 'Web transport security check.'),
  q('Programming', 'Medium', 'What is REST API?', 'Stateless HTTP architecture exposing resources at clean URIs manipulated with GET, POST, PUT, PATCH, DELETE and JSON payloads.', 'Core web API standard.'),
  q('Computer Networks', 'Medium', 'What is subnetting?', 'Dividing an IP network prefix into smaller logical sub-networks via subnet masks/CIDR for routing efficiency and isolation.', 'Tests IP addressing structure.'),
  q('Computer Networks', 'Easy', 'What is firewall?', 'Network security filter inspecting traffic against rules to permit authorized packets and block threats.', 'Essential perimeter defense.'),
  q('Computer Networks', 'Medium', 'What is socket programming?', 'Building low-level bidirectional network endpoints (`socket`, `bind`, `listen`, `accept`, `connect`) over TCP/UDP streams.', 'Connects OS networking to real code.'),
  q('Computer Networks', 'Medium', 'What happens when you type a URL in browser?', 'DNS lookup resolves IP -> TCP 3-way handshake -> TLS handshake (HTTPS) -> HTTP GET request -> Server/CDN responds -> Browser parses HTML/CSS/JS & renders DOM.', 'Gold-standard end-to-end web networking test.'),

  // Cloud, AI & IBM Related Questions
  q('System Design', 'Medium', 'What is cloud computing?', 'On-demand internet delivery of elastic compute, storage, databases, and AI/platform services billed by usage.', 'Foundational cloud engineering check.'),
  q('System Design', 'Medium', 'Difference between SaaS, PaaS, and IaaS?', 'IaaS supplies virtual infra; PaaS manages app runtimes/deployment; SaaS delivers finished software to end users.', 'Core cloud service models.'),
  q('System Design', 'Medium', 'What is hybrid cloud?', 'Unified architecture integrating private on-premises data centers/clouds with public cloud platforms for workload portability, compliance, and burst scale.', 'Central pillar of IBM & Red Hat strategy.'),
  q('Company Specific', 'Medium', 'What is IBM Cloud?', 'IBM’s enterprise cloud platform integrating IaaS/PaaS, Red Hat OpenShift Kubernetes, AI services, and high-security regulated industry solutions.', 'Tests IBM platform awareness.'),
  q('Company Specific', 'Easy', 'What is artificial intelligence?', 'Building computational systems capable of reasoning, pattern recognition, natural language understanding, perception, and decision support.', 'Foundational AI definition.'),
  q('Company Specific', 'Medium', 'What is machine learning?', 'AI subset where models learn predictive patterns from data (supervised, unsupervised, reinforcement) rather than explicit hard-coded rules.', 'Core modern tech literacy.'),
  q('Company Specific', 'Medium', 'What is Watson AI?', 'IBM Watson (and the watsonx AI/data platform) provides enterprise AI assistants, governance, foundation models, and NLP/analytics workflows for businesses.', 'Signature IBM product awareness.'),
  q('System Design', 'Medium', 'What is virtualization?', 'Running multiple isolated virtual machines over physical hardware via a hypervisor to maximize resource utilization.', 'Foundation of cloud infra.'),
  q('Programming', 'Easy', 'Explain APIs and integrations.', 'APIs define structured interface contracts (REST/GraphQL/webhooks) enabling disparate microservices, databases, and third-party SaaS tools to exchange data cleanly.', 'Core enterprise integration concept.'),
  q('Company Specific', 'Medium', 'What is data analytics?', 'Inspecting, cleaning, transforming, and modeling raw datasets (descriptive, diagnostic, predictive, prescriptive) to drive business decisions.', 'Key IBM consulting & data practice.'),

  // System Design & Backend Questions
  q('System Design', 'Hard', 'What is scalability?', 'System capacity to sustain rising requests or data volume gracefully by adding hardware (vertical) or replica nodes (horizontal).', 'Core architecture principle.'),
  q('System Design', 'Hard', 'Explain load balancing.', 'Routing client requests across healthy backend instances using Round Robin, Least Connections, or health checks to maximize availability.', 'Key scaling and failover building block.'),
  q('System Design', 'Medium', 'What is caching?', 'Storing hot reads in fast RAM/CDN layers (Redis, Memcached) with TTL and LRU eviction to slash latency and DB load.', 'Top latency optimization.'),
  q('System Design', 'Hard', 'Difference between monolithic and microservices architecture?', 'Monoliths package one unified deployment simply; microservices split domains into independent services for team autonomy at higher distributed ops complexity.', 'Tests balanced architecture thinking.'),
  q('System Design', 'Medium', 'Explain RESTful APIs.', 'Stateless HTTP services leveraging uniform resource URIs, proper methods/idempotency, status codes, pagination, and JSON payloads.', 'Core backend design standard.'),
  q('System Design', 'Hard', 'What is distributed computing?', 'Multiple networked machines coordinating via message passing to function as one fault-tolerant, scalable system despite partial failures.', 'Core cloud backend foundation.'),
  q('System Design', 'Hard', 'What is message queue?', 'Async broker (Kafka, RabbitMQ, IBM MQ) decoupling producers and consumers to absorb spikes and guarantee reliable background processing.', 'Important enterprise messaging pattern.'),
  q('System Design', 'Medium', 'Explain Docker basics.', 'Packaging code and runtime libraries via `Dockerfile` into lightweight isolated containers ensuring "runs identically everywhere."', 'Modern DevOps runtime staple.'),
  q('System Design', 'Hard', 'What is Kubernetes?', 'Container orchestrator (and Red Hat OpenShift foundation at IBM) automating pod scheduling, scaling, rolling updates, and self-healing.', 'Cloud-native orchestration standard.'),
  q('System Design', 'Medium', 'What is CI/CD?', 'Automated Continuous Integration tests/builds and Continuous Delivery/Deployment release pipelines reducing manual deploy risk.', 'Modern SDLC automation check.'),

  // Project-Based Questions
  q('Behavioral', 'Easy', 'Explain your project architecture.', 'Trace data end-to-end across UI, API/business tier, database schema, auth, and external integrations clearly.', 'Verifies holistic system ownership.'),
  q('Behavioral', 'Easy', 'What technologies did you use?', 'List the languages, frameworks, databases, and tools used and explain why each suited the requirements.', 'Checks intentional tech choices.'),
  q('Behavioral', 'Easy', 'What was your role?', 'Clearly separate your personal code ownership and design decisions from teammates’ contributions.', 'Ensures individual accountability.'),
  q('Behavioral', 'Medium', 'What challenges did you face?', 'Detail a real technical bug, latency bottleneck, or schema issue and walk through how you fixed it.', 'Proves authentic hands-on depth.'),
  q('Behavioral', 'Medium', 'How did you debug issues?', 'Explain reproducing reliably, reading logs/network traces, isolating root causes with breakpoints, and verifying edge cases.', 'Assesses systematic troubleshooting.'),
  q('Behavioral', 'Easy', 'Did you work in a team?', 'Describe team size, task division, Git PR workflows, and how you stayed aligned across milestones.', 'Checks collaborative software habits.'),
  q('Behavioral', 'Medium', 'What improvements can be made?', 'Propose concrete next engineering upgrades—automated test suites, caching, CI pipelines, or tighter input validation.', 'Demonstrates engineering maturity.'),
  q('Behavioral', 'Easy', 'Why did you choose this project?', 'Explain the real-world problem gap or technical learning objective behind the project.', 'Shows intrinsic curiosity.'),
  q('Behavioral', 'Easy', 'Did you use Git/GitHub?', 'Share using branching, meaningful commits, pull requests, and merge-conflict resolution in team/solo work.', 'Verifies standard developer workflow.'),
  q('Behavioral', 'Easy', 'What did you learn from your project?', 'Reflect on both technical takeaways (clean API/DB design) and soft skills (estimation, debugging patience).', 'Measures reflective growth.'),

  // Behavioral Questions
  q('Behavioral', 'Medium', 'Describe a conflict in a team.', 'Explain listening openly without bias, evaluating options objectively, and aligning teammates around shared goals.', 'Evaluates interpersonal diplomacy.'),
  q('Behavioral', 'Medium', 'Tell us about a time you failed.', 'Own a real mistake candidly without blaming peers and highlight the concrete habit change that prevented recurrence.', 'Tests accountability and growth.'),
  q('Behavioral', 'Easy', 'How do you prioritize tasks?', 'Rank deliverables by urgency and impact, address blockers early, and communicate schedules transparently.', 'Checks work organization.'),
  q('Behavioral', 'Easy', 'Describe a leadership experience.', 'Highlight guiding a project group or club event—delegating fairly, resolving blockers, and keeping quality high.', 'Assesses initiative.'),
  q('Behavioral', 'Medium', 'How do you handle criticism?', 'Welcome constructive review calmly, separate code critique from ego, and apply improvements systematically.', 'Key trait for code reviews.'),
  q('Behavioral', 'Medium', 'Describe a situation where you solved a problem creatively.', 'Share automating a manual bottleneck or finding an inventive low-overhead workaround under constraints.', 'Tests resourcefulness.'),
  q('Behavioral', 'Medium', 'What would you do if you miss a deadline?', 'Communicate proactively as soon as risk appears, share revised realistic ETAs with mitigation steps, and run a retrospective afterward.', 'Checks transparency under slip.'),
  q('Behavioral', 'Easy', 'How do you adapt to new technologies?', 'Read official mental models, build a focused working prototype, test edge cases, and adopt best practices fast.', 'Vital in IBM’s rapidly evolving tech teams.'),
  q('Company Specific', 'Easy', 'Why IBM over other companies?', 'Point to IBM’s unique blend of deep research heritage, hybrid cloud/Red Hat leadership, enterprise AI (watsonx), and inclusive learning culture.', 'Final conviction check.'),
  q('HR Questions', 'Easy', 'What kind of work culture do you prefer?', 'A collaborative, curiosity-driven engineering culture valuing ownership, open technical debate, and continuous learning.', 'Checks cultural fit.'),

  // Advanced Questions
  q('Programming', 'Hard', 'Explain multithreading and synchronization.', 'Demonstrate coordinating concurrent worker threads safely via mutexes, `synchronized` monitors, semaphores, or lock-free atomics to preserve shared invariants.', 'Tests thread-safety mastery.'),
  q('Operating Systems', 'Hard', 'What is race condition?', 'A concurrency bug where final output depends unpredictably on relative thread interleaving during unsynchronized read-modify-write operations.', 'Core concurrency correctness bug.'),
  q('System Design', 'Hard', 'What is JWT authentication?', 'Stateless bearer tokens (`header.payload.signature`) signed cryptographically so microservices verify authenticated claims without central session lookups.', 'Watch short expiry and signature checks.'),
  q('System Design', 'Hard', 'Explain distributed caching.', 'Clustered in-memory caches (Redis Cluster) partitioned across nodes via consistent hashing to serve high-throughput low-latency reads across servers.', 'Key large-scale backend pattern.'),
  q('System Design', 'Hard', 'What is eventual consistency?', 'Distributed replication model guaranteeing replicas converge to the same value once writes stop, trading brief stale reads for high availability and low latency.', 'Core CAP/AP architecture concept.'),
  q('System Design', 'Hard', 'Explain API gateway.', 'Ingress reverse proxy centralizing routing, auth verification, rate limiting, TLS termination, and request logging for microservices.', 'Standard distributed ingress pattern.'),
  q('System Design', 'Medium', 'What is containerization?', 'OS-level isolation running packaged apps and dependencies in lightweight containers sharing the host kernel.', 'Foundation of modern cloud workloads.'),
  q('System Design', 'Hard', 'Explain cloud-native applications.', 'Applications architected specifically for dynamic clouds using microservices, containers, immutable CI/CD, managed services, and resilient observability.', 'Directly aligned with IBM/Red Hat engineering.'),
  q('System Design', 'Hard', 'What is observability in systems?', 'Instrumenting distributed systems with structured Logs, Metrics, and Distributed Traces (OpenTelemetry) to diagnose unknown production failures quickly.', 'Critical modern SRE/backend standard.')
];

export const DELOITTE_QUESTIONS: RawSeedQuestion[] = [
  // Basic HR Questions
  q('HR Questions', 'Easy', 'Tell me about yourself.', 'Deliver a polished 60-second overview highlighting academics, core tech & analytical strengths, key project, and motivation for Deloitte.', 'Assesses poise, clarity, and consulting communication.'),
  q('Company Specific', 'Easy', 'Why do you want to join Deloitte?', 'Cite Deloitte’s global Big 4 advisory prestige, high-impact digital/cloud consulting engagements, structured mentorship, and collaborative culture.', 'Evaluates authentic motivation and research.'),
  q('Company Specific', 'Easy', 'What do you know about Deloitte?', 'Note Deloitte is the world’s largest Big 4 professional services network providing technology consulting, cloud, cybersecurity, risk advisory, audit, and tax transformation.', 'Checks awareness of Deloitte’s consulting scope.'),
  q('HR Questions', 'Easy', 'What are your strengths and weaknesses?', 'Present 2 concrete strengths backed by examples alongside one honest growth area with active improvement habits.', 'Checks self-awareness and candor.'),
  q('HR Questions', 'Easy', 'Why should we hire you?', 'Combine strong technical/analytical clarity, client-ready communication, fast learning agility, and dependable project execution.', 'Tests concise personal value pitch.'),
  q('HR Questions', 'Easy', 'What motivates you?', 'Explain thriving on solving messy real-world problems, continuous learning, and delivering measurable impact for users and clients.', 'Reveals intrinsic work ethic.'),
  q('Behavioral', 'Easy', 'Describe a challenge you faced.', 'Use STAR framing to describe a real technical or team challenge, structured steps taken, and the positive final result.', 'Measures resilience and composure.'),
  q('Behavioral', 'Easy', 'How do you handle pressure?', 'Break tight deadlines into prioritized milestones, focus calmly on key blockers, and communicate progress early.', 'Assesses grace under client timelines.'),
  q('HR Questions', 'Easy', 'Where do you see yourself in 5 years?', 'Describe growing into a skilled technology consultant or solution architect leading enterprise transformations at Deloitte.', 'Checks ambition and career alignment.'),
  q('Behavioral', 'Easy', 'Are you comfortable working in teams?', 'Confirm enthusiasm for cross-functional consulting teams—citing clear communication, Git collaboration, and mutual support.', 'Essential for consulting delivery squads.'),

  // Aptitude & Logical Reasoning Questions
  q('Aptitude', 'Medium', 'Number series problems.', 'Spot arithmetic differences, second-order differences, squares/cubes, alternating sub-series, or prime ratios quickly.', 'Core Deloitte online assessment pattern.'),
  q('Aptitude', 'Medium', 'Time and work problems.', 'Convert work days into LCM efficiency units per day to solve multi-worker and alternating-shift problems cleanly.', 'Frequent quant round topic.'),
  q('Aptitude', 'Medium', 'Profit and loss questions.', 'Apply Cost/Selling/Marked Price ratio shortcuts and successive discount formulas accurately.', 'Standard commercial math question.'),
  q('Aptitude', 'Medium', 'Probability questions.', 'Compute favorable-to-total outcomes across coins, dice, cards, and complementary probability `1 - P(not E)`.', 'Tests analytical risk reasoning.'),
  q('Aptitude', 'Medium', 'Logical puzzles.', 'Tabulate multi-constraint clues (persons, roles, cities, schedules) systematically without guessing.', 'High-weightage Deloitte analytical test.'),
  q('Aptitude', 'Medium', 'Coding aptitude questions.', 'Trace loop invariants, recursion outputs, bitwise operations, pointer behavior, and pseudocode dry runs accurately.', 'Key technical screening format.'),
  q('Aptitude', 'Medium', 'Data interpretation questions.', 'Extract exact ratios, averages, and growth percentages from tables, pie charts, and bar graphs under time pressure.', 'Vital for consulting analytics readiness.'),
  q('Aptitude', 'Medium', 'Speed and distance problems.', 'Apply `D = S × T`, relative speeds, train crossings, and boat/stream equations with clean unit conversions.', 'Standard quantitative topic.'),
  q('Aptitude', 'Medium', 'Percentage and ratio questions.', 'Leverage percentage-to-fraction conversions and common-term ratio balancing for fast solving.', 'Core arithmetic speed skill.'),
  q('Aptitude', 'Medium', 'Analytical reasoning questions.', 'Solve syllogisms, blood relations, seating arrangements, and data sufficiency rigorously.', 'Tests structured logical deduction.'),

  // Programming Questions
  q('Programming', 'Easy', 'Difference between C, C++, Java, and Python?', 'C is procedural with manual pointers; C++ adds OOP/STL; Java runs statically-typed OOP on JVM; Python is dynamically typed and rapid for scripting/data.', 'Tests foundational cross-language understanding.'),
  q('Programming', 'Easy', 'What is OOP?', 'Programming paradigm organizing code into objects combining state and methods via Encapsulation, Abstraction, Inheritance, and Polymorphism.', 'Core technical interview baseline.'),
  q('Programming', 'Easy', 'Explain inheritance and polymorphism.', 'Inheritance reuses parent properties/behaviors in subclasses; polymorphism lets one interface adapt at compile time (overloading) or runtime (overriding).', 'Fundamental OOP pair.'),
  q('Programming', 'Easy', 'What is encapsulation?', 'Hiding internal object state behind access specifiers (`private`) and exposing controlled methods.', 'Checks clean modular boundaries.'),
  q('Programming', 'Medium', 'Difference between abstract class and interface?', 'Abstract classes combine fields/constructors with partial implementation; interfaces define pure multi-implementable contracts.', 'Key OOP design check.'),
  q('Programming', 'Easy', 'What is exception handling?', 'Managing runtime faults cleanly with `try`, `catch`, `finally`, and `throw` so programs recover without crashing.', 'Tests defensive coding habits.'),
  q('Programming', 'Medium', 'Explain multithreading.', 'Running concurrent execution paths inside one process sharing heap memory to improve responsiveness and CPU throughput.', 'Checks concurrency awareness.'),
  q('Programming', 'Medium', 'Difference between stack and heap memory?', 'Stack holds local call frames automatically in LIFO order; heap holds dynamically allocated objects managed manually or by GC.', 'Runtime memory model check.'),
  q('Programming', 'Medium', 'What is garbage collection?', 'Automated runtime reclamation of unreachable heap objects preventing memory leaks.', 'Checks managed language internals.'),
  q('Programming', 'Easy', 'What are pointers?', 'Variables storing memory addresses of other variables or dynamic allocations in C/C++.', 'Baseline memory addressing check.'),

  // Data Structures & Algorithms
  q('DSA', 'Easy', 'Difference between array and linked list?', 'Arrays store contiguous fixed-size elements with O(1) indexing; linked lists chain nodes via pointers with O(1) ends editing.', 'Core structure trade-off.'),
  q('DSA', 'Easy', 'Explain stack and queue.', 'Stack is LIFO (push/pop at top); Queue is FIFO (enqueue at rear, dequeue at front).', 'Fundamental linear ADTs.'),
  q('DSA', 'Easy', 'What is recursion?', 'A function calling itself on smaller subproblems until hitting a base termination case.', 'Tests base cases and call stack awareness.'),
  q('DSA', 'Medium', 'What is hashing?', 'Mapping keys via hash functions to array buckets for O(1) average lookup, insert, and delete.', 'Core constant-time lookup structure.'),
  q('DSA', 'Medium', 'Difference between BFS and DFS?', 'BFS uses Queue level-by-level (shortest unweighted path); DFS uses Recursion/Stack depth-first (cycles, backtracking).', 'Core graph traversal comparison.'),
  q('DSA', 'Medium', 'Explain trees and graphs.', 'Trees are acyclic rooted hierarchies; graphs are general vertex-edge networks allowing cycles and arbitrary connectivity.', 'Foundational non-linear taxonomy.'),
  q('DSA', 'Easy', 'What is binary search?', 'Halving a sorted array repeatedly around the midpoint in O(log N) time.', 'Standard search efficiency check.'),
  q('DSA', 'Easy', 'What is time complexity?', 'Asymptotic growth measure describing how runtime operations scale with input size N.', 'Required algorithmic vocabulary.'),
  q('DSA', 'Medium', 'Reverse a linked list.', 'Rewire `curr.next = prev` iteratively using `prev`, `curr`, `next` pointers in O(N) time and O(1) space.', 'Top linked list test.'),
  q('DSA', 'Medium', 'Detect cycle in linked list.', 'Use Floyd’s slow/fast pointers; meeting proves a cycle in O(N) time and O(1) space.', 'Optimal O(1)-space cycle detection.'),

  // Coding Questions
  q('DSA', 'Easy', 'Reverse a string.', 'Swap two pointers moving inward (`left < right`) in O(N) time and O(1) space.', 'Classic coding warm-up.'),
  q('DSA', 'Easy', 'Check palindrome.', 'Compare outer characters moving inward in O(N) time and O(1) space.', 'Check edge cases cleanly.'),
  q('DSA', 'Easy', 'Fibonacci series.', 'Generate iteratively with rolling variables `(a, b)` in O(N) time and O(1) space.', 'Iterative optimization over recursion.'),
  q('DSA', 'Easy', 'Two sum problem.', 'Store seen `value -> index` pairs in a HashMap and check `target - num` in O(N) time.', 'Top hash-map pattern.'),
  q('DSA', 'Medium', 'Merge two sorted arrays.', 'Walk two pointers comparing current heads in O(N + M) time.', 'Foundational merge routine.'),
  q('DSA', 'Medium', 'Find duplicates in array.', 'Detect repeated items using a HashSet in O(N) time and O(N) space.', 'Optimal frequency lookup.'),
  q('DSA', 'Medium', 'Check balanced parentheses.', 'Push matching closers onto a stack and verify exact LIFO matching in O(N) time.', 'Classic stack coding benchmark.'),
  q('DSA', 'Medium', 'Find missing number in array.', 'Subtract sum from `n * (n + 1) / 2` or XOR indices and elements in O(N) time, O(1) space.', 'XOR avoids integer overflow.'),
  q('DSA', 'Hard', 'Longest substring without repeating characters.', 'Maintain a sliding window with a last-seen character map jumping `left` past repeats in O(N) time.', 'Classic sliding-window problem.'),
  q('DSA', 'Medium', 'Find maximum subarray sum.', 'Use Kadane’s algorithm updating running and global max sums in O(N) time and O(1) space.', 'Handle negative arrays cleanly.'),

  // DBMS Questions
  q('Databases', 'Medium', 'What is normalization?', 'Structuring relational tables (1NF–3NF/BCNF) to remove redundancy and update/delete anomalies.', 'Core DBMS question.'),
  q('Databases', 'Medium', 'Difference between SQL and NoSQL?', 'SQL uses relational tables with ACID joins; NoSQL uses flexible documents/key-values/graphs optimized for horizontal scale.', 'Key data store comparison.'),
  q('Databases', 'Easy', 'Explain joins in SQL.', 'Combining records across tables via INNER, LEFT, RIGHT, FULL OUTER, and CROSS joins.', 'Essential SQL querying check.'),
  q('Databases', 'Medium', 'What is indexing?', 'Auxiliary B-Tree/Hash structures accelerating read queries while adding modest write and storage overhead.', 'Core SQL optimization check.'),
  q('Databases', 'Easy', 'Difference between DELETE, DROP, and TRUNCATE?', 'DELETE filters rows (rollbackable); TRUNCATE clears all rows fast keeping table schema; DROP deletes table and data completely.', 'Universal SQL command trio.'),
  q('Databases', 'Medium', 'What are ACID properties?', 'Atomicity, Consistency, Isolation, Durability safeguarding reliable database transactions.', 'Core transactional benchmark.'),
  q('Databases', 'Medium', 'What is transaction management?', 'Coordinating atomic database units via COMMIT, ROLLBACK, locking, and isolation levels.', 'Tests relational integrity.'),
  q('Databases', 'Easy', 'Explain primary key and foreign key.', 'Primary key uniquely identifies rows; foreign key references a parent primary key enforcing referential integrity.', 'Foundational schema keys.'),
  q('Databases', 'Hard', 'What is database optimization?', 'Using `EXPLAIN` plans, selective/composite indexes, query refactoring, connection pooling, and partitioning to cut latency.', 'Checks production SQL tuning.'),
  q('Databases', 'Medium', 'What are stored procedures?', 'Precompiled named SQL blocks saved inside the database for reuse, encapsulation, and reduced network hops.', 'Enterprise SQL backend feature.'),

  // Operating Systems Questions
  q('Operating Systems', 'Easy', 'What is a process?', 'An executing program instance with isolated memory, PCB state, and system resources.', 'Baseline OS definition.'),
  q('Operating Systems', 'Easy', 'Difference between process and thread?', 'Processes isolate address spaces; threads share process memory while keeping private stacks/registers.', 'Top OS distinction.'),
  q('Operating Systems', 'Medium', 'What is deadlock?', 'Circular stalling where processes hold resources while awaiting resources locked by peers.', 'Know 4 Coffman conditions.'),
  q('Operating Systems', 'Medium', 'Explain virtual memory.', 'Mapping logical virtual addresses onto physical RAM plus disk swap to isolate and expand process memory.', 'Key OS memory architecture.'),
  q('Operating Systems', 'Medium', 'What is paging?', 'Splitting logical memory into pages mapped onto fixed physical RAM frames via page tables without external fragmentation.', 'Tests virtual address translation.'),
  q('Operating Systems', 'Medium', 'What is context switching?', 'Saving active process CPU state into its PCB and restoring the next scheduled process’s state.', 'Explains multitasking overhead.'),
  q('Operating Systems', 'Medium', 'Explain CPU scheduling.', 'Choosing ready processes via FCFS, SJF, Priority, or Round Robin policies to optimize throughput and fairness.', 'Core OS scheduling check.'),
  q('Operating Systems', 'Medium', 'What are semaphores?', 'Synchronization counters supporting atomic `wait()` and `signal()` operations across concurrent processes.', 'Core concurrency primitive.'),
  q('Operating Systems', 'Medium', 'Difference between multitasking and multithreading?', 'Multitasking switches OS CPU time across separate programs; multithreading runs concurrent threads within one program.', 'Clarifies concurrency levels.'),
  q('Operating Systems', 'Medium', 'Explain synchronization.', 'Coordinating shared resource access via mutexes, locks, or semaphores to prevent race conditions.', 'Prevents state corruption.'),

  // Networking Questions
  q('Computer Networks', 'Easy', 'What is TCP/IP?', '4-layer internet suite (Network Access, Internet, Transport, Application) governing modern networking.', 'Core internet protocol stack.'),
  q('Computer Networks', 'Easy', 'Difference between TCP and UDP?', 'TCP provides reliable ordered streams via handshakes/ACKs; UDP provides fast connectionless datagrams.', 'Top networking distinction.'),
  q('Computer Networks', 'Easy', 'Explain OSI model.', '7-layer conceptual network model from Physical (L1) to Application (L7).', 'Standard protocol stack check.'),
  q('Computer Networks', 'Easy', 'What is DNS?', 'Distributed naming service converting domain names into IP addresses.', 'Key web lookup mechanism.'),
  q('Computer Networks', 'Easy', 'Difference between HTTP and HTTPS?', 'HTTP transmits plaintext data; HTTPS encrypts and authenticates HTTP traffic over TLS.', 'Web security baseline.'),
  q('Programming', 'Medium', 'What is REST API?', 'Stateless HTTP architecture exposing resources at clean URIs with standard verbs and JSON payloads.', 'Core web integration standard.'),
  q('Computer Networks', 'Medium', 'What is subnetting?', 'Partitioning an IP network prefix into smaller logical subnets via subnet masks/CIDR.', 'Tests IP addressing structure.'),
  q('Computer Networks', 'Easy', 'What is firewall?', 'Network security filter enforcing allow/deny rules over inbound and outbound traffic.', 'Perimeter defense check.'),
  q('Computer Networks', 'Medium', 'What is socket programming?', 'Programming bidirectional network endpoints (`socket`, `bind`, `listen`, `accept`, `connect`) over TCP/UDP.', 'Connects networking theory to code.'),
  q('Computer Networks', 'Medium', 'What happens when you type a URL in browser?', 'DNS resolution -> TCP 3-way handshake -> TLS handshake -> HTTP GET -> Server/CDN response -> Browser DOM/CSS/JS rendering.', 'End-to-end web lifecycle check.'),

  // Consulting & Business Questions
  q('Company Specific', 'Medium', 'What is digital transformation?', 'Reimagining business processes, customer experiences, and legacy infrastructure using cloud, data analytics, AI, and automation to unlock agility.', 'Core theme of Deloitte Consulting.'),
  q('System Design', 'Medium', 'What is cloud computing?', 'On-demand internet delivery of elastic compute, storage, and managed platforms with pay-as-you-go scaling.', 'Foundational cloud engineering check.'),
  q('Company Specific', 'Medium', 'What is data analytics?', 'Transforming raw operational data through cleaning, visualization, and predictive modeling to guide executive business decisions.', 'Key Deloitte analytics & AI capability.'),
  q('Computer Networks', 'Easy', 'What is cybersecurity?', 'Protecting enterprise networks, cloud workloads, identities, and data from breaches, ransomware, and compliance risks.', 'Major Deloitte Cyber Risk practice.'),
  q('Behavioral', 'Easy', 'Explain teamwork importance in consulting.', 'Consulting teams blend technical, domain, and client-facing specialists under tight deadlines—requiring clear alignment, trust, and shared accountability.', 'Tests collaborative consulting mindset.'),
  q('Behavioral', 'Medium', 'How would you handle a difficult client?', 'Listen actively without interrupting, acknowledge business urgency, present objective trade-offs/data, and agree on concrete next steps.', 'Classic client-handling consulting scenario.'),
  q('Company Specific', 'Medium', 'What is business process optimization?', 'Analyzing existing enterprise workflows to eliminate bottlenecks, manual rework, and cost via automation and better tooling.', 'Connects technology to business ROI.'),
  q('Company Specific', 'Easy', 'What is project management?', 'Planning scope, timelines, resources, risks, and stakeholder communication (via Agile/Scrum or hybrid models) to deliver outcomes reliably.', 'Checks delivery structure awareness.'),
  q('Behavioral', 'Medium', 'Explain problem-solving approach.', 'Clarify the core objective, decompose the problem into hypotheses/root causes, validate with data, weigh trade-offs, and execute cleanly.', 'Consultative structured thinking check.'),
  q('Company Specific', 'Medium', 'What is risk management?', 'Identifying technical, operational, security, or timeline risks early, assessing likelihood/impact, and putting mitigation and fallback plans in place.', 'Vital for Deloitte advisory & delivery.'),

  // Project-Based Questions
  q('Behavioral', 'Easy', 'Explain your project architecture.', 'Trace user requests cleanly through UI, API/business tier, database schema, auth, and external integrations.', 'Verifies holistic system ownership.'),
  q('Behavioral', 'Easy', 'What technologies did you use?', 'List languages, frameworks, databases, and tools and justify why each fit the requirements.', 'Checks deliberate engineering decisions.'),
  q('Behavioral', 'Easy', 'What was your role?', 'Clarify your owned code modules, schema/API choices, and testing responsibilities within the team.', 'Confirms individual contribution.'),
  q('Behavioral', 'Medium', 'What challenges did you face?', 'Detail a real debugging, performance, or integration blocker and how you diagnosed and resolved it.', 'Proves authentic hands-on experience.'),
  q('Behavioral', 'Medium', 'How did you debug issues?', 'Reproduce consistently, inspect server logs/network payloads, step through state, and add edge-case guards.', 'Evaluates structured debugging habits.'),
  q('Behavioral', 'Easy', 'Did you work in a team?', 'Describe team coordination, Git branching/PR reviews, and how you supported teammates to ship together.', 'Checks collaborative habits.'),
  q('Behavioral', 'Medium', 'What improvements can be made?', 'Propose practical next iterations like automated testing, caching, CI/CD, or stricter validation.', 'Reflects engineering maturity.'),
  q('Behavioral', 'Easy', 'Why did you choose this project?', 'Explain the real-world pain point or skill goal that inspired building it.', 'Reveals personal curiosity.'),
  q('Behavioral', 'Easy', 'Did you use Git/GitHub?', 'Share version control practices—feature branches, clean commits, pull requests, and conflict resolution.', 'Standard workflow check.'),
  q('Behavioral', 'Easy', 'What did you learn from your project?', 'Summarize technical lessons (API/DB modeling) alongside teamwork takeaways (estimation, communication).', 'Measures reflective learning.'),

  // Behavioral Questions
  q('Behavioral', 'Medium', 'Describe a conflict in a team.', 'Focus on calm listening, comparing technical pros/cons neutrally, and uniting around delivery goals.', 'Tests workplace diplomacy.'),
  q('Behavioral', 'Medium', 'Tell us about a time you failed.', 'Own an honest setback candidly without excuses and highlight the improved workflow habit you built.', 'Measures integrity and growth mindset.'),
  q('Behavioral', 'Easy', 'How do you prioritize tasks?', 'Rank items by business impact, urgency, and dependencies while communicating realistic ETAs early.', 'Assesses structured execution.'),
  q('Behavioral', 'Easy', 'Describe a leadership experience.', 'Share stepping up to coordinate tasks, resolve peer blockers, and keep milestones on track.', 'Spots natural consulting leadership.'),
  q('Behavioral', 'Medium', 'How do you handle criticism?', 'Listen openly, extract actionable feedback without ego, and verify quality improvements quickly.', 'Evaluates coachability.'),
  q('Behavioral', 'Medium', 'Describe a situation where you solved a problem creatively.', 'Detail finding an inventive workaround or automation script that saved time under tight constraints.', 'Checks lateral problem solving.'),
  q('Behavioral', 'Medium', 'What would you do if you miss a deadline?', 'Flag risk as early as possible, explain root cause honestly, propose revised recovery milestones, and prevent recurrence.', 'Tests client communication ethics.'),
  q('Behavioral', 'Easy', 'How do you adapt to new technologies?', 'Study core documentation, build a focused working prototype, and verify edge cases quickly.', 'Key trait across diverse client accounts.'),
  q('Company Specific', 'Easy', 'Why Deloitte over other companies?', 'Point to Deloitte’s Big 4 consulting impact, leadership development, diverse industry exposure, and high-caliber collaborative teams.', 'Final conviction check.'),
  q('HR Questions', 'Easy', 'What kind of work culture do you prefer?', 'A collaborative, high-ownership, inclusive environment combining continuous learning with clear client focus.', 'Evaluates mutual culture fit.'),

  // Advanced Questions
  q('Programming', 'Hard', 'Explain multithreading and synchronization.', 'Coordinate concurrent worker threads safely with mutexes, `synchronized` monitors, locks, or semaphores to uphold shared invariants.', 'Tests thread-safety mastery.'),
  q('Operating Systems', 'Hard', 'What is race condition?', 'Concurrency bug where output fluctuates unpredictably depending on thread timing over unsynchronized shared state.', 'Core concurrency bug check.'),
  q('System Design', 'Hard', 'What is JWT authentication?', 'Stateless cryptographically signed bearer tokens (`header.payload.signature`) verifying authenticated user claims across distributed APIs.', 'Important web security standard.'),
  q('System Design', 'Hard', 'Explain distributed caching.', 'Sharding in-memory caches (Redis Cluster) across multiple nodes via consistent hashing for high-throughput low-latency reads.', 'Key scaling mechanism.'),
  q('System Design', 'Hard', 'What is eventual consistency?', 'Replication model guaranteeing replicas converge over time once writes pause, favoring high availability during network partitions.', 'Core distributed systems trade-off.'),
  q('System Design', 'Hard', 'Explain API gateway.', 'Central ingress layer handling routing, auth, rate limiting, SSL termination, and telemetry for microservices.', 'Standard microservices gateway pattern.'),
  q('System Design', 'Medium', 'What is containerization?', 'Packaging software and dependencies into isolated OS-level containers sharing the host kernel for consistent deployments.', 'Core DevOps concept.'),
  q('System Design', 'Hard', 'Explain cloud-native applications.', 'Systems built natively for elastic clouds using microservices, containers, automated CI/CD, managed data stores, and observability.', 'Key enterprise modernization architecture.'),
  q('System Design', 'Hard', 'What is observability in systems?', 'Instrumenting services with structured Logs, Metrics, and Distributed Traces so engineers rapidly pinpoint root causes in production.', 'Modern reliability engineering staple.')
];
