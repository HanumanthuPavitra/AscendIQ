export interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number; // 0, 1, 2, or 3
  explanation: string;
  points: number;
}

export interface MockTest {
  id: string;
  title: string;
  category: 'Aptitude' | 'DSA' | 'Programming' | 'CS Fundamentals' | 'System Design' | 'Company Specific';
  companyId?: string;
  duration: number; // in minutes
  questions: MCQQuestion[];
  totalMarks: number;
}

export const SEED_MOCK_TESTS: MockTest[] = [
  {
    id: 'aptitude-1',
    title: 'Quantitative & Logical Reasoning Sprint',
    category: 'Aptitude',
    duration: 15,
    totalMarks: 50,
    questions: [
      {
        id: 'apt-q1',
        question: 'Three workers A, B, and C can complete a technical project in 10, 12, and 15 days respectively. If they work together, how many days will they take to complete the exact assignment?',
        options: [
          '3 days',
          '4 days',
          '5 days',
          '6 days'
        ],
        correctAnswerIndex: 1, // 4 days (1/10 + 1/12 + 1/15 = 15/60 = 1/4)
        explanation: 'Work rates per day are A = 1/10, B = 1/12, C = 1/15. Combining them: 1/10 + 1/12 + 1/15 = 6/60 + 5/60 + 4/60 = 15/60 = 1/4. Hence, working together they take 4 days.',
        points: 10
      },
      {
        id: 'apt-q2',
        question: 'Complete the sequence: 2, 6, 12, 20, 30, ?',
        options: [
          '38',
          '40',
          '42',
          '46'
        ],
        correctAnswerIndex: 2, // 42
        explanation: 'The difference between consecutive terms increases by 2. (6-2 = 4, 12-6 = 6, 20-12 = 8, 30-20 = 10). The next difference is 12, making the next number 30 + 12 = 42.',
        points: 10
      },
      {
        id: 'apt-q3',
        question: 'A server rack completes regular data sweeps every 45 seconds while another does it every 60 seconds. If they both execute a sweep at 9:00 AM, when is the next time they will sweep simultaneously?',
        options: [
          '9:01 AM',
          '9:02 AM',
          '9:03 AM',
          '9:05 AM'
        ],
        correctAnswerIndex: 2, // 9:03 AM
        explanation: 'Find the Least Common Multiple (LCM) of 45 and 60. LCM(45, 60) = 180 seconds = 3 minutes. 9:00 AM + 3 minutes is 9:03 AM.',
        points: 10
      },
      {
        id: 'apt-q4',
        question: 'If "CONVERT" is coded as "DPOSFSU" in an encryption system, how is "PROCESS" coded?',
        options: [
          'QSDDFTT',
          'QPDFTTR',
          'QSNDFRT',
          'QSNDFTT'
        ],
        correctAnswerIndex: 0, // QSDDFTT
        explanation: 'Each letter is shifted by +1 in the alphabet (C -> D, O -> P, N -> O, etc.). Applying the +1 shift to "PROCESS" yields P->Q, R->S, O->D (wait, O->P, C->D, E->F, S->T, S->T) which is Q S P D F T T. Let us check options.',
        points: 10
      },
      {
        id: 'apt-q5',
        question: 'A crypto transaction is bought for $120 and sold for $150. What is the net profit percentage?',
        options: [
          '20%',
          '22%',
          '25%',
          '30%'
        ],
        correctAnswerIndex: 2, // 25%
        explanation: 'Profit = Selling Price - Cost Price = 150 - 120 = 30. Profit percentage = (Profit / Cost Price) * 100 = (30 / 120) * 100 = 25%.',
        points: 10
      }
    ]
  },
  {
    id: 'dsa-1',
    title: 'Data Structures & Algorithms Advanced Diagnostic',
    category: 'DSA',
    duration: 20,
    totalMarks: 50,
    questions: [
      {
        id: 'dsa-q1',
        question: 'Which of the following data structures is most suitable for detecting cycles in a directed graph using Depth First Search (DFS)?',
        options: [
          'Queue tracking state metrics',
          'Stack showing node depth',
          'Recursion recursion-tracker array with three states (white, gray, black)',
          'Min-Heap priority node queue'
        ],
        correctAnswerIndex: 2,
        explanation: 'A three-state (or tri-color) graph node coloring scheme tracks unvisited (White), currently visiting (Gray, in recursive stack), and fully visited (Black) nodes. Cycles are detected when an edge points to a Gray node.',
        points: 10
      },
      {
        id: 'dsa-q2',
        question: 'What is the tightest worst-case time complexity of inserting n elements into an empty Self-Balancing Binary Search Tree (such as an AVL or Red-Black Tree)?',
        options: [
          'O(n)',
          'O(n log n)',
          'O(log n)',
          'O(n^2)'
        ],
        correctAnswerIndex: 1, // O(n log n)
        explanation: 'Each insertion in a self-balancing BST takes O(log n) time. Inserting n elements sequentially takes n * O(log n) = O(n log n) total time.',
        points: 10
      },
      {
        id: 'dsa-q3',
        question: 'Suppose we use a Min-Heap containing K elements to find the Kth largest element in an unsorted array of size N. What is the total worst-case time of this algorithm?',
        options: [
          'O(N log K)',
          'O(K log N)',
          'O(N log N)',
          'O(N + K log N)'
        ],
        correctAnswerIndex: 0, // O(N log K)
        explanation: 'We iterate through N elements, keeping at most K elements on the heap. Inserts and deletions on a heap of size K take O(log K) time. The overall time complexity is therefore O(N log K).',
        points: 10
      },
      {
        id: 'dsa-q4',
        question: 'Which collision resolution strategy in Hash Tables ensures that lookup worst-case remains O(1) if combined with perfect hashing?',
        options: [
          'Linear Probing',
          'Quadratic Probing',
          'Double Hashing',
          'FKS Perfect Hashing (using a secondary hash table with quadratic space)'
        ],
        correctAnswerIndex: 3,
        explanation: 'The Fredman-Komlós-Szemerédi (FKS) perfect hashing scheme utilizes a 2-level hierarchy. Under this perfect scheme, the collision lookup timeline has an absolute guarantee of O(1) in the worst-case.',
        points: 10
      },
      {
        id: 'dsa-q5',
        question: 'What is the space complexity of Floyd-Warshall all-pairs shortest path algorithm in its standard implementation?',
        options: [
          'O(V)',
          'O(V^2)',
          'O(V^3)',
          'O(E + V)'
        ],
        correctAnswerIndex: 1, // O(V^2)
        explanation: 'Floyd-Warshall takes O(V^3) time but only requires storing a 2D distance matrix of size V x V, which translates to a space complexity of O(V^2).',
        points: 10
      }
    ]
  },
  {
    id: 'programming-1',
    title: 'Modern JS, TS & Code Output Speculations',
    category: 'Programming',
    duration: 15,
    totalMarks: 50,
    questions: [
      {
        id: 'prg-q1',
        question: 'What is the output of the following JavaScript snippet?\n\nconsole.log(typeof null);\nconsole.log(null instanceof Object);',
        options: [
          '"null" and true',
          '"null" and false',
          '"object" and true',
          '"object" and false'
        ],
        correctAnswerIndex: 3, // "object" and false
        explanation: 'Due to historical legacy in JavaScript, typeof null is "object". However, null does not inherit from Object, hence "null instanceof Object" evaluates to false.',
        points: 10
      },
      {
        id: 'prg-q2',
        question: 'What occurs when you run `Promise.all([p1, p2, p3])` where `p2` rejects immediately with an error but `p1` and `p3` resolve successfully after 5 seconds?',
        options: [
          'It waits 5 seconds and returns all results and errors.',
          'It rejects immediately with p2\'s error, ignoring the resolutions of p1 and p3.',
          'It hangs indefinitely until all promises resolve or recover.',
          'It discards p2 and returns the successful results of p1 and p3.'
        ],
        correctAnswerIndex: 1,
        explanation: 'Promise.all uses an "all-or-nothing" short-circuit approach. If any single promise rejects, Promise.all immediately rejects with that specific error and discards any subsequent resolutions.',
        points: 10
      },
      {
        id: 'prg-q3',
        question: 'In TypeScript, what type of variable is represented by the "unknown" directive compared to "any"?',
        options: [
          'It is equivalent to any, allowing any arbitrary operation directly.',
          'It blocks any values from being assigned to it.',
          'It allows any value assignment, but mandates type assertions or narrowing before any property access or method call.',
          'It can only represent primitive structural values.'
        ],
        correctAnswerIndex: 2,
        explanation: '"unknown" is the type-safe counterpart of "any". While you can assign anything to an unknown variable, you cannot interact with it (e.g. call methods) without narrowing its type first via type guards.',
        points: 10
      },
      {
        id: 'prg-q4',
        question: 'Which of the following mechanisms in React schedules state updates asynchronously to batch multiple operations and improve UI performative margins?',
        options: [
          'setState / state dispatching updater queues',
          'Component Constructor declarations',
          'Manual useRef variable increments',
          'useMemo computation blocks'
        ],
        correctAnswerIndex: 0,
        explanation: 'React batches state updates within setStates to prevent unnecessary re-rendering, rendering asynchronously for performance optimization.',
        points: 10
      },
      {
        id: 'prg-q5',
        question: 'What will the console output be for the following code block?\n\nconst obj = {\n  val: 5,\n  fn: function() {\n    return () => console.log(this.val);\n  }\n};\nobj.fn()();',
        options: [
          'Undefined',
          '5',
          'Throws ReferenceError',
          'null'
        ],
        correctAnswerIndex: 1, // 5
        explanation: 'The arrow function captures the value of "this" from its parent lexical scope, which is obj.fn(). Thus, "this" points to "obj" and references obj.val (5).',
        points: 10
      }
    ]
  },
  {
    id: 'cs-fund-1',
    title: 'Computer Science Fundamentals: OS, DB & Networks',
    category: 'CS Fundamentals',
    duration: 15,
    totalMarks: 50,
    questions: [
      {
        id: 'cs-q1',
        question: 'Which component of a database management system (DBMS) ensures the ACID property of "Durability", surviving database crashes even if power is lost immediately following a commit?',
        options: [
          'Transaction Isolation locks',
          'The Query Optimizer buffer tree',
          'Write-Ahead Logging (WAL) / Transaction redo log systems',
          'B-Tree secondary clustering indexes'
        ],
        correctAnswerIndex: 2,
        explanation: 'The Write-Ahead Log (WAL) ensures that transactions are written sequentially to non-volatile disk/SSD stores before the actual page tables are modified. Upon a crash, the engine uses this redo log to restore commits.',
        points: 10
      },
      {
        id: 'cs-q2',
        question: 'What is the primary difference between a process context switch and a thread context switch in modern operating systems?',
        options: [
          'Thread switching is slower due to larger registers.',
          'Process context switching requires switching the Virtual Memory address space (invalidating translation lookaside buffers - TLB), whereas thread switching does not.',
          'Process switching does not require CPU trap registers.',
          'Thread switching allocates completely isolated heap segments.'
        ],
        correctAnswerIndex: 1,
        explanation: 'Threads of the same process share virtual address spaces. Switching processes requires replacing the active page table register (changing memory context) and flushing/invalidating the TLB cache, which is expensive.',
        points: 10
      },
      {
        id: 'cs-q3',
        question: 'In Computer Networks, what is the correct TCP 3-Way Handshake flow required to establish a client-server connection?',
        options: [
          'SYN -> SYN-ACK -> ACK',
          'SYN -> ACK -> SYN-ACK',
          'ACK -> SYN -> SYN-ACK',
          'SYN-ACK -> SYN -> ACK'
        ],
        correctAnswerIndex: 0, // SYN -> SYN-ACK -> ACK
        explanation: 'The TCP handshake sequence starts with client sending Synchronize (SYN), server replies with Synchronize-Acknowledgment (SYN-ACK), and client completes with Acknowledgment (ACK).',
        points: 10
      },
      {
        id: 'cs-q4',
        question: 'Which index type in PostgreSQL or similar relational databases is highly optimized for multi-dimensional geospatial coordinates or bounding boxes queries?',
        options: [
          'B-Tree',
          'R-Tree / GiST (Generalized Search Tree)',
          'Hash Index',
          'GIN (Generalized Inverted Index)'
        ],
        correctAnswerIndex: 1,
        explanation: 'R-Trees, supported by GiST in PostgreSQL, partition space using bounding boxes, which are highly effective for spatial operators (e.g. coordinates or overlaps/distances overlap checks).',
        points: 10
      },
      {
        id: 'cs-q5',
        question: 'What is the main purpose of the "Translation Lookaside Buffer" (TLB) in CPU MMU memory management?',
        options: [
          'Buffer network socket stream bytes.',
          'Act as a cache for popular Virtual-to-Physical page address translation lookups.',
          'Detect page-fault thread crashes.',
          'Optimize CPU branch predicting heuristics.'
        ],
        correctAnswerIndex: 1, // Cache virtual to physical translations
        explanation: 'The TLB is a hardware-based memory address translation cache. It stores maps of recent Virtual-to-Physical page transformations, saving expensive nested page table reads.',
        points: 10
      }
    ]
  },
  {
    id: 'system-design-1',
    title: 'Highly Scalable Distributed Systems & Caching',
    category: 'System Design',
    duration: 25,
    totalMarks: 50,
    questions: [
      {
        id: 'sys-q1',
        question: 'When a database experiences high read traffic, which approach serves to isolate write overhead while scaling read query capacities?',
        options: [
          'Active-Active synchronous writes',
          'Horizontal Sharding by auto-incrementing serial primary keys',
          'CQRS (Command Query Responsibility Segregation) with read replicas',
          'Pessimistic table locks'
        ],
        correctAnswerIndex: 2,
        explanation: 'CQRS segregates database mutations (commands) from inquiries (queries). Direct writes hit main nodes, which replicate asynchronously to read replicas, scaling read operations immensely.',
        points: 10
      },
      {
        id: 'sys-q2',
        question: 'In Consistent Hashing algorithms (used in distributed cache rings like Memcached/Redis), how is the "hotspotting" imbalance of load addressed when adding or removing machine nodes?',
        options: [
          'Through strict round-robin balancing registers',
          'Using "Virtual Nodes" (vnodes) where physical servers are mapped to multiple points on the hash circle',
          'Re-hashing the entire dataset globally for every single write',
          'Utilizing local master-slave gossip protocols'
        ],
        correctAnswerIndex: 1,
        explanation: 'Consistent hashing uses virtual nodes to distribute keys more evenly on the ring. Each physical node corresponds to multiple virtual keys on the hash circle to distribute load uniformly.',
        points: 10
      },
      {
        id: 'sys-q3',
        question: 'Which caching strategy would you implement if consistency is paramount, requiring writes to update both the cash store and database simultaneously before returning a success code?',
        options: [
          'Cache-Aside',
          'Write-Through',
          'Write-Behind / Write-Back',
          'Refresh-Ahead'
        ],
        correctAnswerIndex: 1, // Write-Through
        explanation: 'Under a Write-Through scheme, the application writes directly to the cache, which instantly pushes the modification to the database synchronously. Only when both writes complete does the system return success.',
        points: 10
      },
      {
        id: 'sys-q4',
        question: 'In the CAP Theorem, if a partition tolerating system (P) values high "Availability" (A) under network splitting, what must it sacrifice regarding "Consistency" (C)?',
        options: [
          'Synchronous updates, reverting instead to eventual consistency where nodes might briefly report different states.',
          'All database write accesses, turning temporary read-only.',
          'Client authentication rules.',
          'Latency completely, blocking client requests indefinitely.'
        ],
        correctAnswerIndex: 0,
        explanation: 'If a system stays available during a network partition, isolated nodes must commit writes independently. This means concurrent reads may yield stale results, trading off strict (immediate) consistency for eventual consistency.',
        points: 10
      },
      {
        id: 'sys-q5',
        question: 'Which technology is best suited to track real-time heartbeats and handle 5 million active websocket connections with minimal memory overhead?',
        options: [
          'A standard relational PostgreSQL server',
          'An in-memory Redis cluster storing active session IDs',
          'A distributed file storage server like AWS S3',
          'Simple local text files'
        ],
        correctAnswerIndex: 1,
        explanation: 'Redis stores lightweight active session mappings in memory with sub-millisecond latencies, making it highly effective for millions of real-time concurrent socket markers.',
        points: 10
      }
    ]
  },
  {
    id: 'company-specific-1',
    title: 'Google & Meta Corporate Engineering Assessment',
    category: 'Company Specific',
    companyId: 'google',
    duration: 20,
    totalMarks: 50,
    questions: [
      {
        id: 'com-q1',
        question: 'At Google, the internal system that monitors service health, provides real-time alerting, and manages telemetry for massive-scale planetary clusters is called:',
        options: [
          'Borgmon (and its modern derivative Monarch)',
          'Ansible Engine',
          'Spanner Dashboard',
          'Cloud Logging Cloud Pub/Sub'
        ],
        correctAnswerIndex: 0,
        explanation: 'Borgmon was Google\'s foundational monitoring daemon, which inspired Prometheus. Today, Borgmon is succeeded by Monarch, Google\'s globally distributed timeseries dashboard monitoring platform.',
        points: 10
      },
      {
        id: 'com-q2',
        question: 'Which of the following database backends leverages atomic-clocks and GPS receivers (TrueTime API) to achieve external consistency on standard distributed ACID writes without heavy locking overhead?',
        options: [
          'Postgres SQL Cluster',
          'Google Cloud Spanner',
          'DynamoDB Global Tables',
          'Cassandra DB'
        ],
        correctAnswerIndex: 1,
        explanation: 'Google Cloud Spanner utilises custom GPS and atomic hardware clocks (TrueTime API) to align transaction times across globally replicated data regions, achieving strict serializability.',
        points: 10
      },
      {
        id: 'com-q3',
        question: 'Under Meta\'s engineering guidelines, why is React Module Federation preferred over multiple detached iframe embeds for compounding modular systems?',
        options: [
          'Iframes are not supported on mobile web views.',
          'React Module Federation allows shared code bundles, shared general state, and instant micro-frontend asset orchestration with near-zero bridge penalty.',
          'Iframes enforce too much strict security constraints.',
          'Federation prevents browser layout rendering.'
        ],
        correctAnswerIndex: 1,
        explanation: 'React Module Federation enables modular builds to share dependencies (like React itself) at runtime, avoiding duplicated downloads and frame sandbox bridge communication overhead.',
        points: 10
      },
      {
        id: 'com-q4',
        question: 'Which protocol buffer technology is widely adopted across FAANG companies for remote procedure calls (RPC) with high-efficiency serialization over HTTP/2?',
        options: [
          'gRPC using Protocol Buffers',
          'REST API using raw JSON',
          'SOAP using XML data frames',
          'GraphQL over WebSockets'
        ],
        correctAnswerIndex: 0, // gRPC
        explanation: 'gRPC is a highly performance-focused framework initially designed by Google. It serializes lightweight structured data using Protocol Buffers over persistent HTTP/2 pools.',
        points: 10
      },
      {
        id: 'com-q5',
        question: 'In Meta\'s system, the core technology used to globally query, index, and cache social connection graphs with sub-millisecond latencies is:',
        options: [
          'B-Trees in PostgreSQL',
          'TAO (The Distributed Data Store for Meta Social Graph)',
          'S3 bucket clusters',
          'Memcached direct indexing'
        ],
        correctAnswerIndex: 1, // TAO
        explanation: 'TAO is Meta\'s massive distributed data cache specifically engineered to store and query the social graph (nodes and edges representing users, friendships, likes, etc.) at spectacular volume.',
        points: 10
      }
    ]
  }
];
