import { CompanySkill } from '../types';

export const RAW_COMPANY_SKILLS_MAP: Record<string, {
  skillName: string;
  description: string;
  importanceLevel: 'High' | 'Medium' | 'Low';
  learningResources: string;
}[]> = {
  // --- Product-Based (20) ---
  "google": [
    {
      skillName: "DSA",
      description: "Advanced data structures and algorithmic complexity; trees, graphs, dynamic programming, and binary search bounds.",
      importanceLevel: "High",
      learningResources: "LeetCode Hard Tracks, Introduction to Algorithms (CLRS), NeetCode 150."
    },
    {
      skillName: "System Design",
      description: "Scalable architecture layouts, custom protocols, load balancing, sharding, and consensus rules.",
      importanceLevel: "High",
      learningResources: "Designing Data-Intensive Applications, ByteByteGo Systems Guide."
    },
    {
      skillName: "C++",
      description: "High-performance systems programming with modern C++ standard templates, memory management, and locks.",
      importanceLevel: "Medium",
      learningResources: "Effective Modern C++ (Scott Meyers), ISO C++ reference specifications."
    },
    {
      skillName: "Java",
      description: "Object-oriented software architectures, Garbage Collection Tuning, and concurrency threads.",
      importanceLevel: "Medium",
      learningResources: "Effective Java (Joshua Bloch), Java Concurrency in Practice."
    },
    {
      skillName: "Python",
      description: "Scientific computing, rapid scripting, memory optimizations, and dynamic web server design.",
      importanceLevel: "Medium",
      learningResources: "Fluent Python (Luciano Ramalho), official PEP reference sheets."
    },
    {
      skillName: "Operating Systems",
      description: "Unix internals, scheduler algorithms, processes and threads, memory virtual mapping, and file systems.",
      importanceLevel: "Medium",
      learningResources: "Operating System Concepts (Silberschatz), Modern Operating Systems by Tanenbaum."
    },
    {
      skillName: "DBMS",
      description: "Transaction rules (ACID), index formats (B-Trees, LSM-Trees), and relational SQL parsing constraints.",
      importanceLevel: "Medium",
      learningResources: "Database System Concepts, CMU Database Course Lectures."
    },
    {
      skillName: "Problem Solving",
      description: "Analytical reasoning, mathematical mapping, and fast identification of optimal algorithmic patterns.",
      importanceLevel: "High",
      learningResources: "Competitive Programming handbook, Codeforces Div2 modules."
    }
  ],
  "microsoft": [
    {
      skillName: "DSA",
      description: "Focus on classical data organization: lists, trees, heaps, search optimizations, and recursion arrays.",
      importanceLevel: "High",
      learningResources: "GeeksforGeeks Standard Track, Cracking the Coding Interview."
    },
    {
      skillName: "OOPs",
      description: "Solid implementation of design patterns, class boundaries, inheritance, interface safety, and polymorphism.",
      importanceLevel: "High",
      learningResources: "Design Patterns (Gang of Four), Head First Design Patterns."
    },
    {
      skillName: "C#",
      description: "Modern asynchronous programming using C# features, CLR fundamentals, and type-safety mechanisms.",
      importanceLevel: "Medium",
      learningResources: "C# in Depth by Jon Skeet, Microsoft Documentation."
    },
    {
      skillName: ".NET",
      description: "Server architecture hosting web services, security protocols, enterprise database handlers with Entity Framework.",
      importanceLevel: "Medium",
      learningResources: "Microsoft Learn Web App Paths, ASP.NET Core guides."
    },
    {
      skillName: "Azure Basics",
      description: "Cloud virtualization concepts, app hosts, container deployment clusters, and Cosmos DB integrations.",
      importanceLevel: "Medium",
      learningResources: "AZ-900 exam guide pathways, Microsoft Cloud Architect blueprints."
    },
    {
      skillName: "SQL",
      description: "Writing robust SQL commands, store indices, trigger operations, and locking query performance.",
      importanceLevel: "Medium",
      learningResources: "Microsoft SQL Server documentation, LearnSQL portals."
    },
    {
      skillName: "System Design",
      description: "Enterprise web application distribution patterns, caching, load vectors, and failover frameworks.",
      importanceLevel: "High",
      learningResources: "System Design Interview (Alex Xu), Azure Architecture Center guidance."
    }
  ],
  "amazon": [
    {
      skillName: "DSA",
      description: "Clean writing of correct algorithms, focusing on arrays, strings, heaps, dynamic programming, and search grids.",
      importanceLevel: "High",
      learningResources: "LeetCode Medium Collection, Elements of Programming Interviews in Java."
    },
    {
      skillName: "Java",
      description: "Enterprise backend development, Spring frameworks, garbage collection tuning, and API standardizations.",
      importanceLevel: "High",
      learningResources: "Java Core Certification materials, Spring Boot in Action manuals."
    },
    {
      skillName: "Python",
      description: "Dynamic script writing, AWS Lambda functions, and data manipulation rules.",
      importanceLevel: "Medium",
      learningResources: "RealPython study paths, Python CookBook exercises."
    },
    {
      skillName: "OOPs",
      description: "Design pattern selection, code reusability rules, SOLID architectures, and interface definitions.",
      importanceLevel: "High",
      learningResources: "Object Oriented Design Round prep, Refactoring.Guru models."
    },
    {
      skillName: "AWS Basics",
      description: "Fundamental knowledge of EC2 instances, S3 storage buckets, DynamoDB, RDS setups, and IAM security controls.",
      importanceLevel: "Medium",
      learningResources: "AWS Cloud Practitioner AWS-ACP paths, official AWS Developer docs."
    },
    {
      skillName: "System Design",
      description: "Service Oriented Architecture, high-volume transactional scale models, and messaging middleware concepts.",
      importanceLevel: "High",
      learningResources: "Grokking the System Design Interview, Amazon Architecture Best Practices."
    },
    {
      skillName: "Leadership Principles",
      description: "Familiarity with Customer Obsession, Ownership, Bias for Action, Earn Trust, and other core cultural mandates evaluated in behavioral loops.",
      importanceLevel: "High",
      learningResources: "Amazon Jobs Leadership Principles guide, behavioral CAR/STAR interview methods."
    }
  ],
  "meta": [
    {
      skillName: "DSA",
      description: "Performance in dynamic programming, array pointers, fast list manipulation, graphs, and complex trees.",
      importanceLevel: "High",
      learningResources: "Meta LeetCode Top Lists, AlgoExpert modules."
    },
    {
      skillName: "System Design",
      description: "Adtech scaling, social feed generation, real-time messaging sync, and massive data partition layouts.",
      importanceLevel: "High",
      learningResources: "System Design Primer by Donne Martin, High Availability scaling specs."
    },
    {
      skillName: "React & Client Systems",
      description: "Advanced JavaScript/TypeScript, Virtual DOM mechanics, state flow architecture, and render optimization pipelines.",
      importanceLevel: "High",
      learningResources: "Official React dev docs, Frontend Masters modern React courses."
    },
    {
      skillName: "PHP / Hack & Backend Systems",
      description: "Highly optimized backend scripting, runtime VM frameworks, and API layers parsing billions of operations.",
      importanceLevel: "Medium",
      learningResources: "Hack Lang documentation, modern PHP architecture blueprints."
    },
    {
      skillName: "DBMS & Distributed Storage",
      description: "Cassandra DB sharding, RocksDB performance storage optimization, SQL vs NoSQL trade-offs.",
      importanceLevel: "Medium",
      learningResources: "Distributing databases lectures, CMU Database Systems lessons."
    },
    {
      skillName: "Production Engineering & Networks",
      description: "Linux systems, networks protocols (gRPC, TCP/IP), performance benchmarking, SRE standards.",
      importanceLevel: "Medium",
      learningResources: "Site Reliability Engineering by Google, UNIX Network Programming."
    }
  ],
  "apple": [
    {
      skillName: "DSA",
      description: "Data Structures focused on hardware constraints, memory management, and tree traversals.",
      importanceLevel: "High",
      learningResources: "Introduction to Algorithms, standard leetcode structures."
    },
    {
      skillName: "Swift & iOS Development",
      description: "Native applications using Swift, SwiftUI, UIKit, Combine flows, Xcode debugging, and performance profiling.",
      importanceLevel: "High",
      learningResources: "100 Days of SwiftUI by Paul Hudson (Hacking with Swift), Apple Developer Documentation."
    },
    {
      skillName: "Operating Systems & Kernels",
      description: "Memory allocation structures, Unix kernel models, virtual pages, dynamic linking, and hardware interrupts.",
      importanceLevel: "High",
      learningResources: "Operating Systems: Three Easy Pieces by Arpaci-Dusseau."
    },
    {
      skillName: "C/C++ Systems Programming",
      description: "Pointers, dynamic structures, OS calls, thread models, memory corruption tracking, and compiler options.",
      importanceLevel: "High",
      learningResources: "The C Programming Language (K&R), Advanced Programming in the UNIX Environment."
    },
    {
      skillName: "Embedded Systems co-design",
      description: "Microcontroller controls, GPIO connections, peripheral buses, flash memory registers, and real-time scheduling.",
      importanceLevel: "Medium",
      learningResources: "Embedded Systems: A Cyber-Physical Approach."
    },
    {
      skillName: "Security & Cryptography Basics",
      description: "Public key structures, AES/RSA algorithms, hash signatures, secure storage rules, and sandbox bounds.",
      importanceLevel: "Medium",
      learningResources: "Applied Cryptography, NIST Security guidelines."
    }
  ],
  "netflix": [
    {
      skillName: "DSA",
      description: "Robust data structures, complexity mapping, sorting optimizations, and list manipulation queries.",
      importanceLevel: "High",
      learningResources: "Elements of Programming Interviews."
    },
    {
      skillName: "Java (Spring Boot)",
      description: "High performance microservices, Spring Cloud architectures, Netflix Eureka/Ribbon libraries, and asynchronous endpoints.",
      importanceLevel: "High",
      learningResources: "Spring Boot documentation, Cloud Native Java by Josh Long."
    },
    {
      skillName: "Cloud Native AWS Architectures",
      description: "Highly scale microservices deployment on AWS using EC2, S3, auto-scaling, RDS, and CloudFront configs.",
      importanceLevel: "High",
      learningResources: "Netflix Tech Blog, Amazon AWS Architect maps."
    },
    {
      skillName: "Chaos Engineering & Site Reliability",
      description: "Failure injection techniques, Chaos Monkey, resilient system failovers, latency circuit breakers, and SLA monitoring.",
      importanceLevel: "Medium",
      learningResources: "Chaos Engineering by Casey Rosenthal and Nora Jones."
    },
    {
      skillName: "Low-level Networking & CDN Networks",
      description: "Geo-distributed streaming protocols, CDN routing optimization, RTMP/DASH/HLS standards, and socket controls.",
      importanceLevel: "Medium",
      learningResources: "High Performance Browser Networking by Ilya Grigorik."
    },
    {
      skillName: "Microservices & Concurrency",
      description: "Mastery of backend thread pools, non-blocking I/O event loops, distributed transaction tracing, and thread safety rules.",
      importanceLevel: "High",
      learningResources: "Concurrency Concepts and Java Multithreading."
    }
  ],
  "oracle": [
    {
      skillName: "DSA",
      description: "General sorting algorithms, hash structures, binary trees, and list optimization parameters.",
      importanceLevel: "Medium",
      learningResources: "Cracking the Coding Interview."
    },
    {
      skillName: "SQL & Relational Databases",
      description: "Writing complex queries, relational layout planning, joins, analytical functions, query plans, and concurrency parameters.",
      importanceLevel: "High",
      learningResources: "Oracle SQL Tuning guides, CMU-15445 Lectures."
    },
    {
      skillName: "Database Engine Internals",
      description: "Memory indexing models (B+ Trees), WAL logging, locking, transactions (isolation levels), and query compiling engines.",
      importanceLevel: "High",
      learningResources: "Database Internals book by Alex Petrov."
    },
    {
      skillName: "Java Core Development",
      description: "JVM internal memory architecture, garbage collection algorithms, multithreading frameworks, and type systems.",
      importanceLevel: "High",
      learningResources: "Java Virtual Machine Diagnostics manuals."
    },
    {
      skillName: "Cloud Infrastructure OCI Basics",
      description: "Basic Cloud computing resource nodes, core networks, VMs, block storage, and OCI Identity profiles.",
      importanceLevel: "Medium",
      learningResources: "Oracle Cloud Infrastructure Certifications."
    },
    {
      skillName: "C/C++ Systems Programming",
      description: "Performance critical logic, pointer manipulation, system level execution on Linux/Unix environments.",
      importanceLevel: "Medium",
      learningResources: "Advanced UNIX programming models."
    }
  ],
  "adobe": [
    {
      skillName: "DSA",
      description: "Focus on graphs, quad-trees, geometric coordinate algorithms, matrices, and recursive processing rules.",
      importanceLevel: "High",
      learningResources: "LeetCode Graphs and Array categories, standard algorithms checklists."
    },
    {
      skillName: "C++ & Graphics Programming",
      description: "C++ STL, computer graphics basics, coordinate rendering systems, metal/OpenGL parameters, and high fidelity calculations.",
      importanceLevel: "High",
      learningResources: "Real-Time Rendering book, Computer Graphics: Principles and Practice."
    },
    {
      skillName: "JavaScript & WebAssembly",
      description: "Web rendering mechanics, cross-platform UI engines, WebAssembly compilation, performance optimization.",
      importanceLevel: "Medium",
      learningResources: "MDN WebAssembly guide blueprints."
    },
    {
      skillName: "System Design & Desktop App Lifecycle",
      description: "Desktop & Web hybrid cloud models, synchronization pipelines, version systems, and massive asset management systems.",
      importanceLevel: "High",
      learningResources: "ByteByteGo, Cloud sync system designs."
    },
    {
      skillName: "OOPs & Structural Design Patterns",
      description: "Applying Singleton, Composite, Flyweight, Memento pattern frameworks to rich canvas editor states.",
      importanceLevel: "Medium",
      learningResources: "Design Patterns book by GoF."
    },
    {
      skillName: "Web Performance & Asset Rendering",
      description: "Asset prefetching guidelines, lazy rendering, hardware canvas acceleration, and resource optimization metrics.",
      importanceLevel: "Medium",
      learningResources: "Google Chrome Dev team performance blogs."
    }
  ],
  "cisco": [
    {
      skillName: "DSA",
      description: "Trees, graph traversals, bitwise routing representations, hashing queues, and list traversals.",
      importanceLevel: "Medium",
      learningResources: "Algorithms by Robert Sedgewick."
    },
    {
      skillName: "Computer Networks (TCP/IP)",
      description: "OSI physical layers, routing protocols (OSPF, BGP), TCP windowing controls, DNS, and socket socket architectures.",
      importanceLevel: "High",
      learningResources: "Computer Networking: A Top-Down Approach by Kurose & Ross."
    },
    {
      skillName: "Embedded C & Systems Coding",
      description: "C standard primitives, pointer arithmetic, memory mapped registers, ISRs, and hardware control constraints.",
      importanceLevel: "High",
      learningResources: "Embedded C Programming reference manuals."
    },
    {
      skillName: "Cybersecurity & Cryptographic Rules",
      description: "IPsec protocols, SSL/TLS handshake flows, public key decryption, firewalls, and network access validation frameworks.",
      importanceLevel: "Medium",
      learningResources: "Cryptography and Network Security by William Stallings."
    },
    {
      skillName: "Network Automation using Python",
      description: "Automated network configuring scripts, Netmiko modules, JSON/XML parsing, and RESTCONF operations.",
      importanceLevel: "Medium",
      learningResources: "Python for Network Engineers (Cisco DevNet)."
    },
    {
      skillName: "SDN & OpenFlow Basics",
      description: "Software Defined Networking paradigms, controller interfaces, flow control directories, and overlay networks.",
      importanceLevel: "Medium",
      learningResources: "SDN Network Controller specifications."
    }
  ],
  "nvidia": [
    {
      skillName: "DSA",
      description: "High-level sorting matrices, multidimensional arrays, hash buckets, and graphic tree representations.",
      importanceLevel: "High",
      learningResources: "Introduction to Algorithms, parallel complexity analysis."
    },
    {
      skillName: "GPU Architecture & CUDA Computing",
      description: "Writing high-concurrency CUDA kernels, SM memory hierarchies, thread divergence optimization, and shared registers.",
      importanceLevel: "High",
      learningResources: "Programming Massively Parallel Processors (David B. Kirk)."
    },
    {
      skillName: "Parallel Programming & Concurrency",
      description: "OpenMP models, raw POSIX threads, race checks, thread pools, and lockless vector systems.",
      importanceLevel: "High",
      learningResources: "An Introduction to Parallel Programming."
    },
    {
      skillName: "Deep Learning Frameworks (PyTorch/TensorFlow)",
      description: "Core model tensor calculations, tensor layouts, hardware compiler layers, and execution optimization pipelines.",
      importanceLevel: "Medium",
      learningResources: "Official PyTorch source code repository layouts."
    },
    {
      skillName: "C/C++ Engine Optimization",
      description: "Cache alignment techniques, vectorization commands (SIMD), compilation triggers, and memory profiling.",
      importanceLevel: "High",
      learningResources: "Optimizing Software in C++ by Agner Fog."
    },
    {
      skillName: "Hardware/Silicon Driver Architecture",
      description: "Driver hooks, hardware MMIO registers, Linux PCI controls, device registration, and firmware structures.",
      importanceLevel: "Medium",
      learningResources: "Linux Device Drivers (O'Reilly)."
    }
  ],
  "intel": [
    {
      skillName: "DSA",
      description: "Basic search systems, graph traversal methods, hash indexes, and matrix optimization logic.",
      importanceLevel: "Medium",
      learningResources: "GeeksforGeeks standard algorithms tracks."
    },
    {
      skillName: "Chip Architecture (x86 Assembly)",
      description: "CPU instruction set architectures (ISA), pipeline states, branch predictors, cache levels (L1/L2/L3), assembly writing.",
      importanceLevel: "High",
      learningResources: "Computer Architecture: A Quantitative Approach."
    },
    {
      skillName: "Verilog / VHDL Coding",
      description: "RTL design rules, timing registers, finite state machines (FSM), testbenches, and hardware synthesis flows.",
      importanceLevel: "High",
      learningResources: "Verilog Digital System Design."
    },
    {
      skillName: "Operating System Kernels & CPU schedulers",
      description: "Real-time task scheduling, virtual MMU translation mapping, page allocation systems, and hardware interrupt services.",
      importanceLevel: "High",
      learningResources: "Linux Kernel Development by Robert Love."
    },
    {
      skillName: "Compiler Design Basics",
      description: "Parsing token lexers, syntax syntax trees (AST), intermediate representation optimization, and code generator engines.",
      importanceLevel: "Medium",
      learningResources: "Compilers: Principles, Techniques, and Tools (Dragon Book)."
    },
    {
      skillName: "Embedded C Development",
      description: "Bare-metal code, linker layouts, hardware initialization routines, and low size footprints.",
      importanceLevel: "Medium",
      learningResources: "Embedded C design parameters."
    }
  ],
  "qualcomm": [
    {
      skillName: "DSA",
      description: "Linked collections, tree traversal arrays, queue buffers, and hash algorithms under limited resources.",
      importanceLevel: "Medium",
      learningResources: "Data Structures in C++."
    },
    {
      skillName: "Embedded Systems & RTOS",
      description: "Understanding RTOS task scheduling mechanisms, mutexes, priorities inversion, and fast nested callbacks.",
      importanceLevel: "High",
      learningResources: "Real-Time Systems Design by Laplante."
    },
    {
      skillName: "Wireless Protocols (5G & LTE)",
      description: "Wireless signaling, RF modulation basics, MAC layer configurations, and socket controls.",
      importanceLevel: "High",
      learningResources: "Wireless Communications by Andrea Goldsmith."
    },
    {
      skillName: "Hardware Co-design & Memory Maps",
      description: "Bus protocols (AXI, AHB), memory allocations, direct memory access channels (DMA), and register mappings.",
      importanceLevel: "Medium",
      learningResources: "System-on-Chip design guidelines."
    },
    {
      skillName: "Device Driver Testing",
      description: "Validation checklists, logic trace analyzers, Oscilloscopes, and regression scripts on embedded boards.",
      importanceLevel: "Medium",
      learningResources: "Embedded Software Testing guidelines."
    },
    {
      skillName: "C/C++ Low Level Programming",
      description: "Bitwise calculations, memory barriers, pointers alignment, and low footprint assembly controls.",
      importanceLevel: "High",
      learningResources: "Embedded C/C++ manuals."
    }
  ],
  "paypal": [
    {
      skillName: "DSA",
      description: "Sorting lists, binary tree allocations, graph routes, and dynamic arrays optimization.",
      importanceLevel: "High",
      learningResources: "LeetCode standard playlists."
    },
    {
      skillName: "Java Spring Boot Microservices",
      description: "High concurrency APIs, Spring Security frameworks, MVC patterns, dependency injections, and thread pools.",
      importanceLevel: "High",
      learningResources: "Official Spring documentation frameworks."
    },
    {
      skillName: "REST & GraphQL API Engineering",
      description: "Defining correct requests endpoints, payload sizing limits, and API version controlling standards.",
      importanceLevel: "High",
      learningResources: "Web API Design guidelines (Apigee)."
    },
    {
      skillName: "Cybersecurity, JWT, & Fraud Prevention",
      description: "Cryptographic signing with JWTs, oauth scopes, data encryption rules, and transaction validation frameworks.",
      importanceLevel: "Medium",
      learningResources: "OAuth 2.0 in Action guides."
    },
    {
      skillName: "PostgreSQL & Transaction Integrity",
      description: "Deep query optimization, locking limits, relational schema structures, indexing, and ACID compliance.",
      importanceLevel: "High",
      learningResources: "PostgreSQL Administration books."
    },
    {
      skillName: "System Design & Message Queues",
      description: "Transaction buffering backends, message distribution with RabbitMQ/Kafka, and distributed system design.",
      importanceLevel: "Medium",
      learningResources: "System Design Interview prep guidelines."
    }
  ],
  "salesforce": [
    {
      skillName: "DSA",
      description: "Standard searching and sorting patterns, hash lists, list manipulations and memory optimization patterns.",
      importanceLevel: "Medium",
      learningResources: "Introduction to Algorithms, HackerRank practice."
    },
    {
      skillName: "Cloud SaaS Architectures & Multitenancy",
      description: "Multitenant resource sharing models, data segregation, metadata-driven execution, and API governance policies.",
      importanceLevel: "High",
      learningResources: "Salesforce Architect Core certifications."
    },
    {
      skillName: "APEX & Visualforce Development",
      description: "OOP Apex language, trigger triggers execution loops, query maps (SOQL/SOSL), and performance guidelines.",
      importanceLevel: "High",
      learningResources: "Apex Developer official manual guides."
    },
    {
      skillName: "Lightning Web Components (LWC) & JS",
      description: "Modern JavaScript (ES6+), Web Component standards, shadow DOM layouts, data binding, and performance optimizations.",
      importanceLevel: "High",
      learningResources: "Lightning Web Components Developer Guide."
    },
    {
      skillName: "SQL, SOQL, & Database Logic",
      description: "Writing structural queries, SOQL performance, relationship relationships queries, custom database indexing.",
      importanceLevel: "Medium",
      learningResources: "Salesforce Database queries documentation."
    },
    {
      skillName: "Integration APIs & REST/SOAP",
      description: "Connected system configurations, RESTful integrations, OAuth authorization, secure endpoints.",
      importanceLevel: "Medium",
      learningResources: "Salesforce Integration Architecture manuals."
    }
  ],
  "uber": [
    {
      skillName: "DSA",
      description: "Dynamic programs, graph network algorithms (Dijkstra, A* routes), geospatial indexing, and arrays optimization.",
      importanceLevel: "High",
      learningResources: "LeetCode Top Graph Lists."
    },
    {
      skillName: "System Design (Scalable Microservices)",
      description: "Designing high fidelity, ultra low latency distributed geo-systems, load balancing routing, database sharding.",
      importanceLevel: "High",
      learningResources: "Uber Engineering blog, Systems Architecture blueprints."
    },
    {
      skillName: "Go / Golang Backend Programming",
      description: "Concurrent routines (Goroutines), channels, garbage collector tuning, and server-side scripting.",
      importanceLevel: "High",
      learningResources: "The Go Programming Language (Alan Donovan)."
    },
    {
      skillName: "Geofencing & Real-Time Coordinates",
      description: "Spatial search structures (S2, H3 index grids), coordinate tracking matrices, and WebSocket triggers.",
      importanceLevel: "High",
      learningResources: "Spatial Data Indexing guides."
    },
    {
      skillName: "Redis In-Memory caching",
      description: "Fast read/write key operations, cache store layouts, eviction policies, and transient state caches.",
      importanceLevel: "Medium",
      learningResources: "Official Redis Learn portal."
    },
    {
      skillName: "Kafka Distributed Event Streaming",
      description: "Message publish/subscribe loops, delivery confirmations, partitioning queues, and streaming pipelines.",
      importanceLevel: "Medium",
      learningResources: "Kafka: The Definitive Guide."
    }
  ],
  "atlassian": [
    {
      skillName: "DSA",
      description: "Standard sorting lists, trees representations, search optimization parameters, and memory boundaries.",
      importanceLevel: "High",
      learningResources: "CTCI standard tracks, NeetCode lists."
    },
    {
      skillName: "Java & Kotlin backend",
      description: "Enterprise application design, JVM performance metrics, Spring Web framework configurations, and data object models.",
      importanceLevel: "High",
      learningResources: "Modern Enterprise Java architectures."
    },
    {
      skillName: "React, Redux, & UI Engineering",
      description: "Dynamic frontend engineering, styled components, state management stores, and web profiling techniques.",
      importanceLevel: "High",
      learningResources: "Atlassian Design System developer guides."
    },
    {
      skillName: "API Integration Architectures",
      description: "Designing clean REST and GraphQL endpoints, data loaders, webhooks, and secure authorization APIs.",
      importanceLevel: "Medium",
      learningResources: "RESTful Web Services APIs books."
    },
    {
      skillName: "CI/CD pipelines & Git Workflow",
      description: "Branching policies, automated testing scripts, container images compiling, Docker containers, and Bitbucket pipelines.",
      importanceLevel: "Medium",
      learningResources: "CI/CD Best Practices manuals."
    },
    {
      skillName: "System Design (Collaborative Tools)",
      description: "Real-time document synchronization, operational transformation protocols, concurrency controls, and CDN delivery channels.",
      importanceLevel: "High",
      learningResources: "Designing Collaborative Web Software blogs."
    }
  ],
  "sap": [
    {
      skillName: "DSA",
      description: "Sorting lists, array partitions, hashing operations, search complexity parameters.",
      importanceLevel: "Medium",
      learningResources: "Standard Algorithms Guide."
    },
    {
      skillName: "ABAP ERP Language",
      description: "Procedural and Object Oriented ABAP programming, custom tables, BAPIs, and user enhancements scripting.",
      importanceLevel: "High",
      learningResources: "SAP ABAP Learning Hub references."
    },
    {
      skillName: "SAP HANA & SQL Databases",
      description: "High performance column-store databases, advanced SQL syntax rules, database views, and memory-centric queries.",
      importanceLevel: "High",
      learningResources: "SAP HANA SQL reference guides."
    },
    {
      skillName: "System Design (Enterprise Resource Suite)",
      description: "Highly scalable modular business systems, inventory ledgers, tax algorithms, and database consistency parameters.",
      importanceLevel: "High",
      learningResources: "ERP Architecture and Integrations frameworks."
    },
    {
      skillName: "Enterprise Java & Spring Framework",
      description: "Microservices design patterns, Spring Boot pipelines, Hibernate integrations, and secure business APIs.",
      importanceLevel: "Medium",
      learningResources: "Spring Boot Enterprise patterns."
    },
    {
      skillName: "Fiori UI5 Web Componentry",
      description: "Model-View-Controller patterns in SAPUI5, custom web component controls, REST API consumption, CSS styling.",
      importanceLevel: "Medium",
      learningResources: "SAP Developer Tutorials (Fiori/UI5)."
    }
  ],
  "vmware": [
    {
      skillName: "DSA",
      description: "Binary indexes, low level list loops, memory caches, and tree traversals under CPU limits.",
      importanceLevel: "High",
      learningResources: "CLRS Standard manual reference."
    },
    {
      skillName: "Hypervisors & Virtualization",
      description: "Type-1 hypervisor architecture (ESXi), virtualization layers, vCPU states, memory overcommit, and hardware emulation.",
      importanceLevel: "High",
      learningResources: "Virtualization Technology internals textbooks."
    },
    {
      skillName: "Kernels & Linux Systems Programming",
      description: "Linux system APIs, system calls, multi-threaded mutexes, low level I/O buffers, and file system block interfaces.",
      importanceLevel: "High",
      learningResources: "Advanced Programming in the UNIX Environment."
    },
    {
      skillName: "Go & C++ Programming",
      description: "C++ STL containers, Go concurrent channels, pointer safety, garbage collectors mechanisms, compilers.",
      importanceLevel: "High",
      learningResources: "C++ Core Guidelines & Go specifications."
    },
    {
      skillName: "Kubernetes / Tanzu orchestrator",
      description: "Container virtualization, clustering pod controllers, Kubernetes API controllers, custom networks, and storage storage.",
      importanceLevel: "Medium",
      learningResources: "Kubernetes Up and Running (O'Reilly)."
    },
    {
      skillName: "Distributed Block Datastores",
      description: "RAID controllers rules, SAN/NAS networking, distributed storage replication engines, and virtual file systems (VMFS).",
      importanceLevel: "Medium",
      learningResources: "Storage Area Networks textbooks."
    }
  ],
  "servicenow": [
    {
      skillName: "DSA",
      description: "Sorting maps, string search indices, tree structures, array buffers.",
      importanceLevel: "Medium",
      learningResources: "Basic Algorithm Designs checklists."
    },
    {
      skillName: "GlideScripting & ServiceNow Workflows",
      description: "GlideRecord queries, Client Scripts, Business Rules, UI Actions, and custom workflow development configurations.",
      importanceLevel: "High",
      learningResources: "ServiceNow Developer Portal courses."
    },
    {
      skillName: "JavaScript, CSS, & Web components",
      description: "Modern ES6 Javascript execution, CSS styles, custom portal designs, DOM events, and client-side scripts.",
      importanceLevel: "High",
      learningResources: "MDN CSS layout tutorials."
    },
    {
      skillName: "Web services, REST API, & ITIL Basics",
      description: "ITIL service incident workflows, REST endpoints integrations, OAuth authorization, secure connections protocols.",
      importanceLevel: "Medium",
      learningResources: "ITIL 4 Foundations specifications guides."
    },
    {
      skillName: "Relational Schema & MySQL",
      description: "Database table structures, relational references fields, indexing fields, and SQL queries performance.",
      importanceLevel: "Medium",
      learningResources: "SQL Standard Tutorial modules."
    },
    {
      skillName: "UI Builder & Dashboard Creation",
      description: "Building custom client panels using UI builder templates, analytical charts, widgets configuration, workspace layouts.",
      importanceLevel: "Medium",
      learningResources: "ServiceNow ServiceNow System Administration paths."
    }
  ],
  "zoho": [
    {
      skillName: "DSA",
      description: "Data organization maps: linked loops, tree matrices, sorting optimization parameters.",
      importanceLevel: "Medium",
      learningResources: "LeetCode list structures."
    },
    {
      skillName: "Core Java Web Software",
      description: "JVM memory profiling, multithreading, servlet configurations, JDBC connections, and modular app design.",
      importanceLevel: "High",
      learningResources: "Java Fundamentals textbooks."
    },
    {
      skillName: "Vanilla JS, Custom DOM Frameworks",
      description: "Lightweight dynamic web design without massive frameworks, DOM event triggers, AJAX queries, and clean rendering.",
      importanceLevel: "High",
      learningResources: "Eloquent JavaScript (Marijn Haverbeke)."
    },
    {
      skillName: "MySQL Database Analysis",
      description: "Index creation, complex table joins, transaction controls, subqueries, and execution tuning parameters.",
      importanceLevel: "High",
      learningResources: "MySQL Reference Manual guides."
    },
    {
      skillName: "Multi-tenant cloud logic",
      description: "Custom data partition indexes, shared hosting software guidelines, cloud application scalability.",
      importanceLevel: "Medium",
      learningResources: "SaaS Multi-tenant blueprints."
    },
    {
      skillName: "RESTful APIs & SDK endpoints",
      description: "Building developer integrations, authentication strategies, rate limiting rules, and JSON payload structures.",
      importanceLevel: "Medium",
      learningResources: "REST-API Best Practices guides."
    }
  ],

  // --- Service-Based (19) ---
  "tcs": [
    {
      skillName: "SQL & Database Fundamentals",
      description: "Basic CRUD operations, JOINS, aggregation functions, table structures, and simple database keys.",
      importanceLevel: "High",
      learningResources: "W3Schools SQL Tutorial, Mode Analytics."
    },
    {
      skillName: "Java & J2EE Core",
      description: "OOP concepts, exception handling, collections framework, and basic multithreading in Java.",
      importanceLevel: "High",
      learningResources: "Java Programming Masterclass, TCS iON Learning Hub."
    },
    {
      skillName: "Aptitude & Quantitative Reasoning",
      description: "Numerical computation, logical patterns, data interpretation, and quantitative problem-solving loops.",
      importanceLevel: "High",
      learningResources: "IndiaBIX Quantitative Aptitude sections, R.S. Aggarwal."
    },
    {
      skillName: "Code Tracing & Basic Web CSS",
      description: "Reading loop outcomes, tracking scope logic, implementing styling templates with CSS and HTML5.",
      importanceLevel: "Medium",
      learningResources: "freeCodeCamp Responsive CSS pathways."
    },
    {
      skillName: "Professional Communications & Soft Skills",
      description: "Effective verbal communication, client coordination dynamics, clear message drafting, email standards.",
      importanceLevel: "Medium",
      learningResources: "Business Communications training modules."
    }
  ],
  "infosys": [
    {
      skillName: "OOPs Concepts (Java/C#)",
      description: "Pillars of OOP: abstraction, encapsulation, inheritance, polymorphism, and modular class structure design.",
      importanceLevel: "High",
      learningResources: "Java Core guides, Infosys Springboard courses."
    },
    {
      skillName: "Python Programming Language Basics",
      description: "Python data structures, loops, functions, file handlers, and common libraries like pandas or sys.",
      importanceLevel: "High",
      learningResources: "Python for Everybody (Charles Severance)."
    },
    {
      skillName: "Aptitude & Logical Reasoning",
      description: "Logical reasoning arrays, puzzles, math metrics, series decoding, and analytical reasoning charts.",
      importanceLevel: "High",
      learningResources: "PrepInsta, FacePrep reasoning tutorials."
    },
    {
      skillName: "Software Engineering Principles & SDLC",
      description: "Waterfall vs Agile frameworks, software development lifecycles, and testing strategies (unit, integration).",
      importanceLevel: "Medium",
      learningResources: "Software Engineering book by Ian Sommerville."
    },
    {
      skillName: "Database Management Systems (DBMS)",
      description: "Relational database terms, key configurations, entity diagrams, Normalization algorithms (1NF/2NF/3NF).",
      importanceLevel: "Medium",
      learningResources: "DBMS Course by GeeksforGeeks."
    }
  ],
  "wipro": [
    {
      skillName: "C++ and Java Core",
      description: "Simple syntax execution, dynamic variables, compiler mechanics, arrays, functions, and standard class scopes.",
      importanceLevel: "High",
      learningResources: "Wipro TalentNext training modules, codecademy learn paths."
    },
    {
      skillName: "SQL & Database Operations",
      description: "Accessing databases tables, executing simple updates, grouping aggregates, and verifying reference indices.",
      importanceLevel: "High",
      learningResources: "W3Schools SQL, Khan Academy databases courses."
    },
    {
      skillName: "Aptitude & Mental Agility",
      description: "Quantitative arithmetic, speed tests, verbal comprehension tests, and mental logic challenges.",
      importanceLevel: "High",
      learningResources: "IndiaBIX quantitative sections, standard placement booklets."
    },
    {
      skillName: "Basic Web Tech (HTML, CSS, JS)",
      description: "Creating responsive web templates, simple layout styling, form validation actions using JS.",
      importanceLevel: "Medium",
      learningResources: "MDN Web Development Beginning Course."
    },
    {
      skillName: "Cloud Infrastructure Foundation Courses",
      description: "Basic properties of virtualization, AWS or Azure cloud features, standard shared service environments.",
      importanceLevel: "Medium",
      learningResources: "Cloud Practitioner foundation paths."
    }
  ],
  "hcltech": [
    {
      skillName: "Java & Spring Boot Framework Core",
      description: "Developing spring microservices, dependency injecting, annotations, and accessing database repositories.",
      importanceLevel: "High",
      learningResources: "Spring Framework guides, Baeldung tutorials."
    },
    {
      skillName: "Infrastructure Management Services & ITIL",
      description: "Enterprise system monitoring controls, server maintenance protocols, and SLA incident resolutions.",
      importanceLevel: "High",
      learningResources: "ITIL 4 foundation courseware."
    },
    {
      skillName: "SQL & Schema Query Writing",
      description: "Schema relations, subqueries structures, views creation, and optimizing execution metrics.",
      importanceLevel: "Medium",
      learningResources: "GeeksforGeeks SQL archives."
    },
    {
      skillName: "Professional Analytical Skills",
      description: "Interpreting complex project blueprints, system logs tracking, functional design specifications.",
      importanceLevel: "Medium",
      learningResources: "Analytical Engineering booklets."
    },
    {
      skillName: "Code Correction & Bug Inspection",
      description: "Tracking compile errors, inspecting runtime exceptions, and implementing code patch solutions.",
      importanceLevel: "Medium",
      learningResources: "Software testing and debugging checklists."
    }
  ],
  "tech-mahindra": [
    {
      skillName: "Telecommunication Networks (LTE, VoIP, IP Protocol)",
      description: "Telecommunication system hierarchies, OSI layers, telecom protocol routing, VoIP controls, and packet networks.",
      importanceLevel: "High",
      learningResources: "Telecommunication Networks basics literature."
    },
    {
      skillName: "Java / Python Core",
      description: "Basic programming frameworks, standard objects collections, logical loop constructs.",
      importanceLevel: "High",
      learningResources: "Sololearn Java/Python pathways."
    },
    {
      skillName: "Database Management Systems & SQL Queries",
      description: "DB table setup structures, relational foreign keys, writing JOIN commands, indexes.",
      importanceLevel: "High",
      learningResources: "Standard SQL textbooks guides."
    },
    {
      skillName: "Aptitude & Quantitative Logic rounds",
      description: "Quantitative mathematical assessments, percentage and ratio maths, logic puzzles.",
      importanceLevel: "High",
      learningResources: "R.S. Aggarwal Quant guides, IndiaBIX."
    },
    {
      skillName: "Web Technologies Core (HTML, CSS, JS)",
      description: "Page markup commands, stylesheets layout controls, client side javascript dynamics.",
      importanceLevel: "Medium",
      learningResources: "W3Schools Web Development paths."
    }
  ],
  "accenture": [
    {
      skillName: "High-level Software Consulting Protocols",
      description: "Gathering project requirements, drafting software layouts, estimating development timelines, client relations.",
      importanceLevel: "High",
      learningResources: "Accenture Software Engineering learning materials."
    },
    {
      skillName: "Cloud Computing Foundations (AWS/Azure/GCP)",
      description: "Cloud service types (SaaS, PaaS, IaaS), core virtualization systems, and simple database instances.",
      importanceLevel: "High",
      learningResources: "Cloud Fundamentals certs."
    },
    {
      skillName: "JavaScript Frameworks (Angular/React) basics",
      description: "Responsive building structures, front-end state mechanisms, model binding controls, CSS framework styling.",
      importanceLevel: "High",
      learningResources: "React Dev documentation / Angular Tutorials."
    },
    {
      skillName: "Problem Solving & Case Study Logic Analysis",
      description: "Evaluating complex business matrices, designing architectural workflows, solving system problems.",
      importanceLevel: "Medium",
      learningResources: "Case Study Interview prep guides."
    },
    {
      skillName: "Enterprise Architecture Concepts",
      description: "System topologies, high integration protocols, service-based communication channels, security guidelines.",
      importanceLevel: "Medium",
      learningResources: "TOGAF basics specifications."
    }
  ],
  "cognizant": [
    {
      skillName: "C# & .NET Core or Java J2EE",
      description: "Writing enterprise scalable application logic using popular framework options.",
      importanceLevel: "High",
      learningResources: "Microsoft/Oracle core developer tracks."
    },
    {
      skillName: "Relational Databases & SQL Operations",
      description: "Table schema creation, indices optimization, writing nested queries, processing data arrays.",
      importanceLevel: "High",
      learningResources: "Database Management Fundamentals courses."
    },
    {
      skillName: "Quantitative Reasoning & Technical MCQ skills",
      description: "Answering fast logical math MCQs, programming trace queries, and systems logic checklists.",
      importanceLevel: "High",
      learningResources: "HackerRank MCQs lists."
    },
    {
      skillName: "Web API Consumption Approaches",
      description: "Integrating APIs with frontend components, payload data handling, HTTP responses parsing.",
      importanceLevel: "Medium",
      learningResources: "REST API guidelines."
    },
    {
      skillName: "Testing & Agile Concepts Basics",
      description: "Developing clean test scenarios, tracking agile project velocity board layouts.",
      importanceLevel: "Medium",
      learningResources: "Agile Manifesto documentation links."
    }
  ],
  "capgemini": [
    {
      skillName: "Agile Methodology & Scrum Practices",
      description: "Scrum ceremonies standards, backlog grooming rules, story point estimations, sprint plans.",
      importanceLevel: "High",
      learningResources: "Scrum Alliance Developer guides."
    },
    {
      skillName: "Java, Spring, & Hibernate Framework Stack",
      description: "Object-Relational Mapping (ORM) configs, Spring Boot services, transaction boundaries.",
      importanceLevel: "High",
      learningResources: "Spring and Hibernate in Action manuals."
    },
    {
      skillName: "SQL Database Query and Tuning Concepts",
      description: "Relational table planning, join query strategies, query execution analysis indexes.",
      importanceLevel: "Medium",
      learningResources: "Advanced database tuning courseware."
    },
    {
      skillName: "Aptitude & Logical Assessment",
      description: "Logical pattern recognition, quantitative placements tests, quick reasoning checks.",
      importanceLevel: "High",
      learningResources: "IndiaBIX analytical test datasets."
    },
    {
      skillName: "Cloud Native Application Engineering",
      description: "Deploying applications as microservices, container settings configurations, basic CI/CD paths.",
      importanceLevel: "Medium",
      learningResources: "Cloud-Native computing basics guides."
    }
  ],
  "ibm": [
    {
      skillName: "Enterprise Mainframes & UNIX Operating System Core",
      description: "UNIX directory commands, security scripts, terminal shell commands, legacy virtualization options.",
      importanceLevel: "High",
      learningResources: "IBM Knowledge Center core UNIX guidelines."
    },
    {
      skillName: "Java & J2EE Middleware Coding",
      description: "Configuring middleware servers, enterprise javabeans models, transaction brokers setup.",
      importanceLevel: "High",
      learningResources: "IBM Developer certification books."
    },
    {
      skillName: "Cloud Infrastructure Fundamentals (IBM Cloud/RedHat OpenShift)",
      description: "Container clustering orchestration, Docker deployments, OpenShift pod setups, enterprise computing.",
      importanceLevel: "High",
      learningResources: "RedHat Developer OpenShift training."
    },
    {
      skillName: "SQL & NoSQL Database Storage Foundations",
      description: "Db2 or SQL DB queries, NoSQL document databases models, secure configurations.",
      importanceLevel: "Medium",
      learningResources: "DB2 Database Administration references."
    },
    {
      skillName: "Distributed Architecture & Messaging Systems",
      description: "Enterprise Service Bus concepts, IBM MQ messaging middleware pipelines, asynchronous events.",
      importanceLevel: "Medium",
      learningResources: "Enterprise Messaging Architectures books."
    }
  ],
  "deloitte": [
    {
      skillName: "High-level business consulting & Advisory Logic",
      description: "Strategic business analysis, client communications, system integration feasibility checks.",
      importanceLevel: "High",
      learningResources: "Deloitte Careers Client Engagement models."
    },
    {
      skillName: "Project Management & SDLC Methodologies",
      description: "Project management timeline software, Agile vs Waterfall lifecycles, project lifecycle delivery rules.",
      importanceLevel: "High",
      learningResources: "PMI Project Management basics."
    },
    {
      skillName: "Relational Databases & SQL Script Execution",
      description: "Writing structural queries, analyzing dataset joins, reports generators scripting.",
      importanceLevel: "Medium",
      learningResources: "ModeSQL tutorials databases."
    },
    {
      skillName: "Cyber Risk, Auditing, & Cloud Security",
      description: "Evaluating framework risks, checking IAM authentication policies, vulnerability guidelines.",
      importanceLevel: "High",
      learningResources: "CompTIA Security+ study guides."
    },
    {
      skillName: "JavaScript Programming & Salesforce basics",
      description: "SaaS CRM configuration paradigms, basic dynamic scripts execution web actions.",
      importanceLevel: "Medium",
      learningResources: "Salesforce Trailhead Developer tracks."
    }
  ],
  "pwc": [
    {
      skillName: "Auditing & Compliance Control blue-prints",
      description: "Regulatory compliance structures (SOX, GDPR), technical audits checkpoints, logging regulations.",
      importanceLevel: "High",
      learningResources: "Operational Audit textbooks guides."
    },
    {
      skillName: "Relational Databases & SQL Scripting",
      description: "Query execution, data auditing techniques with SQL commands, relational integrity.",
      importanceLevel: "High",
      learningResources: "Relational databases verification guides."
    },
    {
      skillName: "Python Scripting & Data Analytics Fundamentals",
      description: "Writing scripts to parse audit log files, aggregations, formatting data visualizers.",
      importanceLevel: "Medium",
      learningResources: "Python for Data Analysis book."
    },
    {
      skillName: "System Integration Protocols (REST / SOAP)",
      description: "Enterprise connected systems interfaces, payload verification controls, Web Service endpoints.",
      importanceLevel: "Medium",
      learningResources: "REST vs SOAP protocols specs."
    },
    {
      skillName: "Risk Management frameworks",
      description: "Calculating system risks coefficients, security checklists validation, reporting layouts.",
      importanceLevel: "Medium",
      learningResources: "ISO 31000 Risk Management guides."
    }
  ],
  "ey": [
    {
      skillName: "Cybersecurity Audits & Identity Access Management (IAM)",
      description: "IAM role setups, single sign on protocols, active directory configurations, systems security checking.",
      importanceLevel: "High",
      learningResources: "Enterprise Access Security guidelines."
    },
    {
      skillName: "Relational Databases & SQL Analytics",
      description: "Writing data analytical query commands, generating database records structures reports.",
      importanceLevel: "High",
      learningResources: "Business analytics with SQL databases."
    },
    {
      skillName: "Microsoft Excel Macro Automation & VBA Scripting",
      description: "Developing automated calculations macros, VB scripting files, data cleansing scripts.",
      importanceLevel: "Medium",
      learningResources: "Advanced Excel macros training packages."
    },
    {
      skillName: "Enterprise Resource Planning (ERP) consulting",
      description: "Functional configurations, SAP / Oracle system modules tracking, custom database rules.",
      importanceLevel: "Medium",
      learningResources: "ERP Configuration guidelines journals."
    },
    {
      skillName: "Quantitative Aptitude & Client Management Logic",
      description: "Advanced numerical math, logic thinking parameters, presenting complex solutions.",
      importanceLevel: "High",
      learningResources: "Quantitative Aptitude standard programs."
    }
  ],
  "kpmg": [
    {
      skillName: "Transaction Security & Business Process Auditing",
      description: "Mapping process flows, checking validation logs, checking financial transactional traces.",
      importanceLevel: "High",
      learningResources: "Auditing Corporate Infrastructures books."
    },
    {
      skillName: "SQL Queries & Data Reporting Foundations",
      description: "Writing structural queries, grouping metrics indicators, output reporting configurations.",
      importanceLevel: "High",
      learningResources: "Microsoft SQL server query guides."
    },
    {
      skillName: "Python Scripting & Visualization tools (Tableau, PowerBI)",
      description: "Transforming datasets using Python, importing to Tableau/PowerBI, configuring charts dashboards.",
      importanceLevel: "Medium",
      learningResources: "Data visualization textbooks."
    },
    {
      skillName: "Advisory Case Analysis & Management Skills",
      description: "Problem diagnosis strategies, presenting technical insights clearly, management guidelines.",
      importanceLevel: "Medium",
      learningResources: "Strategic Consulting Case studies."
    },
    {
      skillName: "Core Web Technology Standards",
      description: "Understanding network ports configurations (HTTPS, SSH), basic web system layouts, REST patterns.",
      importanceLevel: "Medium",
      learningResources: "Web systems architectures foundations."
    }
  ],
  "dxc-technology": [
    {
      skillName: "Legacy Migration Practice & Mainframe Basics",
      description: "Configuring applications migrations from physical systems to cloud virtualized setups.",
      importanceLevel: "High",
      learningResources: "DXC Legacy Systems Upgrades manuals."
    },
    {
      skillName: "Windows Server & UNIX Systems Administration",
      description: "Server hardware administration, virtual directory setups, access logs checks, cron automation.",
      importanceLevel: "High",
      learningResources: "Windows Server Administration basics certs."
    },
    {
      skillName: "SQL Databases & Relational Schema Basics",
      description: "Creating table layouts, key constraints mapping, writing CRUD execution loops.",
      importanceLevel: "Medium",
      learningResources: "Relational databases designs models."
    },
    {
      skillName: "Basic Network Engineering & Security Firewalls",
      description: "Configuring network switch ports, routing rules, firewall packet inspections.",
      importanceLevel: "Medium",
      learningResources: "CCNA routing and switching manuals."
    },
    {
      skillName: "Multi-tier Java web application servers",
      description: "Deployment triggers on web application server environments (Tomcat, WebSphere).",
      importanceLevel: "Medium",
      learningResources: "Java Enterprise deployments manuals."
    }
  ],
  "ltimindtree": [
    {
      skillName: "Core OOP Programming (Java/C# / Python)",
      description: "Object structures blueprints creation, inheritance hierarchies, abstract coding implementations.",
      importanceLevel: "High",
      learningResources: "Programming Languages Foundations courses."
    },
    {
      skillName: "Database Management Systems & Advanced SQL Operations",
      description: "Optimizing relational storage databases, designing high schema mappings indexes.",
      importanceLevel: "High",
      learningResources: "SQL Database Management Systems Course."
    },
    {
      skillName: "React & Angular Web Front-Ends",
      description: "Configuring reactive components, styling layout interfaces, managing data stores transitions.",
      importanceLevel: "Medium",
      learningResources: "Front-end SPA architectures books."
    },
    {
      skillName: "REST API development using Spring Boot / Node Express",
      description: "Designing JSON APIs routes, parsing client queries, handling system exceptions records.",
      importanceLevel: "Medium",
      learningResources: "API Design frameworks tutorials."
    },
    {
      skillName: "Analytical Reasoning & Quantitative Aptitude",
      description: "Advanced numerical calculation tests, sequence decoding algorithms tasks, problem solving.",
      importanceLevel: "High",
      learningResources: "Placement papers test portfolios."
    }
  ],
  "mphasis": [
    {
      skillName: "Core Banking Systems & Financial Tech APIs",
      description: "Handling secure payment records parameters, financial logs trace mechanisms, transaction safety.",
      importanceLevel: "High",
      learningResources: "Core Fintech Architectures textbooks."
    },
    {
      skillName: "Java / J2EE Enterprise software development",
      description: "Building scalable backend microservices, exception handlers creation, multi threading designs.",
      importanceLevel: "High",
      learningResources: "J2EE Enterprise Architecture manuals."
    },
    {
      skillName: "Relational Database Management Systems & SQL Optimization",
      description: "Evaluating database performance plans, writing complex subqueries, tuning performance index triggers.",
      importanceLevel: "Medium",
      learningResources: "SQL tuning techniques references."
    },
    {
      skillName: "Cloud Platform Basics (Azure, AWS)",
      description: "Configuring cloud virtual systems, access authentication rules structures, object stores storage EC2.",
      importanceLevel: "Medium",
      learningResources: "Cloud certified basic courses."
    },
    {
      skillName: "Quality Assurance Testing & Automated Test Execution",
      description: "Developing robust system validation test blocks, scripting automated test loops (Selenium).",
      importanceLevel: "Medium",
      learningResources: "Software Quality Engineering courses."
    }
  ],
  "hexaware": [
    {
      skillName: "Robotic Process Automation (RPA Basics)",
      description: "Configuring automated execution bots, UiPath modules setup, software actions macros designs.",
      importanceLevel: "High",
      learningResources: "UiPath developer learning academy."
    },
    {
      skillName: "Manual & Automated Quality Assurance Testing Core",
      description: "Developing system bug traces, automated testing environments creation setups.",
      importanceLevel: "High",
      learningResources: "Automated Software Validation textbooks."
    },
    {
      skillName: "Database Management Systems and SQL Queries",
      description: "Table designs queries creation, basic index queries setups, writing JOIN loops.",
      importanceLevel: "Medium",
      learningResources: "Hexaware Technical Training books."
    },
    {
      skillName: "Java Core & Coding Syntax basics",
      description: "Object concepts coding syntax logic rules exceptions libraries lists configurations.",
      importanceLevel: "Medium",
      learningResources: "Java Beginning Certification courses."
    },
    {
      skillName: "Quantitative Aptitude and Verbal reasoning skills",
      description: "Math arithmetic assessments parameters checklists placement filters exercises.",
      importanceLevel: "High",
      learningResources: "Placement reasoning standard directories."
    }
  ],
  "persistent-systems": [
    {
      skillName: "RESTful Web Service Design & Production API Engineering",
      description: "Developing robust api layers, resource routes definitions, secure payload validation.",
      importanceLevel: "High",
      learningResources: "API Design Patterns book by JJ Geewax."
    },
    {
      skillName: "Core Java Coding with Multi-Threading principles",
      description: "Concurrent tasks loops, synchronized block scopes execution thread safety.",
      importanceLevel: "High",
      learningResources: "Java concurrency certified guides."
    },
    {
      skillName: "Databases (SQL, NoSQL basics)",
      description: "Entity structures configurations, NoSQL document collections planning query constraints.",
      importanceLevel: "Medium",
      learningResources: "Database Designs references."
    },
    {
      skillName: "Software Design Patterns & Refactoring Core",
      description: "Applying cleaner SOLID guidelines to existing code blocks, fixing legacy architectures.",
      importanceLevel: "Medium",
      learningResources: "Refactoring: Improving the Design of Existing Code."
    },
    {
      skillName: "UI Technologies (React, Node JS)",
      description: "Developing scalable Javascript applications, managing npm packages, styling responsive structures.",
      importanceLevel: "Medium",
      learningResources: "FullStackOpen modern web courses."
    }
  ],
  "virtusa": [
    {
      skillName: "Digital Software Engineering (Java or .NET frameworks)",
      description: "Designing enterprise web software applications utilizing standard frameworks options.",
      importanceLevel: "High",
      learningResources: "Enterprise Architecture books."
    },
    {
      skillName: "Database Management Systems (SQL queries & basic indexing)",
      description: "Writing structural query commands, optimizing index paths key constraints.",
      importanceLevel: "High",
      learningResources: "DBMS implementation guides."
    },
    {
      skillName: "Front-End Development (HTML, CSS, Bootstrap, Tailwind)",
      description: "Creating client views templates, styling elements borders spacing responsively.",
      importanceLevel: "Medium",
      learningResources: "Frontend standard paths core HTML."
    },
    {
      skillName: "Software Testing Methodologies & Automation Code",
      description: "Developing validation checks, automated code coverage tracking unit testing.",
      importanceLevel: "Medium",
      learningResources: "Modern Software Testing practices."
    },
    {
      skillName: "Analytical Thinking & Technical MCQ prep",
      description: "Solving logical reasoning math questions under timing parameters.",
      importanceLevel: "High",
      learningResources: "Technical Placement testing directories."
    }
  ],

  // --- Startups (10) ---
  "flipkart": [
    {
      skillName: "Distributed Systems, Scalability, & Concurrency Coding",
      description: "Designing scalable high frequency APIs, handling concurrent requests race limits, memory optimizations.",
      importanceLevel: "High",
      learningResources: "Designing Distributed Systems book."
    },
    {
      skillName: "Key Data Structures & High-Speed Algorithmic Performance",
      description: "Mastery of advanced algorithmic design, caching queues trees structures optimization.",
      importanceLevel: "High",
      learningResources: "Advanced Competitive Programming datasets."
    },
    {
      skillName: "Java Core & Spring Cloud Frameworks",
      description: "Spring Boot microservices configurations, distributed tracing setups database connectors.",
      importanceLevel: "Medium",
      learningResources: "Spring Cloud guides Baeldung."
    },
    {
      skillName: "Message Queues (Kafka) & caching mechanisms (Redis)",
      description: "Asynchronous task distributions, publish loops queues, caching keys arrays values.",
      importanceLevel: "Medium",
      learningResources: "Kafka & Redis official cloud manuals."
    },
    {
      skillName: "Microservices Design & API Gateway operations",
      description: "API routing control configurations, gateway secure authentication metrics checks.",
      importanceLevel: "Medium",
      learningResources: "Microservices Patterns book by Chris Richardson."
    }
  ],
  "swiggy": [
    {
      skillName: "Node.js & Go Backend Web Services",
      description: "Developing ultra fast asynchronous backend routes API handlers using Express / Go.",
      importanceLevel: "High",
      learningResources: "Node JS design systems, Go Web programming."
    },
    {
      skillName: "Microservices Security, Resilience, & API Routing",
      description: "Circuit breaker design patterns, secure JWT authenticating pipelines.",
      importanceLevel: "High",
      learningResources: "System Design blueprints."
    },
    {
      skillName: "Real-Time Geo-Coordinate Calculation & PubSub Streams",
      description: "Tracking delivery coordinates arrays spatial search queries WebSocket triggers.",
      importanceLevel: "High",
      learningResources: "Geospatial calculations math models."
    },
    {
      skillName: "Redis In-Memory Caching & SQL Data consistency",
      description: "Eviction policies logic, high speed reading of cache keys tables synchronizer.",
      importanceLevel: "Medium",
      learningResources: "Redis design patterns."
    },
    {
      skillName: "React Native or Android Native Client Architectures",
      description: "Developing high performance responsive mobile components state tracking layout.",
      importanceLevel: "Medium",
      learningResources: "React Native official courses."
    }
  ],
  "zomato": [
    {
      skillName: "High Performance Node.js & Python APIs",
      description: "Asynchronous backend loops, scale routing designs data compression formats.",
      importanceLevel: "High",
      learningResources: "Node.js Performance Optimization blogs."
    },
    {
      skillName: "Elasticsearch Engine searching, filtering & indexing",
      description: "Custom searching indices, full text search capabilities scoring metrics.",
      importanceLevel: "High",
      learningResources: "Elasticsearch Complete Guide Udemy."
    },
    {
      skillName: "Redis Caching & MySQL Database management",
      description: "MySQL database optimizations, query speed tracking, using caching layers.",
      importanceLevel: "Medium",
      learningResources: "MySQL high performance guides."
    },
    {
      skillName: "Scalable Cloud Architectures (AWS, CDN Optimization)",
      description: "Geo distribution streaming CDN edge node configs AWS architecture layouts.",
      importanceLevel: "Medium",
      learningResources: "AWS Cloud Deployment guidelines."
    },
    {
      skillName: "Responsive Mobile Web Interfaces",
      description: "Developing responsive layout states, touch areas sizing, lightweight elements rendering.",
      importanceLevel: "Medium",
      learningResources: "Responsive Web design guidelines."
    }
  ],
  "razorpay": [
    {
      skillName: "Payments SDK Integration & Webhooks management",
      description: "Handling asynchronous payment status callbacks hooks validations signature checking.",
      importanceLevel: "High",
      learningResources: "Razorpay Developer documentation portals."
    },
    {
      skillName: "Java, PHP (Laravel), or Node.js Payments Backend",
      description: "Developing secure payment endpoint logic, exception logs monitoring transaction checks.",
      importanceLevel: "High",
      learningResources: "Modern PHP / Spring Framework guides."
    },
    {
      skillName: "Database Transactions, ACID Properties, & Idempotency Rules",
      description: "Ensuring idempotency key evaluations, locking databases rows to block repeat billing.",
      importanceLevel: "High",
      learningResources: "Database ACID systems theory."
    },
    {
      skillName: "REST API Security standards (OAuth2, JWT, SSL)",
      description: "Secure data transport regulations, configuring security headers authentication schemes.",
      importanceLevel: "Medium",
      learningResources: "API Security guidelines checklists."
    },
    {
      skillName: "Clean React.js Checkout UI components",
      description: "Optimized checkout modal design, touch inputs, high contrast elements responsive layouts.",
      importanceLevel: "Medium",
      learningResources: "React Front-end Design patterns."
    }
  ],
  "phonepe": [
    {
      skillName: "Massive Scale Event-Driven Java/Go Architecture",
      description: "Asynchronous event brokers, message handlers setup high throughput queue nodes.",
      importanceLevel: "High",
      learningResources: "Event-driven Systems Architecture."
    },
    {
      skillName: "Distributed ACID Database Transactions & UPI protocol Specs",
      description: "UPI protocol communication rules, payment transaction synchronizing across distinct banks.",
      importanceLevel: "High",
      learningResources: "NPCI UPI Developers Guides."
    },
    {
      skillName: "High Availability & Multi-Server Load Balancing Routing",
      description: "Server clustering architectures, DNS load balancers configurations, failover backups plans.",
      importanceLevel: "Medium",
      learningResources: "High availability networking guides."
    },
    {
      skillName: "Microservices Performance Monitoring & Site Security",
      description: "System latency dashboards setup, monitoring endpoint failures anomaly checks.",
      importanceLevel: "Medium",
      learningResources: "Prometheus & Grafana tracking courses."
    },
    {
      skillName: "Android, iOS, or React Native Mobile Frameworks",
      description: "Scale mobile development design patterns, state containment, offline mode fallbacks.",
      importanceLevel: "Medium",
      learningResources: "Mobile System engineering checklists."
    }
  ],
  "freshworks": [
    {
      skillName: "Ruby on Rails, Node.js, or Java Multi-instance SaaS",
      description: "Developing scalable multi instance web applications CRM software schemas.",
      importanceLevel: "High",
      learningResources: "Ruby on Rails Guides, Node.js paradigms."
    },
    {
      skillName: "REST API development & Webhook integration",
      description: "Connecting external systems channels, REST API formats versions validations.",
      importanceLevel: "High",
      learningResources: "Designing Web APIs models."
    },
    {
      skillName: "Clean frontend engineering in Ember.js, React, or Vue",
      description: "UI components architecture state binding routing components dynamic rendering.",
      importanceLevel: "Medium",
      learningResources: "Modern Javascript Libraries tutorials."
    },
    {
      skillName: "Multi-tenant Database design & SQL Optimization",
      description: "Segregating databases records across clients custom indexing query speed maps.",
      importanceLevel: "Medium",
      learningResources: "SaaS database custom schemas."
    },
    {
      skillName: "AWS Cloud services & continuous integration (CI) pipelines",
      description: "Configuring EC2 machines, AWS Aurora instances orchestration CI testing automated loops.",
      importanceLevel: "Medium",
      learningResources: "AWS SaaS Solutions Blueprints."
    }
  ],
  "meesho": [
    {
      skillName: "Highly scalable Python, Node.js, or Java Microservices",
      description: "Scale backend systems parsing concurrent orders creation inventory calculations.",
      importanceLevel: "High",
      learningResources: "Scale Systems Engineering textbooks."
    },
    {
      skillName: "Elasticsearch, Redis, and high-performance MongoDB/MySQL",
      description: "Configuring cache layers key storage structures NoSQL datastores indexing queries.",
      importanceLevel: "High",
      learningResources: "MongoDB university database courses."
    },
    {
      skillName: "Social Commerce recommendation algorithms & Data Pipelines",
      description: "Recommendation sorting filters, user activity data streaming processing pipelines.",
      importanceLevel: "Medium",
      learningResources: "Data Pipelines & Recommender Systems guides."
    },
    {
      skillName: "React JS Web app & lightweight Mobile frameworks",
      description: "Creating light responsive views templates loading elements fast over low bandwidth networks.",
      importanceLevel: "Medium",
      learningResources: "Frontend performance checklists."
    },
    {
      skillName: "AWS Infrastructure & CDN Edge Caching config",
      description: "Caching retail catalog images on Edge locations CDN route setups S3 buckets.",
      importanceLevel: "Medium",
      learningResources: "AWS Cloud Delivery pathways."
    }
  ],
  "cred": [
    {
      skillName: "Node.js, Go, or Ruby backend Microservices",
      description: "Asynchronous backend logic multi task thread operations design REST servers.",
      importanceLevel: "High",
      learningResources: "Backend Microservices design patterns."
    },
    {
      skillName: "Elegant React Native, Flutter, or Swift Mobile Engineering",
      description: "Premium visual transitions, rendering controls custom animations frameworks touch dynamics.",
      importanceLevel: "High",
      learningResources: "React Native Animations guides."
    },
    {
      skillName: "Redis Caching, PostgreSQL Databases, & transactional safety",
      description: "Evaluating table lock times transactional safety ACID controls indexing tables query plans.",
      importanceLevel: "Medium",
      learningResources: "PostgreSQL Administration books."
    },
    {
      skillName: "API Security, Tokenization, & Third-Party Financial API Integrations",
      description: "Card credentials tokenization regulations secure bank endpoint authorization loops.",
      importanceLevel: "Medium",
      learningResources: "Fintech Security guidelines."
    },
    {
      skillName: "System Performance Tuning & Low Latency Queries",
      description: "Benchmarking execution velocities optimization loops server scale patterns caching structures.",
      importanceLevel: "Medium",
      learningResources: "High Performance Web Systems books."
    }
  ],
  "groww": [
    {
      skillName: "High-Performance Java & Spring Boot API Backends",
      description: "Scaling fintech web engines multi thread processing safety exception logs tracking.",
      importanceLevel: "High",
      learningResources: "Spring Boot Certification courses manual."
    },
    {
      skillName: "Financial Transaction Security, Encryption, & Bank Integration Specs",
      description: "Data cryptography regulations (AES/RSA) banking networks routing guidelines secure channels.",
      importanceLevel: "High",
      learningResources: "Financial Software Cryptography guides."
    },
    {
      skillName: "React.js Web Front-ends & Mobile App Architectures",
      description: "Building responsive charts interfaces state management pools dynamic real-time tables.",
      importanceLevel: "Medium",
      learningResources: "Mastering React state managers."
    },
    {
      skillName: "SQL & NoSQL Databases (PostgreSQL, Redis)",
      description: "Database transaction isolated state indexes creation cache key maps performance.",
      importanceLevel: "Medium",
      learningResources: "PostgreSQL DBA tutorials indexes."
    },
    {
      skillName: "Live Portfolio tracking, calculations, & data streaming pipelines",
      description: "Dynamic stock calculus pipelines WebSockets broadcast setups concurrency controls.",
      importanceLevel: "Medium",
      learningResources: "Real-time streaming architectures."
    }
  ],
  "myntra": [
    {
      skillName: "Node JS & Java microservices development",
      description: "Developing robust e-commerce services catalog API endpoints order processing layers.",
      importanceLevel: "High",
      learningResources: "NodeJS and Java microservices guidelines."
    },
    {
      skillName: "Search, Filter, & recommendation indexes (Elasticsearch)",
      description: "Designing product catalog search structures filtering attributes indexes weighting.",
      importanceLevel: "High",
      learningResources: "Elasticsearch retail scale guides."
    },
    {
      skillName: "React JS & React Native UI Engineering",
      description: "Developing visual fashion recommendation layouts smooth product galleries touch elements.",
      importanceLevel: "Medium",
      learningResources: "Advanced Frontend layouts techniques."
    },
    {
      skillName: "Distributed Caching (Redis) & high data write SQL instances",
      description: "Session data containment caches SQL server write optimizations clustering configs.",
      importanceLevel: "Medium",
      learningResources: "E-commerce scales database designs."
    },
    {
      skillName: "CI/CD & AWS Automated deployments",
      description: "Branch pipelines, automatic tests deployment cycles AWS elastic scaling setups.",
      importanceLevel: "Medium",
      learningResources: "DevOps automation on AWS."
    }
  ]
};

export const skillResources: Record<string, {
  learningResources: { title: string; url: string }[];
  practiceResources: { title: string; url: string }[];
  estimatedHours: number;
}> = {
  "DSA": {
    learningResources: [
      { title: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" },
      { title: "Striver A2Z Sheet", url: "https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/" }
    ],
    practiceResources: [
      { title: "LeetCode", url: "https://leetcode.com/problemset/" },
      { title: "Codeforces", url: "https://codeforces.com/problemset" }
    ],
    estimatedHours: 120
  },
  "System Design": {
    learningResources: [
      { title: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      { title: "ByteByteGo", url: "https://bytebytego.com" }
    ],
    practiceResources: [
      { title: "Design Gurus", url: "https://www.designgurus.io" },
      { title: "Excalidraw", url: "https://excalidraw.com" }
    ],
    estimatedHours: 80
  },
  "C++": {
    learningResources: [
      { title: "LearnCpp", url: "https://www.learncpp.com" },
      { title: "cppreference", url: "https://en.cppreference.com" }
    ],
    practiceResources: [
      { title: "HackerRank C++", url: "https://www.hackerrank.com/domains/cpp" },
      { title: "LeetCode", url: "https://leetcode.com" }
    ],
    estimatedHours: 60
  },
  "Java": {
    learningResources: [
      { title: "Oracle Java Documentation", url: "https://docs.oracle.com/en/java/" },
      { title: "Baeldung Java", url: "https://www.baeldung.com" }
    ],
    practiceResources: [
      { title: "HackerRank Java", url: "https://www.hackerrank.com/domains/java" },
      { title: "LeetCode", url: "https://leetcode.com" }
    ],
    estimatedHours: 60
  },
  "Python": {
    learningResources: [
      { title: "Python Documentation", url: "https://docs.python.org/3/" },
      { title: "Real Python", url: "https://realpython.com" }
    ],
    practiceResources: [
      { title: "HackerRank Python", url: "https://www.hackerrank.com/domains/python" },
      { title: "LeetCode", url: "https://leetcode.com" }
    ],
    estimatedHours: 50
  },
  "Operating Systems": {
    learningResources: [
      { title: "Operating Systems: Three Easy Pieces", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
      { title: "GeeksforGeeks OS", url: "https://www.geeksforgeeks.org/operating-systems/" }
    ],
    practiceResources: [
      { title: "InterviewBit OS", url: "https://www.interviewbit.com/operating-system-interview-questions/" },
      { title: "PrepInsta OS", url: "https://prepinsta.com/operating-systems/" }
    ],
    estimatedHours: 45
  },
  "DBMS": {
    learningResources: [
      { title: "SQLBolt", url: "https://sqlbolt.com" },
      { title: "PostgreSQL Documentation", url: "https://www.postgresql.org/docs/" }
    ],
    practiceResources: [
      { title: "LeetCode SQL", url: "https://leetcode.com/problemset/database/" },
      { title: "HackerRank SQL", url: "https://www.hackerrank.com/domains/sql" }
    ],
    estimatedHours: 40
  },
  "Networking": {
    learningResources: [
      { title: "Cisco Networking Academy", url: "https://www.netacad.com" },
      { title: "Computer Networking: A Top-Down Approach", url: "https://gaia.cs.umass.edu/kurose_ross/index.php" }
    ],
    practiceResources: [
      { title: "Cisco Packet Tracer", url: "https://www.netacad.com/courses/packet-tracer" },
      { title: "GNS3", url: "https://www.gns3.com" }
    ],
    estimatedHours: 45
  },
  "Cloud Computing": {
    learningResources: [
      { title: "AWS Skill Builder", url: "https://explore.skillbuilder.aws" },
      { title: "Microsoft Learn Cloud", url: "https://learn.microsoft.com/training/" }
    ],
    practiceResources: [
      { title: "AWS Free Tier", url: "https://aws.amazon.com/free" },
      { title: "Azure Sandbox", url: "https://learn.microsoft.com/training/" }
    ],
    estimatedHours: 80
  },
  "Cybersecurity": {
    learningResources: [
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" }
    ],
    practiceResources: [
      { title: "TryHackMe", url: "https://tryhackme.com" },
      { title: "Hack The Box", url: "https://www.hackthebox.com" }
    ],
    estimatedHours: 60
  },
  "React": {
    learningResources: [
      { title: "React Documentation", url: "https://react.dev" },
      { title: "Scrimba React Course", url: "https://scrimba.com/learn-react-c0e" }
    ],
    practiceResources: [
      { title: "Frontend Mentor", url: "https://www.frontendmentor.io" },
      { title: "CodeSandbox", url: "https://codesandbox.io" }
    ],
    estimatedHours: 60
  },
  "JavaScript": {
    learningResources: [
      { title: "MDN JavaScript", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
      { title: "JavaScript.info", url: "https://javascript.info" }
    ],
    practiceResources: [
      { title: "Codewars", url: "https://www.codewars.com" },
      { title: "LeetCode JavaScript", url: "https://leetcode.com" }
    ],
    estimatedHours: 50
  },
  "Node.js": {
    learningResources: [
      { title: "Node.js Documentation", url: "https://nodejs.org/docs" },
      { title: "Express Documentation", url: "https://expressjs.com" }
    ],
    practiceResources: [
      { title: "Backend challenges on Frontend Mentor", url: "https://www.frontendmentor.io" },
      { title: "HackerRank Node.js", url: "https://www.hackerrank.com/domains/tutorials/10-days-of-javascript" }
    ],
    estimatedHours: 55
  }
};

export function getResourcesAndHoursForSkill(skillName: string, rawLearn?: string) {
  const name = skillName.toLowerCase().trim();
  
  if (name === "dsa" || name.includes("data structure") || name.includes("algorithm") || name.includes("problem solving")) {
    return skillResources["DSA"];
  }
  if (name.includes("system design") || name.includes("scalability") || name.includes("distributed system") || name.includes("architecture")) {
    return skillResources["System Design"];
  }
  if (name.includes("react")) {
    return skillResources["React"];
  }
  if (name.includes("node") || name.includes("express")) {
    return skillResources["Node.js"];
  }
  if (name.includes("java") && !name.includes("javascript")) {
    return skillResources["Java"];
  }
  if (name.includes("python")) {
    return skillResources["Python"];
  }
  if (name.includes("operating system") || name === "os" || name.includes("operating systems") || name.includes("kernel")) {
    return skillResources["Operating Systems"];
  }
  if (name.includes("sql") || name.includes("dbms") || name.includes("database") || name.includes("postgres") || name.includes("mysql") || name.includes("schema") || name.includes("caching") || name.includes("redis") || name.includes("elasticsearch")) {
    return skillResources["DBMS"];
  }
  if (name.includes("javascript") || name === "js" || name.includes("typescript") || name === "ts") {
    return skillResources["JavaScript"];
  }
  if (name.includes("cloud") || name.includes("aws") || name.includes("azure") || name.includes("gcp") || name.includes("devops") || name.includes("ci/cd") || name.includes("deploy")) {
    return skillResources["Cloud Computing"];
  }
  if (name.includes("network") || name.includes("cisco") || name.includes("protocols") || name.includes("osi model")) {
    return skillResources["Networking"];
  }
  if (name.includes("cybersecurity") || name.includes("security") || name.includes("owasp") || name.includes("pentest") || name.includes("hack")) {
    return skillResources["Cybersecurity"];
  }
  if (name.includes("c++") || name === "cpp") {
    return skillResources["C++"];
  }

  return {
    learningResources: [],
    practiceResources: [],
    estimatedHours: 40
  };
}

function getCategoryForSkill(name: string): string {
  const rawName = name.toLowerCase().trim();

  if (rawName.includes('dsa') || rawName.includes('data structure') || rawName.includes('algorithm') || rawName.includes('problem solving') || rawName.includes('recursion') || rawName.includes('tree') || rawName.includes('graph') || rawName.includes('heap') || rawName.includes('list')) {
    return 'DSA';
  }
  if (rawName.includes('system design') || rawName.includes('scalability') || rawName.includes('distributed') || rawName.includes('architecture') || rawName.includes('microservice') || rawName.includes('load balance') || rawName.includes('shard')) {
    return 'System Design';
  }
  if (rawName.includes('database') || rawName.includes('sql') || rawName.includes('nosql') || rawName.includes('query') || rawName.includes('dbms') || rawName.includes('postgres') || rawName.includes('mysql') || rawName.includes('caching') || rawName.includes('redis') || rawName.includes('schema') || rawName.includes('index') || rawName.includes('pl/sql')) {
    return 'Database';
  }
  if (rawName.includes('cloud') || rawName.includes('azure') || rawName.includes('aws') || rawName.includes('gcp') || rawName.includes('devops') || rawName.includes('pipeline') || rawName.includes('deploy') || rawName.includes('ci/cd') || rawName.includes('docker') || rawName.includes('kubernetes')) {
    return 'Cloud';
  }
  if (rawName.includes('network') || rawName.includes('networking') || rawName.includes('cisco') || rawName.includes('protocol') || rawName.includes('ccna') || rawName.includes('osi model')) {
    return 'Networking';
  }
  if (rawName.includes('operating system') || rawName === 'os' || rawName.includes('operating systems') || rawName.includes('linux') || rawName.includes('unix') || rawName.includes('kernel') || rawName.includes('multithreading') || rawName.includes('microprocessor') || rawName.includes('embedded') || rawName.includes('hardware')) {
    return 'Operating Systems';
  }
  if (rawName.includes('backend') || rawName.includes('api') || rawName.includes('node.js') || rawName.includes('express') || rawName.includes('spring') || rawName.includes('apex')) {
    return 'Backend';
  }
  if (rawName.includes('frontend') || rawName.includes('react') || rawName.includes('ui/ux') || rawName.includes('tailwind') || rawName.includes('css') || rawName.includes('html') || rawName.includes('web development')) {
    return 'Frontend';
  }
  if (rawName.includes('communication') || rawName.includes('behavioral') || rawName.includes('english') || rawName.includes('interpersonal') || rawName.includes('soft skill') || rawName.includes('interview tips') || rawName.includes('aptitude') || rawName.includes('personality') || rawName.includes('leadership')) {
    return 'Communication';
  }
  if (rawName.includes('java') || rawName.includes('python') || rawName.includes('javascript') || rawName.includes('js') || rawName.includes('typescript') || rawName.includes('ts') || rawName.includes('c++') || rawName.includes('c#') || rawName.includes('oop') || rawName.includes('programming') || rawName.includes('scripting') || rawName.includes('syntax') || rawName.includes('cuda') || rawName.includes('objective-c') || rawName.includes('swift') || rawName.includes('abap') || rawName.includes('pseudocode')) {
    return 'Programming';
  }
  
  return 'Domain Specific';
}

/**
 * Returns a complete array of deterministic company skills for all seeded companies.
 */
export function getFullyFormedSeedCompanySkills(companiesList: { id: string; name: string; category?: string }[]): CompanySkill[] {
  const allSkills: CompanySkill[] = [];

  companiesList.forEach(company => {
    // Determine skills by keying RAW_COMPANY_SKILLS_MAP with the company id slug
    const key = company.id.toLowerCase();
    const blueprints = RAW_COMPANY_SKILLS_MAP[key] || [];
    
    blueprints.forEach(bp => {
      const skillNameSlug = bp.skillName.toLowerCase()
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/ /g, '-');
      
      const structured = getResourcesAndHoursForSkill(bp.skillName, bp.learningResources);
        
      allSkills.push({
        id: `${company.id}-${skillNameSlug}`,
        companyId: company.id,
        skillName: bp.skillName,
        category: getCategoryForSkill(bp.skillName),
        description: bp.description,
        importanceLevel: bp.importanceLevel,
        learningResources: structured.learningResources,
        practiceResources: structured.practiceResources,
        estimatedHours: structured.estimatedHours
      });
    });
  });

  return allSkills;
}
