import {
  TCS_QUESTIONS,
  INFOSYS_QUESTIONS,
  TECH_MAHINDRA_QUESTIONS,
  WIPRO_QUESTIONS
} from './seedServiceCompaniesQuestions';
import {
  ACCENTURE_QUESTIONS,
  COGNIZANT_QUESTIONS,
  CAPGEMINI_QUESTIONS
} from './seedServiceCompaniesQuestionsPart2';
import {
  IBM_QUESTIONS,
  DELOITTE_QUESTIONS
} from './seedServiceCompaniesQuestionsPart3';

export interface InterviewQuestion {
  id: string;
  companyId: string;
  category: 'Aptitude' | 'DSA' | 'Programming' | 'Databases' | 'Operating Systems' | 'Computer Networks' | 'System Design' | 'Behavioral' | 'HR Questions' | 'Company Specific';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  answer: string;
  explanation: string;
}

// Map of high quality handcrafted questions for specific top tech companies first
export const TAILORED_QUESTIONS_MAP: Record<string, Omit<InterviewQuestion, 'id' | 'companyId'>[]> = {
  'google': [
    {
      category: 'Programming',
      difficulty: 'Easy',
      question: '1. Basic Programming Questions (Google Fundamental Entry Qs)\n\nThis comprehensive section tests coding fundamentals, mathematical loops, and array manipulation on these core problems:\n- Reverse a string / Check palindrome without high-level libraries\n- Find factorial using recursion / Fibonacci series generation\n- Swap two numbers without using a temporary variable\n- Find the largest element / Remove duplicates from an array\n- Count vowels in a string / Check valid anagrams\n- Linear Search & Binary Search implementation\n- Bubble Sort, Selection Sort, and Insertion Sort loops\n- Frequency of characters in a string',
      answer: 'CORE IMPLEMENTATIONS:\n\n1. Check Palindrome / Reverse String:\nUse a two-pointer approach, checking characters from outer ends inward: \n`while(left < right) { if(str[left++] !== str[right--]) return false; } return true;` (Time: O(N), Space: O(1))\n\n2. Swap Two Numbers without a Temp Variable:\nUse algebraic sum or XOR bit operations:\n`a = a + b; b = a - b; a = a - b;` OR `a ^= b; b ^= a; a ^= b;` (Time: O(1), Space: O(1))\n\n3. Anagram Detection:\nConstruct a frequency counter map or char array of size 256. Increment on string A and decrement on string B. Count must be zero for all keys. (Time: O(n), Space: O(1) as alphabet is bounded).\n\n4. Binary Search:\nSearch in sorted space using dynamic midpoints: `mid = left + Math.floor((right - left) / 2)`. Adjust range: `if(arr[mid] === target) return mid; else if(arr[mid] < target) left = mid + 1; else right = mid - 1;` (Time: O(log N), Space: O(1))',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Google engineers check if you account for extreme edges such as integer overflows, empty parameters, null references, or Unicode/surrogate-pair characters when parsing arrays.\n- Ensure you avoid naive nested loops (O(N^2) time) and default to HashMaps / Frequency Tables (O(N) time).\n- For recursion (like Factorial or Fibonacci), understand the call-stack depth limits (O(N) space) and be prepared to show the iterative tail-call or dynamic programming versions (O(1) space).'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '2. Arrays Questions (Google High-Frequency Array Focus)\n\nThis high-frequency section targets key subarray, sliding window, and interval scheduling patterns:\n- Two Sum (Hash Mapping)\n- Kadane’s Algorithm (Maximum Subarray Sum)\n- Merge Intervals (Overlap check)\n- Rotate Matrix (90 degrees in-place) & Spiral Matrix\n- Product of Array Except Self (Prefix/Suffix accumulation)\n- Trapping Rain Water (Two pointer limits) & Container With Most Water\n- Dutch National Flag Problem (3-way partitioning)\n- Missing Number (XOR / Sum) & Find Duplicate Number (Floyd\'s cycle detection)\n- Longest Consecutive Sequence\n- Subarray Sum Equals K (Prefix sum sum-map)\n- Maximum Product Subarray',
      answer: 'OPTIMAL CODES & MECHANISMS:\n\n1. Kadane’s Algorithm (Maximum Subarray):\nTrack current continuous sum and a global maximum: \n`currMax = Math.max(num, currMax + num); globalMax = Math.max(globalMax, currMax);` (Time: O(N), Space: O(1))\n\n2. Product Except Self (In O(N) time with no division):\nCreate an output array initialized with prefix product. Loop left-to-right, then right-to-left, maintaining a rolling suffix product multiplier in a helper variable. (Time: O(N), Space: O(1) auxiliary).\n\n3. Merge Intervals:\nSort intervals by start coordinate. Traverse sorted list: if current interval overlaps with previous merged interval (start <= prev.end), merge them by adjusting previous end to `Math.max(prev.end, curr.end)`. Otherwise, push as a discrete interval.\n\n4. Subarray Sum Equals K:\nUse prefix sum technique paired with a Hashmap `Map<PrefixSum, Frequency>`. If `(sum - k)` exists in map, add its frequency count to result. (Time: O(N), Space: O(N))',
      explanation: 'EXPECTATIONS & PITFALLS:\n- In-place transformations: For questions like Rotate Matrix, Google demands memory efficiency, forbidding allocating a new grid. You transpose first, and then reverse rows.\n- Division by Zero: For Product Except Self, division by zero is a classic trap. Sticking to prefix/suffix products guarantees safe, clean code.\n- Integer Overflow: Subarray products/sums can overflow typical 32-bit int bounds. In real-world Google architectures, use BigInt or explicitly state range assumptions.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '3. String Questions (Google Text Processing & String Manipulation)\n\nThis section tests string parsing, rolling hashes, and pattern match mechanics:\n- Longest Common Prefix\n- Longest Palindromic Substring\n- String Compression\n- Valid Parentheses (Stack verification)\n- Group Anagrams (Sorted keys/hashmaps)\n- Minimum Window Substring (Sliding window)\n- Rabin-Karp Algorithm (Rolling hashes)\n- KMP Pattern Matching (LPS matching array)\n- Edit Distance (Levensthein matrix operations)\n- String Permutations (Backtracking)',
      answer: 'ALGORITHMS & DESIGNS:\n\n1. Valid Parentheses:\nUse a Stack. Push the matching closing bracket whenever an opening bracket is met: `if (c === \'(\') stack.push(\')\')`. If stack is empty or popped char doesn\'t match incoming char, return false. Return `stack.length === 0` at the end.\n\n2. Longest Palindromic Substring:\nInstead of O(N^3) brute-force, try O(N^2) via "Expand Around Center". For each index i, expand outward for odd lengths (center i) and even lengths (center i, i+1). For O(N) linear performance, utilize Manacher\'s algorithm.\n\n3. Knuth-Morris-Pratt (KMP):\nAvoids backtracking of document pointer by compiling a Longest Prefix Suffix (LPS) array of the search pattern. If characters mismatch, the pattern pointer skips to `LPS[matchPointer - 1]`. (Time: O(N + M), Space: O(M))\n\n4. Rabin-Karp:\nUses a rolling hash function to check candidates in O(M + N) time. The hash of the next substring size M is updated in O(1) time by subtracting the leading char value and adding the trailing char value under base arithmetic.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Substring operations are extremely prone to off-by-one errors. Pay extreme attention to boundary ranges `[0, length)` vs `[0, length]`. \n- Explain hash collision recovery strategies when discussing Rabin-Karp: perform a double-check string equality comparison over matching hashes.\n- When generating String Permutations, address stack frames (recursion call limits), pruning duplicate characters via sorted inputs, and visited Boolean arrays.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '4. Linked List Questions (Google Structural Reference Traversal)\n\nThis section assesses memory handling, double pointers, and node updates:\n- Reverse Linked List (Iterative & Recursive)\n- Detect Cycle (Floyd\'s Tortoise and Hare)\n- Merge Two Sorted Lists\n- Remove Nth Node From End\n- Copy List with Random Pointer (Interleaved duplicates)\n- Reverse Nodes in K-Group (Interval reversals)\n- Flatten a Multilevel Doubly Linked List\n- LRU Cache (Doubly Linked List + HashMap)\n- Intersection of Two Linked Lists\n- Palindrome Linked List',
      answer: 'OPTIMAL CODES:\n\n1. Reverse Linked List (Iterative):\n`let curr = head, prev = null, next = null;` \n`while (curr) { next = curr.next; curr.next = prev; prev = curr; curr = next; } return prev;` (Time: O(N), Space: O(1))\n\n2. Reverse Nodes in K-Group:\nCount elements. If count < k, return head. Otherwise, reverse k nodes iteratively, and recurse on the tail: `node.next = reverseKGroup(curr, k)`. (Time: O(N), Space: O(N/k) recursive stack).\n\n3. Copy List with Random Pointer:\nThree-pass linear implementation:\n- Pass 1: Clone each node in-place, inserting the clone immediately after the original: `A -> A\' -> B -> B\'`.\n- Pass 2: Set target clone pointers: `curr.next.random = curr.random ? curr.random.next : null`.\n- Pass 3: Detangle the lists, splicing original nodes apart from clone nodes. (Time: O(N), Space: O(1) extra auxiliary space).',
      explanation: 'EXPECTATION & PITFALLS:\n- Disconnecting list pointer links can cause memory leaks (dangling pointers) or infinite loops. Always maintain helper variables pointing to pre-mutation states.\n- Be comfortable explaining how Garbage Collection works on unreachable detached cycle segments.\n- Utilize dummy head nodes (`const dummy = new ListNode(0)`) to gracefully unify corner cases (e.g., deleting/merging at index 0 without nested conditional clauses).'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '5. Stack & Queue Questions (Google Boundary/Monotonic Storage)\n\nThis section tests sequential order guarantees, sliding windows, and monotonic arrays:\n- Min Stack (Dual stack vs Pair states)\n- Implement Queue Using Stacks\n- Next Greater Element (Monotonic Stack)\n- Sliding Window Maximum (Double-ended queue / Deque)\n- Largest Rectangle in Histogram (Monotonic Stack indices)\n- Evaluate Postfix Expression\n- Implement Circular Queue\n- Stock Span Problem\n- Monotonic Stack Problems (General bounds checks)',
      answer: 'ALGORITHMS & CODING STRUCTURES:\n\n1. Next Greater Element:\nLoop inputs backwards. Maintain a decreasing monotonic stack. Pop values smaller than current element. Top of stack is next greater element. Push current element. (Time: O(N), Space: O(N)).\n\n2. Sliding Window Maximum:\nUse a Deque (Double-Ended Queue) storing indices of elements. For each new index: \n- Remove indices out of current window bounds: `if (q[0] < i - k + 1) q.shift()`.\n- Pop indices from back with values smaller than current element: `while (arr[q.back] < arr[i]) q.pop()`.\n- Push current index. Output max is the front value: `arr[q[0]]`. (Time: O(N), Space: O(K)).\n\n3. Largest Rectangle in Histogram:\nMaintain an increasing stack of indices. When current bar is shorter than previous stack index, pop and calculate area. The height is the popped index element, the width is current index i minus stack new-top minus 1. (Time: O(N), Space: O(N)).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Next Greater Element and sliding windows are prime candidates for Monotonic Stacks/Deques because they process elements once, avoiding O(N^2) double-scans.\n- For Stacks, clarify memory allocation choices: array scaling vs singly-linked list implementations.\n- Address underflow/overflow scenarios. Attempting to access elements on empty containers yields errors that are easily caught by writing defensive guard assertions.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '6. Trees Questions (Google Hierarchical & Structural Traversal)\n\nThis critical section tests tree traversals, structural depth, parent ancestor search, and tree mutations:\n- Tree Traversals: Inorder, Preorder, Postorder, Level Order\n- Maximum Depth of Tree & Diameter of Binary Tree\n- Lowest Common Ancestor (LCA) of Binary Tree / BST\n- Validate BST (Bounded recursion constraints)\n- Serialize and Deserialize Binary Tree (Placeholder tokens)\n- Symmetric Tree checking & Vertical Order Traversal\n- Boundary Traversal & Binary Tree to DLL conversion\n- Kth Smallest Element in BST (Inorder iteration stop)\n- Path Sum Problems',
      answer: 'TRAVERSAL CODE SNIPPETS:\n\n1. Validate BST:\nNever just check parent vs child values! Recursively validate nodes within standard bounding values: \n`function solve(node, min, max) {` \n`  if(!node) return true;` \n`  if(node.val <= min || node.val >= max) return false;` \n`  return solve(node.left, min, node.val) && solve(node.right, node.val, max);` \n`}` (Time: O(N), Space: O(H) representing stack height)\n\n2. Diameter of Binary Tree:\nPost-order traversal computes depth of left and right subtrees. Maintain a global max variable tracking max length: \n`let maxD = 0;` \n`function depth(node) {` \n`  if(!node) return 0;` \n`  let l = depth(node.left), r = depth(node.right);` \n`  maxD = Math.max(maxD, l + r);` \n`  return 1 + Math.max(l, r);` \n`}` (Time: O(N), Space: O(H))\n\n3. Vertical Order Traversal:\nPerform level-order lookup, tracking coordinates `(column, row)`. Categorize node arrays inside a TreeMap sorted by columns, then sort overlapping coordinate values by row and value criteria.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Unbalanced Trees: If a tree degrades into a straight-line list, recursion depth will equal O(N), causing potential stack overflows. Google expects you to address balanced scenarios and call stacks.\n- LCA corner cases: p or q might not exist in the tree. Clarify with the interviewer if you need to perform pre-validation paths.\n- Binary Tree to DLL: Ensure in-place pointer adjustments (reusing left as prev, right as next) to minimize memory.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '7. Heap / Priority Queue Questions (Google Priority Scheduling)\n\nThis section tests dynamically-sorted stream queries and topological greedy strategies:\n- Kth Largest Element in an Array (Min-Heap optimization)\n- Merge K Sorted Lists (Min-Heap traversal)\n- Top K Frequent Elements (Bucket sort vs Heap)\n- Median From Data Stream (Dual Heap balancing)\n- Heap Sort Implementation\n- Task Scheduler (Frequency counting + Greedy heap slots)\n- Connect Ropes Problem (Kruskal-adjacent greedy sum)\n- Reorganize String (Frequency greedy placement)\n- IPO Project selection problem',
      answer: 'HEADING IMPLEMENTATIONS:\n\n1. Median From Data Stream:\nMaintain maxHeap (smaller half) and minHeap (larger half). For each number:\n- Push to maxHeap. Pop root relative to minHeap.\n- If size of minHeap > maxHeap, push minHeap root back to maxHeap.\n- If maxHeap.size > minHeap.size + 1, push maxHeap root to minHeap. \nMedian is maxHeap root (odd size count) or average of both roots (even size count). (Time: O(log N) insert, O(1) read).\n\n2. Kth Largest Element (Optimized):\nInstead of full sorting in O(N log N) time, maintain a Min-Heap of max capacity K. Push elements to heap. If size exceeding K, pop the min root. The root left in heap at the end is the Kth largest element. (Time: O(N log K), Space: O(K)).\n\n3. Merge K Sorted Lists:\nInitialize a Min-Heap carrying initial list nodes. Extract min element, append to merged list, and push next node of extracted element back into heap. (Time: O(N log K) where N is total nodes, K is lists).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Heap creation cost: Point out that while building a heap element-by-element takes O(N log N) time, the standard linear Heapify algorithm creates heaps in O(N) time.\n- QuickSelect: Mention QuickSelect as an alternative for Kth Largest Element. It achieves O(N) average time but degrades to O(N^2) in worst-case scenarios, making Heap approaches more predictable.\n- Stream limits: If data stream contains millions of elements, discuss disk-bound stream strategies or sliding window heuristics.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '8. Graph Questions (Google High-Impact Network Paths)\n\nGraphs are arguably Google\'s most favored interview topic, simulating real networks and routes:\n- BFS & DFS Traversal / Connected Components\n- Number of Islands (Grid matrix DFS/BFS matching)\n- Clone Graph (HashMap deep duplication)\n- Cycle Detection in Graphs (Directed vs Undirected, Topological)\n- Topological Sort & Course Schedule (Kahn\'s active node lists)\n- Dijkstra\'s Shortest Path, Bellman-Ford (Negatives), and Floyd-Warshall\n- Kruskal\'s & Prim\'s Minimum Spanning Tree (MST)\n- Word Ladder, Alien Dictionary (DAG mapping)\n- Graph Valid Tree / Union Find (DSU)',
      answer: 'GRAPH ALGORITHMS:\n\n1. Dijkstra’s Algorithm:\n`dist[start] = 0; pq.push({node: start, weight: 0});` \n`while (pq) {` \n`  let { curr, w } = pq.pop();` \n`  if (w > dist[curr]) continue;` \n`  for (let [neighbor, edgeW] of adjList[curr]) {` \n`    if (dist[curr] + edgeW < dist[neighbor]) {` \n`      dist[neighbor] = dist[curr] + edgeW;` \n`      pq.push({node: neighbor, weight: dist[neighbor]});` \n`    }` \n`  }` \n`}` (Time: O((V + E) log V), Space: O(V + E))\n\n2. Cycle Detection (Directed Graph):\nUse three states of nodes: 0 (unvisited), 1 (visiting/ancestor stack), 2 (fully visited). If a DFS search steps on a state 1 neighbor, a cycle exists. (Time: O(V + E), Space: O(V))\n\n3. Disjoint Set Union (Union Find with Path Compression):\n`find(x) { if (parent[x] === x) return x; return parent[x] = find(parent[x]); }` \n`union(x, y) { let r1 = find(x), r2 = find(y); if(r1 !== r2) { parent[r1] = r2; return true; } return false; }` (Time: Near O(1) via Inverse Ackermann).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Always prompt the interviewer: Is the graph directed or undirected? Does it contain cycles? Can edge weights be negative?\n- Negative Cycles: Note that Dijkstra yields garbage sequences on negative edge weights. Explain how Bellman-Ford checks negative cycles in O(V * E) time.\n- Map representations: Be prepared to transition between Adjacency Matrix (O(V^2) memory) and efficient Adjacency List representations depending on network density.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '9. Dynamic Programming Questions (Google Cache Optimization)\n\nThis section tests state recognition, space optimizations, and interval/tree partitioning:\n- Climbing Stairs & House Robber\n- Coin Change (Bounded/Unbounded Knapsack subsets)\n- Longest Increasing Subsequence (O(N log N) patience sorting)\n- Longest Common Subsequence (2D grid calculations)\n- 0/1 Knapsack\n- Matrix Chain Multiplication\n- Partition Equal Subset Sum\n- Decode Ways\n- Unique Paths\n- Egg Dropping Problem\n- Burst Balloons (Interval DP boundaries)\n- Palindrome Partitioning II\n- DP on Trees & Graphs (Rerouting values)',
      answer: 'DP CONSTRUCTIONS EXAMPLES:\n\n1. Burst Balloons (Interval DP):\nDefine `dp[i][j]` as coins got by bursting balloons in partition `[i ... j]` last:\n`dp[i][j] = Math.max(dp[i][j], val[i-1]*val[k]*val[j+1] + dp[i][k-1] + dp[k+1][j]);` \nIterate from small length boundaries up to full scale arrays. (Time: O(N^3), Space: O(N^2))\n\n2. Longest Increasing Subsequence (Optimal O(N log N) Patience Sorting):\nMaintain an array `tails` storing minimum tails of active increasing subsequences. For each number, execute Binary Search to locate index in `tails` to insert. If number is larger than all elements, append to tail. If overlapping, overwrite the element at target index.\n\n3. Coin Change:\n`dp[i]` tracking min coins required to compute target sum i. \n`dp[i] = Math.min(dp[i], dp[i - coin] + 1);` for all coins. (Time: O(Amount * N), Space: O(Amount)).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Avoid 1D coordinate mistakes. Clearly state base cases (e.g. `dp[0] = 1` vs `dp[0] = 0`).\n- Space Optimization: Google reviews often require upgrading a 2D matrix DP into raw 1D array sequences (e.g. tracking only previous rows/columns) to save O(N) memory.\n- High Recursive calls: Clarify the trade-off of iterative tabulation (top-down cache maps vs bottom-up grid loops) to bypass stack crashes.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '10. Recursion & Backtracking (Google Constraint Pruning)\n\nThis section tests candidate capability to build search spaces and discard invalid branches early:\n- Subsets (Power sets Generation)\n- Permutations (Recursive matching swap)\n- Combination Sum\n- Sudoku Solver\n- N Queens Problem (Row/column/diagonal conflict tracking)\n- Rat in a Maze solver\n- Generate Parentheses (Valid brackets balance check)\n- Word Search (Grid path checking with rollback)\n- Palindrome Partitioning\n- Letter Combinations of Phone Number',
      answer: 'BACKTRACKING MECHANICS:\n\n1. Generate Parentheses:\nMaintain left count and right count: \n`function backtrack(str, open, close) {` \n`  if (str.length === 2 * n) { res.push(str); return; }` \n`  if (open < n) backtrack(str + "(", open + 1, close);` \n`  if (close < open) backtrack(str + ")", open, close + 1);` \n`}` (Time & Space bounded by Catalan sequence).\n\n2. Sudoku Solver:\nScan flat rows/cols. For empty cell, attempt placing digit 1 to 9. Check constraints in row, column, and representing 3x3 block. If valid, recursively attempt solving. If failed, reset cell to "." (backtrack) and try next digit. (Time: O(9^(N)), Space: O(N)).\n\n3. Word Search:\nFrom seed cells, expand in 4 cardinal directions. Swap target character to temporary sentinel symbol (e.g. "#") representing visited coordinate. After checking nested directions, restore character (backtrack). (Time: O(M * N * 4^L) where L is string length).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Google values pruning: backtracks can easily slow down to exponential times. Always show how you use Bitmaps or Set indexes to validate constraints in O(1) time.\n- Threading and references: Explain how state arrays must be mutated and restored in perfect symmetry, otherwise subsequent iterations access distorted structures.\n- Recursion depth limits: Mention recursion parameters and discuss migrating state variables out of stack arrays during high depth challenges.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '11. Bit Manipulation (Google Low-Level Bit Operations)\n\nThis section targets bitmask allocations, boolean arithmetic, and XOR properties:\n- Single Number (XOR canceling characteristics)\n- Count Set Bits (Kernighan\'s subtraction algorithm)\n- Power of Two (Binary properties verification)\n- Missing Number using XOR properties\n- Reverse Bits of an Integer\n- Bitmask DP fundamentals\n- Find Odd Occurring Number\n- Divide Two Integers without operators\n- Gray Code translation\n- XOR Queries inside ranges',
      answer: 'BIT OPS Blueprints:\n\n1. Count Set Bits (Brian Kernighan’s Algorithm):\nInstead of scanning all 32 bits, subtract 1 and bitwise AND with original: `n = n & (n - 1)`. This resets the rightmost set bit to zero. Repeat loop until number drops to absolute 0. (Time: O(SetBits), Space: O(1))\n\n2. Check Power of Two:\n`isPower = (n > 0) && ((n & (n - 1)) === 0);` Subtracting 1 from a power of 2 flips all bits right of the leftmost bit. Triggers zero result when combined via bitwise AND.\n\n3. XOR Properties:\n`A ^ A = 0`, `A ^ 0 = A`. Missing Number in range 0 to N maps indices XOR matching array values; identical numbers eliminate each other, leaving only the missing index value.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Operator Precedence: Binary bit operations (`&`, `|`, `^`, `<<`) have lower priority than comparison operators (`==`, `+`). Translate expressions carefully using parenthetical guards e.g., `(a & b) === c`.\n- Multi-system sizes: Discuss difference in bounds when running JavaScript 64-bit double floats (bit ops convert inputs to 32-bit signed ints) vs actual native 64-bit word storage.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '12. Advanced Algorithms (Google Specialty Structures)\n\nSpecialized data structures designed to address extreme indexing queries over major document files:\n- Segment Tree (Range sum updates)\n- Fenwick Tree / Binary Indexed Tree (BIT)\n- Trie Implementation (Autocomplete indexing)\n- Union Find / Disjoint Set Union (DSU)\n- Suffix Array & LCP Array generation\n- Manacher’s Algorithm (O(N) Palindrome verification)\n- Heavy-Light Decomposition (Tree transformations)\n- Sparse Table (Range Range Maximum Queries)',
      answer: 'STRUCTURE DETAILS:\n\n1. Trie Implementation (Prefix Tree):\nEstablish Node structures having a boolean marker `isEnd` and an array/map pointing index characters to child TrieNodes. Insert and search strings coordinate in O(L) time where L is word length.\n\n2. Segment Tree (Create, Update, Query):\nAssign a complete representation array of capacity `4 * N` over source inputs. Update operations and range computations (min, max, or sum boundaries) split partitions down the tree height, resolving in O(log N) runtime.\n\n3. Fenwick Tree (Binary Indexed Tree):\nEach index stores cumulative statistics for a range of elements. Read prefix and update indexes by manipulating binary least significant bits: `index += (index & -index)` and `index -= (index & -index)`. (Time: O(log N) updates, Space: O(N)).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Segment Tree vs Fenwick Tree: Understand the differences. Segment Trees are much more powerful, supporting dynamic range updates and custom operations (like Range GCD or Min), while Fenwick Trees are simpler and use index-to-array spacing.\n- Memoization constraints: Autocomplete index engines require loading massive node files. Highlight node cleanups and garbage collections in system designs.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '13. System Design Questions (Google Cloud-Scale Architectures)\n\nThis core track evaluates structural mapping of services handling billions of active queries across the globe:\n- Design Google Search / Design Distributed Search Engine\n- Design YouTube (Video compression/distribution)\n- Design URL Shortener (TinyURL hashing/databases)\n- Design WhatsApp / Real-time Messaging system\n- Design Instagram News Feed / Parking Systems\n- Design API Gateways, Rate Limiters, Distributed Caches\n- Design Google Docs Collaborative Real-Time Editor\n- Design Autocomplete System (Predictive typing logs)\n- Design Distributed File Storage System / BigTable Storage',
      answer: 'SYSTEM IMPLEMENTATION BLUEPRINTS:\n\n1. Design Google Autocomplete Predictive Typing:\nStructure: Client -> API Gateway -> Load Balancer -> Query Suggestion Service -> Distributed Redis Cluster -> Trie Partitioned Shard Servers. Use offline MapReduce processing pipelines to map raw searches from logs back to pre-compiled Trie nodes stored across caching grids.\n\n2. Design Google Docs Collaborative Editor:\n- Front-end: WebSocket connection mapping edit offsets.\n- Synchronization Engine: Operational Transformation (OT) or CRDT formats. Server manages client edit sequences by transform parameters ensuring consistent updates are broadcasted to all concurrent client connections.\n- Database: Transient document segments stored in Redis/Cassandra, persistent structures committed to Spanner.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Avoid entering detailed plans without addressing client bottlenecks first. Establish specific numbers (DAU, WAQR, read/write ratios, network bandwidth projections) before drawing layers.\n- Highly specific Google requirements: Emphasize fault-tolerance (multi-datacenter replications), scalability bottlenecks (avoiding single points of failure), and absolute low-latency capabilities.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: '14. Object-Oriented Design (Google SOLID Design Principles)\n\nThis section checks structural separation, interface abstractions, and design patterns:\n- Design Library Management, Elevator System, ATM, Chess Game, or Vending Machine\n- SOLID Principles: SRP, OCP, LSP, ISP, DIP\n- Factory, Singleton, Strategy, Observer, State, Decorator, and Dependency Injection pattern implementations',
      answer: 'OOD DESIGNS & DESIGN PATTERNS:\n\n1. SOLID Principles:\n- Single Responsibility: Class should adjust for one single reason.\n- Open/Closed: Software models should be open for extension but closed for modification.\n- Liskov Substitution: Child types should substitute parent interfaces without modifying correctness.\n- Interface Segregation: Keep client APIs segmented without forcing redundant bindings.\n- Dependency Inversion: Pivot bindings toward abstractions, decoupling high/low level modules.\n\n2. State Pattern (For Vending Machine):\nInstead of complex if-else blocks checking physical coinage, encapsulate behavior inside states (`NoCoinState`, `HasCoinState`, `DispensationState`, `SoldOutState`) implementing a generic Vending interface.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Maintain functional simplicity. Over-engineering simple objects using redundant design patterns is an anti-pattern. Google looks for balanced design compromises.\n- Be comfortable translating UML designs into actual functional code, highlighting interface boundaries, abstract extensions, and memory considerations.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: '15. SQL / Database Questions (Google Storage Systems)\n\nThis section tests database scaling pipelines, query optimizations, and transactional isolation standards:\n- Relational Joins, Indexing strategies (B-Trees vs Hash indexes), Database Normalization (1NF to BCNF)\n- ACID Properties & Transaction isolation levels (Dirty reads, phantoms)\n- SQL vs NoSQL architectural constraints\n- Write query to compute Nth Highest Salary\n- Group By, Having, and Window aggregates\n- Database Sharding, Replication systems, and Consistent Hashing partitioning',
      answer: 'DATABASE CONCEPT BLUEPRINTS:\n\n1. Nth Highest Salary Query:\n`SELECT Salary FROM Employee E1 WHERE N-1 = (` \n`  SELECT COUNT(DISTINCT E2.Salary) FROM Employee E2 WHERE E2.Salary > E1.Salary` \n`);` OR using Window functions: `SELECT DISTINCT Salary FROM (SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) as r FROM Employee) WHERE r = N;`\n\n2. Indexing:\nUses B-Trees keeping indices balanced with insertion cost O(log N). B+Trees store actual rows in leaf nodes tied as linked sequences, optimization for range queries.\n\n3. Sharding:\nHorizontal partitioning of rows. Choose a robust partition key to minimize cross-shard transactions. Use Consistent Hashing to make shard addition elastic with minimal migrations.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Understand the exact trade-offs of ACID on distributed nodes. Clarify the CAP theorem (Consistency, Availability, Partition Tolerance) and how Google Spanner solves CAP tradeoffs using atomic reference TrueTime systems.\n- Address index write cost: adding too many indices speeds up read rates but blocks write operations due to sequential index rebalancing.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: '16. Operating System Questions (Google Low-Level Process & Thread Management)\n\nThis section assesses systems, multi-threading limits, and kernel scheduling standards:\n- Process vs Thread memory boundaries\n- Deadlocks: The four conditions (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait) and prevention\n- Virtual Memory & Paging systems (Translation Lookaside Buffer / TLB, Page faults, Replacement algorithms)\n- CPU Scheduling algorithms (Round Robin, SRTF)\n- Mutex vs Semaphore (Binary lock vs counting resource access flags)\n- Context Switching, Multithreading anomalies (Race conditions, thread-safety, memory walls)',
      answer: 'CORE OS MECHANICS:\n\n1. Process vs Thread:\nProcesses contain dedicated memory heaps, address bounds, and OS execution files from separate spaces. Threads share the parent process space, but contain dedicated stacks, registers, and program counters.\n\n2. Mutual Exclusion (Mutex vs Semaphore):\nA Mutex acts as a single-owner thread lock, while a Semaphore manages a resource counter allowing concurrent entries up to limit N. Binary semaphore can theoretically act as a Mutex but lacks thread ownership checking.\n\n3. Page Replacement (LRU Cache OS implementations):\nMaps virtual storage sectors to actual RAM rows. On page fault (not loaded), OS pulls from disk. Replaces using LRU caching. If modified, mark page with a "dirty bit" to ensure writes exist.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Concurrent operations: Google values thread-safety. Explain how race conditions are prevented using atomic variables, barriers, or fine-grained locks to avoid deadlocks.\n- Thrashing: Address the concept of Thrashing, where an OS spends more resource loops swapping out pages than actually resolving program threads.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: '17. Computer Networks (Google Latency & Communication Protocols)\n\nThis section checks communication layers, socket paths, and handshake protocols:\n- TCP vs UDP transport layer characteristics\n- HTTP vs HTTPS / SSL-TLS Handshake (TLS 1.2 vs 1.3 1-RTT)\n- DNS resolution hierarchy (Caching, NS records, Root queries)\n- OSI Model 7-layer mappings\n- REST APIs vs WebSockets vs gRPC channels\n- Load Balancers, Content Delivery Networks (CDNs)\n- Cookies vs local storage, session state bounds',
      answer: 'NETWORK SPECIFICATION BLUEPRINTS:\n\n1. TCP vs UDP:\n- TCP: Connection-oriented, guarantees packet ordering and arrival via flow control, error checking, and sliding windows. Used for Web platforms, REST, databases.\n- UDP: Connectionless, rapid packet dispatch without ordering verification. Used for streaming, video games, gRPC streaming.\n\n2. TLS 1.3 Handshake:\nShortens standard TLS 1.2 multi-round trip handshake down to 1-RTT. The client guesses the key agreement parameters and dispatches them with its ClientHello, enabling key computation alongside server hello response.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- DNS Caching limits: Highlight how TTL (Time-To-Live) values control DNS update latencies across international regions.\n- Load Balancing: Detail different algorithms (Round Robin, Least Connections, IP Hash) and understand Layer 4 (Transport, TCP/IP addresses) vs Layer 7 (Application, URL queries, Cookie variables) routing differences.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Easy',
      question: '18. Behavioral / HR Questions (Google Star Format & Self Reflection)\n\nThis section measures teamwork, direct communication, project responsibilities, and team growth:\n- Tell me about yourself & Why Google?\n- Describe a difficult project challenge / how you solved an elaborate production bug\n- Provide an example of team leadership / resolving team priority conflicts\n- Describe an error experience and subsequent post-mortem recovery',
      answer: 'STAR RESPONSE TEMPLATE:\n- Situation: Name the scale, client parameters, and specific stakes.\n- Task: Focus on your core role and structural target.\n- Action: Detail step-by-step technical implementation, data assessments, or team mediation effort.\n- Result: Quantify positive impacts via specific indicators (e.g. "scaled transaction capabilities by 34%, reducing processing lag on active systems").',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Keep comments blameless. If discussing a team conflict, highlight how you focused on objective metrics, ran prototype trials, and resolved alignment disputes constructively.\n- Do not summarize generalities. Google interviewers expect deep technical retrospectives on why particular database schemas or micro-services failed during production challenges.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Medium',
      question: '19. Google “Googliness” Questions (Google Culture Alignment)\n\nThis section evaluates comfort with ambiguous scenarios, quick skill-ups, and constructive disagreement:\n- How do you handle operational ambiguity or floating product specs?\n- How do you learn a complex library or stack under pressing schedules?\n- Describe a scenario where you disagreed with a senior designer\n- How down-to-earth do you remain when addressing physical infrastructure limits?',
      answer: 'GOOGLINESS BLUEPRINTS:\n- Decomposing Ambiguity: Start with safe assumptions, document options, establish interactive testing models, and communicate benchmarks frequently.\n- Dealing with Disagreements: Check metrics objectively, run pilot comparisons, isolate feedback targets without placing blame, and rally behind final decisions even if they differ from personal concepts.\n- Team Cohesion: Help peers stay aligned with shared code standard guidelines and respect diverse design architectures.',
      explanation: 'EXPECTATIONS & PITFALLS:\n- Googliness is not just "friendly alignment"; it measures ownership, intellectual flexibility, adaptive learning, and doing the right thing for our users.\n- Avoid defensive or static reactions when your designs are questioned; emphasize that you iterate code based on reliable user feedback and production performance reviews.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '20. Extremely Advanced Google-Level Problems (Google Ultimate Hard Qs)\n\nThese problems represent the peak of computational efficiency and distributed scaling questions at Google:\n- LFU Cache (Linked frequency boundaries)\n- Median of Two Sorted Arrays (O(log(min(M,N))) partitioning)\n- Regular Expression Matching / Wildcard matching (2D DP)\n- Skyline Problem (Divide and conquer with heights)\n- MapReduce Concepts, Distributed Consensus (Paxos/Raft), Consistent Hashing\n- Design Google Docs Collaboration / Real-time sync systems\n- Design BigTable Storage & Distributed Engines',
      answer: 'SOLUTIONS & DESIGNS:\n\n1. Median of Two Sorted Arrays:\nRun binary search on partitioning index of smaller array. Find `partitionX` and `partitionY` such that elements left of partitions match size criteria and left max is smaller than right min: \n`maxLeftX <= minRightY && maxLeftY <= minRightX`.\nThis computes median points in O(log(min(M, N))) time without combining arrays.\n\n2. Regular Expression Matching (\'*\', \'?\'):\nUse 2D dynamic programming grid where `dp[i][j]` tracks if first i chars of string match first j chars of pattern. (Time: O(M * N), Space: O(M * N)).\n\n3. Consistent Hashing:\nMap nodes and keys to a circular hash ring of length 2^32. Keys are routed to the nearest node moving clockwise. Add virtual nodes to distribute keys evenly. (Time: O(log N) node lookup, minimizes reshuffling).',
      explanation: 'EXPECTATIONS & PITFALLS:\n- For LFU Cache, explain how min frequency pointer adjustments avoid O(N) frequency list traversals, enabling O(1) inserts.\n- In distributed systems, discuss failure states, network partitions, and quorum limits in Paxos / Raft consensus, showing you understand how real-world systems scale across multiple geographic zones.'
    }
  ],
  'microsoft': [
    {
      category: 'Programming',
      difficulty: 'Easy',
      question: '1. Programming Basics & Fundamentals (Microsoft Core Basics)\n\nThis section covers fundamental concepts of computer programming, memory execution, and runtime compilation:\n- Difference between a compiler and an interpreter\n- Differences between C, C++, Java, and Python\n- Object-Oriented Programming (OOP)\n- Encapsulation, inheritance, polymorphism, and abstraction\n- Difference between a class and an object\n- Constructor overloading\n- Method overriding\n- Difference between stack memory and heap memory\n- What are pointers\n- Difference between an array and a linked list\n- Big-O notation\n- Time complexity of binary search\n- Time complexity of merge sort\n- Which sorting algorithm is the fastest, and in what scenarios\n- Difference between O(n) and O(log n)\n- What is paging and segmentation\n- What are common multithreading issues\n- What is a race condition\n- How does garbage collection work',
      answer: '1. A compiler translates the entire source code into machine code files at once before execution (e.g. C++), whereas an interpreter translates and executes code line-by-line during runtime (e.g. Python).\n2. C is procedural and compile-to-binary. C++ is object-oriented with direct hardware access. Java compiles to bytecode run on the JVM with automatic garbage collection. Python is interpreted, dynamically typed, and focuses on developer speed.\n3. OOP is a programming paradigm centering on "objects" which bundle fields (data) and methods (behavior) together into a single cohesive unit.\n4. Encapsulation limits direct access to object states. Practice safe visibility parameters. Inheritance enables child classes to acquire parent traits. Polymorphism allows a single interface to represent multiple distinct types. Abstraction hides internal implementation details.\n5. A class is a structural template or blueprint that defines properties and functions, whereas an object is a concrete, physical instance of that class living in active memory.\n6. Constructor overloading defines multiple constructors in the same class with different parameters.\n7. Method overriding allows a child class to provide a specific implementation of a method already defined in its parent class.\n8. Stack memory is small, fast, managed automatically by the CPU, and is used for local variables and active function calls. Heap memory is large, slower, managed dynamically by the developer (or garbage collection), and houses dynamic objects.\n9. Pointers hold the raw memory addresses of variables directly. References act as an alias or alternate handle to an existing variable in memory.\n10. Arrays store elements in contiguous memory blocks with O(1) random access but require massive relocations on insertion/deletion. Linked lists store elements as disjoint nodes connected by pointer links with O(1) insertion but O(N) traversal.\n11. Big-O notation is a mathematical formalization describing the limiting behavior and worst-case scalability of an algorithm as the size of the inputs grows toward infinity.\n12. Binary search divides sorted search spaces in half on each step, resolving in O(log N) time.\n13. Merge sort is a divide-and-conquer algorithm that recursively splits arrays and merges them, yielding a deterministic O(N log N) time complexity in all cases.\n14. No single sort is always fastest. Quicksort is highly optimized for cache friendliness on arrays but has O(N^2) worst case. Timsort is fastest for partially sorted data. Counting sort is fastest (O(N)) if range of values is small.\n15. O(n) scaling describes linear growth where execution climbs in 1:1 proportion to input sizes. O(log n) describes logarithmic complexity which grows extremely slowly as inputs scale exponentially.\n16. Paging breaks virtual memory into equal physical frames, mapping to non-contiguous RAM blocks. Segmentation partitions memory logically into variable-sized semantic segments (code, stack, data).\n17. Multithreading challenges include resource deadlocks, starvation, thread interference, race conditions, and cache line false sharing.\n18. A race condition is an anomaly where the output/behavior of a concurrent program relies on the unpredictable sequence or timing of thread execution.\n19. Garbage collection automatically runs in the background of runtime platforms to reclaim memory slots containing objects that have become unreachable by reference paths.',
      explanation: 'Expectations: Microsoft SDE panels expect candidates to understand low-level execution models. Be ready to explain stack frame allocation, vtables in polymorphism, and garbage collector triggers.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: '2. Databases & Storage Architectures (Microsoft DBMS)\n\nThis section reviews database normalization, transactional integrity, and scalable indexing structures:\n- What is normalization\n- What is the difference between SQL and NoSQL databases\n- What is a primary key\n- What is the difference between DELETE, DROP, and TRUNCATE\n- Explain different types of SQL joins\n- Explain ACID properties\n- What is the CAP theorem\n- What is the difference between consistency and availability',
      answer: '1. Normalization is the process of structuring relational tables to minimize data redundancy and anomalous update behaviors. Levels range from 1NF (atomic columns) through 2NF (no partial key dependencies), 3NF (no transitive dependencies), to BCNF.\n2. SQL databases are relational, table-based, structured, enforce rigid schemas, and support ACID transactions. NoSQL databases are non-relational, distributed, document/key-value based, have dynamic schemas, and scale horizontally.\n3. A primary key is a column that uniquely identifies each row in a database table.\n4. DELETE removes specific rows based on a WHERE clause (can be rolled back, slow). TRUNCATE removes all rows from a table (faster, releases storage, cannot easily be rolled back). DROP completely destroys the table structure and its data from physical storage.\n5. Inner Join matches intersecting rows in both tables. Left Join returns all rows from the left table and matching rows from the right. Right Join returns all from the right and matching from the left. Full Join merges rows if there is a match in either side.\n6. ACID stands for Atomicity (all or nothing), Consistency (preserves state rules), Isolation (independent concurrent transactions), Durability (persisted post commit).\n7. CAP theorem teaches that distributed databases can guarantee at most two of: Consistency, Availability, and Partition Tolerance.\n8. Consistency means every read receives the most recent write or an error. Availability means every non-failing node returns a non-error response without guarantee of recent write data.',
      explanation: 'Expectations: Focus deeply on transaction isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable) and how locks affect throughput.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: '3. Operating Systems & Multi-Threading (Microsoft OS)\n\nThis systems section tests process scheduling, concurrency management, and thread context switching:\n- What is a process\n- What is the difference between a process and a thread\n- What is deadlock\n- What is virtual memory\n- Explain CPU scheduling algorithms\n- What is the difference between a mutex and a semaphore',
      answer: '1. A process is an active instance of a running application. It holds its own execution files, environment parameters, and dedicated address space in system memory.\n2. A process is an independent program execution environment with its own memory space. A thread is an execution unit inside a process, sharing the process\'s heap memory, global variables, and resources but keeping its own stack.\n3. Deadlock occurs when threads are blocked because each holds a resource that another needs. Trigger conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.\n4. Virtual memory maps physical RAM rows onto secondary disk files. Paging breaks down memory sectors into standardized blocks, copying them to/from physical RAM.\n5. CPU schedulers determine execution priorities. First-Come First-Served is simple but suffers convoy issues. Shortest Job First is optimal but hard to predict. Round Robin assigns equal timeslices (quantums), ensuring balanced response times.\n6. A Mutex is a locking mechanism used to synchronize access to a single resource by one concurrent thread at a time. A Semaphore manages a resource count, allowing up to N concurrent threads.',
      explanation: 'Expectations: Microsoft teams heavily prioritize process boundaries, thread synchronization primitives like mutexes and semaphores, and memory layout (virtual memory traps).'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: '4. Computer Networks & APIs (Microsoft Networks)\n\nThis section targets transfer layers, application protocols, and client-server workflows:\n- What is TCP/IP\n- What is the difference between HTTP and HTTPS\n- What is DNS\n- What is a REST API\n- What happens when you type a URL into a web browser',
      answer: '1. The TCP/IP suite is a conceptual model with layered protocols (Link, Internet, Transport, Application) that govern end-to-end digital communication across global networks.\n2. HTTP transmits raw textual files. HTTPS wraps HTTP in an SSL/TLS layer to encrypt and sign transfer packets, preventing intermediate eavesdropping or tampering.\n3. DNS acts as the phone book of the internet. It maps human-friendly domain names (e.g., microsoft.com) to machine-readable IP addresses using hierarchical nameservers.\n4. REST is an architectural style for network requests using standard stateless HTTP verbs (GET, POST, PUT, DELETE) to query and modify representations of resources.\n5. The browser checks local DNS cache; queries DNS nameservers for IP; initiates TCP Handshake with the target server; establishes SSL/TLS session; dispatches HTTP request; receives HTML/JS/CSS assets; and renders layout trees.',
      explanation: 'Expectations: Understand performance bottlenecks (latency, bandwidth, handshake overhead). Be ready to compare TLS 1.2 vs 1.3 round trips.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '5. Data Structures & Algorithms - Arrays & Strings (Microsoft DSA)\n\nMaster classic sequence processing, search spaces, and sliding window heuristics:\n- Solve the Two Sum problem\n- How would you solve the Best Time to Buy and Sell Stock problem\n- Find the maximum subarray sum\n- Move all zeroes to the end of an array\n- Merge overlapping intervals\n- Reverse the words in a string\n- Check whether a string is a palindrome\n- Find the longest substring without repeating characters\n- Group anagrams together\n- Implement string compression',
      answer: '1. Two Sum uses a HashMap to track seen numbers: `map.set(nums[i], i)`. For each element, look up `target - nums[i]`. (Time: O(N), Space: O(N)).\n2. Track the minimum buy price seen so far, and calculate potential profit on each step. Keep global maximum of these profits. (Time: O(N), Space: O(1)).\n3. Kadane\'s Algorithm: Maintain a rolling current sum. If current sum drops below zero, reset it. Record the maximum current sum encountered. (Time: O(N), Space: O(1)).\n4. Keep a write pointer at index 0. Traverse array; if element is non-zero, write to pointer and increment pointer. Fill remaining slots with zero. (Time: O(N), Space: O(1)).\n5. Sort intervals by start time. Iterate and merge overlapping blocks by adjusting the end coordinate: `prev.end = max(prev.end, curr.end)`. (Time: O(N log N), Space: O(N)).\n6. Trim string, split by whitespace, reverse the words array, and join elements back with single spaces. (Time: O(N), Space: O(N)).\n7. Use two boundary pointers traversing inwards: `while (left < right)` checking `str[left++] === str[right--]`. (Time: O(N), Space: O(1)).\n8. Sliding Window / Two Pointers: Move right pointer to expand window. If duplicate is met, shift left pointer past duplicate index using hash coordinates. (Time: O(N), Space: O(N)).\n9. Sort each string to create a stable key, and push matching original anagram strings into a HashMap nested array. (Time: O(N * K log K), Space: O(N * K)).\n10. Loop elements, counting consecutive duplicates. Append character and count to result. If final output is not shorter than input, return original. (Time: O(N), Space: O(N)).',
      explanation: 'Expectations: Microsoft favors time/space optimization. Be ready to explain why the two-pointer approach reduces spatial margins.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '6. Data Structures & Algorithms - Lists, Stacks & Queues (Microsoft DSA)\n\nAssess memory alignment, nodes modification, and monotonic containers:\n- Reverse a linked list\n- Detect a cycle in a linked list\n- Merge two sorted linked lists\n- Remove the nth node from the end of a linked list\n- Find the middle node of a linked list\n- Validate whether parentheses in a string are balanced\n- Implement a stack using queues\n- Design a Min Stack\n- Solve the Sliding Window Maximum problem\n- Design an LRU Cache',
      answer: '1. Iterate list, updating pointers: `next = curr.next; curr.next = prev; prev = curr; curr = next;` Return prev. (Time: O(N), Space: O(1)).\n2. Floyd\'s Tortoise and Hare: Move slow pointer by 1 step and fast pointer by 2 steps. If they meet, a cycle exists. (Time: O(N), Space: O(1)).\n3. Iterate both lists, appending the smaller node to a dummy head node. Attach remaining nodes at the end. (Time: O(N+M), Space: O(1)).\n4. Use two pointers with spacing N. Move first pointer N steps. Then move both together until first reaches the end. Delete node under second pointer. (Time: O(N), Space: O(1)).\n5. Dual pointers: move slow by 1 step and fast by 2 steps. When fast reaches the end, slow is at the middle. (Time: O(N), Space: O(1)).\n6. Traverse characters; push opening brackets on a stack. On closing brackets, pop and verify compatibility. Stack must be empty at the end. (Time: O(N), Space: O(N)).\n7. Use two queues. To push, enqueue to inactive queue, transfer all elements from active queue, then swap roles. (Time: Push O(N), Pop O(1)).\n8. Maintain an auxiliary stack of minimum values alongside the main stack to track historical minima in O(1). (Time: O(1), Space: O(N)).\n9. Monotonic Deque: maintain indices of elements in decreasing order. Slide window, pop out-of-range keys, and maintain decreasing property. (Time: O(N), Space: O(K)).\n10. Pair a Doubly Linked List with a HashMap. Move accessed elements to the head of the list; discard from tail on evictions. (Time: O(1), Space: O(Capacity)).',
      explanation: 'Expectations: Be prepared to discuss garbage collection structures on detached cyclic nodes and defensive pointer validations.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '7. Data Structures & Algorithms - Trees & Graphs (Microsoft DSA)\n\nTraverse hierarchical nodes and map network routing optimizations:\n- Perform inorder, preorder, and postorder traversals\n- Find the height of a binary tree\n- Find the lowest common ancestor of two nodes\n- Serialize and deserialize a binary tree\n- Validate whether a binary tree is a Binary Search Tree (BST)\n- Explain the difference between BFS and DFS\n- Detect a cycle in a graph\n- Solve the Number of Islands problem\n- Implement topological sorting\n- Explain Dijkstra’s algorithm\n- Clone a graph',
      answer: '1. Inorder: Left, Root, Right. Preorder: Root, Left, Right. Postorder: Left, Right, Root. Can be implemented recursively or iteratively using stacks. (Time: O(N), Space: O(H)).\n2. Height of tree: `Height = 1 + max(Height(left), Height(right))`. (Time: O(N), Space: O(H)).\n3. Traverse tree: if current node is null, p, or q, return current. Recurse left and right. If both return non-null, current is LCA. (Time: O(N), Space: O(H)).\n4. Serialization converts tree to preorder string with \'#\' boundaries for nulls. Deserialization reconstructs tree from the split string queue recursively. (Time: O(N), Space: O(N)).\n5. Validate BST recursively by verifying node values reside strictly within standard bounding parameters: `isValid(node, lowerLimit, upperLimit)`. (Time: O(N), Space: O(H)).\n6. Breadth-First Search traverses level-by-level using a queue. Depth-First Search searches along branches using a stack or recursion. (Time: O(V+E), Space: O(V)).\n7. In directed graphs, traverse DFS tracking nodes on active recursion stack: if an ancestor is revisited, a cycle exists. (Time: O(V+E), Space: O(V)).\n8. Loop grid cells; when \'1\' is met, perform DFS/BFS flood-fill, marking adjacent lands to \'0\'. Count matches total islands. (Time: O(M*N), Space: O(M*N)).\n9. Kahn’s Algorithm: Compute in-degrees of nodes. Enqueue 0 in-degree nodes. Pop, append, decrement adjacent in-degrees; enqueue new 0 nodes. (Time: O(V+E), Space: O(V)).\n10. Assign dist[start]=0, others to infinity. Relax adjacent edges by choosing the minimum weighted path iteratively via Min-Priority Queue. (Time: O((V+E) log V), Space: O(V+E)).\n11. Depth-First search deep copies nodes and edges, using a HashMap `Map<OriginalNode, ClonedNode>` to prevent infinite loops. (Time: O(V+E), Space: O(V)).',
      explanation: 'Expectations: Microsoft interviews demand rigorous edge-case tracing on deep tree loops (e.g. integer overflow bounding limits in BSTs).'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '8. Data Structures & Algorithms - Dynamic Programming & Backtracking (Microsoft DSA)\n\nImplement DP state machines and recursive backtracking algorithms:\n- Implement Fibonacci using dynamic programming\n- Solve the Climbing Stairs problem\n- Solve the 0/1 Knapsack problem\n- Find the Longest Common Subsequence\n- Solve the Coin Change problem\n- Generate all subsets of a set\n- Solve the N-Queens problem\n- Build a Sudoku solver\n- Generate all permutations of a string or array\n- Solve the Rat in a Maze problem',
      answer: '1. Avoid exponential times by caching sub-problems: maintain a rolling state of two variables: `next = prev1 + prev2`. (Time: O(N), Space: O(1)).\n2. Fibonnaci mapping: `dp[i] = dp[i-1] + dp[i-2]`. The number of ways to reach step i is the sum of ways to reach i-1 and i-2. (Time: O(N), Space: O(1)).\n3. DP Matrix `dp[i][w]`: Max value using subset of first i items with weight carrying cap w: `dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w-wt[i-1]])`. (Time: O(N*W), Space: O(W)).\n4. 2D DP grid tracking matches: if `str1[i-1] === str2[j-1]`, value is `1 + dp[i-1][j-1]`. Otherwise, it is `max(dp[i-1][j], dp[i][j-1])`. (Time: O(M*N), Space: O(N)).\n5. State transitions: `dp[i] = min(dp[i], dp[i - coin] + 1)` for all coin weights. Initialize `dp[0]=0`, others to infinity. (Time: O(Amount * N), Space: O(Amount)).\n6. Backtracking: build candidate subsets incrementally. On each level, either include or exclude current element. (Time: O(2^N), Space: O(N)).\n7. Backtracking: place queens row-by-row, validating columns and diagonals using sets to track attacks. Backtrack if dead ends occur. (Time: O(N!), Space: O(N)).\n8. Backtracking DFS: locate empty cells, attempt digits 1-9; if valid row/col/box, recurse. Reset cell (backtrack) if recursion returns false. (Time: O(9^(N)), Space: O(81)).\n9. Backtracking swaps: swap elements recursively to place every element at each position. Un-swap on backtracking branch endings to reset state. (Time: O(N!), Space: O(N)).\n10. Backtracking search: move 4 directions (Up, Down, Left, Right). Check boundaries and obstacles; mark cell as visited, and backtrack back. (Time: O(4^(M*N)), Space: O(M*N)).',
      explanation: 'Expectations: Explain state spaces and transition equations elegantly. Highlight optimizations (e.g. dropping 2D DP down to 1D arrays).'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '9. SDE Preparation & Hard Cases (Microsoft Hard Cases)\n\nSolve high-impact enterprise situations, games, and advanced custom structures:\n- Design a Tic-Tac-Toe game\n- Implement an autocomplete system\n- Merge K sorted lists\n- Find the median of two sorted arrays\n- Find the kth largest element in an array\n- Design a browser history feature\n- Solve the Word Ladder problem\n- Solve the Course Schedule problem\n- Copy a linked list with random pointers\n- Search in a rotated sorted array\n- Design and implement an LFU Cache\n- Solve the Trapping Rain Water problem\n- Design an Alien Dictionary\n- Implement regular expression matching\n- Calculate the Edit Distance between two strings\n- Find the largest rectangle in a histogram\n- Solve the Burst Balloons problem\n- Perform palindrome partitioning\n- Find the minimum window substring',
      answer: '1. Maintain rows, columns, and diagonal counters to score moves in O(1) time. Increment for Player 1, decrement for Player 2.\n2. Index strings inside a Trie (Prefix Tree) data structure. Traversal to prefix node takes O(L) time. Use DFS from prefix node to retrieve autocomplete candidates.\n3. Use a Min-Heap (Priority Queue) to store active list node references. Extract min element, append to result, and insert next node in heap. (Time: O(N log K)).\n4. Binary search over smaller array partitioning point. Ensure left-side elements are less than or equal to right side elements: `maxLeftX <= minRightY && maxLeftY <= minRightX`. (Time: O(log(min(M,N)))).\n5. QuickSelect achieves O(N) average time. Alternatively, maintain a Min-Heap of capacity K to yield O(N log K) time with stable execution patterns.\n6. Use two stacks (Back and Forward). When visiting a site, push current page on Back stack and clear the Forward stack.\n7. Word Ladder uses BFS. For each level, modify word letters to match valid dictionary transitions until target word is met. (Time: O(M^2 * N)).\n8. Course Schedule: check cycle existence in Directed Graph using DFS states or Kahn\'s topological count. If graph contains a cycle, completion is impossible.\n9. Two passes: interleave cloned nodes with original nodes, set random pointers (`orig.next.random = orig.random.next`), then detach duplicate nodes. (Space: O(1)).\n10. Modify binary search: find which half of array [left...mid] or [mid...right] is normally ordered, then check if target falls inside its range. (Time: O(log N)).\n11. Pairs standard HashMaps with sorted DLL frequencies. Evict least-frequent, oldest element in O(1) time. (Time: O(1), Space: O(Capacity)).\n12. Dual pointers moving inward: calculate water volume bound by `min(maxLeft, maxRight) - currentHeight`. (Time: O(N), Space: O(1)).\n13. Create a DAG mapping alphabetically adjacent nodes from overlapping word letter pairings. Perform topological sorting to extract correct alphabets. (Time: O(V+E)).\n14. Use 1D or 2D Dynamic Programming matrix: `dp[i][j]` tracks if first i characters of text match first j characters of pattern. (Time: O(M*N)).\n15. Levenshtein 2D DP matrix. If chars match, copy diagonal: `dp[i][j] = dp[i-1][j-1]`. Else, take `1 + min(Replace, Insert, Delete)`. (Time: O(M*N)).\n16. Monotonic stack storing indices of increasing heights. When smaller height is encountered, pop and compute rectangular area. (Time: O(N)).\n17. Interval DP: `dp[i][j]` is max coins obtained by bursting balloons in boundary. Subgroup solutions: `dp[i][j] = max(wt[i] * wt[k] * wt[j] + dp[i][k] + dp[k][j])`. (Time: O(N^3)).\n18. Backtracking: partition string into prefix candidates; if candidate is palindrome, recurse on remainder. Collect path elements at the end of stack. (Time: O(N * 2^N)).\n19. Sliding Window: expand right pointer until window contains all characters from target string. Pivot left pointer inward to shrink window size. (Time: O(N)).',
      explanation: 'Expectations: Microsoft expects SDE II/III candidates to be comfortable with interval DP, topological sorting, and O(1) custom caching designs.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '10. System Design & Object-Oriented Design (Microsoft Architecture)\n\nDesign highly scalable distributed systems and object models:\n- Design a URL shortener\n- Design a parking lot system\n- Design an online bookstore\n- Design a chat application\n- Design an elevator system\n- Design an Instagram feed\n- Design YouTube\n- Design WhatsApp\n- Design a ride-sharing application\n- Design a food delivery system\n- Design a distributed cache\n- Design a search engine\n- Design Microsoft Teams\n- Design a scalable notification system\n- Design cloud storage similar to OneDrive\n- Design a library management system\n- Design an ATM machine\n- Design a movie ticket booking system\n- Design a vending machine\n- Design a chess game',
      answer: '1. TinyURL: Client -> API Gateway -> Distributed Hashing Service -> NoSQL (MongoDB / Cassandra) storage paired with raw Redis cache. Base62 hashing algorithm.\n2. Parking Lot: OOP classes `ParkingLot`, `Level`, `Spot`, `Vehicle`. Implements SRP, tracking dynamic occupancy coordinates.\n3. Online Bookstore: Scale catalog queries via Elasticsearch; isolate transactions using distributed databases with optimistic locks.\n4. Chat App: WebSocket load balancer clusters; Redis session lookup managers; persistent storage on Apache Cassandra for infinite chat histories.\n5. Elevator System: State pattern representing elevator statuses (`Stopped`, `Upward`, `Downward`); scheduling algorithms (SCAN / LOOK) coordinating floor requests.\n6. Instagram: Push feed updates for normal accounts; pull-based updates for high-impact celebrity profiles. Edge caches serve story assets.\n7. YouTube: Video ingestion splits streams into chunks, encoding them into multiple bitrates in parallel. Assets cached on global CDNs.\n8. Ride-Sharing: Quadtree geography indexing (or H3 hexagonal indexes) to fast locate active drivers; WebSocket connections stream real-time rides.\n9. Food Delivery: Decouples Restaurant, Delivery network, and Client architectures. Real-time path optimization routes riders.\n10. Distributed Cache: Consistent Hashing partitions keys across cache nodes. Master-replica setup ensures active replication and fallback.\n11. Web Crawler: Seed URLs -> Frontier Queue -> DNS Resolver -> HTML Downloader -> Filter duplicates (using Bloom filters) -> Inverted Index DB.\n12. MS Teams: Client triggers signaling channel (WebSockets) via Gateway, establishing WebRTC direct peer paths for low-latency media streams.\n13. Notification System: Message Queues (Kafka / RabbitMQ) decouple notification requests from actual channel delivery workers (SMS, push, email).\n14. OneDrive Sync: Client tracks local filesystem changes. Chunk-level diff upload ensures only changed bytes fly over network, compared using SHA-256.\n15. Library Management: OOD classes: `Book`, `BookLending`, `Account`, `Patron`. Relational storage checks item limits during checkouts.\n16. ATM Machine: State Pattern: `NoCardState`, `CardInsertedState`, `PinEnteredState`, `CashDispensedState`. Keeps balance audits fully safe.\n17. Movie Booking: Avoid double bookings using transactional locks (Pessimistic concurrency control) during seat reservations.\n18. Vending Machine: Encapsulated behaviors inside modular states (`NoCoinState`, `HasCoin`, `Dispensing`) implementing a general Vending interface.\n19. Chess: System model: `Board`, `Cell`, `Piece` subclasses, `Move`, and `Game`. Tracks move histories and checkmate rules.',
      explanation: 'Expectations: Microsoft system design reviews emphasize scalability, storage patterns (SQL vs NoSQL), caching configurations, and Azure architectures.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: '11. Behavioral & Growth Mindset Questions (Microsoft Behavioral Core)\n\nThis section evaluates culture alignment, leadership behaviors, growth mindset, and project experiences:\n- Tell me about yourself\n- Why do you want to join Microsoft\n- Why should we hire you\n- Describe a challenging project you worked on\n- Tell me about a failure you experienced\n- Describe a conflict with a teammate and how you resolved it\n- How do you handle deadlines\n- Tell me about a time you demonstrated leadership\n- Describe a difficult bug you solved\n- How do you prioritize tasks\n- What have you learned recently\n- Tell me about feedback you received and how you acted on it\n- Describe a mistake you made and how you recovered\n- How do you handle pressure\n- What motivates you',
      answer: '1. Focus on technical growth, interest in robust systems, and collaborative track records. Keep pitch concise, highlighting engineering milestones.\n2. Align candidate aims with Microsoft\'s mission: "To empower every person and every organization on the planet to achieve more." Support this with interest in their cloud products.\n3. Highlight your distinct mix of software skills, appetite for solving complex scaling challenges, growth mindset, and active interest in team performance.\n4. Detail a production challenge: describe the system scale, performance failures, optimization metrics implemented, and final quantifiable results.\n5. Detail a setback: focus on what you learned from the failure, immediate post-mortem feedback loops created, and subsequent engineering enhancements.\n6. Teammate conflict: describe focusing on metric comparisons and running objective bench trials rather than claiming personal superiority, resulting in consensus.\n7. Deadlines: prioritize core functional features first, communicate transparent project projections early, and use modular implementation structures.\n8. Leadership: coordinate efforts to clean up technical debt, outline roadmaps, pair with junior engineers, and manage communications without administrative authority.\n9. Heavy bug: trace memory leak via core dump analytical tools; identify cyclic references; resolve using garbage-clean bounds.\n10. Task priority: prioritize based on user-critical functional impacts, engineering blockers, and corporate deliverables, utilizing Kanban/Agile structures.\n11. Growth: outline taking advanced system cloud classes, implementing microservice configurations, or debugging distributed setups in personal labs.\n12. Critical feedback: embrace feedback openly; define explicit improvements; benchmark performance over subsequent sprints to verify growth.\n13. Mistake: deployed buggy endpoint; triggered rollback, wrote automated regression checks to prevent any repeats, and shared progress post-mortem.\n14. Pressure: partition massive outages into distinct task scopes, organize transparent progress broadcasts, and systematically test components.\n15. Motivation: solving complex, high-impact technical problems that simplify and improve the lives of millions of active users daily.',
      explanation: 'Expectations: Use the STAR format. Microsoft deeply checks for "Growth Mindset": showing resilience, taking feedback, and pushing learning boundaries.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Medium',
      question: '12. Resume Systems & Scenario Questions (Microsoft Scenarios)\n\nThis company-specific section analyzes your project stack and tests Microsoft product improvements:\n- Explain your projects in detail\n- Why did you choose this technology stack\n- What was the biggest technical challenge in your project\n- Explain your internship experience\n- What improvements would you make to your project today\n- How would you improve Microsoft Word\n- Design a new feature for Microsoft Teams\n- How would you test a calculator application\n- Estimate the number of Windows users worldwide\n- How would you debug a slow application\n- Explain how you would design a scalable cloud solution\n- How would you optimize memory usage in an application\n- Design a smart AI assistant\n- Explain the basics of Microsoft Azure\n- What makes good software engineering',
      answer: '1. Frame projects starting with business context, then system architecture, database selections, and scaling optimizations.\n2. Justify tech stack based on project constraints: e.g. Node for fast dev speed, PostgreSQL for transactional safety, Redis for reading benchmarks.\n3. Describe complex challenges: e.g. resolving memory leaks under high traffic, caching synchronization issues, or API leakage.\n4. Highlight real-world impact: e.g. refactoring code, speeding up tests, designing robust dashboards, or collaborating across functions.\n5. Discuss advanced refactorings: e.g. sharding database tables, moving to containerized setups, or implementing better telemetry.\n6. Word: optimize cloud collaborative updates via server-side OT; introduce streamlined Markdown export features and light visual menus.\n7. Teams: create lightweight offline-mode synchronization and built-in task tracking cards for real-time agile execution.\n8. Calculator: verify edge calculations, bounds, division by zero, float arithmetic, and invalid inputs across UI and functional tests.\n9. Windows users estimation: 8B world population -> 4B computer users -> Windows manages ~70% market share -> ~2.8B users.\n10. Sloppy speed: run CPU and memory profilers; find slow DB query paths, add correct table indexes; and use server caching.\n11. Cloud design: build microservices with Auto Scaling groups, API Gateways, CDN caching, and resilient database setups.\n12. Memory: clean up unused listener handles, optimize variable garbage sweeps, and avoid load-heavy full-file memory allocations.\n13. AI assistant: combine LLM APIs with real-time semantic search (vector database RAG) and robust local caching of frequent queries.\n14. Azure: cloud platform offering scalable VMs, Blob Storage, Managed SQL DB, Functions, and secure Active Directory integrations.\n15. Reliable code standards, robust automated tests, comprehensive documentation, and architectures that easily scale over time.',
      explanation: 'Expectations: Microsoft values practical product thinking. Be ready to justify architectural decisions with solid numbers and clear user-driven incentives.'
    }
  ],
  'amazon': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: '1. HR & Behavioral (General HR Questions)\n\nThese represent basic human resources questions checking candidate background, interest, and professional career goals:\n- Tell me about yourself.\n- Why do you want to join Amazon?\n- Why should we hire you?\n- What are your strengths and weaknesses?\n- Describe your biggest achievement.\n- Tell me about a challenge you faced.\n- How do you handle pressure?\n- Where do you see yourself in five years?\n- Describe your dream project.\n- Why are you leaving your current role?',
      answer: '1. Structure your answer using the chronological approach: past experience, current role, and future aspirations. Highlight 1-2 key tech achievements.\n2. Emphasize Amazon\'s unique culture centered on the Leadership Principles, the sheer scale of AWS and retail, and your desire to build systems at global capacity.\n3. Align your technical expertise and problem-solving mindset with the open role. Highlight that you are self-driven, take high ownership, and deliver results.\n4. For strengths, focus on technical agility, raw curiosity, and high ownership. For weaknesses, pick a real but non-critical skill (e.g., getting too deep into refactoring) and state how you actively mitigate it.\n5. Choose an achievement with quantifiable results (e.g., "designed a database migration that saved $50k/year or boosted API speed by 40%").\n6. Explain a technical or coordination roadblock using the STAR method: state the situation, your concrete task, your actions, and the positive outcome.\n7. Focus on prioritization, methodical tracing of root causes, maintaining clear communications with stakeholders, and avoiding panic during production outages.\n8. Focus on a future of solving large-scale distributed problems, mentoring junior engineers, owning product roadmaps, and expanding AWS/cloud expertise.\n9. Describe a highly available, robust distributed system that solves real human needs cleanly, using modern event-driven architectures and minimal latency.\n10. Frame your answer positively around seeking bigger technical challenges, wanting to design larger-scale systems, and taking on more architectural ownership.',
      explanation: 'Expectations: Focus on clear, professional communication. Avoid negative remarks about past employers and focus on growth.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Hard',
      question: '2. HR & Behavioral (Amazon Leadership Principles Questions)\n\nThese questions directly evaluate alignment with Amazon\'s core Leadership Principles:\n- Tell me about a time you demonstrated ownership.\n- Describe a situation where you disagreed with your team.\n- Tell me about a failure and what you learned from it.\n- Describe a time you solved a difficult problem.\n- Tell me about a time you improved a process.\n- Explain a situation where you worked under ambiguity.\n- Tell me about a time you handled conflict.\n- Describe a customer-obsessed decision you made.\n- Tell me about a time you worked under a tight deadline.\n- Explain a time you learned something quickly.',
      answer: '1. Detail a time you jumped in to fix a major system issue or address technical debt that wasn\'t strictly your assignment, writing thorough post-mortems. "Not my job" is never an option.\n2. Highlight "Have Backbone; Disagree and Commit." Show how you raised a data-backed technical objection, but once a decision was made, committed completely to making it succeed.\n3. Describe a clear technical failure (e.g., a buggy release), explain how you owned the mistake, implemented immediate fail-safes, and established deep monitoring to prevent recurrence.\n4. Focus on "Deep Dive" and "Invent and Simplify." Walk through a complex memory leak or production race condition you solved by inspecting low-level performance telemetry or logs.\n5. Highlight "Deliver Results." Describe how you automated a manual deployment step or optimized a database structure, saving developer hours or production resources.\n6. Describe a project with loosely defined requirements. Explain how you researched, built a fast-releasable working prototype, gathered early metrics, and clarified the scope incrementally.\n7. Show how you managed an interpersonal or system disagreement focused entirely on objective data and metrics, keeping the target customer\'s satisfaction at the center of the debate.\n8. Explain "Customer Obsession." Describe a time you proposed a complex feature or architectural change uniquely because user metrics or feedback indicated a pain point, even if it meant more work.\n9. Emphasize "Bias for Action." Explain how you prioritized core functional requirements, cut non-essential features, and shipped a highly stable product iteratively on target.\n10. Describe picking up a brand-new programming language, cloud service, or framework under tight timelines, building a toy app to test it, and applying it to solve a production issue.',
      explanation: 'Expectations: Every answer must strictly adhere to the STAR method and align with specific Amazon Leadership Principles.'
    },
    {
      category: 'Programming',
      difficulty: 'Easy',
      question: '3. Programming Fundamentals (Amazon CS Basics)\n\nThis section covers fundamental concepts of computer programming, memory execution, and object-oriented designs:\n- What is the difference between a compiler and an interpreter?\n- What is Object-Oriented Programming (OOP)?\n- Explain encapsulation, inheritance, polymorphism, and abstraction.\n- What is abstraction?\n- What is the difference between a class and an object?\n- What is the difference between stack memory and heap memory?\n- What is recursion?\n- What is the difference between an array and a linked list?\n- What are pointers?\n- What is dynamic memory allocation?\n- Explain multithreading.\n- What is the difference between a process and a thread?\n- What is deadlock?\n- What is synchronization?\n- Explain exception handling.\n- What is the difference between Java and Python?\n- What is garbage collection?\n- What are immutable objects?\n- What is the difference between function overloading and function overriding?\n- What are APIs and REST APIs?',
      answer: '1. Compilers translate the entire source code into native machine code at once before execution (fast runtime, e.g., C++), while interpreters translate code line-by-line during runtime (flexible, slower, e.g., Python).\n2. OOP is a design paradigm centered on modeling software as modular "Objects" containing localized data properties and behavioral methods, rather than just sequential logical steps.\n3. Encapsulation hides private data behind public getters; Inheritance allows child classes to reuse parent structures; Polymorphism lets diverse classes respond to the same interface call; Abstraction hides implementation detail.\n4. Abstraction is the programming technique of hiding complex internal details and exposing only essential interfaces, reducing system cognitive load (e.g., calling `.sort()` without knowing the algorithm).\n5. A class is a blueprint or template defining the structure and methods for an entity (e.g., `Car` blueprint), while an object is a concrete, in-memory instance of that class (e.g., `myRedHonda`).\n6. Stack memory is fast, statically allocated, managed LIFO by the CPU compile-time, and stores local variables. Heap memory is larger, dynamically allocated at runtime, slower to access, and requires manual or GC clearing.\n7. Recursion is a programming technique where a function calls itself to solve smaller sub-instances of the same problem, requiring a base case to terminate and avoid stack overflow errors.\n8. Arrays are contiguous blocks of memory with O(1) index access but O(N) insertions/deletions. Linked lists are non-contiguous nodes linked by pointers with O(N) lookup but O(1) local insert/delete.\n9. Pointers are variables that store the memory address of another variable, allowing direct reference, memory manipulation, and low-level data structure traversals.\n10. Dynamic memory allocation is the process of allocating memory from the heap during runtime using procedures like `malloc()` in C or `new` in Java or C++, allowing variable-sized structures.\n11. Multithreading is the concurrent execution of multiple segments (threads) of a single process, maximizing CPU core usage and responsive execution during blocking operations.\n12. A process is an independent executing program with its own dedicated memory space, while a thread is a lightweight execution unit inside a process that shares the parent process\'s memory and resources.\n13. Deadlock is an execution state where two or more threads are blocked indefinitely, each waiting for a lock or resource held by the other, causing a total application stall.\n14. Synchronization is a concurrency control mechanism that limits access to shared resources to a single thread at a time (e.g., using mutexes), preventing race conditions.\n15. Exception handling is a structured error control system using `try-catch-finally` blocks to gracefully catch and handle runtime errors without crashing the entire active system.\n16. Java is statically typed, compiled to bytecode, runs on JVM, and is highly optimized for large enterprise backends. Python is dynamically typed, interpreted, extremely fast to write, and ideal for scripting, AI, and data science.\n17. Garbage collection is an automatic memory management process in runtimes (like Java/Go/JS) that detects and frees heap-allocated memory that is no longer referenced, preventing memory leaks.\n18. Immutable objects are objects whose state cannot be changed or modified after they are created (e.g., Strings in Java/Python), ensuring thread-safety and predictability.\n19. Overloading happens when multiple methods in the same class share a name but differ in parameter types/counts (compile-time). Overriding is when a subclass replaces a parent class method (runtime).\n20. APIs are interfaces allowing different applications to speak to each other. REST APIs are APIs adhering to REST rules (statelessness, standard HTTP methods like GET, POST, PUT, DELETE, and JSON payloads).',
      explanation: 'Expectations: Master standard computer science theory. Be ready to explain the execution memory mechanics behind each point.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '4. Data Structures (Arrays & Strings)\n\nMaster key operations, subarray calculations, two-pointer traversals, and window sliding problems:\n- Solve the Two Sum problem.\n- How would you find the best time to buy and sell stock?\n- How would you find duplicates in an array?\n- How would you rotate an array?\n- How would you find the maximum subarray sum using Kadane\'s Algorithm?\n- How would you merge overlapping intervals?\n- How would you find the product of an array except self?\n- How would you find the longest substring without repeating characters?\n- How would you determine whether a string is a valid palindrome?\n- How would you group anagrams together?',
      answer: '1. Use a Hash Map to store the difference `target - nums[i]` and its index. On traversal, check if current element is in the map. Runs in O(N) time and O(N) space.\n2. Track the minimum price seen so far and the maximum profit. For each price, compute `price - minPrice` and update maxProfit if it exceeds previous. Runs in O(N) time, O(1) space.\n3. Use a HashSet to track seen elements in O(N) time and O(N) space. Alternatively, if the array elements are from 1 to N, use the elements as indices and negate values to find duplicates in O(1) space.\n4. Reverse the entire array, then reverse the first `k` elements, and finally reverse the remaining `n-k` elements. Runs in O(N) time and O(1) space.\n5. Maintain a running sum (`currentSum = Math.max(num, currentSum + num)`) and a global maximum (`maxSum = Math.max(maxSum, currentSum)`). Runs in O(N) time and O(1) space.\n6. Sort intervals by start time. Iterate through sorted intervals; if current interval overlaps with last merged interval, merge them by setting end to `max(last.end, current.end)`. Runs in O(N log N) time, O(N) space.\n7. Construct prefix and suffix products in O(N) time. Accumulate left-to-right prefix values, then multiply right-to-left suffix accumulators. Saves storage using a single output array.\n8. Apply sliding window with two pointers. Maintain a HashMap of char frequencies or index positions. Slide right pointer; if char duplicates, shrink left pointer dynamically. Runs in O(N) time, O(min(A, N)) space.\n9. Clean non-alphanumeric characters. Use a two-pointer approach comparing characters from start and end inwards. Runs in O(N) time and O(1) space.\n10. Traverse strings, sorting each string to use as a HashMap key. Append original strings to matching sorted key lists. Runs in O(N * K log K) time and O(N * K) space.',
      explanation: 'Expectations: Optimize space from O(N) to O(1) where possible; pay close attention to index boundaries.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '5. Data Structures (Linked Lists)\n\nImplement and manipulate pointers across singly, doubly, or circular list nodes:\n- How would you reverse a linked list?\n- How would you detect a cycle in a linked list?\n- How would you merge two sorted linked lists?\n- How would you remove the nth node from the end of a linked list?\n- How would you find the middle node of a linked list?\n- How would you clone a linked list with a random pointer?\n- How would you find the intersection point of two linked lists?',
      answer: '1. Use three pointers (`prev = null`, `curr = head`, `nextNode`). In a loop, set `nextNode = curr.next`, then point `curr.next = prev`, shift `prev = curr`, and `curr = nextNode`. Runs in O(N) time, O(1) space.\n2. Apply Floyd’s Cycle-Finding Algorithm (Tortoise and Hare). Move slow pointer by 1 step and fast pointer by 2 steps. If they meet, a cycle exists. Runs in O(N) time, O(1) space.\n3. Use a dummy node to build the new list. Compare elements of both lists, linking the smaller value and advancing its pointer. Connect leftovers. Runs in O(N+M) time, O(1) space.\n4. Use two pointers separated by `n` nodes. Advance fast pointer `n` times. Then move both slow and fast pointers together until fast reaches the tail. Delete node after slow. Runs in O(N) time, O(1) space.\n5. Use slow and fast pointers. Advance slow by 1 step and fast by 2 steps. When fast reaches the end, slow is positioned exactly at the middle node. Runs in O(N) time, O(1) space.\n6. Copy nodes in-place by weaving copies next to originals (`curr.next = new Node(curr.val, curr.next)`). Fill random pointers, then unweave lists back. Runs in O(N) time, O(1) space.\n7. Use two pointers starting at list heads A and B. When either reaches end, redirect it to the opposite head. If lists intersect, they will meet at intersection point in O(N+M) time, O(1) space.',
      explanation: 'Expectations: Pointer manipulation must be perfectly clean. Never lose references to heads or loose nodes.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '6. Data Structures (Stacks & Queues)\n\nUtilize LIFO and FIFO ordering mechanics to solve complex access and order parsing challenges:\n- How would you validate balanced parentheses?\n- How would you implement a stack using queues?\n- How would you implement a queue using stacks?\n- How would you design a Min Stack?\n- How would you find the next greater element?\n- How would you implement an LRU Cache?',
      answer: '1. Use an active stack. Push opening brackets `(, [, {` onto the stack. For closed brackets, pop from stack; check if it matches closed match. Stack must be empty at end. Runs in O(N) time, O(N) space.\n2. Use one queue. For push, add new element and rotate queue `N-1` times (dequeue and enqueue) so the newest element is positioned at the top/front. Runs in O(N) push, O(1) pop.\n3. Maintain two stacks (`input` and `output`). On enqueue, push to `input`. On dequeue, if `output` is empty, pop all elements from `input` and push to `output`, then pop. O(1) amortized.\n4. Maintain a primary values stack and a parallel auxiliary min stack. When a value is pushed, push the current minimum onto the min stack. Pops occur synchronously. O(1) for all ops.\n5. Apply a Monotonic Stack. Traverse array left-to-right. In stack, store indices of decreasing elements. When a larger element is found, pop and assign next greater. Runs in O(N) time, O(N) space.\n6. Combine a HashMap and a Doubly Linked List. HashMap provides O(1) node lookup. Doubly Linked List maintains access history with head (most recent) and tail (least recent) nodes. Runs in O(1) time.',
      explanation: 'Expectations: Stacks are often used to compute nested scopes (matching brackets, cache eviction, or arithmetic parsing).'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '7. Data Structures (Trees & BSTs)\n\nGraph structures with restricted child nodes. Master DFS traversals, BST validations, and serialize/deserialize techniques:\n- How would you perform inorder, preorder, and postorder traversals?\n- How would you perform level-order traversal?\n- How would you find the maximum depth of a binary tree?\n- How would you validate a Binary Search Tree?\n- How would you find the lowest common ancestor of two nodes?\n- How would you find the diameter of a binary tree?\n- How would you serialize and deserialize a binary tree?\n- How would you perform zigzag traversal of a binary tree?',
      answer: '1. Inorder visits `Left, Root, Right` (sorted order in BST). Preorder visits `Root, Left, Right` (cloning/saving). Postorder visits `Left, Right, Root` (expressions/deletion). (O(N) time, O(H) space).\n2. Apply Breadth-First Search (BFS) using a Queue. Iterate through nodes level-by-level, recording current queue size at each tier to isolate level elements. Runs in O(N) time, O(N) maxWidth space.\n3. Use recursion: `maxDepth = 1 + max(maxDepth(root.left), maxDepth(root.right))`. Base case returns 0 for null nodes. Runs in O(N) time, O(H) recursion height space.\n4. Pass acceptable bounds recursively: `validate(node, minVal, maxVal)`. Ensure `node.val` strictly stays inside `(minVal, maxVal)`, updating borders on children paths. Runs in O(N) time, O(H) space.\n5. Traverse from root. If root val is null, or matches nodes p or q, return root. Recurse. If both left and right search returns non-null, current root is LCA. Runs in O(N) time, O(H) space.\n6. Calculate height of each subtree recursively. Height calculation also calculates the diameter candidate (`height(left) + height(right)`) and updates a global maximum tracker. Runs in O(N) time, O(H) space.\n7. Serialize: Traverse preorder, writing node values to a serialized string, using a symbol like `#` for null leaf nodes. Deserialize: Reconstruct using a queue from splitting the serialized string. Runs in O(N).\n8. Use BFS with a Queue. For each level, append node values into a list. Alternate the insertion order (standard or reversed) at every alternate level. Runs in O(N) time, O(N) space.',
      explanation: 'Expectations: Remember to handle unbalanced trees. Recursion depth might reach O(N) in worst case (skewed trees).'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '8. Data Structures (Heaps & Priority Queues)\n\nPerform priority-based queries, sorting, and dynamic streaming computations:\n- How would you find the kth largest element in an array?\n- How would you merge k sorted arrays?\n- How would you find the top k frequent elements?\n- How would you calculate the median from a data stream?',
      answer: '1. Keep a Min-Heap of size `k`. Push elements onto the heap. When size exceeds `k`, pop cheapest elements. Root of heap will hold kth largest. Runs in O(N log k) time, O(k) space.\n2. Initialize a Min-Heap. Push first element of each of the `k` sorted arrays into heap, storing array index. Pop min element, append, and insert next element from parent array. Runs in O(N log k) time.\n3. Build an element frequency map. Push map key entries onto a Min-Heap of size `k`, comparing element counts. Pop and collect remaining heap keys. Runs in O(N log k) time, O(N) space.\n4. Maintain a Max-Heap for the smaller half numbers, and a Min-Heap for the larger half. Keep heaps balanced (size difference <= 1). Median is heap roots average or top. Runs in O(log N) insert.',
      explanation: 'Expectations: Heaps provide efficient logarithmic extraction, making them ideal for dynamic streaming, sorting, and top-K filters.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '9. Data Structures (Graphs)\n\nComplex nodes with unrestricted connections. Traverse layers, search shortest paths, check for cycles, and design network topologies:\n- Explain Breadth-First Search (BFS) and Depth-First Search (DFS).\n- How would you detect a cycle in a graph?\n- How would you solve the Number of Islands problem?\n- How would you clone a graph?\n- How would you find the shortest path in a graph?\n- Explain Dijkstra\'s Algorithm.\n- How would you perform topological sorting?\n- How would you solve the Word Ladder problem?\n- How would you solve the Course Schedule problem?',
      answer: '1. BFS uses a Queue to explore adjacent nodes level-by-level (finds shortest unweighted paths). DFS uses a Stack/Recursion to explore as deep as possible before backtracking. (O(V+E) time).\n2. For Undirected: use BFS/DFS; if an adjacent node is visited and not the parent, a cycle exists. For Directed: use DFS tracking active recursions in a `visited` stack.\n3. Traverse grid. When land \'1\' is found, increment counters and run DFS/BFS to recursively mark/sink all contiguous connected island lands to \'0\'. Runs in O(R * C) time, O(R * C) recursive space.\n4. Use a HashMap to map original nodes to cloned nodes. Traverse graph using BFS/DFS, creating clones for unvisited neighbors and linking them dynamically. Runs in O(V+E) time, O(V) space.\n5. In unweighted graphs, run Standard BFS. The first time the destination node is reached, the traversal path length is guaranteed to be the shortest. Runs in O(V+E) time, O(V) space.\n6. Shortest path with positive weights. Use a Min-Heap (Priority Queue) to greedy extract the cheapest tentative path node. Relax cost to all neighbors, updating heap. Runs in O((E+V) log V).\n7. Solves orderings of Directed Acyclic Graphs (DAG). Use Kahn\'s BFS Algorithm tracking node in-degrees (enqueue in-degree 0 nodes, process, and subtract neighbor in-degrees). (O(V+E)).\n8. Shortest transformation from start to end word. Treat words as nodes and single-letter transformations as edges. Run BFS level-by-level using a vocabulary set. Runs in O(M^2 * N) time.\n9. Verify if a sequence of courses contains circular dependencies. Model courses as a directed graph. Detect cycles using Kahn’s Topological Sort or DFS recursive lookup stack. (O(V+E)).',
      explanation: 'Expectations: Always use a visited tracker/set to prevent falling into infinite loops in cyclic graphs.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '10. Algorithms (Searching & Sorting)\n\nSearch and sort array datasets utilizing linear partitioning, divide-and-conquer, and heap priorities:\n- Explain binary search.\n- Explain quick sort.\n- Explain merge sort.\n- Explain heap sort.\n- Explain counting sort.\n- How would you search in a rotated sorted array?',
      answer: '1. Search sorted space in O(log N) by dividing search boundaries in half at each iteration: `mid = left + (right - left) / 2`. Compare target against mid element, updating pointers.\n2. Divide-and-conquer sort in O(N log N) average. Select a pivot element, partition array into elements smaller and larger than pivot, and recursively sort sub-arrays. (O(N^2) worst case).\n3. Stable divide-and-conquer sort in O(N log N) time and O(N) space. Recursively divide array into halves, sort individual halves, and merge sorted sublists back into order.\n4. Out-of-place comparison sort running in O(N log N) time and O(1) space. Construct a binary Max-Heap from the array, then extract root repeatedly, correcting the heap structure.\n5. Non-comparison sorting algorithm running in O(N + K) time. Count occurrences of each discrete value in an auxiliary frequency counter array, then place keys into order. Needs bounded integers.\n6. Find mid element. One half of array must remain sorted. Check if target lies within sorted half\'s bounds; adjust boundaries to search that half. Otherwise, search opposite. Runs in O(log N).',
      explanation: 'Expectations: Be ready to explain worst-case time/space configurations and list stable vs unstable sort implementations.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '11. Algorithms (Dynamic Programming)\n\nOptimize overlapping subproblems by saving calculated states recursively (memoization) or iteratively (tabulation):\n- How would you implement Fibonacci using Dynamic Programming?\n- How would you solve the Climbing Stairs problem?\n- How would you solve the House Robber problem?\n- How would you find the Longest Common Sequence?\n- How would you solve the 0/1 Knapsack problem?\n- How would you solve the Coin Change problem?\n- How would you calculate Edit Distance?\n- How would you find the Longest Increasing Subsequence?\n- How would you solve Matrix Chain Multiplication?\n- How would you apply Dynamic Programming on trees?',
      answer: '1. Top-down: store fib(N) in a memoization array. Bottom-up tabulation: maintain two states `prev = 0` and `curr = 1`, and update them in a loop. O(N) time and O(1) space.\n2. Identical to Fibonacci. Let `dp[i] = dp[i-1] + dp[i-2]` represent ways to reach step `i`. Optimize to O(1) space by storing only the previous two steps. Runs in O(N) time.\n3. Decide whether to rob current house: `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`. Track previous two maximum balances iteratively. Runs in O(N) time, O(1) space.\n4. Construct a 2D matrix `dp[i][j]` where entries represent the LCS of strings length `i` and `j`. If chars match, set `dp[i][j] = dp[i-1][j-1] + 1`; else, `max(dp[i-1][j], dp[i][j-1])`. O(N*M) space.\n5. Create a 2D weight capacity matrix. For each item, decide whether to include it or skip it based on remaining capacity: `max(include, skip)`. Runs in O(N * W) time and space.\n6. Create an array `dp[amount]` initialized to infinity, with `dp[0] = 0`. For each coin, update: `dp[i] = min(dp[i], dp[i - coin] + 1)`. Runs in O(N * C) time, O(N) space.\n7. Find minimum operations to transform string A to B. Maintain 2D dp table: if chars match, carry `dp[i-1][j-1]`; else, `1 + min(insert, delete, replace)`. Runs in O(N*M) time and space.\n8. Store longest sequence ending at index `i`. For each, compare previous: if `nums[j] < nums[i]`, then `dp[i] = max(dp[i], dp[j] + 1)`. O(N^2) time, optimize to O(N log N) using binary search.\n9. For partitioning a matrix multiplication chain from index `i` to `j`, calculate cost `dp[i][j] = min(dp[i][k] + dp[k+1][j] + cost)`. Runs in O(N^3) time, O(N^2) space.\n10. Pass calculated states up tree nodes (e.g. Tree Diameter, Max Path Sum). Each node calculates a tuple representing `(sum_including_node, sum_excluding_node)` and returns to parent.',
      explanation: 'Expectations: Map subproblems clearly, state DP state boundaries, and identify memory compressions from O(N^2) to O(N).'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: '12. Database Management (Amazon DBMS)\n\nLearn relational database structures, indexing, transaction controls, and differences between SQL / NoSQL architectures:\n- What is normalization?\n- What are the different types of SQL joins?\n- What is the difference between DELETE, DROP, and TRUNCATE?\n- What is indexing?\n- Explain ACID properties.\n- What is the difference between a primary key and a foreign key?\n- What is a transaction?\n- What is the difference between SQL and NoSQL databases?\n- What are stored procedures?\n- Explain deadlocks in DBMS.',
      answer: '1. Normalization is a database design process that organizes tables to minimize redundancy and prevent dependency issues. Divides massive tables into smaller logical ones (1NF, 2NF, 3NF).\n2. Inner Join returns overlap records; Left Join returns all left plus matching right records; Right Join returns all right plus left matches; Full Outer returns records when a match exists in either table.\n3. DELETE is a DML command that removes specific rows (uses WHERE, can rollback, slow log); TRUNCATE is DDL that resets the entire table storage quickly; DROP deletes the table schema entirely.\n4. Indexing is a performance technique using B-Trees/B+Trees to speed up data lookups without searching the entire table, at the cost of slower writes and additional memory storage.\n5. ACID guarantees reliable operations: Atomicity (all or nothing), Consistency (preserves integrity bounds), Isolation (concurrent operations don\'t conflict), Durability (persists after crashes).\n6. A primary key uniquely identifies each record in its parent table (cannot be null, unique index). A foreign key is a field linking a child record to primary key in parent table (referential integrity).\n7. A transaction is a single unit of work containing multiple SQL queries that must execute completely together, ensuring the database transitions from one valid state to another safely.\n8. SQL databases are relational, table-based, strict schema, scale vertically, and prioritize transactional integrity (ACID). NoSQL are non-relational, document/key-value, dynamic schema, and scale horizontally (BASE).\n9. Stored procedures are precompiled SQL statements stored directly on database servers, minimizing communication overhead, boosting runtime performance, and packing reusable logic.\n10. A state where two or more database transactions are blocked forever, each holding a lock on a row/table needed by the other. DBMS resolves this by killing and rolling back one transaction.',
      explanation: 'Expectations: Understand indexing structures (B+Trees), normal form rules, and transaction isolation levels.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: '13. Operating Systems (Amazon OS Concepts)\n\nExamine low-level memory allocation, thread execution scheduling, and system architectures:\n- What is virtual memory?\n- What is paging?\n- What is CPU scheduling?\n- What is the difference between a mutex and a semaphore?\n- What is starvation?\n- Explain context switching.\n- What is thrashing?\n- Explain the Producer-Consumer problem.\n- What is synchronization?\n- What is the difference between kernel mode and user mode?',
      answer: '1. Virtual memory is an OS memory management technique mapping physical RAM addresses to virtual space, letting applications see a large, contiguous block of RAM by utilizing disk drive sectors.\n2. Paging is a memory management method splitting virtual memory into fixed size blocks called "pages", and physical memory into matching blocks called "frames". Prevents external fragmentation.\n3. CPU scheduling is the OS process deciding which active thread or process runs next on CPU cores, maximizing core utilization using algorithms like Round Robin, Priority, or Shortest Job First.\n4. A mutex is a locking mechanism allowing only one thread to access a shared resource at a time (binary ownership). A semaphore is a signaling mechanism allowing bounded concurrent resource access.\n5. Starvation is a scheduler anomaly where low-priority processes are deferred indefinitely because higher-priority tasks continuously take over CPU resource cycles.\n6. Context switching is the process of saving the execution state (CPU registers, PC) of an active task, and loading the saved state of another task to change execution. Expensive overhead.\n7. Thrashing occurs when an OS spends more time loading virtual memory pages in and out of swap files on disk drives than actually executing active programs, stalling the computer.\n8. A classical multi-process synchronization problem where a Producer writes items into a bounded queue, and a Consumer reads keys. Requires semaphores to coordinate boundaries and access.\n9. Synchronization is the coordination of multiple threads to ensure they do not access resource segments concurrently (critical sections), avoiding data corruptions.\n10. Kernel mode grants full, direct access to hardware and physical memory addresses. User mode is a restricted execution space where application programs run, protecting system integrity.',
      explanation: 'Expectations: Focus on process control blocks (PCBs), scheduling anomalies, and low-level thread boundaries.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: '14. Computer Networks (Amazon Networks)\n\nLearn data transmission systems across OSI layer models, routing protocols, and internet APIs:\n- What is TCP/IP?\n- What is the difference between TCP and UDP?\n- What is the difference between HTTP and HTTPS?\n- Explain how DNS works.\n- What is subnetting?\n- What is socket programming?\n- Explain SSL/TLS.\n- What is load balancing?\n- What is a CDN?\n- What is the difference between REST and SOAP?',
      answer: '1. TCP/IP is a conceptual model organizing standard internet protocols over 4 logical layers: Application (HTTP), Transport (TCP/UDP), Internet (IP), and Network Interface. It manages packet delivery.\n2. TCP is communication-oriented, reliable, guarantees packet order via sequence numbers, and manages flow control (slower). UDP is connectionless, fast, has zero verification, and fits streams.\n3. HTTP transmits web page data over TCP port 80 in plain text. HTTPS transmits data over port 443 encrypted via SSL/TLS, preventing interception, tampering, or man-in-the-middle attacks.\n4. DNS translates domain names (e.g., `amazon.com`) to IP addresses. Browser checks local cache -> Queries Recursive Resolver -> Root Server -> TLD Server -> Authoritative DNS server.\n5. Subnetting is the practice of dividing a massive network range into smaller, manageable, and performant IP subnet segments, improving security and broadcast traffic containment.\n6. Socket programming is the software model defining endpoint communication paths (sockets) across a network using IP addresses and ports, enabling real-time remote connections.\n7. SSL/TLS is a security protocol establishing encrypted links between client browser and web server, using asymmetric encryption for keys and symmetric encryption for fast data transport.\n8. Load balancing is the process of routing incoming application queries across a pool of duplicate servers, maximizing availability, throughput, and preventing individual node overflows.\n9. CDNs are systems of distributed edge caching servers positioned globally that cache static files (images, JS, video) closer to users, minimizing page retrieval latency.\n10. REST is a lightweight, architectural design using HTTP and JSON (flexible, highly performant). SOAP is a strict protocol based on XML payloads with built-in WS-Security (heavy/enterprise).',
      explanation: 'Expectations: Be ready to explain the deep details of the TCP 3-way handshake and SSL/TLS session negotiation steps.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '15. Low-Level Design (Amazon LLD)\n\nModel specific computer programs using precise object-oriented designs, design patterns, and SOLID constraints:\n- Design a parking lot system.\n- Design a library management system.\n- Design an elevator system.\n- Design an ATM machine.\n- Design an online shopping cart.\n- Design a movie ticket booking system.\n- Design a Snake and Ladder game.\n- Design a chess game.',
      answer: '1. OOP: Classes `ParkingLot`, `Level`, `Spot`, `Vehicle` (subclasses `Car`, `Truck`). Use Strategy Pattern to decide parking cost calculation; keep concurrent spots atomic.\n2. OOP: Classes `Book`, `Author`, `Account` (subclasses `Librarian`, `Patron`), `BookReservation`, `BookLending`. Use catalog search using Title/Author indexes.\n3. OOP: Classes `ElevatorController`, `Elevator`, `Floor`, `Request`. Use State Pattern containing states `Idle`, `MovingUp`, `MovingDown`. SCAN / LOOK dispatch algorithms.\n4. OOP: Classes `ATM`, `CardReader`, `Screen`, `CashDispenser`, `BankDatabase`. Use State Pattern representing screen flow operations; lock accounts during failures.\n5. OOP: Classes `Product`, `Item`, `ShoppingCart`, `User`, `Order`, `Payment`. Decouple billing logic and discount modules using decorator patterns; keep lock inventories.\n6. OOP: Classes `Cinema`, `Hall`, `Movie`, `Show`, `Seat` (status map). Use Transactional locks to hold selected seats for 5 mins during payment steps.\n7. OOP: Classes `Board`, `Cell`, `Snake`, `Ladder`, `Dice`, `Player`, `Game`. Flow loops turn-by-turn. Landings recalculate next cell coordinate index.\n8. OOP: Classes `Board`, `Spot`, `Piece` (subclasses `King`, `Queen`, `Knight`), `Move`, `Player`, `Game`. Track full game histories; calculate board checkpoints.',
      explanation: 'Expectations: Solid application of OOP concepts. Ensure classes conform precisely to SOLID guidelines (Single Responsibility, Open-Closed).'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '16. High-Level Design (Amazon HLD)\n\nLayout global scale distributed configurations managing high availability, sharding, replication, and concurrency:\n- Design a URL shortener.\n- Design WhatsApp.\n- Design Instagram Feed.\n- Design YouTube.\n- Design Netflix.\n- Design Uber.\n- Design the Amazon e-commerce platform.\n- Design a distributed cache.\n- Design a notification service.\n- Design a search engine.',
      answer: '1. High scale URL Shortener: Client -> API Gateway -> Distributed Unique ID Service (Base62 hash / Snowflake) -> NoSQL (DynamoDB / MongoDB) storage + Redis cache lookup.\n2. Low latency chat: Client persistent connections via WebSockets -> Connection Gateway -> User Location Cache (Redis) -> Message Queues -> Cassandra database storage.\n3. Live Feed: Normal users upload -> Write to NoSQL feed tables -> Push new feed IDs to active follower pools (Redis). High-value celeb feeds use Pull-on-request.\n4. Scale video content: Video file input -> Parallel encoder workers convert bitrates -> Store file fragments on S3 bucket CDNs -> Databases track catalog items.\n5. Video stream platform: Separate catalog microservices from bulk media content. Index metadata on SQL; route video packets directly from regional CDNs.\n6. Ride hailing: Client maps location -> Geohash queries (H3 hex / Quadtree) -> Locates nearby active drivers -> Match driver via WebSocket -> Route calculation.\n7. E-commerce scale: Modularize Catalog, Shopping Cart, Inventory, Payment microservices. DynamoDB handles checkout transactions; Kafka feeds purchase events to analytical pipelines.\n8. Distributed key-value cache: Implement Consistent Hashing on cache cluster nodes. Use eviction rules like LRU; replicate nodes using master-replica clusters.\n9. High volume notifications: API gateway decouples alerts from actual delivery workers (Push/SMS/Email notifications) utilizing highly resilient Apache Kafka message groups.\n10. Massive web search: Crawler workers download URLs -> Use Bloom Filters to skip duplicate sites -> Extract pages -> Compute PageRank -> Create inverted index in HBase.',
      explanation: 'Expectations: Standard design priorities: prevent single point of failures, apply caching tiers, partition databases (Sharding), and establish backpressure.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Medium',
      question: '17. AWS & Cloud Computing (Amazon AWS)\n\nLearn Amazon Web Services core offerings, serverless components, access rules, and scalable configurations:\n- What is AWS?\n- Explain Amazon EC2.\n- What is Amazon S3?\n- What is the difference between Amazon ECS and Amazon EKS?\n- What is AWS Lambda?\n- Explain IAM roles.\n- What is a VPC?\n- Explain Auto Scaling.\n- What is Amazon CloudFront?\n- Explain Amazon DynamoDB.',
      answer: '1. AWS is Amazon\'s on-demand cloud computing platform providing scalable computing resources, database storage, CDN pipelines, and advanced distributed frameworks on a subscription model.\n2. EC2 provides resizable virtual machine computation servers in the cloud, allowing developers to configure operating systems, RAM sizes, and security groups on-demand.\n3. S3 is Amazon\'s secure, durable, highly available object storage service designed to store and retrieve infinite unstructured files and assets over simple HTTP APIs.\n4. ECS is Amazon\'s proprietary, highly integrated, simple container orchestration tool for running Docker app clusters. EKS is managed Kubernetes, supporting standard open-source cross-cloud tooling.\n5. AWS Lambda is a serverless, event-driven computing service that executes custom backend scripts in response to active event triggers, auto-scaling instantly, charging per millisecond.\n6. Identity and Access Management roles allow secure authentication mapping permissions to AWS services and resources without compiling static access secret keys into codebases.\n7. Virtual Private Cloud is a separate, private isolated virtual network segment in the AWS cloud, allowing complete configuration of subnets, IP ranges, router tables, and gateways.\n8. Auto Scaling is the automated policy that scales computing instances count up or down dynamically based on active CPU, network, or queue latency metrics.\n9. CloudFront is Amazon\'s secure, low-latency Content Delivery Network (CDN) that distributes static and dynamic web content globally using edge server nodes.\n10. DynamoDB is Amazon\'s fully managed, serverless, single-digit millisecond latency NoSQL database supporting key-value and document models at index scale.',
      explanation: 'Expectations: Understand cloud infrastructure. Choose correct services based on cost, management overhead, and architectural scale.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '18. Backend & Distributed Systems (Amazon Distributed Systems)\n\nStudy highly resilient microservice backends, message pipelines, consensus models, and caching:\n- Explain the CAP theorem.\n- What is sharding?\n- What is replication?\n- Explain microservices architecture.\n- What is eventual consistency?\n- Explain Apache Kafka.\n- What is Redis?\n- How do load balancers work?\n- What is an API Gateway?\n- Explain message queues.',
      answer: '1. CAP Theorem claims a distributed system can only provide two out of three: Consistency (same data on all nodes), Availability (every read succeeds), Partition Tolerance (functions if network splits).\n2. Sharding is a database partitioning practice splitting massive master tables horizontally across distinct database server instances, avoiding hot spots and bottlenecks.\n3. Replication is the process of copying data across multiple separate server locations to ensure high availability, durability, and fault tolerance during system outages.\n4. An architectural design where an application is decoupled into small, independent, specialized service elements communicating over lightweight APIs (REST/gRPC).\n5. A consistency model where, if no subsequent updates are made to a resource, all connected data replicas will eventually synchronize and display the identical value.\n6. Apache Kafka is a distributed event streaming platform used for high-throughput, low-latency message pipelines, processing massive transaction event feeds in real-time.\n7. Redis is an open-source, in-memory, key-value data structure store utilized as a hyper-fast transient cache, message broker, and session manager.\n8. Load balancers sit in front of application servers, distributing incoming user HTTP requests evenly across available nodes using routing policies like Round-Robin or Least-Connections.\n9. An API Gateway is a central backend route coordinator that handles client API queries, managing unified routing, authorization checks, rate limiting, and analytics.\n10. Message queues are asynchronous communication lines allowing separate services to send messages to one another without waiting for direct execution completions, cushioning traffic spikes.',
      explanation: 'Expectations: Distributed microservices emphasize decoupling, graceful degradations (circuit breakers), and eventual synchronization plans.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: '19. Frontend Engineering (Amazon Frontend)\n\nLearn modern Javascript execution, event loop details, performance metrics, and state architectures:\n- What is the difference between var, let, and const?\n- What is hoisting?\n- Explain closures.\n- What is event bubbling?\n- What is the difference between == and ===?\n- Explain promises and async/await.\n- What is the React Virtual DOM?\n- Explain React Hooks.\n- What is Redux?\n- What is the difference between Server-Side Rendering (SSR) and Client-Side Rendering (CSR)?',
      answer: '1. var is function-scoped and hoisted (leads to bugs); let and const are block-scoped, not hoisted (remain in temporal dead zone), and const prevents variable re-assignments.\n2. Hoisting is JavaScript\'s default compiler behavior where variable and function declarations are moved to the top of their enclosing scope block during build phases.\n3. A closure is the combination of a function bundled together with references to its surrounding lexical scope environment, allowing the function to access variables outer to it even after execution completes.\n4. Event bubbling is an HTML DOM event propagation phase where an event triggers on the deepest child element target first, then propels up sequentially through parents.\n5. `==` compares two variables for value equality after performing implicit runtime type coercion. `===` is strict equality and returns true only if both value and type are identical.\n6. Promises are objects representing the eventual success or failure of asynchronous processes. Async/await is syntactic sugar over promises, allowing clean synchronous-looking asynchronous flows.\n7. The Virtual DOM is a lightweight, in-memory representation of the active HTML nodes. Changes are calculated first using a diff algorithm, batch updating the raw DOM efficiently.\n8. React Hooks are native functions allowing functional React components to inject local state, catch render updates (useEffect), and use other React capabilities directly without classes.\n9. Redux is an architecture providing a single, centralized, immutable global state store containing unidirectional data updates via active action dispatchers and pure reducers.\n10. SSR constructs the complete static HTML layout on the web server before delivering it to browsers, while CSR delivers an empty page framework and lets client JS compile layouts dynamically.',
      explanation: 'Expectations: Understand performance optimizations, browser execution engine cycles, standard core closures, and microtask vs macrotask execution.'
    },
    {
      category: 'Programming',
      difficulty: 'Hard',
      question: '20. Machine Coding & Practical Rounds (Amazon Practice)\n\nDesign robust, deployable backend APIs, security layers, and standalone services under tight timelines:\n- Build a To-Do application.\n- Build a URL shortener backend.\n- Create REST APIs.\n- Build a chat application.\n- Design a rate limiter.\n- Build a file upload service.\n- Create a caching layer.\n- Build an autocomplete search feature.\n- Design a payment system.\n- Build a notification system.',
      answer: '1. Create lightweight MVC components: define relational schemas (`id`, `title`, `status`, `userId`), map endpoints (GET, POST, DELETE), and handle client state changes.\n2. Set up clean Express routers translating incoming long URLs. Compute unique hash elements (Base62), save mappings to database tables, and implement 302 redirect handlers.\n3. Design clean Express endpoints with authorization headers, parsing JSON bodies, validating queries, integrating correct HTTP code returns, and handling errors.\n4. Boot up an Express server with Socket.io. Register socket connections, establish user room divisions, pipeline real-time alerts, and store chats in localized NoSQL records.\n5. Create a token-bucket middleware. Map IP addresses to numeric tokens in Redis; on each incoming query, deduct tokens, rejecting requests with HTTP 429 when depleted.\n6. Configure file servers with Multer. Validate upload file boundaries, verify file type checksums, assign unique hash names, and upload files to reliable AWS S3 buckets.\n7. Implement an in-memory Map structure. Support key lookups; track resource ages (TTL checks), and invalidate elements when capacities exceed boundary size limits (LRU rules).\n8. Construct a Trie data structure from dictionary terms. Match search prefixes dynamically, searching downstream branches to look up candidate text completions in O(L) time.\n9. Outline transaction pipelines. Establish transactional locks matching inventory balances before triggering payments; register webhooks to process payments.\n10. Decouple notification requests from actual channel drivers. Queue alerts; route messages across specialized SMS, email, and push workers, keeping failures isolated.',
      explanation: 'Expectations: Focus on runnable, robust, modular designs with structured logging, clean error boundaries, and correct HTTP metrics.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '21. Advanced Coding Questions (Amazon Special Focus)\n\nResolve absolute peak difficulty DSA challenges testing advanced pointers, dynamic programming partitions, and graph backtracking:\n- How would you solve the Trapping Rain Water problem?\n- How would you find the median of two sorted arrays?\n- How would you merge k sorted linked lists?\n- How would you implement an LFU Cache?\n- How would you solve the Sliding Window Maximum problem?\n- How would you solve the Word Break problem?\n- How would you solve the N-Queens problem?\n- How would you build a Sudoku Solver?\n- How would you implement Regular Expression Matching?\n- How would you solve the Alien Dictionary problem?',
      answer: '1. Traverse elements outer ends inward using two pointers. Maintain water level caps `leftMax` and `rightMax` to calculate water capacity. Time: O(N), Space: O(1).\n2. Use binary search on the partition index of the smaller array. Align divisions such that left elements are less than or equal to right. Runs in O(log(min(N, M))) time.\n3. Push individual linked list head nodes into a Min-Heap. Dequeue the cheapest node, append to the output chain, and insert its next node. Runs in O(N log k) time.\n4. Combine dual HashMaps: Map keys to values/frequencies, and Map frequencies to Doubly Linked Lists containing matching elements, enabling evicted element identification in O(1) time.\n5. Maintain a Monotonic Double-Ended Queue (Deque) storing index values of decreasing element magnitudes. Remove indexes older than sliding window. Runs in O(N) time.\n6. Create an array `dp` of size `N+1` where `dp[i]` is true if a valid division boundary matches. Compare substring cuts against dictionary words. Runs in O(N^2 * W) time.\n7. Solve using backtracking. Place a queen row-by-row, recording occupied column and diagonal tracks. On conflicts, recursively backtrack and correct configurations. Runs in O(N!) time.\n8. Recursive backtracking. For each empty cell, iterate digits 1-9, validating conflicts across grid row, column, and 3x3 block sub-regions before descending paths.\n9. Match using DP or Backtracking. If a wild card char `*` appears, try match zero chars (`isMatch(i, j-2)`) or evaluate active match (`isMatch(i-1, j)`). Runs in O(N*M) time.\n10. Model character orderings as edges on a directed graph. Traverse language dictionary pairs, find mismatches, build precedence edges, and run topological sort BFS Kahn\'s rules.',
      explanation: 'Expectations: Master complex edge conditions, dynamic memory limits, and optimal algorithmic performance.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Hard',
      question: '22. HR & Behavioral (Bar Raiser Round Questions)\n\nAmazon\'s famous Bar Raiser round ensures candidates exceed the current average of Amazonians at that level. Focus heavily on Leadership Principles and scale:\n- Tell me about your toughest technical decision.\n- Describe a situation where you took initiative.\n- Tell me about a time you failed significantly.\n- Explain a project you are most proud of.\n- Tell me about a conflict with your manager or team.\n- Describe a difficult debugging issue you solved.\n- Tell me about a time you delivered results under pressure.\n- Explain a time you improved scalability or performance.\n- Describe a situation where you handled ambiguity.\n- Tell me about a time you mentored someone.',
      answer: '1. Explain choosing between PostgreSQL or DynamoDB for high volume checkouts, comparing ACID properties, query speeds, sharding complexity, and eventual consistency risks.\n2. Detail a time you built a tool to automate test configurations, optimizing developer release speed by 30% without being requested or supervised.\n3. Detail a deployment mistake, explain how you prioritized immediate recovery, ran exhaustive blameless post-mortems, and implemented deep automated checks.\n4. Walk through an elegant distributed architecture you constructed, presenting system diagrams, metrics (e.g., 15ms latency), and business growth values.\n5. Focus on identifying facts, running objective performance benchmarks, keeping conversations respectful, and committing completely once decisions were finalized.\n6. Detail tracing a slow memory leak under high stress. Explain analyzing core dumps and thread states to identify cyclic references, implementing fixes.\n7. Focus on identifying and prioritizing critical core paths, streamlining communication channels, and keeping stakeholders updated on realistic progress steps.\n8. Detail optimizing query loops, cleaning up slow database connections, establishing cache lookups, and improving endpoint response speeds under heavy load.\n9. Explain identifying key stakeholders, creating a rapid minimalist prototype to test parameters, and iteratively clarifying requirements with functional leads.\n10. Explain helping a junior teammate or peer master cloud architecture, establishing pair coding loops, and seeing them successfully run their own project releases.',
      explanation: 'Expectations: Every single answer must be real, detail-oriented, structured under STAR, and demonstrate direct long-term growth.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '23. Frequently Asked Amazon Coding Problems (Amazon Hotlist)\n\nThese represent the absolute highest probability questions centered across typical Amazon coding loops:\n- Two Sum\n- LRU Cache\n- Number of Islands\n- Merge Intervals\n- Top K Frequent Elements\n- Word Ladder\n- K Closest Points to Origin\n- Sliding Window Maximum\n- Course Schedule\n- Trapping Rain Water',
      answer: '1. Retrieve target indices using a dynamic HashMap matching complements. Time: O(N), Space: O(N).\n2. Integrate a HashMap and Doubly Linked List to execute lookups and evictions in O(1) complexity.\n3. Discover connected land boundaries recursively using BFS/DFS, sinking explored island cells. Time: O(R * C).\n4. Order intervals, merging continuous rows where boundaries overlap. Time: O(N log N), Space: O(N).\n5. Compute element frequency distributions and filter using a size-K Min-Heap or QuickSelect. Time: O(N log K).\n6. Explore transformation paths using multi-directional BFS and search indexes. Time: O(M^2 * N).\n7. Store distance coordinates on a Min-Heap or use QuickSelect to fetch K nearest items. Time: O(N log K).\n8. Maintain a double-ended queue tracking decreasing element bounds dynamically. Time: O(N), Space: O(K).\n9. Map dependencies, discovering cyclic routing structures using topological sort. Time: O(V + E).\n10. Slide pointers inwards from boundaries, computing water retention from local barriers. Time: O(N), Space: O(1).',
      explanation: 'Expectations: Prioritize flawless, bug-free, clean coding execution. Explain time/space boundaries before writing logic.'
    }
  ],
  'meta': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: '1. HR & Behavioral Questions (Meta Basic Focus)\n\nGeneral human resource and career aspiration questions:\n- Tell me about yourself.\n- Why do you want to work at Meta?\n- Why should we hire you?\n- What are your strengths and weaknesses?\n- Describe a challenging project you worked on.\n- Tell me about a time you worked in a team.\n- What motivates you?\n- How do you handle deadlines?\n- What do you know about Meta?\n- Where do you see yourself in five years?',
      answer: '1. Walk through your background chronologically, emphasizing technical evolution, architectural impact, scale achievements, and why those experiences prepare you for Meta.\n2. Align your career goals with Meta\'s scale challenges, their values of "Move Fast" and "Focus on Long-Term Impact," and your excitement to build products connecting billions of users.\n3. Emphasize your technical depth, ability to execute under high clarity or complete ambiguity, strong ownership, and your core alignment with engineering-driven product culture.\n4. Strengths: technical initiative, deep analytical debugging, mentoring. Weaknesses: tendency to over-refactor early, which you actively manage with iterative delivery limits.\n5. Select a project with high technical complexity and real user output. Detail the scaling or performance challenge, your critical technical trade-off decisions, and quantitative results.\n6. Focus on collaboration, sharing knowledge, constructive code reviews, cross-functional engineering, and how you worked together to unblock a complex milestone.\n7. Driven by continuous technical growth, solving difficult engineering scaling puzzles, creating direct user value, and shipping high-integrity, performant tools.\n8. Practice aggressive prioritization (critical vs nice-to-have), divide complex deliverables into small milestones, communicate early, and adjust resources or scope proactively.\n9. Highlight knowledge of its core platforms, open-source contributions (React, PyTorch, LLaMA), social network scale, edge networking, and massive custom data center infrastructure.\n10. Actively leading high-impact distributed service architectures, driving key infrastructure designs, mentoring senior engineers, and making key engineering decisions at scale.',
      explanation: 'Basic HR questions screen for professionalism, direct values, standard communication, and general domain curiosity.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: '2. HR & Behavioral Questions (Meta Intermediate Focus)\n\nCritical situation analysis assessing conflict, failure, and execution agility:\n- Tell me about a conflict with a teammate.\n- Describe a time you failed.\n- Explain a difficult technical decision you made.\n- Describe a situation where you showed leadership.\n- Tell me about a time you handled ambiguity.\n- How do you prioritize tasks?\n- Describe a time you received critical feedback.\n- Tell me about a time you improved a process.\n- Explain the project you are most proud of.\n- Describe a situation where you learned something quickly.',
      answer: '1. Describe an objective technical disagreement. Detail how you evaluated both approaches using clean metrics, compromise, and aligned on a solution without interpersonal friction.\n2. Discuss a genuine technical or release mistake. Own the direct cause, detail the immediate systematic mitigation, and state the long-term guards instituted to prevent recurrence.\n3. Detail a complex fork in design (e.g., SQL vs NoSQL or microservices vs monolith). State the concrete tradeoffs, constraints, latency profiles, and final choice.\n4. Walk through taking ownership of a failing project or unowned codebase. Detail how you aligned the team, broke down tasks, and executed to successfully deliver the solution.\n5. Describe a project with sparse requirements. Outline how you initiated research, built a minimalist, fast-releasable prototype, analyzed early usage metrics, and clarified requirements dynamically.\n6. Order tasks by customer impact, system failure risk, and release deadlines. Leverage Kanban boards and strictly separate blocking architecture from non-blocking additions.\n7. Welcome the feedback with a professional growth mindset. Explain how you listened objectively, analyzed the patterns, set improvement checkpoints, and showed visible professional improvement.\n8. Explain identifying a workflow bottleneck (such as a slow manual QA or bad CI/CD trigger). Write automations, saving developer hours and boosting build reliability.\n9. Focus on a high-consequence, elegant system design that went from ideation to global production. Highlight quantitative outcomes like 40% CPU savings or 100ms latency reduction.\n10. Explain picking up a complex framework, language, or system under tight product roadmap deadlines. Read source files, build sandbox apps, and apply it directly to production.',
      explanation: 'Expectations: Build responses around the STAR structure. Prioritize moving fast, impact, and scaling output continuously.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Hard',
      question: '3. HR & Behavioral Questions (Meta Advanced Focus)\n\nAdvanced behavioral questions on leadership, high-stakes recovery, and global-scale alignment:\n- Which Meta product would you improve and why?\n- How would you handle disagreement with senior engineers?\n- Describe a time you influenced others without formal authority.\n- How do you balance speed and quality?\n- Explain a high-impact decision you made.\n- Describe a project failure and your recovery strategy.\n- Explain how you handled a large-scale production issue.\n- Tell me about a time you mentored junior team members.\n- How would you improve collaboration in distributed teams?\n- Describe the most technically difficult bug you solved.',
      answer: '1. Pick a platform (e.g., WhatsApp Business, Threads, Meta Quest) and suggest high-yield technical improvements like smarter caching layers or reduced protocol overhead for low-bandwidth regions.\n2. Approach with data, humility, and clear respect. Benchmark both architectures, organize a constructive whiteboard session, and abide by "Have Backbone; Disagree and Commit."\n3. Use persuasive data, small proof-of-concept demos, and clear documentation. Build alignment by explaining how the proposed refactoring directly saves infrastructure costs or developer time.\n4. Follow the "Move Fast" philosophy: get a highly stable MVP to production to test customer assumptions, immediately followed by clean technical debt payment cycles.\n5. Share a high-stakes decision like choosing a proprietary cloud database vs an open-source platform. Detail your multi-layered risk model, cost projections, and long-term viability.\n6. Focus on transparency, blameless post-mortems, and rapid recovery actions. Explain how a major delay or design failure was turned around into a success by pivoting modular parts.\n7. Detail a high-severity incident: immediately isolate the blast radius, rollback anomalous code changes, communicate updates, and perform standard post-incident depth analysis.\n8. Discuss pair programming, systematic design review sessions, and career growth frameworks. Help them build architectural confidence and self-sufficiency.\n9. Establish asynchronous documentation practices, clear API schema design contracts, unified tools, consistent progress syncs, and blameless communication spaces.\n10. Describe tracking down a complex production memory leak, data race condition, or transient edge case. Explain how you reproduced it, monitored memory heaps, and fixed the root cause.',
      explanation: 'Advanced assessments focus on senior capabilities: mentoring, handling high-stakes failures, absolute clarity under pressure, and systemic impact.'
    },
    {
      category: 'DSA',
      difficulty: 'Easy',
      question: '4. Data Structures & Algorithms (Meta Basic Coding)\n\nFundamental coding exercises assessing precise implementation and boundary conditions:\n- Solve the Two Sum problem.\n- How would you validate parentheses in a string?\n- How would you reverse a linked list?\n- How would you merge two sorted linked lists?\n- How would you determine the best time to buy and sell stock?\n- How would you find the maximum subarray sum?\n- How would you implement binary search?\n- How would you remove duplicates from a sorted array?\n- How would you determine whether a string is a valid palindrome?\n- Write a FizzBuzz program.',
      answer: '1. Use a HashMap to store the difference `target - nums[i]` as you traverse. On match, return the stored index and current index. Time: O(N), Space: O(N).\n2. Push opening brackets `( { [` to a Stack. For matching closed brackets, pop and verify equality. Ensure Stack is completely empty at the end. Time: O(N), Space: O(N).\n3. Keep `prev = null` and loop through nodes: temp-save `next`, redirect `curr.next = prev`, shift `prev = curr`, step `curr = next`. Time: O(N), Space: O(1).\n4. Compare values from both sorted lists using a dummy starting head pointer. Link the smaller element, and advance its pointer. Time: O(N+M), Space: O(1).\n5. Track `minPrice` seen so far and `maxProfit`. Update `maxProfit = max(maxProfit, current - minPrice)` and `minPrice = min(minPrice, current)`. Time: O(N), Space: O(1).\n6. Apply Kadane\'s Algorithm: maintain a running current sum (`currentSum = max(num, currentSum + num)`) and a global maximum tracker. Time: O(N), Space: O(1).\n7. Set `left = 0` and `right = length - 1`. Find `mid = left + (right - left) / 2`. Narrow search space elements depending on comparison of target. Time: O(log N).\n8. Set a slow pointer `i = 0`. Move `j` from 1 to N. When `nums[i] != nums[j]`, increment `i` and set `nums[i] = nums[j]`. Return `i + 1`. Time: O(N), Space: O(1).\n9. Use two pointers pointing at start and end. Shrink inwards, comparing characters while skipping non-alphanumeric elements. Check if same. Time: O(N), Space: O(1).\n10. Cycle numbers 1 to N. Use modulo check: print "FizzBuzz" if multiple of 15, "Fizz" if 3, "Buzz" if 5, else output raw index. Time: O(N), Space: O(1).',
      explanation: 'Ensuring correct array bounds, checking null nodes, and achieving O(1) space where possible is critical.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: '5. Data Structures & Algorithms (Meta Intermediate Coding)\n\nIntermediate coding templates covering sliding windows, matrices, heaps, backtracking, and hash-set mapping:\n- How would you find the longest substring without repeating characters?\n- How would you group anagrams?\n- How would you solve the 3Sum problem?\n- How would you find the product of an array except self?\n- How would you solve the Container With Most Water problem?\n- How would you rotate a matrix by 90 degrees?\n- How would you set matrix rows and columns to zero?\n- How would you clone a graph?\n- How would you solve the Number of Islands problem?\n- How would you solve the Course Schedule problem?\n- How would you find the kth largest element in an array?\n- How would you find the top k frequent elements?\n- How would you find a peak element?\n- How would you solve the Combination Sum problem?\n- How would you generate all subsets of a set?\n- How would you generate all permutations of a list?\n- How would you merge overlapping intervals?\n- How would you search in a rotated sorted array?\n- How would you traverse a matrix in spiral order?\n- How would you implement an LRU Cache?',
      answer: '1. Use a sliding window with two pointers. Store characters and indices in a Map. Shift the start pointer ahead if duplicate characters are detected inside the window. Time: O(N).\n2. Create a HashMap. Sort each string alphabetically to use as the dictionary key, and append original strings to matching listings. Time: O(N * K log K).\n3. Sort the array. Iterate with a pointer `i`. Use a two-pointer search on the remaining subarray to find complements adding up to `-nums[i]`, skipping duplicate values. Time: O(N^2).\n4. Compute prefix products going right and suffix products going left, overlaying them onto the results array to skip dividing zero elements. Time: O(N), Space: O(1).\n5. Set pointers at start and end. Compute area `min(leftHeight, rightHeight) * width`. Shift the pointer pointing to the smaller height inwards. Time: O(N), Space: O(1).\n6. First, transpose the matrix horizontally along the diagonal (`matrix[i][j] <=> matrix[j][i]`), then reverse each individual row. Time: O(N^2), Space: O(1).\n7. Use the first row and column of the matrix as trackers to record which rows and columns should be zeroed out. Handle edge conditions for row0/col0 itself. Time: O(R * C).\n8. Traverse with BFS/DFS. Map original nodes to cloned nodes in a HashMap (`original <=> cloned`) to prevent infinite recursion and duplicate node creations. Time: O(V + E).\n9. Traverse the grid. When a \'1\' is hit, increment the island count and run recursion BFS/DFS to sink all contiguous connected \'1\' cells to \'0\'. Time: O(R * C).\n10. Represent dependencies as a directed graph. Detect cycles or compute ordering using Kahn\'s BFS Algorithm (tracking in-degrees) or a DFS recursive visited stack. Time: O(V + E).\n11. Maintain a Min-Heap of size `k`. Push elements onto the heap; once size exceeds `k`, pop the smallest item. The remaining root is the kth largest. Time: O(N log k).\n12. Build an element frequency count map. Push the key/value records onto a Min-Heap capped at size `k`, comparing element occurrences. Time: O(N log k).\n13. Apply binary search. Since adjacent elements are unequal, if `nums[mid] < nums[mid + 1]`, a peak must lie on the right side; otherwise, it lies on the left. Time: O(log N).\n14. Use backtracking recursion. Iterate through candidate numbers, subtracting them from target. Roll back branch elements if target remainder dips below zero. Time: O(2^T).\n15. Apply recursion backtracking. On each step, decide to either include or exclude the current element from the subset path list, branching both options. Time: O(2^N).\n16. Backtrack by building paths. Loop through numbers, placing unvisited elements in the active permutation array, popping when backtracking. Time: O(N * N!).\n17. Sort intervals by start value. Iterate through them: if current interval overlaps with the last added interval, expand the end boundary. Time: O(N log N).\n18. Binary search: check if left half is sorted. If target sits inside left bounds, search left, else right. Apply reciprocal logic if right half is sorted. Time: O(log N).\n19. Maintain boundaries: `top`, `bottom`, `left`, `right`. Traverse top row, right column, bottom row, and left column in sequence, shrinking boundaries inward. Time: O(R * C).\n20. Combine a HashMap (O(1) lookups) with a Doubly Linked List (tracking access order). New accesses are relocated directly to head; evictions occur at the tail. Time: O(1).',
      explanation: 'Focus on clean state updates. Optimize auxiliary space cost using in-place operations wherever possible.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '6. Data Structures & Algorithms (Meta Advanced Coding)\n\nAdvanced logic covering complex dynamic programming, trees, segments, graphs, and complex sliding windows:\n- How would you find the median of two sorted arrays?\n- How would you serialize and deserialize a binary tree?\n- How would you solve the Word Ladder problem?\n- How would you solve the Alien Dictionary problem?\n- How would you find the minimum window substring?\n- How would you solve the Trapping Rain Water problem?\n- How would you find the maximum value in each sliding window?\n- How would you implement regular expression matching?\n- How would you find the largest rectangle in a histogram?\n- How would you calculate edit distance between two strings?\n- How would you implement an LFU Cache?\n- How would you merge k sorted lists?\n- How would you find the maximum path sum in a binary tree?\n- How would you find the lowest common ancestor of two nodes in a tree?\n- How would you implement a Trie?\n- How would you solve problems using a Segment Tree?\n- How would you apply Dynamic Programming on grids?\n- How would you apply Dynamic Programming on trees?\n- How would you solve problems using the Union-Find data structure?\n- Explain advanced graph algorithms you have used.',
      answer: '1. Partition both arrays at indices `i` and `j` such that left side length matches right. Use binary search to find a partition where `L1 <= R2` and `L2 <= R1`. Time: O(log(min(N, M))).\n2. Serialize: preorder traversal, outputting string node values separated by commas with `#` representing null nodes. Deserialize: reconstruct with a queue via recursive preorder. Time: O(N).\n3. Treat words as nodes and single-letter transformations as edges. Run BFS layer-by-layer starting with the source word, utilizing a fast hash set dictionary lookup. Time: O(M^2 * N).\n4. Build a directed graph representing character sort priorities by comparing adjacent dictionary words. Run topological sort (Kahn\'s BFS) to discover order or detect cycles. Time: O(V + E).\n5. Use a sliding window with two pointers. Maintain character frequency counters representing targeted characters. Expand right, shrink left when requirements are satisfied, updating minimum. Time: O(N).\n6. Apply two pointers at start and end. Track maximum heights from left and right. Shift pointer with smaller boundary inwards, accumulating local capacity. Time: O(N), Space: O(1).\n7. Use a Monotonic Deque maintaining elements in decreasing order. Push indices of elements; pop outdated ones outside sliding window footprint and smaller elements. Time: O(N).\n8. Apply a 2D Boolean dynamic programming array. If characters match or match `.`, copy diagonal; if `*` is found, handle 0 matches or 1+ matches of preceding character. Time: O(N*M).\n9. Use an active Stack to maintain indices of increasing heights. When a smaller height is found, pop and compute area using popped height as minimum. Time: O(N), Space: O(N).\n10. Set a 2D DP array where `dp[i][j]` is minimum steps to match prefixes. If characters match, copy diagonal; else `1 + min(insert, delete, replace)`. Time: O(N*M).\n11. Use two HashMaps: one for key-to-value/frequency, and one mapping frequency to a Doubly Linked List of keys. Track a global minimum frequency index. Time: O(1) all operations.\n12. Put the starting nodes of all `k` lists onto a Min-Heap. Repeatedly extract the minimum node, append to output list, and insert its next linked node. Time: O(N log k).\n13. Run recursive DFS. Each node calculates its maximum path sum (`node.val + max(left, right)`) and updates a global maximum tracker with `left + right + node.val`. Time: O(N).\n14. Search recursively. If root matches target node `p` or `q`, return root. If both left subtree and right subtree searches return non-null, current node is LCA. Time: O(N).\n15. Implement a tree where each node holds an array of child characters and a boolean marker `isEndOfWord`. Provide insert, search, and prefix matching APIs. Time: O(L).\n16. Construct a balanced binary search tree over partitions of an array. Each node represents a range sum or minimum. Update and query ranges in O(log N) time.\n17. Set `dp[i][j]` as maximum score to reach cells. Compute iteratively from top and left neighbors: `dp[i][j] = grid[i][j] + max(dp[i-1][j], dp[i][j-1])`. Time: O(R * C).\n18. Recursively calculate node values (e.g. Tree Matching or Vertex Cover). Return tuples of computed choices: `(value_including_node, value_excluding_node)` to parent. Time: O(N).\n19. Maintain `parent` and `rank` arrays. Implement `find(x)` with path compression, and `union(x, y)` by ranking sizes, which checks connections and cycle groups in amortized O(alpha(N)).\n20. Dijkstra find shortest weighted path; Tarjan find strongly connected components; Prim/Kruskal gather minimal spanning trees; Bellman-Ford calculate negative cycles. Time: O(E + V log V).',
      explanation: 'Advanced algorithms target structural correctness, memory-saving optimizations (bitmasks/space compression), and complex recursions.'
    },
    {
      category: 'System Design',
      difficulty: 'Easy',
      question: '7. System Design (Meta Basic Systems)\n\nFundamental system configurations exploring entry-level microservices, shorteners, rate limiters, and basic designs:\n- Design a URL shortener.\n- Design an Instagram feed.\n- Design a chat application.\n- Design a notification system.\n- Design a parking lot system.\n- Design a rate limiter.\n- Design an online voting system.\n- Design a file upload service.\n- Design a library management system.\n- Design TinyURL.',
      answer: '1. API gateway maps URL edits -> Unique ID generator (Snowflake or base-62 encoding hash) -> Save to Key-Value DB (DynamoDB or Cassandra) with distributed Redis cache.\n2. Upload publishes posts to NoSQL database. Active followers query a Feed Cache (Redis) containing pre-aggregated lists of matched recent publisher posts. Time: O(1) query.\n3. Keep active client connections alive via persistent WebSockets -> Connect via Router Gateway -> Map users session status in Redis cache -> Persisting chat files.\n4. API publishers push events to Kafka groups -> Delivery worker microservices split into Push, Email, SMS workers -> Route to target system gateways.\n5. Single node service or distributed spots: Class schemas manage levels; lock spots atomically using Redis distributed locks during parallel vehicle registrations.\n6. Place a Token Bucket or Sliding Window Log decorator in an API gateway. Track request timestamps per API key utilizing fast in-memory Redis hashes.\n7. Decouple inputs via Kafka queues -> Aggregator workers count totals and commit to SQL with row-level transaction isolation to protect double voting prevention.\n8. Client posts file -> API gateway chunks bytes -> Background workers upload chunks to Object Storage (S3) -> Log metadata in SQL database.\n9. Web UI -> Application logic tier -> SQL database. Implement strong table indexes on ISBN, Author, and Title tables to guarantee sub-millisecond lookups under load.\n10. Similar to overall URL shortener: Use consistent hashing to shard keys over separate cache endpoints, using LRU policies to evict expired records.',
      explanation: 'System design solutions focus on high availability, decoupling services, and preventing single points of failure.'
    },
    {
      category: 'System Design',
      difficulty: 'Medium',
      question: '8. System Design (Meta Intermediate Systems)\n\nIntermediate system configurations exploring highly scalable stream servers, search indexing, and global caching:\n- Design WhatsApp.\n- Design the Facebook News Feed.\n- Design YouTube.\n- Design Twitter/X.\n- Design Uber.\n- Design Netflix.\n- Design a distributed cache.\n- Design a web crawler.\n- Design a search autocomplete system.\n- Design a messaging queue.',
      answer: '1. Persistent connection gateways link users via WebSockets/XMPP -> Active Sessions stored in Redis -> Message store uses Cassandra for wide-column scale writes.\n2. Separate Feed Publishing from Feed Generation. Fan-out writes feed ID pointers into active follower Redis lists. Large celeb accounts use pull-on-query optimizations.\n3. Video upload goes to CDN. Decouple encoding workers via Message Queues to convert videos to diverse resolutions -> Store file parts on regional S3 CDNs.\n4. High-throughput tweets: post tweet -> push tweet ID to follower timeline Redis memory clusters. Store post metadata in NoSQL (Cassandra/DynamoDB).\n5. Client maps location -> Geospatial database (using H3 Geohash or Quadtree indexes) locates nearby active drivers -> Match driver via WebSockets and route.\n6. Separate catalog navigation from large media streaming. Video assets are cached at local ISP networks using Netflix Open Connect (global custom CDNs).\n7. Consistent Hashing assigns cache key ranges to server rings. Replicate node values, handle membership via Gossip protocol, and evict using LRU.\n8. Seed URLs -> DNS resolver -> Page Downloader -> Link Extractor -> Bloom Filter (skips seen URLs) -> NoSQL Storage. Use polite crawl intervals per domain.\n9. Store prefix strings in a Trie structure. Cache top-K search suggestions at each tree node. Export search logs into offline MapReduce aggregates.\n10. Decoupled Publisher writes packets to partitioned log files on disk -> Consumer Groups poll partitions, tracking read offset pointers within metadata servers (ZooKeeper/Raft).',
      explanation: 'Address data integrity, microservice boundaries, caching strategies, and data sharding under high concurrent reads.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '9. System Design (Meta Advanced Systems)\n\nGlobally distributed infrastructure, real-time sync networks, logs, and high-scale analytics:\n- Design a globally distributed database.\n- Design Meta Messenger at scale.\n- Design the backend for Instagram Reels.\n- Design Facebook Live streaming.\n- Design a real-time collaborative editing platform.\n- Design a distributed logging system.\n- Design a recommendation engine.\n- Design a scalable ad delivery system.\n- Design a distributed file storage system.\n- Design a high-scale analytics pipeline.',
      answer: '1. Multi-region database setup using Spanner-like design: use TrueTime API (atomic/GPS clocks) to guarantee strict cross-region serializability without locking reads.\n2. Manage hundreds of millions of simultaneous WebSocket connections via stateless routing layers, distributing payload queues using Kafka and partition-key database sharding.\n3. Background upload of short videos -> asynchronous transcoders generate segments -> Recommendation engine injects post IDs into user streams -> deliver via regional CDNs.\n4. Streamer pushes RTMP streams to ingestion servers -> transcoding nodes fragment video -> distribute live DASH/HLS segments globally using low-latency CDN paths.\n5. Use Operational Transformation (OT) or Conflict-Free Replicated Data Types (CRDTs). Relay edit events over WebSockets, serializing edits using vector clocks.\n6. Deploy logging agents (e.g., Fluent Bit) on servers -> stream logs through Kafka clusters -> ingest via Logstash -> store in Elasticsearch/ClickHouse index pools.\n7. User actions go into Kafka -> Spark Streaming extracts features -> Machine Learning ranking models compute score potentials -> sort and fetch candidates.\n8. Ad campaign matching engine index budget pools in memory -> select options via auction microservices -> calculate conversion rates -> log impressions synchronously.\n9. Chunk files into fixed sizes indexable via metadata servers -> distribute replicas across storage nodes -> maintain balance via master controller trackers.\n10. Clickstream collector gateways -> ingest via Kafka -> pipeline processing via Apache Flink -> dump aggregates in ClickHouse/Snowflake data warehouses.',
      explanation: 'Advanced designs must detail exact data flows, network latency budgets, query patterns, and failure recovery protocols.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: '10. Database & SQL Questions (Meta Databases)\n\nRelational database engines, transaction states, isolation levels, denormalization, and CAP constraints:\n- What is the difference between SQL and NoSQL databases?\n- What are database indexes?\n- Explain normalization and denormalization.\n- What are ACID properties?\n- Explain different types of SQL joins.\n- What is the difference between clustered and non-clustered indexes?\n- What are query optimization techniques?\n- Write an SQL query to find the second-highest salary.\n- Explain transactions and deadlocks.\n- Explain the CAP theorem.',
      answer: '1. SQL uses tables, fixed schemas, vertical scaling, and ACID guarantees. NoSQL is document/key-value oriented, horizontal scaling, dynamic schemas, and eventual consistency.\n2. Performance helpers using B-Tree/B+Tree structures. Allows fast targeted record search in O(log N) rather than executing a slow full-table scan.\n3. Normalization splits tables to avoid redundancies. Denormalization blends tables back together to avoid expensive JOIN queries in high-read systems.\n4. Atomicity (all or nothing), Consistency (preserves rules), Isolation (concurrent safe), Durability (written to non-volatile disk space).\n5. INNER JOIN matching rows; LEFT JOIN all left and matched right; RIGHT JOIN all right and matched left; FULL OUTER rows from both sides with matches.\n6. Clustered index stores physical rows directly in the index leaf nodes (one per table). Non-clustered index stores pointer references to the raw rows.\n7. Analyze query plans using EXPLAIN, join tables on indexed columns, select only necessary fields, and partition massive tables.\n8. SELECT MAX(Salary) FROM Employee WHERE Salary < (SELECT MAX(Salary) FROM Employee); (Or using LIMIT/OFFSET depending on engine support).\n9. A transaction is a grouped unit of database instructions. Deadlocks occur when two transactions wait indefinitely for locks held by each other.\n10. A distributed system can only guarantee two out of: Consistency (same data), Availability (succeeding reads), and Partition Tolerance (network splits).',
      explanation: 'Deep knowledge of SQL queries, indexing profiles, and database engine storage internals (e.g., InnoDB vs MyISAM).'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: '11. Operating Systems Questions (Meta OS Basics)\n\nLow-level process structures, system virtualization, thread scheduling, and race conditions:\n- What is the difference between a process and a thread?\n- What is a deadlock?\n- What is the difference between a mutex and a semaphore?\n- What is virtual memory?\n- What is the difference between paging and segmentation?\n- What is context switching?\n- Explain CPU scheduling algorithms.\n- What is a race condition?\n- Explain multithreading concepts.\n- What are inter-process communication (IPC) mechanisms?',
      answer: '1. A process is an executing program instance with isolated resource boundaries. A thread is an execution unit inside a process, sharing parent memory.\n2. A state where a cycle of threads are permanently blocked, each holding resources needed by other threads. Resolvable by pre-empting a thread.\n3. A Mutex is a locking mechanism protecting resources for only one thread. A Semaphore is a signaling token coordinator allowing multiple threads.\n4. An OS memory management capability mapping physical RAM addresses to virtual addresses, paging inactive memory fragments onto disk drives.\n5. Paging splits memory into fixed-size blocks (pages), avoiding external fragmentation. Segmentation splits memory into variable-sized logical blocks (segments).\n6. Saving the CPU context state (registers, program counter) of an active task, and loading the stored context state of another task.\n7. Algorithms prioritizing threads or processes: Round Robin (time slicing), First-Come First-Served, Shortest Job First, Multi-Level Feedback Queues.\n8. Anomalous concurrent memory updates where output depends on thread scheduling order, resolved by applying syncing guards like mutexes.\n9. Spawning multiple runtime execution threads inside a single process workspace to utilize multi-core CPUs in parallel, asynchronous operations.\n10. Mechanisms linking separate running application processes: Sockets, Pipes, Message Queues, Shared Memory segments, and signals.',
      explanation: 'OS fundamentals dictate process allocation, thread safe execution, and virtualization mechanics.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: '12. Computer Networks Questions (Meta Computer Networks)\n\nOSI transport networks, socket setups, load balancing, DNS routing, CDNs, and HTTPS mechanics:\n- What is the difference between TCP and UDP?\n- What happens when you type a URL into a browser?\n- What is the difference between HTTP and HTTPS?\n- Explain how DNS works.\n- Explain the SSL/TLS handshake process.\n- What are REST API principles?\n- What are WebSockets?\n- How do load balancers work?\n- How do CDNs work?\n- Explain the OSI model.',
      answer: '1. TCP is reliable, ordering-guaranteed, manages connection handshakes, and has congestion flow control. UDP is fast, connectionless, and transmission-unverified.\n2. DNS lookup finds target IP -> Opens TCP socket connection -> SSL handshake -> HTTP GET -> Web Server response -> Browser renders files.\n3. HTTP sends data as clear text. HTTPS uses SSL/TLS encryption, securing communications against sniffing and tampering.\n4. Resolves IP: Browser cache -> OS resolver -> Local Router -> ISP DNS Server -> Root Nameserver -> TLD server -> Authoritative Nameserver.\n5. Client sends CypherSuites -> Server chooses Cypher -> Certificate verified -> Premaster secret encrypted using public key -> Symmetric key derived.\n6. Client-Server separation, Stateless queries, Cacheability, Uniform Interface constraint, Layered system topology, and Code-on-demand optional.\n7. A persistent, full-duplex, bi-directional TCP communication channel connecting a client browser and backing server under a single connection handshake.\n8. Receives incoming client transactions and evenly distributes them across healthy redundant servers, applying policies like Round Robin or IP-Hashing.\n9. Global networks of edge caching hosts that cache static records (JS, CSS, images) near regional users, reducing connection hop distances.\n10. A 7-layer connectivity outline: Physical, Data Link, Network (IP), Transport (TCP/UDP), Session, Presentation, and Application (HTTP).',
      explanation: 'Network connectivity is key for modern low-latency APIs, load distribution, and TLS validation channels.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: '13. Object-Oriented Programming (Meta OOP Concepts)\n\nSystem modeling, patterns, interfaces, abstractions, composition, and inheritance configurations:\n- What are the four pillars of Object-Oriented Programming?\n- What is the difference between abstraction and encapsulation?\n- What are the different types of inheritance?\n- Explain polymorphism with examples.\n- What is the difference between an interface and an abstract class?\n- What are the SOLID principles?\n- What is the difference between composition and inheritance?\n- What is the difference between method overloading and method overriding?\n- What is dependency injection?\n- Explain common design patterns.',
      answer: '1. Abstraction (hiding details), Encapsulation (securing data), Inheritance (reusing code), and Polymorphism (multi-form interface response).\n2. Abstraction focuses on what an class exposes (hides complexity). Encapsulation is how the class secures data (private locks behind public doors).\n3. Single inheritance (one parent), Multiple (multiple parents - causes diamond problem), Multilevel (grandparent-parent-child), Hierarchical (one parent, multiple children).\n4. Static: method overloading (same name, distinct arguments). Dynamic: method overriding (child replaces parent method implementation at runtime).\n5. Interfaces define fully abstract behaviors (no state, multiple inheritance). Abstract classes can store variables, partial methods (single inheritance).\n6. Single responsibility, Open/Closed (extend/not modify), Liskov substitution, Interface segregation, and Dependency inversion (decouple abstractions).\n7. Composition models "has-a" relations (flexible, dynamically swappable). Inheritance models "is-a" relations (rigid compile-time parent bonding).\n8. Overloading: multiple methods same name but different signatures. Overriding: child class changes the action behavior of a parent method.\n9. A pattern where class objects receive their dependencies from outside entities, avoiding internal instantiation and improving mock testing.\n10. Creational (Singleton, Factory), Structural (Adapter, Decorator), and Behavioral (Observer, Strategy) design patterns.',
      explanation: 'Code modularity, clean testability, and adherence to SOLID patterns are primary considerations in enterprise systems.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: '14. Machine Coding & Low-Level Design (Meta LLD Problems)\n\nPractice modeling precise code objects, state machines, threads, and databases:\n- Design a Snake and Ladder game.\n- Design a Tic-Tac-Toe game.\n- Design an elevator system.\n- Design Splitwise.\n- Design BookMyShow.\n- Design a chess game.\n- Design an ATM machine.\n- Design a cab booking system.\n- Design a food delivery application.\n- Design an online auction system.',
      answer: '1. Class schemas: `Board`, `Cell`, `Player`, `Dice`, `Snake`, `Ladder`. Game logic loops turns, calculating coordinate jumps on landing.\n2. Class schemas: `Board`, `Cell`, `Player`, `Game`. Validate winning condition check on every turn by inspecting row, col, and primary diagonals.\n3. State patterns manage `MovingUp`, `MovingDown`, `Idle`. Standard sweep algorithms (LOOK/SCAN) queue destination floor requests.\n4. Entities: `User`, `Expense`, `Split` (subclasses `EqualSplit`, `ExactSplit`, `PercentSplit`). Solve dynamic debt balance maps.\n5. Classes: `Cinema`, `Screen`, `Show`, `Seat`, `Booking`, `Payment`. Secure selected seats via short-term transactions during checkout flows.\n6. Classes: `Board`, `Spot`, `Piece` (subclasses `Pawn`, `King`), `Move`, `Player`, `Game`. Track full game moves history.\n7. ATM controller, card slot reader, cash dispenser. Use State Pattern to handle checking PIN codes, selecting actions, and error rollbacks.\n8. Classes: `Driver`, `Rider`, `Trip`, `Cab`. Drivers register current locations geohashed. Compute nearest driver via spatial searches.\n9. Entities: `Restaurant`, `Menu`, `FoodItem`, `Order`, `DeliveryPartner`. Decouple order matching queue using an event subscription service.\n10. Entities: `Auction`, `Item`, `Bidder`, `Bid`. Track bidding thresholds. Broadcast real-time score updates to users via WebSockets.',
      explanation: 'Evaluates production-quality object-oriented patterns, SOLID adherence, and correct handling of race conditions.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: '15. Meta-Specific Questions (Meta Architecture Scaling)\n\nMeta technical scaling patterns, abuse pipelines, story caches, and load managers:\n- How would you optimize Facebook Feed ranking?\n- How would you detect fake accounts?\n- Design a friend recommendation system.\n- How would you scale Instagram Stories?\n- Explain the trade-off between consistency and availability.\n- How would you reduce API latency globally?\n- Design a spam detection pipeline.\n- How would you improve Meta Ads targeting?\n- Explain different sharding strategies.\n- How would you handle billions of daily requests?',
      answer: '1. Ingest actions dynamically to update a scoring pipeline. Rank posts based on affinity, content indicators, and timing relevance models.\n2. Ingest account behavior telemetry into real-time pipelines. Evaluate graph connections, login devices, activity profiles, and velocity thresholds.\n3. Build a social graph model. Run Two-hop BFS to discover mutual connections, scoring candidates by connection overlap and action histories.\n4. Segment story uploads into small chunks, uploading to localized edge S3 buckets. Cache metadata queries heavily in regional Redis clusters.\n5. In CAP: system consistency requires waiting for replica coordination (blocking writes), while availability returns fast results at risk of stale read values.\n6. Deploy GraphQL layers at edge nodes, caches closer to consumers, CDNs, HTTP/3, and route traffic to regional load balanced clusters.\n7. Use API Gateways to pre-evaluate queries. Decouple scanning workers via Kafka queues, applying Machine Learning classifications.\n8. Ad targeting engines track user preferences in key-value caches. Micro-auctions matches budget targets with high scoring user profiles.\n9. Sharding: Range-based sharding (simple, risks hot nodes); Hash-based sharding (uniform, hard to scale); Directory-based sharding (flexible directory lookup mapping).\n10. Stateless API servers behind intelligent Geo-DNS routing, caching layers, database partitions, rate limiters, and queue decoupling pools.',
      explanation: 'Evaluates real-world Meta infra constraints: low-bandwidth optimization, user scale, spam mitigation, and eventual consistency bounds.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: '16. Most Frequently Asked Meta Coding Problems (Meta Dynamic Hotspots)\n\nMost common coding tasks with highly optimized memory and lookup characteristics:\n- Solve the Two Sum problem.\n- How would you find the longest substring without repeating characters?\n- How would you solve the Number of Islands problem?\n- How would you implement an LRU Cache?\n- How would you solve the Course Schedule problem?\n- How would you solve the Word Ladder problem?\n- How would you find the minimum window substring?\n- How would you solve the Trapping Rain Water problem?\n- How would you serialize and deserialize a binary tree?\n- How would you find the median of two sorted arrays?\n- How would you solve the Alien Dictionary problem?\n- How would you merge overlapping intervals?\n- How would you find the top k frequent elements?\n- How would you find the product of an array except self?\n- How would you find the maximum value in each sliding window?',
      answer: '1. Traverse nums storing values complements mapping to indices in a HashMap. If direct match is located, return indexes. Time: O(N), Space: O(N).\n2. Slide window with front/back pointers. Advance front pointer, adding character positions to a map; if duplicate exists, contract back pointer. Time: O(N).\n3. Iterate cells; when land code \'1\' is hit, launch recursive BFS/DFS grid traversal, sinking all contiguous adjacent islands cells safely to \'0\'. Time: O(R * C).\n4. Link a HashMap for lookup nodes with a custom Doubly Linked List to handle structural relocation of accessed items to head in O(1) time.\n5. Model prerequisites as a directed graph. Match order sequences or find cycles via Kahn\'s topological sort (tracking in-degrees) or a DFS recursive visited stack. Time: O(V + E).\n6. Search transformations using BFS. Mutate letters iteratively, checking vocabulary dictionary hits, recording distances level-by-level. Time: O(M^2 * N).\n7. Apply two pointers sliding index boundaries. Maintain window character constraint balances, shrinking left boundaries to locate minimal range. Time: O(N).\n8. Walk pointers inwards from ends, tracking maximum left and right elevations. Accumulate water on pointer with smaller maximum bounds, moving inwards. Time: O(N), Space: O(1).\n9. Serialize: convert nodes to comma-separated string recursively (using `#` symbols for null branches). Deserialize: process splits using a queue. Time: O(N).\n10. Partition dual arrays binary searching left margins so that `L1 <= R2` and `L2 <= R1`. Time: O(log(min(N, M))).\n11. Align adjacency lists comparing sequential dictionary strings character-by-character. Run topological sort, finding order or identifying loops. Time: O(V + E).\n12. Sort intervals sorted by start values. Iterate: if overlapping, merge by shifting boundaries matching maximum trailing edges. Time: O(N log N).\n13. Map element counters. Ingest elements into a Min-Heap of size `k`. If size goes beyond `k`, pop cheapest elements. Time: O(N log k).\n14. Construct a prefix-suffix multiplying pattern. Traverse indices left-to-right accumulating left products, then right-to-left multiplying right values. Time: O(N).\n15. Use a Monotonic Deque maintaining index nodes. Trim elements outside active sliding bounds and elements smaller than current additions. Time: O(N).',
      explanation: 'Must perform with optimal time/space complex layouts. Practice edge validations, null items, and single-pass operations.'
    }
  ],
  'apple': [
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `1. Resume & Introduction Round (Apple Interview Preparation)

Answer these primary self-assessment and resume walking questions asked by Apple recruiters and engineers:
1. Tell me about yourself.
2. Walk me through your resume.
3. Why do you want to work at Apple?
4. What interests you about this role?
5. Why should we hire you?
6. What are your strengths?
7. What are your weaknesses?
8. Describe a challenging project you worked on.
9. What is your biggest achievement?
10. Tell me about a failure and what you learned.
11. Describe your leadership experience.
12. Have you worked in a team conflict situation?
13. How do you handle deadlines?
14. What motivates you?
15. Where do you see yourself in 5 years?`,
      answer: `1. Tell me about yourself: Keep it structured using Present-Past-Future model. Focus on engineered solutions, design sensibilities, and quality outcomes.
2. Walk me through your resume: Highlight 2-3 key technical contributions where you drove refinement, code-quality, performance, or UI excellence.
3. Why Apple: Connect your values to Apple's commitment to ultimate product craftsmanship, user experience, privacy, and blending hardware with software.
4. Why this role: Emphasize your specialized skills (e.g. Swift, performance tuning, systems optimization) and desire to contribute to products that affect millions of users.
5. Leadership / Conflict: Use the STAR format. Explain how you prioritized objective data, maintained empathy, and refined standard processes.`,
      explanation: 'Apple looks for deep personal ownership and a clear passion for design quality. Keep answers precise, humble, and heavily oriented toward high-quality craft.'
    },
    {
      category: 'Programming',
      difficulty: 'Easy',
      question: `2. Basic Technical Questions (Apple Core Programming Fundamentals)

Fundamental programming topics, memory structures, OOP, API paradigms, and code compilation mechanics:
1. What is OOP? Explain encapsulation, inheritance, polymorphism, and abstraction.
2. What is the difference between a class and an object?
3. What is the difference between stack and heap memory?
4. What is the difference between an array and a linked list?
5. What is recursion?
6. What is a pointer?
7. What is the difference between a process and a thread?
8. What is multithreading? Explain deadlock.
9. What is the difference between TCP and UDP?
10. What is an API? Explain REST.
11. What is the difference between GET and POST?
12. What is version control? Explain the Git workflow.
13. What is the difference between a compiler and an interpreter?
14. What is a database index? Explain SQL vs NoSQL & normalization.`,
      answer: `1. OOP Pillars: Abstraction hides implementation; Encapsulation bounds properties securely; Inheritance permits subtype reuse; Polymorphism supports many forms of a single interface.
2. Class vs Object: Class is the blueprint/stencil; Object is the allocated live instance in memory.
3. Stack vs Heap: Stack is fast, thread-local, fixed-size, manages local vars (LIFO); Heap is dynamic, globally shared, garbage-collected (or ARC-managed), slower.
4. Process vs Thread: Process is an execution environment with isolated memory; Thread is lightweight unit sharing the process's heap.
5. TCP is connection-oriented, guarantees packet flow; UDP is fast, connectionless.
6. REST handles stateless resource representations over HTTP (GET fetches; POST creates).
7. Compilers turn entire source to machine bytecode at once; Interpreters execute line-by-line.
8. Normalization reduces anomalies in relational databases via structured table layouts.`,
      explanation: 'Understand low-level language structures, memory safety, compile boundaries, and networked resource routing.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `3. Data Structures Questions (Apple Interview Focus Group)

Key collection alignments, trees, hashing, and cache maps:
1. What are the different data structures?
2. Explain stack and queue.
3. Implement a queue using stacks.
4. Reverse a linked list.
5. Detect a cycle in a linked list.
6. Find the middle element in a linked list.
7. Explain hashing and collision handling.
8. What is the difference between BFS and DFS?
9. What is a binary search tree (BST)?
10. What is the difference between a balanced and an unbalanced tree?
11. What is a heap?
12. Implement an LRU cache.
13. Explain Trie data structure.
14. What is graph representation (Adjacency List vs Matrix)?`,
      answer: `1. Queue Using Stacks: Maintain scan stack (In) and empty stack (Out). Push to In; Pop from Out. If Out is empty, shift all elements from In to Out. Amortized O(1).
2. Reverse List: Adjust pointer links: next = curr.next; curr.next = prev; prev = curr; curr = next;.
3. Cycle Detection: Floyd's tortoise and hare. Slow moves by 1 node, fast by 2. If slow === fast, cycle is found.
4. Middle Element: Slow pointer moves by 1, fast pointer by 2. When fast reaches end, slow is at the middle.
5. Hashing Collisions: Managed by Chaining (linked collections) or Open Addressing (Linear probing, quadratic probing, double hashing).
6. Balanced vs Unbalanced Tree: Balanced tree (e.g., AVL, Red-Black) guarantees O(log N) operations by keeping height ratios small; unbalanced can degrade to O(N) linked list.
7. LRU Cache: Combining Doubly Linked List (maintaining access sequence) and HashMap (O(1) value lookups).
8. Trie: Prefix tree where nodes carry child pointers indexed by characters, optimizing prefix matching in O(L) time.`,
      explanation: 'Review foundational pointer manipulations, memory locality benefits (lists vs arrays), and balancing trees.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `4. Algorithms Questions (Apple Core Strategy Pack)

Strategic algorithm designs spanning searching, sorting, dynamic programming, backtracking, sliding window, and graph networks:
1. Explain binary search.
2. What is merge sort? What is the difference between quicksort and mergesort?
3. What is the time complexity of common sorting algorithms?
4. What is dynamic programming? Explain memoization.
5. Explain Kadane’s Algorithm.
6. Explain Dijkstra’s Algorithm & Floyd-Warshall Algorithm.
7. How do you detect a cycle in a graph? Explain topological sorting.
8. What is a greedy algorithm? Explain the activity selection problem.
9. Explain the longest common subsequence problem & the knapsack problem.
10. Solve the N-Queens problem.
11. Explain the sliding window technique & two-pointer technique.
12. What is the difference between backtracking and recursion?
13. Explain the KMP Algorithm.`,
      answer: `1. Binary Search: Divides sorted ranges, checking mid = left + (right-left)/2. Time: O(log N).
2. Merge Sort: Divide and conquer, stable, always O(N log N) but uses O(N) helper space. Quick Sort: Partitions in-place, unstable, average O(N log N) but worst-case O(N^2) depending on pivot.
3. Dynamic Programming: Overlapping subproblems, optimal substructure. Memoization checks prior states (top-down); Tabulation fills a grid (bottom-up).
4. Kadane's: Finds maximum subarray sum by tracking rolling local maximums: local = max(x, local + x).
5. Dijkstra: Single-source shortest path using Min-Heap over weighted positive edges in O((V + E) log V). Floyd-Warshall is all-pairs shortest path in O(V^3).
6. Graph Cycle Detection: DFS recursion stack state markers (directed) or parent trackers (undirected). Topological Sort: Kahn's in-degree queue or post-order DFS stacks.
7. N-Queens: Backtracks recursively column-by-column, tracking safe board row/diagonal bitmasks.
8. Sliding Window: Maintains left and right pointers, dynamically sizing context to optimize strings/arrays searches in O(N).`,
      explanation: "Apple tests require clean logic, optimal complexity proofs, and identifying if a problem map simplifies to DP or sliding windows."
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `5. Coding Interview Problems (Apple Easy, Medium, Hard Selection)

Practical coding puzzles categorized by target difficulties:

[EASY]: 1. Two Sum, 2. Valid Parentheses, 3. Palindrome Number, 4. Merge Two Sorted Lists, 5. Best Time to Buy/Sell Stock, 6. Remove Duplicates, 7. Maximum Subarray, 8. Binary Search, 9. Reverse String, 10. Find Missing Number.

[MEDIUM]: 1. Longest Substring Without Repeating Characters, 2. Group Anagrams, 3. 3Sum, 4. Rotate Image, 5. Search in Rotated Sorted Array, 6. Number of Islands, 7. Clone Graph, 8. Course Schedule, 9. Product of Array Except Self, 10. Spiral Matrix, 11. Word Break, 12. Coin Change, 13. Decode Ways, 14. Merge Intervals, 15. Kth Largest Element.

[HARD]: 1. Median of Two Sorted Arrays, 2. Trapping Rain Water, 3. Serialize/Deserialize Binary Tree, 4. LFU Cache, 5. Regular Expression Matching, 6. Word Ladder, 7. Alien Dictionary, 8. Largest Rectangle in Histogram, 9. Minimum Window Substring, 10. Burst Balloons.`,
      answer: `1. Two Sum: Use index map. Check if target - x is present. O(N) time.
2. Best Time to Buy/Sell Stock: Track min Price seen, compute potential profit. O(N) time.
3. Longest Substring: Use a sliding window with character index map. Shrink left when duplicates occur.
4. Rotate Image: Transpose dynamically, then reverse each row. O(N^2) time, O(1) space.
5. Number of Islands: BFS/DFS from cell '1' changing visited links to '0'.
6. Median of Two Sorted Arrays: Partition binary search bounds ensuring L1<=R2 and L2<=R1. O(log(min(M,N))).
7. Trapping Rain Water: Double pointers converging inwards, accumulating diff against max bounding elevations. O(N) time, O(1) space.
8. Minimum Window Substring: Two pointers, expand right to fulfill target matches, then shrink left to find local minimum. O(N).`,
      explanation: 'These problems represent core coding benchmarks. Practice precise pointer assignments, null safety, and extreme inputs validation.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `6. System Design Questions (Apple Scale Architectures)

Designing highly available, secure, and distributed infrastructures:
1. Design a URL shortener.
2. Design an Instagram feed.
3. Design a WhatsApp messaging system.
4. Design YouTube.
5. Design a notification system.
6. Design a chat application.
7. Design a ride-sharing service like Uber.
8. Design a file storage system.
9. Design an online code editor.
10. Design search autocomplete.
11. Design a scalable distributed cache.
12. Design a rate limiter.
13. Design a recommendation engine.
14. Design a distributed logging system.
15. Design a global video streaming service.
16. Design a real-time collaboration system.
17. Design the Apple Music backend.
18. Design the App Store architecture.
19. Design a FaceTime-like video calling system.
20. Design an iCloud sync system.`,
      answer: `1. Apple Music Backend: Decouple catalog search from media streaming. Catalog uses Elastic Search / NoSQL indexes. Audio assets are broken into segments, stored on globally distributed S3 buckets and cached in regional CDNs.
2. App Store Architecture: High-volume metadata indexing, CDN routing, secure payment integrations, reviews spam filtering, dynamic app binary thinning (ARM64 slicing).
3. FaceTime Video Calling: Signaling servers utilize WebSockets / SIP protocols to verify user addresses, negotiate Session Description Protocol (SDP), and transition to direct peer-to-peer WebRTC connection. STUN/TURN servers are used for NAT traversal.
4. iCloud Folder File Sync: Client runs local agent tracking file hash tree updates (Merkle tree). File chunks are sent to block storage S3. Metadata updates are pushed to a relational cluster (e.g. Spanner) tracking generation sequence numbers.`,
      explanation: 'Emphasize security, low latency, end-to-end encryption, resource caching (CDNs), and offline-first client replication schemas.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `7. Apple-Specific Questions (Hardware, OS & Low-Level Architecture)

Low-level system mechanics, memory frameworks, and graphics execution interfaces:
1. How does an iPhone boot?
2. Explain ARM architecture.
3. What is the difference between a CPU and a GPU?
4. How does Face ID work?
5. Explain memory management in iOS.
6. What is the Metal framework?
7. Explain battery optimization techniques.
8. Explain concurrency in Swift.
9. What is Grand Central Dispatch?
10. Explain Auto Layout in iOS.`,
      answer: `1. iPhone Boot: Power triggers Boot ROM (hardcoded, read-only) -> verifies and loads Low Level Bootloader (LLB) -> LLB verifies next stage iBoot bootloader -> iBoot loads the iOS Kernel securely verifying code signatures.
2. ARM architecture: RISC layout, highly power-efficient, utilizes a smaller instruction set compared to CISC (x86), maximizing battery longevity.
3. Face ID: TrueDepth camera projects 30,000+ IR dots. Flood illuminator illuminates face, IR camera captures dot array, Secure Enclave matches array structures dynamically.
4. iOS Memory: Avoids standard GC. Uses Automatic Reference Counting (ARC). Tracks object reference numbers; when references reach 0, memory is collected immediately.
5. Metal Framework: High-performance low-overhead GPU graphics interface accessing hardware directly, replacing OpenGL.
6. GCD (Grand Central Dispatch): FIFO queue-based multithreading API to dispatch tasks synchronously/asynchronously across thread pools.`,
      explanation: 'Review microchips layouts, boot-safety validations, memory reference models, and bare metal graphic frameworks.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `8. Swift / iOS Questions (Apple Ecosystem Development)

Specialized Swift concepts and application architectural standards in Apple ecosystems:
1. What is the difference between a struct and a class in Swift?
2. What is ARC in Swift?
3. Explain closures.
4. What are optionals?
5. What is the difference between MVC and MVVM in iOS?
6. Explain delegates.
7. What is protocol-oriented programming?
8. Explain Core Data.
9. What is the difference between synchronous and asynchronous tasks?
10. Explain URLSession.`,
      answer: `1. Struct vs Class: Structs are value types (allocated on stack, copied on assignment); Classes are reference types (allocated on heap, referenced by multiple variables).
2. ARC (Automatic Reference Counting): Managed compile-time reference counting to allocate and deallocate variable memory.
3. Closures: Self-contained blocks of functionality that capture environmental resources. Be careful with retain cycles; use [weak self] or [unowned self] constraints.
4. Optionals: Enums that wrap values under state Some(T) or None, preventing null pointer faults.
5. MVVM vs MVC: MVC tightly couples ViewControllers with the UI; MVVM decants UI logic into a separate, testable ViewModel using bindings.
6. Protocol-Oriented Programming: Leverages protocols with default implementations (protocol extensions) rather than deep inheritance trees.
7. Core Data: High performance local object graph persistence framework.`,
      explanation: 'Deep Swift and iOS development skills are essential to write flawless, native Apple application code.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `9. Behavioral Questions (Apple Team Alignment & Conflict Resolution)

Standard Apple situational questions checking collaboration, priorities, and dealing with technical setbacks:
1. Tell me about a time you disagreed with your manager.
2. Describe a difficult teammate situation.
3. Tell me about a time you solved a complex problem.
4. Describe a situation where you showed leadership.
5. Tell me about a time you failed.
6. How do you prioritize tasks?
7. Tell me about a stressful situation.
8. Describe a time you handled ambiguity.
9. Tell me about a time you improved a process.
10. Describe a time you learned something quickly.`,
      answer: `1. Disagreement with Manager: Base your story on data and product excellence. Describe research, prototype metrics presentation, consensus building, and professional commitment.
2. Handling Ambiguity: Start with safe assumptions, outline test scenarios, coordinate with stakeholders, and document the architectural options systematically.
3. Process Improvement: Track repeating bottlenecks, develop automated tools, draft documentation, train team members, and log efficiency gains.
4. Dealing with Failure: Admit mistake transparently, run a blameless post-mortem, establish systemic guards, and share lesson points with the engineering organization.`,
      explanation: "Show deep technical ownership, constructive resilience, and alignment with Apple's strict high-quality benchmarks."
    }
  ],
  'netflix': [
    {
      category: 'HR Questions',
      difficulty: 'Hard',
      question: `1. HR & Behavioral Questions (Netflix High-Performance Culture)

Explore high-impact behavioral questions aligned with Netflix's extreme-ownership culture:

[BASIC]:
1. Tell me about yourself.
2. Why do you want to work at Netflix?
3. What do you know about Netflix culture?
4. What are your strengths and weaknesses?
5. Describe a challenging project you worked on.
6. How do you handle deadlines?
7. Tell me about a failure and what you learned.
8. How do you prioritize tasks?
9. Why should we hire you?
10. Where do you see yourself in 5 years?

[INTERMEDIATE]:
1. Describe a conflict with a teammate.
2. Tell me about a time you took ownership.
3. How do you handle ambiguity?
4. Describe a situation where you disagreed with your manager.
5. Explain a project where performance optimization was important.
6. How do you give and receive feedback?
7. Tell me about a difficult technical decision.
8. Describe a time you improved a process.
9. How do you deal with pressure?
10. Explain a situation where you led without authority.

[ADVANCED]:
1. Describe a major system failure you handled.
2. How would you balance innovation vs reliability?
3. Tell me about a time you influenced organizational change.
4. Describe your biggest engineering tradeoff.
5. How would you handle underperforming teammates?
6. Explain a project where scalability became a problem.
7. How would you improve Netflix’s engineering culture?
8. What metrics define success for a streaming platform?
9. Describe a high-impact production incident.
10. How do you build high-performance teams?`,
      answer: `1. Why Netflix: Talk about our culture of 'Freedom & Responsibility'. Explain how you want to work on a high-performing team that relies on self-discipline, authentic communication, and high context rather than heavy control.
2. Keeper Test: Managers ask: 'If this employee were leaving for another job, would I fight hard to keep them?' Excel by being highly resourceful, self-managed, and focusing on high impact metrics.
3. Feedback: Cultivate radical transparency. Give clean, actionable feedback using SAS (Start, Stop, Continue) model. Receive input with open introspection without defensiveness.
4. Trade-offs: Contrast shipping time vs technical debt. Balance speed of experimentation with modular decoupling.`,
      explanation: "Netflix looks for exceptionally independent engineers who can thrive on high-context information and produce high impact."
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `2. DSA / Coding Questions (Netflix Technical Algorithmic Hotspots)

Most common algorithmic topics and coding paradigms requested during engineering interviews:

[ARRAYS & STRINGS]:
1. Two Sum, 2. Best Time to Buy and Sell Stock, 3. Maximum Subarray, 4. Product of Array Except Self, 5. Rotate Array, 6. Merge Intervals, 7. Longest Substring Without Repeating Characters, 8. Valid Anagram, 9. Group Anagrams, 10. String Compression.

[LINKED LISTS]:
1. Reverse Linked List, 2. Detect Cycle in Linked List, 3. Merge Two Sorted Lists, 4. LRU Cache, 5. Copy List with Random Pointer.

[STACKS & QUEUES]:
1. Valid Parentheses, 2. Min Stack, 3. Daily Temperatures, 4. Sliding Window Maximum, 5. Implement Queue using Stacks.

[TREES & GRAPHS]:
1. Binary Tree Level Order Traversal, 2. Lowest Common Ancestor, 3. Validate Binary Search Tree, 4. Number of Islands, 5. Clone Graph, 6. Course Schedule, 7. Word Ladder, 8. Serialize and Deserialize Binary Tree.

[DYNAMIC PROGRAMMING]:
1. Climbing Stairs, 2. House Robber, 3. Coin Change, 4. Longest Increasing Subsequence, 5. Edit Distance, 6. Knapsack Problem, 7. Partition Equal Subset Sum.

[ADVANCED CODING]:
1. Design Search Autocomplete System, 2. Design Video Recommendation Feed, 3. Distributed Rate Limiter, 4. Top K Frequent Elements at Scale, 5. Streaming Median Problem.`,
      answer: `1. Longest Substring: Slide window using left/right index pointers. Match character frequencies inside a hash table, relocating left pointer dynamically when duplicates are detected.
2. LRU Cache: Unify Doubly Linked List nodes with HashMap key lookups to relocate accessed entries in O(1) time.
3. Course Schedule: Kahn's algorithm BFS tracking nodes in-degree arrays to prevent directed processing cycles.
4. Coin Change: 1D Dynamic Programming. Initialize size amount+1 with infinity. Loop: dp[i] = min(dp[i], dp[i-coin] + 1). O(Amount * Coins) time.
5. Streaming Median: Twin Heaps (Min-Heap and Max-Heap) with sizes kept balanced within 1 element difference.`,
      explanation: 'Review foundational structures, with emphasis on edge inputs validation and optimal space/time complexity bounds.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `3. Core CS Questions (Operating Systems, DBMS & Networking Protocols)

Assessments on bare-metal architectures, transactions, and low-latency transfer parameters:

[OPERATING SYSTEMS]:
1. What is the difference between a process and a thread?
2. Explain deadlock.
3. What is virtual memory?
4. What is the difference between paging and segmentation?
5. What is the difference between a mutex and a semaphore?
6. Explain context switching.
7. Explain CPU scheduling algorithms.
8. What are race conditions?
9. What are memory leaks?
10. What are multithreading challenges?

[DBMS]:
1. What is the difference between SQL and NoSQL?
2. Explain ACID properties.
3. Explain normalization.
4. What is indexing?
5. What is sharding?
6. What is replication?
7. Explain the CAP theorem.
8. Explain joins in SQL.
9. What are transactions?
10. Explain query optimization.

[NETWORKING]:
1. What is the difference between TCP and UDP?
2. What is the difference between HTTP and HTTPS?
3. Explain REST APIs.
4. Explain DNS working.
5. Explain CDN architecture.
6. Explain load balancing.
7. What are WebSockets?
8. What is the difference between latency and throughput?
9. Explain SSL/TLS.
10. What is an API Gateway?`,
      answer: `1. Process vs Thread: Process is an isolated program bounds with distinct stack/heap allocations; Thread lives inside process sharing parent heap memory.
2. Indexing: B+Trees balanced structures. Allows log(N) traversals. Leaves are connected linearly to fast range queries scan.
3. CAP Theorem: Distributed system can offer Consistency or Availability under Partition splits. Netflix defaults to Availability and Eventual Consistency (AP).
4. WebSockets: Active full-duplex TCP signal connections between client and backend, bypassing HTTP protocol headers payload overhead.
5. CDN (Content Delivery Network): Regional edge proxies containing copy nodes of digital files to download resources closer to end client.`,
      explanation: 'Core foundations are critical to diagnose production performance, database bottlenecks, and routing delays.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `4. System Design Questions (Netflix Scaled System Blueprints)

Engineering systems designed to sustain petabyte-scale transactions globally:

[BEGINNER]:
1. Design a URL Shortener.
2. Design a Notification System.
3. Design a Chat Application.
4. Design a Parking Lot.
5. Design a Logging System.

[INTERMEDIATE]:
1. Design YouTube.
2. Design the Netflix Streaming Platform.
3. Design a Recommendation System.
4. Design a Distributed Cache.
5. Design a Rate Limiter.
6. Design a Search Engine.
7. Design an API Gateway.
8. Design a News Feed.
9. Design a Video Upload Service.
10. Design a Messaging Queue.

[ADVANCED]:
1. Design Global Video Streaming Infrastructure.
2. Design the Netflix CDN.
3. Design a Real-Time Analytics System.
4. Design a Massive-Scale Recommendation Engine.
5. Design a Distributed Video Encoding Pipeline.
6. Design a Live Streaming Architecture.
7. Design Fault-Tolerant Microservices.
8. Design a Multi-Region Database.
9. Design an Event-Driven Architecture.
10. Design Petabyte-Scale Storage Systems.`,
      answer: `1. Netflix CDN: Known as Open Connect. Hardware boxes placed directly inside local ISPs to cache encoded video blocks. Prevents backbone trunk bottlenecks.
2. Global Adaptive Streaming Platform: Video uploading pushes raw blocks to Object Storage. Event-driven encoding pipeline (decapsulated via work queues) fragments videos into diverse formats (H.264, VP9, AV1) and resolutions (360p to 4K). Generates Playlist manifest files (M3U8) linking blocks dynamically.
3. Event-Driven Logging System: Billions of tracking payloads pushed through stateless gateways -> Kafka queues -> Flink processors -> ClickHouse analytics warehouse.`,
      explanation: 'Emphasize high availability, geo-distributed partitions, smart failover routing, and high write decoupling layers.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `5. Netflix-Specific Engineering Questions (Streaming Protocols & Chaos Engineering)

How Netflix orchestrates massive video pipelines, optimizes streaming, and validates resiliency:
1. How would you improve Netflix recommendations?
2. How would you reduce streaming latency?
3. Design a binge-watch prediction system.
4. How does adaptive bitrate streaming work?
5. Explain CDN optimization.
6. How would you detect account sharing?
7. Design a subtitle synchronization system.
8. How would you optimize video compression?
9. How would you monitor streaming quality globally?
10. Explain chaos engineering.`,
      answer: `1. Adaptive Bitrate Streaming (ABS): Streamers download manifest files listing video chunk URLs. Client player constantly measures TCP download bandwidth and video buffer levels. Dynamically switches between streams (e.g. 1080p to 720p) instantly to avoid playback freezes.
2. Chaos Engineering (Chaos Monkey): The architectural practice of deliberately injecting real system failures (randomly taking down microservices in production) to verify that the distributed system survives automatically and degrades gracefully (e.g., fall back to generic recommendation titles if the personalization service takes a hit).
3. Video Compression: High scale VP9/AV1 multi-pass scene encoding, reducing bitrate sizes up to 50% without quality degradation.`,
      explanation: 'Tests capability to scale distributed software gracefully under extreme network loads and system degradation.'
    }
  ],
  'oracle': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `1. Basic HR & Introduction Questions (Oracle Preparation)

Answer these primary HR and introductory questions frequently asked in Oracle's client and cloud interviews:
1. Tell me about yourself.
2. Why do you want to join Oracle?
3. What do you know about Oracle?
4. Why should we hire you?
5. What are your strengths and weaknesses?
6. Describe a challenging project you worked on.
7. Explain your role in your final-year or project work.
8. How do you handle deadlines and pressure?
9. Are you comfortable working in teams?
10. Where do you see yourself in 5 years?`,
      answer: `1. Tell me about yourself: Keep it structured and explain your progression, technical expertise, and alignment with corporate enterprise ecosystems.
2. Why Oracle: Highlight Oracle's massive global presence, cloud storage innovations, autonomous databases, and enterprise platforms.
3. Strengths and Weaknesses: Focus on strong learning agility and attention to detail. Frame weaknesses constructibly as an evolving habit of over-verifying code quality.`,
      explanation: 'Oracle looks for highly professional enterprise engineers who value robust scalability and stability.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `2. Basic Programming Questions (Oracle Language Paradigms)

Core language mechanics spanning C/C++, Java, and Python features:
C/C++:
1. What is the difference between C and C++?
2. What is OOP? Explain encapsulation, inheritance, polymorphism, and abstraction.
3. What is the difference between a class and an object?
4. What is the difference between a constructor and a destructor?
5. What is function overloading vs operator overloading?
6. What is the difference between stack and heap memory?
7. What is the difference between a pointer and a reference?
8. What is a virtual function and runtime polymorphism?

Java:
1. What is the difference between JVM, JRE, and JDK?
2. Why is Java platform independent?
3. What is the difference between String, StringBuilder, and StringBuffer?
4. Explain checked vs unchecked exceptions.
5. Explain multithreading basics and Java synchronization.
6. What is the difference between an interface and an abstract class?
7. How does HashMap work internally?

Python:
1. What is the difference between a list and a tuple?
2. What is the difference between deep copy and shallow copy?
3. Explain Python decorators and generators.`,
      answer: `1. OOP Pillars: Encapsulation seals state; Inheritance reuses attributes; Polymorphism allows specialized variants of signatures; Abstraction exposes interface outlines only.
2. Stack vs Heap: Stack handles local bindings with rapid automatic LIFO allocation; Heap provides dynamic block storage managed by compiler references or garbage collectors.
3. HashMap Internal: Uses an array of buckets. Computes key's hashcode, maps to a bucket index. Key-Value pairs are stored in linked nodes (transitioning to red-black trees if threshold is crossed to prevent collision degradation).
4. Java Platform: Bytecode runs on any operational system via JVM mappings.
5. List vs Tuple: Lists are mutable arrays; Tuples are immutable sequence records.`,
      explanation: 'Expect questions regarding memory allocation structures, pointer mechanics, and internal runtime behavior.'
    },
    {
      category: 'Databases',
      difficulty: 'Hard',
      question: `3. DBMS & Oracle SQL Questions (Very Important for Oracle)

Relational storage fundamentals, normalizations, transactions, indexing, and high-performance PL/SQL optimizations:
SQL Basics:
1. What is the difference between DBMS and RDBMS?
2. What is the difference between a primary key and a foreign key?
3. What is normalization? Explain 1NF, 2NF, 3NF, and BCNF.
4. What is the difference between DELETE, DROP, and TRUNCATE?
5. What are the types of joins in SQL?
6. What is the difference between WHERE and HAVING?

Intermediate SQL:
1. What is indexing? Contrast clustered vs non-clustered indexes.
2. Explain ACID transaction properties.
3. What are SQL views, triggers, and stored procedures?
4. What is the difference between UNION and UNION ALL?

Advanced Oracle SQL:
1. Explain Oracle database architecture and tablespace models.
2. What is PL/SQL? Explain cursors and collections.
3. What is the difference between procedures and functions in PL/SQL?
4. Explain Oracle RAC (Real Application Clusters).
5. What is database partitioning?
6. Explain query execution plans and deadlock conditions in Oracle.`,
      answer: `1. DELETE vs DROP vs TRUNCATE: DELETE is a DML command removing specific rows (can be rolled back); TRUNCATE is a DDL command clearing all table pages (fast, no rollback logs); DROP destroys table schema entirely.
2. Clustered vs Non-Clustered: Clustered index defines physical sort order of rows (max 1 per table); Non-clustered creates a separate logical lookup structure mapping to row addresses (many allowed).
3. ACID properties: Atomicity (all-or-nothing), Consistency (integrity schemas), Isolation (independent concurrent scopes), Durability (persisted on disk crash survival).
4. Oracle PL/SQL Procs vs Functions: Functions must return a value and can be embedded in regular SQL statements; Procedures perform actions and return values only through OUT parameters.
5. Oracle RAC: Shared disk configuration where multiple active cluster nodes mount the identical database catalog, sync-ing buffers via Cache Fusion.`,
      explanation: 'Oracle interviews heavily value relational details. Master index architectures, locking types, tablespaces, and multi-node sync configurations.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `4. Data Structures & Algorithms Questions (Oracle Algorithmic Foundations)

Data structure representations, sorting benchmarks, search complexities, and graph algorithms:
Data Structures:
1. What is the difference between an array and a linked list?
2. How do you implement a stack and a queue?
3. What is a circular queue?
4. What is the difference between a binary tree and a binary search tree (BST)?
5. Explain heap, priority queue, and hashing collision handling.
6. What is the difference between BFS and DFS? Explain Trie structures.

Algorithms:
1. Explain Bubble Sort, Merge Sort, and Quick Sort. What are their time complexities?
2. What is the difference between stable and unstable sorting?
3. Implement binary search. Explain dynamic programming basics.
4. Explain Kadane’s Algorithm, Dijkstra’s Algorithm, and Sliding Window technique.`,
      answer: `1. Stable Sorting: Preserves relative ordering of duplicate elements (e.g., Merge Sort). Unstable (e.g., Quick Sort) may shuffle original relative order.
2. Dijkstra’s Algorithm: Finds single-source shortest paths on weighted positive graphs using a greedy Min-Heap queue in O((V+E) log V) time.
3. Kadane's Algorithm: Linear scan tracking the maximum dynamic sum ending at current index. O(N) time.
4. BST vs Binary Tree: BST maintains strict ordering: left child keys < parent < right child keys. Binary tree has no ordering constraint.`,
      explanation: 'Be ready to write clean pointer adjustments and explain the time/space complexities of sorting algorithms.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `5. Operating Systems & Network Questions (Oracle Core Systems Focus)

System mechanics, processes concurrency, and computer networking schemas:
Operating Systems:
1. What is the difference between a process and a thread?
2. Explain context switching and multithreading challenges.
3. Explain deadlock and list its four conditions.
4. What is the difference between paging and segmentation?
5. What is virtual memory, and how does the OS handle page faults?
6. What is the difference between a mutex and a semaphore?

Computer Networks:
1. Explain the OSI 7-layer model and TCP/IP model.
2. What is the difference between TCP and UDP?
3. How does DNS lookup work? Explain HTTP vs HTTPS.
4. What are subnetting, firewalls, and SSL/TLS basics?`,
      answer: `1. Process vs Thread: Process holds isolated execution spaces; Threads share parent process memory, reducing resource creation costs.
2. Deadlock Conditions: Mutual exclusion, Hold and Wait, No preemption, and Circular wait.
3. Mutual Exclusion: Mutex is locking mechanism owned by a single thread; Semaphore counters process slots (binary semaphore acts like mutex).
4. TCP vs UDP: TCP guarantees byte ordering via SYN/ACK flow control packets; UDP pushes raw packets without connections or ordering overhead.`,
      explanation: 'Oracle SDE tracks demand robust understanding of core multithreading, sockets, memory management, and OSI boundaries.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `6. Frequently Asked Coding Problems (Oracle Practice Selection)

Commonly tested algorithmic coding challenges to practice logic layouts:
[EASY]:
1. Reverse a string.
2. Check whether a string is a palindrome.
3. Generate the Fibonacci series.
4. Find the largest element in an array and remove duplicates.
5. Check whether two strings are anagrams.

[MEDIUM]:
1. Solve the Two Sum problem.
2. Merge two sorted arrays.
3. Find the longest substring without repeating characters.
4. Validate parentheses.
5. Rotate a matrix.
6. Detect a cycle in a linked list.
7. Implement an LRU Cache.
8. Find the Kth largest element.

[HARD]:
1. Find the median of two sorted arrays.
2. Serialize and deserialize a binary tree.
3. Solve the Word Ladder problem.
4. Solve the N-Queens problem.
5. Identify cycles in a directed graph and run Topological Sorting.
6. Solve dynamic programming grids.`,
      answer: `1. Two Sum: Map each element to index: lookup target - value in HashMap. O(N) time.
2. LRU Cache: Put key-pointers in a HashMap pointing to nodes in a custom Doubly Linked List. Relocate accessed references to list head in O(1) time.
3. Cycle Detection: Fast and slow double pointers. Fast jumps 2 steps, slow jumps 1. They collide if a circular loop exists.
4. Merging Arrays: Multi-pointer merge inwards from ends to prevent layout overwrites. O(N + M) time.`,
      explanation: 'Focus on clean variable initialization and boundary safety checks (e.g., null pointers, empty arrays, out-of-bounds indices).'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `7. Cloud, Advanced Oracle-Specific & Security (Oracle OCI Stack)

Cloud-native operations, autonomous scaling, database tuning, and distributed logs:
1. Explain Oracle Cloud Infrastructure (OCI) autonomous databases.
2. Explain Data Guard and RMAN (Recovery Manager) in Oracle Database.
3. What is Oracle GoldenGate? Explain redo logs vs undo logs.
4. Explain Oracle database memory architecture (SGA and PGA).
5. Explain execution plans and performance tuning in Oracle databases.
6. What is the difference between OLTP and OLAP systems?`,
      answer: `1. OCI Autonomous: Fully managed serverless database with automated tuning, patching, security updates, and instant scaling.
2. Redo vs Undo Logs: Redo logs record database transactions for database recovery (roll forward); Undo logs record rollbacks to support transactional consistency (roll backward).
3. GoldenGate: Real-time data integration, capture, and replication platform across heterogeneous transactional databases.
4. SGA vs PGA: System Global Area (SGA) stores shared buffers, execution plans, and caches; Program Global Area (PGA) stores thread-local session and private sorting memory.`,
      explanation: 'Crucial for database SDE and cloud systems tracks. Focus on transactional durability, latency, and global replication.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `8. Behavior, Scenario & Logical Puzzles (Oracle Team Alignment)

Evaluations of cultural practices, conflict coordination, and classic logic scenarios:
Behavioral & Scenario:
1. Tell me about a conflict in your team.
2. Describe a failure and what you learned.
3. How do you debug high-priority production issues?
4. What would you do if your manager disagreed with you?
5. How do you manage work under vague specifications?

Puzzles & Reasoning:
1. Why are manhole covers round?
2. Solving bridge crossing puzzle and water jug puzzle under capacity restraints.
3. Solving egg dropping threshold limit problem.`,
      answer: `1. Team Conflict: Use the STAR model. Frame the issue objectively, focus on product goals, facilitate active feedback, and reach code alignment.
2. Dealing with Failure: Be transparent; describe standard processes, tracing logs, making emergency rollbacks safely, and writing blameless post-mortems.
3. Manhole Cover: A round cover cannot fall through its own circular opening, and is easy to roll.`,
      explanation: 'Demonstrating level-headed prioritization, proactive testing, clarity of communication, and structured spatial analytical skills is key.'
    }
  ],
  'adobe': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `1. HR & Behavioral Questions (Adobe Prep)

Aesthetic sensibility, technical ownership, product orientation, and behavioral practices:
[BASIC]:
1. Tell me about yourself.
2. Why do you want to join Adobe?
3. What do you know about Adobe Creative Cloud suite?
4. What are your strengths and weaknesses?
5. Describe your role in your final-year or project work.

[INTERMEDIATE & ADVANCED]:
1. Describe a failure and how you managed lessons.
2. Handle ambiguous requirements in user-experiences.
3. How do you provide and respond to technical design criticisms?
4. Explain a complex technical concept simply.
5. How would you improve an existing Adobe utility (e.g., Photoshop Web, Acrobat PDF)?`,
      answer: `1. Why Adobe: Connect your interest to Adobe's legacy of bridging deep technical engineering with ultimate artistic workflows. Mention core technologies like PDF specifications, Photoshop Web, and generative ML models like Adobe Firefly.
2. Handling Ambiguity: Start with wireframes or core prototypes. Collect user metrics, establish boundaries, keep modules modular, and iteratively refine based on feedback.
3. Weaknesses: Frame objectively as a keen desire to write highly polished UI micro-interactions, which you balance by monitoring performance budgets.`,
      explanation: "Adobe prioritizes candidate empathy, a keen sense of design aesthetics, precise engineering quality, and focus on user happiness."
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `2. Arrays, Strings & Linked Lists (Adobe DSA Hotspots)

Foundational linear structures, sliding windows, and pointer manipulations:
Arrays & Strings:
1. Two Sum
2. Best Time to Buy and Sell Stock
3. Kadane’s Algorithm
4. Merge Intervals
5. Product of Array Except Self
6. Longest Substring Without Repeating Characters
7. Rotate Array
8. Trapping Rain Water
9. Container With Most Water
10. Next Permutation

Linked List:
1. Reverse Linked List
2. Detect Cycle in Linked List
3. Merge Two Sorted Lists
4. Remove Nth Node From End
5. Copy List with Random Pointer
6. Flatten Linked List`,
      answer: `1. Merge Intervals: Sort by start intervals. Walk through, if current start is less than previous end, merge them by setting previous end to the max of both. O(N log N) time.
2. Longest Substring: Maintain left and right pointers. Track character indices in a map. When duplicate occurs, jump left pointer. O(N) time.
3. Trapping Rain Water: Double pointers converging inwards, tracking max left and right levels. Accumulate water relative to the lower edge. O(N) time, O(1) space.
4. Flatten Linked List: Recursively or iteratively flatten list segments by manipulating child pointers, linking them back to main tail nodes.`,
      explanation: 'Must-know array and list pointers problems. Be prepared to prove runtime, space complexes, and walk through edge scenarios safely.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `3. Trees, Stacks & Graph Networks (Adobe Structural Topics)

Complex collections, priority operations, sorting orders, and layout trees:
Stack & Queue:
1. Valid Parentheses
2. Min Stack
3. LRU Cache
4. Largest Rectangle in Histogram
5. Sliding Window Maximum

Trees & BST:
1. Level Order Traversal
2. Lowest Common Ancestor
3. Diameter of Binary Tree
4. Serialize and Deserialize Binary Tree
5. Validate BST
6. Vertical Order Traversal

Graphs:
1. BFS and DFS
2. Number of Islands
3. Detect Cycle in Directed Graph
4. Dijkstra’s Algorithm
5. Topological Sort & Course Schedule`,
      answer: `1. Validate BST: Traversal passing minimum and maximum bounds down the recursion stack: low < node.val < high. O(N) time.
2. LRU Cache: Combine a custom Doubly Linked List with a HashMap. Moves lookup items to head. Prunes from tail when capacity thresholds are crossed.
3. Course Schedule: Cycle detection in directed graphs using Kahn's topological sort (tracking incoming degrees) or recursive DFS states. O(V + E) time.
4. Largest Rectangle: Use a monotonic stack tracking index bars. Pop when height shrinks, calculating area.`,
      explanation: 'Expect questions regarding graph cycle detections, tree serialization patterns, and heap scheduling queues.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `4. Dynamic Programming (Adobe Algorithmic Optimization)

Complex decision models, knapsack splits, and grid pathways:
1. 0/1 Knapsack
2. Longest Increasing Subsequence
3. Coin Change
4. Edit Distance
5. Longest Common Subsequence
6. Matrix Chain Multiplication
7. Partition Equal Subset Sum`,
      answer: `1. Coin Change (1D DP): Set dp table of size amount+1 to infinity. dp[0] = 0. Iterate: dp[i] = min(dp[i], dp[i-coin] + 1). O(Amount * Coins) time.
2. Edit Distance: 2D Grid DP. Compare characters S1[i] and S2[j]. If match, duplicate diagonal. If mismatch, return 1 + min of insert, delete, or replace. O(M * N) time.
3. Longest Common Subsequence: Check matches in sequence. If matching, add 1. If mismatch, return max(LCS[i-1][j], LCS[i][j-1]). O(M * N) time.`,
      explanation: 'Focus on explaining states transitions, initializing base conditions, and memory optimization options (e.g., sliding rows).'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `5. Advanced Adobe-Specific Engineering Puzzles (Interactive UI & Layer Architectures)

Low-latency canvas manipulation, design of collaborative undo/redo engines, and file synchronicities:
1. Design a Collaborative Document Editing setup (OT vs CRDT).
2. Build an undo/redo manager with fine-grained state tracking.
3. Build a Mini Photoshop-like canvas layer composition stack.
4. Build an Image Compression pipeline (compressing formats dynamically).
5. Design Search Autocomplete with high-velocity typing feedback.
6. What design patterns optimize complex multi-tool graphics applications?`,
      answer: `1. Collaborative Doc Sync: Operational Transformation (OT) uses central server synchronization to mutate user offsets. Conflict-Free Replicated Data Types (CRDTs) assign unique keys to letters, resolving concurrent modifications locally.
2. Undo/Redo System: Uses the Command Pattern. Encapsulate document states changes as Action classes containing 'execute()' and 'undo()' functions, managed in dual stacks.
3. Photoshop Layer Stack: Implements the Composite Pattern. Root is Board, children are Layers. Render by compositing layers from bottom to top using blending shaders on web GPU/WebGL.
4. Auto-Complete (Trie): Use a Trie structure where each node stores top searched terms. Throttle typing keyup queries using a debouncing function of ~200ms.`,
      explanation: 'Highly valued in Adobe desktop/web platforms teams. Focus on rendering cycles, memory footprint, GPU performance, and design patterns.'
    }
  ],
  'cisco': [
    {
      category: 'Programming',
      difficulty: 'Easy',
      question: `1. Programming Fundamentals (Cisco Prep)

Solve and explain core Programming Fundamentals:
1. What is the difference between compiled and interpreted languages?
2. Explain OOP concepts.
3. What is the difference between a stack and a queue?
4. What is recursion?
5. Explain pointers in C/C++.
6. What is the difference between an array and a linked list?
7. What is function overloading?
8. Explain inheritance and polymorphism.
9. What are constructors and destructors?
10. What is the difference between a process and a thread?`,
      answer: `1. Compiled vs Interpreted: Compiled languages (like C/C++) are translated directly into machine code before execution, resulting in high performance. Interpreted languages (like Python/JavaScript) execute line-by-line via a runtime interpreter, offering faster development but slower execution.
2. OOP concepts: Encapsulation (hiding data), Abstraction (simplifying interface), Inheritance (reusing structure), and Polymorphism (many forms of a function or class).
3. Stack vs Queue: Stacks use Last-In-First-Out (LIFO) order with push/pop operations. Queues use First-In-First-Out (FIFO) with enqueue/dequeue.
4. Recursion: A programming technique where a function calls itself to solve smaller subproblems, requiring a base case to prevent stack overflow.
5. Process vs Thread: A process is an independent execution unit with its own memory space. A thread is a lightweight sub-unit that runs within a process, sharing its memory and resources, reducing creation overhead.`,
      explanation: 'Evaluates baseline coding concepts, logical flow understanding and memory paradigm fundamentals.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Easy',
      question: `2. Operating Systems Basics

Focus on essential OS structures:
1. What is a deadlock?
2. Explain virtual memory.
3. What is paging?
4. What is the difference between multitasking and multithreading?
5. What is context switching?
6. What are semaphores?
7. Explain CPU scheduling algorithms.`,
      answer: `1. Deadlock: A condition where two or more processes are blocked forever, each waiting for a resource held by the other. Requires Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.
2. Virtual Memory: An OS technique that allows executing processes to use more memory than physically present on the device by mapping physical addresses to virtual disk partitions (swap spaces).
3. Paging: A memory management scheme that divides virtual memory into same-sized blocks (pages) and physical memory into frames, eliminating external memory fragmentation.
4. Context Switching: The process of storing the state of a CPU process/thread so that it can be restored and resumed later, enabling multitasking.
5. Semaphores: Integer variables used to control access to shared resources by multiple processes in concurrent systems (using wait() and signal() operations).`,
      explanation: 'Critical knowledge for systems engineering tracks. Expect questions about concurrency controls and process scheduling.'
    },
    {
      category: 'Databases',
      difficulty: 'Easy',
      question: `3. Database & SQL Fundamentals

Relational schema management and query formulations:
1. What is the difference between DELETE, DROP, and TRUNCATE?
2. What is normalization?
3. Explain primary key and foreign key.
4. What is the difference between SQL and NoSQL?
5. Write a query to find the second highest salary.
6. What are joins? Explain types of joins in SQL.
7. What is the difference between clustered and non-clustered indexes?`,
      answer: `1. DELETE vs DROP vs TRUNCATE: DELETE is a rollbackable DML command for rows. TRUNCATE is a fast, non-rollbackable DDL table purge. DROP destroys the entire table schema and data.
2. Normalization: A database design process that reduces data redundancy and improves integrity by splitting attributes into smaller tables.
3. Second Highest Salary Query:
SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);
4. Clustered vs Non-Clustered Indexes: A clustered index physically sorts table row storage based on key values (max 1 per table). A non-clustered index maintains a separate pointer catalog addressing row entries.`,
      explanation: 'Relational algebra and schemas form the backbone of storage systems at Cisco enterprise levels.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Easy',
      question: `4. Computer Networks Basics (Cisco Core)

The foundational layers of network routing, addressing, and switching:
1. Explain the OSI model.
2. What is the difference between TCP and UDP?
3. What is an IP address? Contrast IPv4 and IPv6.
4. What is DNS? What is DHCP?
5. Explain routing and switching.
6. What is a MAC address?
7. What is the difference between a hub, switch, and router?
8. What is subnetting? What is NAT?`,
      answer: `1. OSI 7-Layer Model: Physical, Data Link (L2), Network (L3), Transport (L4), Session, Presentation, Application (L7).
2. TCP vs UDP: TCP is connection-oriented, guarantees packet delivery via acknowledgments, and manages flow/congestion control. UDP is a connectionless, low-overhead protocol suitable for real-time video/gaming.
3. Hub vs Switch vs Router: Hub is Layer 1 device broadcasting packets to all ports. Switch is Layer 2 device forwarding packets to specific MAC address targets. Router is Layer 3 device routing packets between distinct IP networks.
4. Subnetting: The practice of dividing a contiguous network range into smaller logical subnetworks to optimize IP usage and restrict broadcast domains.
5. NAT (Network Address Translation): Translates private internal IP addresses to public external IPs, preserving global IPv4 spaces and securing internal hosts.`,
      explanation: 'The fundamental test of Cisco recruitment. Make sure to completely master all Layer 2 and Layer 3 networking standards.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `5. Arrays, Strings & Lists (Cisco Logic)

Practical algorithmic solutions to array, string, and linked list exercises:
Arrays & Strings:
1. Reverse an array and find duplicates.
2. Two Sum and Maximum Subarray Sum (Kadane's algorithm).
3. Rotate an array and check if a string is a palindrome.
4. Find the first non-repeating character and parenthesize checks.

Linked List:
1. Reverse a linked list.
2. Detect a cycle in a linked list.
3. Merge two sorted linked lists.
4. Find the middle node of a linked list.`,
      answer: `1. Maximum Subarray Sum: Kadane's algorithm scans the array, computing the maximum sum ending at local index: max_ending_here = max(arr[i], max_ending_here + arr[i]).
2. Reverse Linked List: Move three pointers consecutively: prev = null, curr = head, next = null. Iterate setting curr.next = prev, prev = curr, curr = next.
3. Cycle Detection: Use Floyd's tortoise and hare algorithm. Fast pointer advances 2 nodes, slow advances 1. If physical loop exists, they eventually collide.
4. Middle Node: Move fast pointer two steps and slow pointer one step. When fast reaches tail, slow is at the middle.`,
      explanation: 'Tests standard linear list structures, sliding windows, and multi-pointer search strategies.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `6. Trees, Graphs & Dynamic Programming (Cisco Advanced Logic)

Structures traversal, priority queues, and dynamic layouts:
Stacks & Queues:
1. Implement a stack using queues.
2. Solve the Balanced Parentheses problem.
3. Implement an LRU Cache.

Trees & Graphs:
1. Explain BFS and DFS tree/graph traversals.
2. Find the height of a binary tree and its Lowest Common Ancestor (LCA).
3. Detect a cycle in a graph and explain shortest path algorithms.

Dynamic Programming:
1. Fibonacci using Dynamic Programming (memoization vs tabulation).
2. Solve the 0/1 Knapsack Problem and Longest Common Subsequence.
3. Coin Change Problem.`,
      answer: `1. BFS vs DFS: BFS uses a Queue to traverse level-by-level. DFS uses a Stack (or recursion) to probe as deep as possible before backtracking.
2. Balanced Parentheses: Push open tags onto stack; pop and verify match when closed tag arrives. Stack must be empty at the end.
3. 0/1 Knapsack: 2D table representing item choices. dp[i][w] = max(val[i-1] + dp[i-1][w-weight[i-1]], dp[i-1][w]). O(N * W).
4. Lowest Common Ancestor (LCA): Walk tree recursively. If node is null, p, or q, return node. Search left and right. If both return non-null, current node is LCA.`,
      explanation: 'Designed to assess deep object tree navigation, recursion, graph structures, and optimal sub-states caching.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: `7. Networking-Focused Cisco Questions

Deep dive into advanced routing, subnet protocols, switching, IP, and handshakes:
1. Explain the ARP protocol.
2. What happens when you type a URL into a browser?
3. What is the difference between HTTP and HTTPS? Detailed SSL/TLS handshake.
4. What is a VLAN? Explain Spanning Tree Protocol (STP).
5. What is BGP? Contrast static and dynamic routing.
6. Explain OSPF, routing tables, and packet switching.
7. Explain TCP congestion control (slow start, congestion avoidance).
8. What is a firewalls, VPN tunnels, and CIDR notation?`,
      answer: `1. ARP (Address Resolution Protocol): Resolves a known Layer 3 IP address to a physical Layer 2 MAC address using broadcast requests.
2. Typing a URL: Browser queries DNS for IP, initiates TCP 3-way handshake, completes SSL/TLS handshake for encryption, sends HTTP GET request, and receives web assets to render.
3. VLAN & STP: VLAN creates separate logical broadcast domains on a switch. STP disables redundant physical paths, preventing loops and broadcast storms.
4. BGP vs OSPF: OSPF is an Interior Gateway Protocol (IGP) using link-state routing inside autonomous systems. BGP is an Exterior Gateway Protocol (EGP) routing traffic between distinct autonomous networks.
5. TCP Congestion Control: Uses slow start (exponential window expansion), congestion avoidance (additive increase), fast retransmit, and fast recovery.`,
      explanation: 'Intermediate level core networking focus. Key for Cisco Core Platforms, IOS, and TAC support roles.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `8. Cisco System & Advanced Network Design

Scale-out Web architectures, software-defined control planes, and security:
System Design:
1. Design a URL shortener, scalable chat room, and low-latency systems.
2. Explain load balancing, caching strategies, and CAP Theorem bounds.
3. Microservices vs monolithic scale tradeoffs.

Advanced Networking & Security:
1. Explain TCP 3-way handshake, packet fragmentation, and MPLS paths.
2. What is Software Defined Networking (SDN)? Explain Layer 2 vs Layer 3 switching.
3. Zero Trust Security paradigms, ACLs, and IDS vs IPS controls.
4. DNS spoofing, man-in-the-middle (MitM) attacks, and port forwarding.`,
      answer: `1. SDN (Software-Defined Networking): Decouples the control plane (calculating paths) from the underlying data forwarding hardware plane, centralizing network management.
2. Layer 2 vs Layer 3 Switching: L2 switching relies entirely on ASICs forwarding packets by MAC address within a single network. L3 switching supports IP routing and packet processing.
3. Zero Trust Model: Assumes all internal and external network requests are potentially hostile, requiring continuous explicit authentication and least-privilege access controls.
4. MPLS (Multi-Protocol Label Switching): Directs data packets using short path labels rather than routing tables, skipping expensive routing table lookups at transit routers.`,
      explanation: 'Core focus for Architect, principal engineer, or lead positions focusing on cloud switching networks.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `9. Cisco Behavioral & Scenario Troubleshooting

Cisco team cultural collaboration, incident resolutions, and network troubleshooting:
Behavioral & HR:
1. Tell me about yourself. Why Cisco? Explain a challenging project.
2. Describe a team conflict and its positive resolution.
3. How do you handle strict project deadlines and critical failures?

Troubleshooting Scenarios:
1. How would you troubleshoot slow corporate network performance?
2. A server on port 80 is unreachable. Outline debugging steps.
3. How does traceroute work? Detail Wireshark packet inspections.
4. Redundancy schemas and failover mechanisms check.`,
      answer: `1. Unreachable Server Diagnostics: Ping to verify physical network availability. Run traceroute to pinpoint the exact failure hop. Run netstat/lsof to ensure the port is active, check firewall logs (ACLs), and inspect DNS resolution.
2. Traceroute: Sends UDP/ICMP packets with incrementing Time-to-Live (TTL) values starting from 1. Each gateway decrements TTL to 0, returning an ICMP "Time Exceeded" packet containing its IP.
3. Wireshark analysis: Capture interface segments; apply packets filters (e.g., ip.addr, tcp.port) to inspect byte flags, sequence packets, or analyze retransmits.`,
      explanation: 'Tests your methodical diagnostic approach, composure, and application of systematic troubleshooting logic.'
    }
  ],
  'nvidia': [
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `1. HR, Behavioral & C/C++ Basics (NVIDIA Onboarding)

Foundational professional topics and C++ language pointers:
HR & Behavioral:
1. Why NVIDIA? Outline your primary technical passion.
2. Describe a difficult challenge or production bug you resolved.
3. Handle tight deadlines with ambiguous system specifications.

C / C++ Basics:
1. What is a pointer? Explain stack vs heap allocation.
2. What is dynamic memory allocation? Contrast malloc() vs new.
3. What is a memory leak? How do you prevent segmentation faults?
4. What is the difference between a structure and a union?`,
      answer: `1. Why NVIDIA: Highlight NVIDIA's transformation from graphics to AI pipelines, Omniverse computing platforms, CUDA programming paradigms, and supercomputing chips.
2. Smart Pointer: Use std::unique_ptr or std::shared_ptr to manage memory references safely, ensuring automatic deallocation when references exit their scope (RAII).
3. Malloc vs New: malloc is a C standard function allocating raw memory which does not invoke constructors. 'new' is a C++ operator allocating typed memory and running constructors.
4. Struct vs Union: Struct components have independent addresses; Union properties share the same starting memory space (size is equal to largest property).`,
      explanation: 'Requires outstanding comprehension of physical memory layouts, heap handles, and clean programming semantics.'
    },
    {
      category: 'Programming',
      difficulty: 'Hard',
      question: `2. Core C++ Systems Programming (NVIDIA Systems Focus)

Advanced C++ paradigms, templates, and cache memory alignment:
Smart Memory & OOP:
1. Explain smart pointers: unique_ptr, shared_ptr, and weak_ptr.
2. Explain Virtual tables (vtable) and runtime polymorphism.
3. Explain RAII (Resource Acquisition Is Initialization).

Concurrency & Memory Layout:
1. Move semantics, copy constructors vs move constructors (std::move).
2. Multithreading, mutex locks, and atomic variables.
3. Memory alignment, cache optimization, false sharing, and placement new.
4. Lock-free programming parameters.`,
      answer: `1. Vtable (Virtual Table): Compiler inserts a hidden vpointer pointing to a lookup table of virtual function addresses for every class incorporating virtual methods. Supports runtime overrides.
2. Move Semantics: Transfer ownership of source dynamic resources directly to destination object without copying, using rvalue references (&&). Saves expensive reallocations.
3. False Sharing: Occurs when threads on distinct processor cores modify independent variables colocated on the identical cache line, triggering expensive cache-line invalidation loops. Avoid by using alignas(64).
4. Atomic Operations: Inter-thread lock-free memory mutations completed in a single assembly cycle, bypassing OS mutex locking overhead.`,
      explanation: 'Crucial for drivers, compilers, gaming, and systems engineering teams at NVIDIA.'
    },
    {
      category: 'DSA',
      difficulty: 'Hard',
      question: `3. Algorithmic Mastery (NVIDIA Practice Set)

Complex structures, string algorithms, sorting, and graph optimization:
1. Two Sum, Maximum Subarray, Merge Intervals, Trapping Rain water.
2. Longest Substring Without Repeating Characters, KMP Pattern Matching.
3. Reverse Linked List, Detect Lists Cycles, implement LRU cache.
4. Merge K Sorted Lists, Binary Tree Traversals, Lowest Common Ancestor.
5. Validate BST, Serialize and Deserialize a binary tree.
6. BFS/DFS, Dijkstra's algorithm, Topological Sort, Union Find.
7. Knapsack Problem, Coin Change, and Dynamic Programming optimization.`,
      answer: `1. KMP Algorithm: Searches for substring pattern in O(N+M) time using an aux array (LPS) that stores length of longest proper prefix matching proper suffix, skipping redundant character comparisons.
2. Dijkstra’s Algorithm: Selects closest node via Min-Priority Queue, relaxing neighboring edges in O((V + E) log V) time.
3. LRU Cache: Combines HashMap with Doubly Linked List for O(1) mutations and lookups, evicting the least recently used tail node when capacity is full.
4. Union Find: Disjoint-set data structure with path compression and union-by-rank. Optimizes topological/connectivity detections to near-constant O(alpha(N)) time.`,
      explanation: 'Focus on writing highly performant code. Be ready to explain CPU cache hits during vector traversals.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Hard',
      question: `4. Operating Systems & Linux Systems Focus

Low-level kernel interactions, thread synchronization, and Linux diagnostics:
Operating Systems Basics:
1. What is the difference between a process and a thread? Explain context switching.
2. Deadlocks, paging, virtual memory, and thread starvation.
3. Mutexes vs semaphores. Solve Producer-Consumer & Readers-Writers structures.
4. Cache coherence and NUMA (Non-Uniform Memory Access) systems.

Linux & System Programming:
1. Explain fork() and exec() syscalls. Zombie and Daemon processes.
2. Pipes, IPC channels, and Signals. Polling vs epoll().
3. Thread models inside Linux and virtual pages mappings.`,
      answer: `1. epoll() vs select(): epoll is an O(1) Linux I/O multiplexer monitoring multiple file descriptors without re-scanning unchanged channels, bypassing select's O(N) lookup penalty.
2. NUMA Architecture: Multiple CPU sockets where each socket has faster access to its local memory banks than remote banks. Optimizations demand thread-local memory binding.
3. System Calls: CPU transitions to kernel mode via hardware interrupts, saving user thread registries to run secure kernel handlers.
4. Zombie child: Process that terminated, but its parent has not yet read its exit status via wait(), occupying an entry in the system process table.`,
      explanation: 'Critical systems track. Clear CPU context management and Linux file systems knowledge is required.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `5. Computer Networks, DBMS & OOPs (Core Engineering)

Inter-process communications, socket parameters, database constraints, and design logic:
Computer Networks:
1. TCP vs UDP, TCP handshakes, congestion controls, and sliding windows.
2. Subnetting, NAT mappings, MTU bounds, packets fragmentations.
3. Layer 2 vs Layer 3 switching, TLS handshakes, routing tables.

DBMS & OOPs:
1. Relational normalization, SQL joins, ACID properties, indexing, deadlock handling.
2. Four Pillars of OOPs, Encapsulation vs Abstraction, overload overriding.`,
      answer: `1. MTU & Fragmentation: Maximum Transmission Unit (MTU) restricts physical packet length (usually 1500 bytes). If packet exceeds MTU, IP layer splits it into multiple fragmentations, reassembling at target.
2. Database Indexing: Speeds up queries using B-Tree files. Clustered index controls physical ordering, while non-clustered provides reference lookup catalogs.
3. TCP Congestion Control: Uses sliding window sizes to adjust delivery rates based on packet drop feedback and ACK timestamps.`,
      explanation: 'Tests computer network diagnostics, reliable connection designs, and standard relational storage structures.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `6. CUDA, GPU Graphics & Hardware Architectures

Highly specialized hardware topics, parallel executions, and CUDA performance:
GPU Foundations:
1. CPU vs GPU architectures. What is CUDA? Highlight parallel execution targets.
2. What are CUDA cores? What is a GPU kernel? What is a Warp (32 threads)?
3. GPU Thread hierarchy: Threads, Blocks, Grid mappings.

GPU Optimizations:
1. Global memory vs Shared memory caching. What is occupancy?
2. Warp divergence conditions and memory coalescing patterns.
3. Shared memory bank conflicts, CUDA Streams, and GPU synchronizations.
4. Tensor Cores, profiling applications (Nsight Systems), and multi-GPU NVLink.`,
      answer: `1. Warp Divergence: Threads in a warp execute the same instruction in lock-step (SIMT). If branch code (if-else) directs threads differently, paths are serialized, drastically lowering occupancy.
2. Memory Coalescing: CUDA threads in a warp access adjacent global memory slots in a single cycle. Maximizes memory bus throughput.
3. Shared Memory Bank Conflict: 32 Banks map memory. If separate warp threads request distinct indexes inside the same bank, access is serialized. Avoid by padding arrays.
4. CUDA Streams: Queue sequences of GPU actions (kernels, memory copies). Different streams run concurrently on hardware, overlapping compute and data transfers.`,
      explanation: 'Essential for NVIDIA GPU Computing, Autonomous Vehicles, CUDA Driver, and Graphics framework candidates.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `7. Modern AI Engineering & System Design (NVIDIA AI Solutions)

Distributed deep learning, quantization speeds, large model architecture, and scalable system layouts:
AI Systems:
1. How do GPUs accelerate AI? Highlight Tensor Cores matrix math.
2. Explain Model Parallelism (tensor Parallelism vs pipeline parallelism).
3. Quantization techniques (FP16, INT8, FP8) and scaling bottlenecks.
4. Memory optimization during training, activation checkpointing, and flash attention.

System Design:
1. Design an LRU Cache, Logger, and distributed caches.
2. Design custom GPU cluster schedulers, elevators, and streaming channels.`,
      answer: `1. Tensor Cores: Specialized execution units that complete mixed-precision matrix multiplication (e.g., FP16 operands, FP32 accumulator) in one clock cycle, accelerating LLM layers.
2. Model Parallelism: Splitting layers across multiple GPUs. Tensor Parallelism splits individual matrix weights across GPUs (using All-Reduce communications). Pipeline Parallelism splits layers sequentially (inter-node pipelines).
3. Activation Checkpointing: Bypasses memory bottlenecks by discarding intermediate activations during forward pass, recalculating them during backward pass. Saves up to 30% VRAM.
4. Quantization (INT8/FP8): Compresses model weight scales, reducing memory footprints and memory bus traffic, utilizing high-velocity integer compute.`,
      explanation: 'Evaluates your capability to architect machine learning hardware clusters, distributed systems, and compiler platforms.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `8. Cybersecurity, Audits & Projects Architecture

Software security standards, exploits, and performance testing profiles:
Cybersecurity:
1. SQL Injection, Cross-Site Scripting (XSS), and Buffer Overflow protections.
2. Symmetric vs Asymmetric encryption, and secure hashing.
3. Firewalls, Privilege Escalation, and auditing using the OWASP Top 10 catalog.

Project Engineering:
1. Explain your personal project's bottleneck sources.
2. Outline decision trees used to select technical packages.
3. Trace and debug memory errors under high-pressure scenarios.`,
      answer: `1. Buffer Overflow: Writing more data into a fixed-length memory buffer than it is sized to handle. Rogue inputs overwrite adjacent stack return addresses, redirecting control flow to bad code. Prevent using safe APIs and compiler flags (ASLR, stack cookies).
2. Symmetric vs Asymmetric: Symmetric encryption uses a single shared key for both encryption and decryption (very fast). Asymmetric uses key pairs: public key to encrypt, private key to decrypt (secure but slower).
3. SQL Injection Mitigation: Use parameterized queries and prepared statements. Never concatenate raw inputs into database queries.`,
      explanation: 'Ensures security auditing competency and structural reasoning behind practical software projects.'
    }
  ],
  'intel': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `1. Basic Level Questions
1. Tell me about yourself.
2. Why do you want to join Intel?
3. What do you know about Intel?
4. What are your strengths and weaknesses?
5. Explain one project from your resume.
6. What programming languages do you know?
7. What are your career goals?
8. Why should we hire you?
9. How do you handle deadlines?
10. Are you comfortable working in teams?`,
      answer: `1. Walk through your educational timeline, key engineering milestones (like systems software or hardware-level projects), and interest in low-level compilation/foundries.
2. Express your drive to work at the physical-digital frontier, joining Intel's industry-leading semiconductor fabrication expansion, architecture scaling, or compiler tooling.
3. Show knowledge of Intel's rich x86/x64 history, CPU generation increments, foundry services (IFS) business model, and research in neuromorphic computing.
4. Highlight meticulous attention to low-level diagnostics as a major strength, and a habit of over-optimizing minor logic routines beyond initial scope limits as a manageable weakness.
5. Highlight your core technical architecture, the hardware/software components you integrated, and metrics showing performance improvement under your layout.
6. List your core languages, such as highly optimized assembly, C/C++, high-level Python, or client-side TypeScript, and explain their use-case bounds.
7. Detail targets of becoming a lead systems architect, designing low-level driver systems, or helping shape firmware frameworks for cloud data centers.
8. Focus on your unique blend of hardware-software curiosity, strong solid computing foundations, and proactive commitment to collaborative engineering.
9. Outline your approach: breaking down deliverables, establishing MVP integration boundaries early on, and highlighting risks to mentors ahead of time.
10. Share enthusiasm for cross-functional teamwork, such as synchronizing software models with hardware specifications and registry constraints.`,
      explanation: 'Assesses basic student background, communication clarity, high-level technical awareness, and operational habits.'
    },
    {
      category: 'Programming',
      difficulty: 'Easy',
      question: `2. Programming & CS Basics
1. Difference between C and C++?
2. What is OOP?
3. Explain arrays and linked lists.
4. Difference between stack and queue?
5. What is recursion?
6. What is a pointer?
7. Explain time complexity.
8. Difference between compile-time and run-time errors?
9. What is multithreading?
10. Explain memory allocation.`,
      answer: `1. C is a procedural language focusing purely on structural design; C++ extends C with native Object-Oriented elements, support for classes, standard template libraries (STL), and overloading.
2. Object-Oriented Programming (OOP) organizes code using four key ideas: Abstraction (hiding implementation metrics), Encapsulation (securing data states), Inheritance (sharing base models), and Polymorphism (flexible overrides).
3. Arrays are contiguous physical blocks of memory supporting O(1) index lookups but are hard to resize; Linked Lists use individual nodes joined through pointers, enabling quick O(1) insertions at the cost of O(N) sequential search times.
4. Stack operates as a Last-In-First-Out (LIFO) container using push and pop on a local top pointer; Queue operates as a First-In-First-Out (FIFO) buffer managing enqueue on back and dequeue on front.
5. Recursion is a programming style where a function calls itself, building up stack frames until it hits a specified terminal base condition.
6. A pointer is a special variable whose value is the exact physical or digital memory address of another resource in RAM.
7. Time complexity analyzes an algorithm's performance growth relative to increase in input size, typically represented using asymptotic Big O labels.
8. Compile-time errors are syntax or type mismatch check warnings caught during source compilation; Run-time errors are active execution logical crashes (e.g., division by zero, null ref).
9. Multithreading enables a program process to separate its execution into multiple concurrent threads of flow, allowing parallel compute over multi-core dies.
10. Memory is structured into Static (globals determined at compile time), Stack (fast, automatic, local compiler-managed scopes), and Heap (flexible, manual, dynamic allocations using malloc/new).`,
      explanation: 'Evaluates fundamental language selection metrics, basic data structures, runtime stacks, and pointer control.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `3. DBMS Questions
1. What is normalization?
2. Difference between SQL and NoSQL?
3. What is a primary key?
4. Explain joins in SQL.
5. What is indexing?
6. Difference between DELETE and TRUNCATE?
7. What is a transaction in DBMS?`,
      answer: `1. Normalization is the structured process of organizing tables and attributes in a relational database to minimize logic redundancy and prevent update anomalies.
2. SQL databases rely on structured layouts, primary-foreign schemas, and ACID transactions; NoSQL databases handle flexible, unstructured datasets (e.g., key-value, graph, document models) scaling horizontally.
3. A primary key is a unique constraint identifier indexing rows inside a database; a foreign key links table rows to express referential ties.
4. Joins match tables: INNER JOIN yields matches present in both databases; LEFT JOIN forces all rows from left side; RIGHT JOIN is reciprocal; FULL JOIN contains any match.
5. Indexing creates efficient search trees (B-Trees) mapping index properties to avoid slow full-table scans, trading write speed for faster read executions.
6. DELETE is a fine-grained DML command removing targeted rows based on WHERE parameters (generates rollback logs); TRUNCATE is a fast DDL action discarding all data pages entirely without individual row logging.
7. A transaction represents an atomic sequence of operations executing as a discrete logical unit of work, bounded safely by ACID properties.`,
      explanation: 'Assesses relational schemas, query planning efficiency, transactional durability, and storage engine types.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `4. Operating Systems Questions
1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain scheduling algorithms.
5. What is virtual memory?
6. Difference between paging and segmentation?
7. What happens when a program executes?`,
      answer: `1. A process is an active executing instance of a computer program, packaged with its isolated virtual memory mappings, registers, and resources.
2. A process is a fully isolated resource container; a thread is a lightweight path of execution running inside a parent process, sharing its memory and resources.
3. A deadlock is an execution stall where threads are stuck in a circular block, waiting for locks held by each other. It requires Mutual Exclusion, Hold-and-Wait, No Preemption, and Circular Wait.
4. CPU schedulers dispatch threads: First-Come-First-Serve (FIFO), Shortest Job First (minimizing latency), Priority-Based, and Round-Robin (allocating uniform time-slices).
5. Virtual Memory maps the physical RAM addresses to separate logical limits, utilizing disk swap files to pretend process spaces are larger than real hardware capacity.
6. Paging splits memory into fixed, identical-sized page frames; Segmentation splits physical layouts into variable-sized logical regions representing classes/functions.
7. The OS loader parses the file headers, allocates virtual memory spaces, copies the compiled machine code into RAM, sets program registers, and directs execution to the entry point.`,
      explanation: 'OS pipelines, scheduling designs, concurrent locks, and basic layout mapping.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: `5. Networking Questions
1. What is TCP/IP?
2. Difference between TCP and UDP?
3. Explain OSI model.
4. What is DNS?
5. What is HTTP vs HTTPS?
6. What is subnetting?
7. Explain packet switching.`,
      answer: `1. TCP/IP is the foundational suite of protocols standardizing network communications, dividing routing pathways into nested, addressing headers.
2. TCP provides reliable, ordered data delivery using sliding window ACK tracking; UDP provides fast, direct, lightweight datagram streams without handshakes.
3. The OSI model splits communication into 7 logical levels: Physical, Data Link, Network, Transport, Session, Presentation, and Application.
4. DNS (Domain Name System) translates human-readable web domains into physical IP addresses required for routing headers.
5. HTTP routes plain payload files; HTTPS wraps traffic inside a secure TLS/SSL protocol check, maintaining confidential key handshakes.
6. Subnetting is the practice of dividing a physical network address range into smaller, logical subnet partitions to limit broadcast storms and optimize routes.
7. Packet switching slices data streams into independent, addressed pack fragments, routing them dynamically before sorting them back together at the destination.`,
      explanation: 'Network packet flow, OSI hierarchies, transport layer behaviors, and routing configurations.'
    },
    {
      category: 'Aptitude',
      difficulty: 'Easy',
      question: `6. Aptitude/Logical Questions
1. Find missing numbers in sequence.
2. Probability and percentage problems.
3. Logical puzzles.
4. Coding pattern questions.
5. Time and work problems.
6. Speed and distance problems.`,
      answer: `1. Solve number sequences by writing out first-order and second-order differences or observing geometric multiplier ratios.
2. Solve probability by dividing favorable outcomes by total sample points; calculate percentage shifts relative to original baseline factors.
3. Solve logical puzzles by systematic deduction, separating known variables, or applying truth tables.
4. Predict outputs of loops and array index increments by dry-running step values in your head or scratchpad.
5. Solve time-and-work problems by adding work-rates as fractions (e.g., A does 1/X of project daily, B does 1/Y, together they do 1/X + 1/Y).
6. Speed is distance divided by time. Utilize relative velocities to calculate collision timelines based on vehicle directions.`,
      explanation: 'Evaluates logical speed, arithmetic reasoning under constraints, and numerical calculations.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `7. Coding Questions
1. Reverse a string.
2. Find palindrome.
3. Fibonacci series.
4. Bubble sort implementation.
5. Find duplicates in array.
6. Prime number checking.
7. Binary search.
8. Reverse linked list.
9. Find largest element in array.
10. Check balanced parentheses.`,
      answer: `1. Use two pointers starting at opposite ends of the string, swapping characters progressively inward until they meet.
2. Compare outer limits inward, asserting character equality across symmetric index lines of the text.
3. Write an iterative loop calculating subsequent Fibonacci terms in O(N) time and O(1) space, avoiding exponential recursive scaling.
4. Use nested loops swapping adjacent elements if they are out of order, yielding an O(N^2) worst-case performance layout.
5. Cycle through the array elements, passing references into a Hash Set to catch any duplicate occurrences in a single O(N) linear scan.
6. Validate prime qualities by testing potential divisors from 2 up to the square root of the target integer.
7. Probe a sorted array by checking the midpoint, cutting the logical search frame in half each iteration for O(log N) lookup speeds.
8. Iterate list nodes, keeping track of previous, current, and next state references to reverse the link addresses.
9. Run a linear scan across array slots, maintaining a temporal registry value tracking the highest encountered element.
10. Add opening brackets onto an execution Stack, popping and checking balance constraints whenever a matching closing bracket is encountered.`,
      explanation: 'Assesses basic data structures, string operations, sorting overheads, and logical tracking.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `8. Project-Based Questions
1. Explain your project architecture.
2. What was your role in the project?
3. What challenges did you face?
4. Why did you choose this technology?
5. How can your project be improved?
6. Did you use Git/GitHub?
7. What did you learn from the project?`,
      answer: `1. Detail your software/hardware architecture stack, illustrating separate logical layers (e.g., drivers, database APIs, or frontend widgets).
2. Clarify your specific division of coding responsibilities, detailing modules you authored, benchmarks you measured, and systems you merged.
3. Share a concrete bottleneck (e.g., thread deadlock or registry memory collisions), outline how you debugged it, and explain the fix.
4. Defend your stack decisions based on real constraints (e.g., performance thresholds, driver compatibilities, or development velocity features).
5. Outline potential future increments like putting database cache buffers (Redis), writing stronger test validations, or scheduling worker threads.
6. Describe standard team workflows, highlighting feature branches, review PRs, clean conflict resolution steps, and stable merge patterns.
7. Summarize core lessons, including architectural wisdom, better low-level safety protocols, or the value of writing modular documentation.`,
      explanation: 'Assesses project ownership, architectural patterns, problem-solving skills, and team standards.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `9. Behavioral/HR Questions
1. Tell me about a time you faced failure.
2. How do you handle pressure?
3. Describe a conflict in a team.
4. What motivates you?
5. Are you willing to relocate?
6. What are your long-term goals?
7. Describe your leadership experience.
8. Why Intel over other companies?
9. How do you learn new technologies?
10. Do you have any questions for us?`,
      answer: `1. Describe a genuine project setback, how you took accountability, rectified the issue, and what structural guards you put in place to prevent a recurrence.
2. Handle stress systematically: remain calm, focus on measurable data logs, break tasks down into chunks, and communicate status openly.
3. Address team friction with active listening, gathering logical team perspectives, and aligning on consensus based on empirical results.
4. Highlight your motivation in solving hard hardware-software integration problems, improving computing efficiency, and building real-world tools.
5. Express your flexibility to move to new sites or hubs, noting excitement about joining Intel clusters of innovation.
6. Share a career roadmap focused on mastering systems architectures and compiler optimizations, aiming to lead hardware-software projects.
7. Highlight a scenario where you took initiative, aligned your peers, and delivered a project, managing task schedules and technical delivery.
8. Align your career with Intel's role in computing history, standardizing CPU layers, setting open-source benchmarks, and driving semiconductor nodes.
9. Explain your framework: starting with official spec papers, writing minor sandboxed tests, and implementing progressive iterations.
10. Ask intelligent questions like: "How do teams here profile silicon constraints during compiler design?" or "What are the key goals for the IFS division in the coming year?"`,
      explanation: 'Understands candidate personality, emotional intelligence under stress, motivation factors, and leadership traits.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `10. Advanced Level Questions
1. Explain cache memory.
2. Difference between RAM and ROM?
3. What is pipelining?
4. Explain semiconductor basics.
5. What is concurrency?
6. Explain synchronization.
7. What is a race condition?
8. Explain CPU scheduling.
9. What is virtualization?
10. Explain compiler phases.`,
      answer: `1. Cache is high-speed on-die CPU memory divided into L1, L2, L3 levels. Coherence protocols (like MESI) keep values consistent across all processing cores.
2. RAM is volatile, high-capacity runtime storage supporting read/write operations; ROM is non-volatile, read-only memory holding initial startup BIOS instructions.
3. Pipelining executes different stages of instructions (Fetch, Decode, Execute, Writeback) concurrently, boosting CPU instruction throughput.
4. Semiconductors (typically Silicon) conduct electricity selectively based on doping impurities (N-type, P-type), forming physical transistor switches.
5. Concurrency is the management of multiple execution paths simultaneously over time, running either via time-sliced scheduling or across independent multi-cores.
6. Synchronization serializes access to shared resources using locks, mutexes, or semaphores, preventing concurrent threads from modifying the same data at once.
7. A race condition is an execution bug that occurs when several threads read and write variables in an uncoordinated order, leading to unstable output states.
8. CPU scheduling assigns process execution targets onto physical cores, balancing core workloads using priorities, thread affinities, and multi-kernel architectures.
9. Virtualization runs multiple operating systems onto single host machines via a Hypervisor layer that abstracts and slices hardware resources.
10. Compilers compile code in phases: Lexical Analysis (tokens), Parsing (Syntax Trees), Semantic Analysis (typing), Intermediate Code Gen (IR), Optimization, and Code Gen.`,
      explanation: 'Deep silicon designs, architectural caches, multi-core hazards, and hardware-software bounds.'
    }
  ],
  'qualcomm': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `1. Tell me about yourself.
2. Why do you want to join Qualcomm?
3. What do you know about Qualcomm?
4. What are your strengths and weaknesses?
5. Explain your final year/project work.
6. Why should we hire you?
7. What are your career goals?
8. Describe a challenge you faced and how you solved it.
9. Are you comfortable working under pressure?
10. How do you work in a team?`,
      answer: `1. Walk through your technical history, highlighting C/C++ skills, microcontrollers, communication protocols, or system programming.
2. Connect with Qualcomm's cellular modem domination, Snapdragon processor layouts, and embedded IoT frameworks.
3. Highlight Qualcomm's wireless communication leadership, Wi-Fi architectures, 5G protocols, and chip designs.
4. Highlight thorough low-level system profiling as a strength, and sometimes spending too long on micro-optimizations as a manageable weakness.
5. Detail your final year project's architecture, hardware/software integration, and your specific technical contribution.
6. Emphasize your robust C/C++ knowledge, embedded systems competence, and analytical mind.
7. Detail your goal of becoming an embedded software expert, writing low-latency drivers and cellular firmware layers.
8. Apply the STAR method. Showcase how you systematically debugged a core hardware interrupt collision.
9. Detail your stress control rules: staying calm, checking hardware logs objectively, and debugging logical branches.
10. Explain your team habits: active communication, regular Git syncs, documentation sharing, and cross-team empathy.`,
      explanation: 'Qualcomm value systems, wireless industry appreciation, stress tolerance, and cultural fit.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `1. Difference between C and C++?
2. What are pointers?
3. Explain dynamic memory allocation.
4. What is recursion?
5. Difference between stack and heap memory?
6. Explain structures and unions.
7. What is function overloading?
8. What are classes and objects?
9. Explain polymorphism.
10. Difference between compile-time and runtime polymorphism?`,
      answer: `1. C is structured and procedural; C++ adds OOP elements (classes, inheritance, encapsulation) and standard templates (STL).
2. Pointers are low-level variables storing direct physical or virtual memory addresses of other variables.
3. Dynamic allocation allocates heap memory blocks programmatically using malloc/free in C, or constructors in C++ using new/delete.
4. Base case and recursive steps calling itself to break down tasks, requiring stack frame operations.
5. Stacks allocate fast, scoped, OS-managed variables; Heaps handle dynamic, manual memory allocations.
6. Structure fields have distinct memory coordinates; Union elements share the exact same starting address space inside RAM.
7. Overloading enables multiple functions having the identical name but distinct signature parameters to reside concurrently.
8. Classes act as blueprint models defining data fields; Objects represent active allocated instance entities of classes.
9. Polymorphism is a mechanism allowing multiple data types to be processed through a unified interface.
10. Compile-time polymorphism is resolved at build time via overloading; Runtime polymorphism utilizes virtual function tables (V-Tables) on execution.`,
      explanation: 'Compilers layouts, pointer arithmetic, memory management, and C++ V-tables mechanics.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `1. What is a linked list?
2. Difference between array and linked list?
3. Explain stack and queue.
4. What is binary search?
5. Explain sorting algorithms.
6. What is time complexity?
7. Difference between BFS and DFS?
8. Explain hash tables.
9. Reverse a linked list.
10. Detect a cycle in linked list.`,
      answer: `1. A list connecting nodes sequentially via address pointers, avoiding raw chunk allocations.
2. Arrays pack items contiguously for O(1) index access; Linked lists scatter nodes for O(1) element insertions.
3. Stacks enforce First-In-Last-Out boundaries via push/pop; Queues guarantee First-In-First-Out access via enqueue/dequeue.
4. A logarithmic search scheme continuously splitting sorted spaces, completing evaluations in O(log N) operations.
5. Sorting coordinates values: Bubble Sort runs O(N^2); Merge Sort uses divide-and-conquer to maintain O(N log N) performance.
6. Mathematical representation of an algorithm's runtime scaling as input dimensions grow (Big O notation).
7. BFS sweeps coordinates peer-by-peer using queues; DFS explores deeply along target paths using stack frames.
8. Key-value indices mapping records via hashing transforms, resolving bucket collisions via linked chains or contiguous slots.
9. Update pointers iteratively: store references to previous, current, and next elements to reverse link directions.
10. Detect cycle loops using Floyd's Tortoise and Hare algorithm: if pointers intersect, a cycle exists.`,
      explanation: 'Understands common sorting performance, double pointers, lists, and collections lookups.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain mutex and semaphore.
5. What is virtual memory?
6. What is paging?
7. Explain context switching.
8. What is CPU scheduling?
9. Difference between user mode and kernel mode?
10. What happens when a program runs?`,
      answer: `1. A process is an isolated, active system container executing program logic inside a mapped virtual memory container.
2. Processes run inside isolated boundaries; Threads operate as lightweight execution units sharing resource spaces.
3. Deadlocks occur when resources wait circularly under exclusive hold, hold-and-wait, no-preemption, and circular wait conditions.
4. Mutexes are ownership locks; Semaphores act as signaling boundaries managing multiple thread counters concurrently.
5. Virtual memory maps physical RAM limits onto disk-allocated swapping partitions, presenting a contiguous memory block to processes.
6. Paging partitions virtual address spaces into uniform page blocks, mapping them onto physical memory frames.
7. The CPU saves concurrent thread register files and executes specialized kernel routines to swap thread states.
8. CPU schedulers schedule logical thread executions according to priority and timer guidelines.
9. User mode restricts direct CPU access to secure processes; Kernel mode enables absolute access to physical hardware.
10. The OS loader reads file headers, maps virtual memory pages, copies instructions to RAM, sets program register boundaries, and triggers execution.`,
      explanation: 'Context switches overheads, memory translation layers, concurrent hazards, and system security blocks.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: `1. Explain OSI model.
2. Difference between TCP and UDP?
3. What is DNS?
4. What is DHCP?
5. What is subnetting?
6. Explain HTTP and HTTPS.
7. What is a socket?
8. What is packet switching?
9. What is NAT?
10. Explain routing.`,
      answer: `1. Relates communications in 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.
2. TCP guarantees reliable packet streams via window tracking and ACK checks. UDP is fast, connectionless, and lightweight.
3. DNS resolves domain hostnames to IP addresses; DHCP assigns dynamic network configuration to active nodes.
4. Subnetting partitions IP spaces into logical groups. NAT maps private network segments to single public IPs.
5. Sockets represent virtual endpoints bound to specific IPs and ports; Packet switching routes payloads independently.
6. HTTP sends plain-text data; HTTPS encrypts communications with SSL/TLS protocols to ensure confidentiality.
7. A socket is an endpoint node in a network connection, combining an IP address and a physical port number.
8. Packet switching slices payloads into routing packets that travel independently across diverse dynamic pathways.
9. NAT (Network Address Translation) remaps a private IP space into a single public IP to save address footprints.
10. Routing is the computational process of selecting path configurations across packet networks to forward traffic.`,
      explanation: 'Critical domain knowledge for modem, network protocols, Wi-Fi, and 5G divisions.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `1. What is microprocessor vs microcontroller?
2. Explain interrupts.
3. What is embedded system?
4. Difference between RAM and ROM?
5. What is cache memory?
6. Explain ARM architecture basics.
7. What is SPI/I2C/UART?
8. What is pipelining?
9. Difference between hardware and firmware?
10. Explain bootloader.`,
      answer: `1. Microprocessors run raw computational logic; Microcontrollers embed CPU, RAM, and IO controllers on a single die.
2. Interrupts alert the CPU to handle hardware actions immediately, pause current operations, and execute ISR handlers.
3. Embedded systems are combinations of hardware and software designed to perform dedicated functions within systems.
4. RAM is fast, volatile runtime memory; ROM is durable, non-volatile storage holding basic startup drivers.
5. High-speed register caches divided into hierarchical tiers (L1/L2/L3), synchronized across CPU cores.
6. ARM is a low-power RISC processor design utilizing standardized single-cycle instruction pipelines.
7. UART is asynchronous serial; I2C uses dual wires for master-slave arrays; SPI uses high-speed quad-wire pipelines.
8. Pipelining executes instructions in overlapping stages for optimal clock utilization.
9. Hardware represents physical logic gates; Firmware is low-level code directly controlling these registers.
10. A specialized program that initializes physical memory configurations before loading operating system kernels.`,
      explanation: 'Caches on ARM architectures, microcontroller registers, physical interrupts, and bus transceiver registers.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `1. What is normalization?
2. Explain SQL joins.
3. What is primary key and foreign key?
4. Difference between DELETE and DROP?
5. What is indexing?
6. What is transaction?
7. Explain ACID properties.`,
      answer: `1. Normalization organizes database tables to reduce redundancy and improve data integrity (1NF, 2NF, 3NF).
2. SQL Joins merge records from tables: INNER (overlap), LEFT (all left, matched right), RIGHT (all right, matched left), FULL (all records).
3. A primary key uniquely identifies rows in a table. A foreign key links a column to the primary key of another table.
4. DELETE clears rows conditionally (DML, can rollback). DROP deletes the entire table schema and structure (DDL).
5. Indexing creates quick-lookup lookup B-Tree structures on columns to speed queries at the expense of write performance.
6. A transaction is a single logic block containing multiple database commands that must succeed or fail as one unit.
7. ACID guarantees reliable database operations: Atomicity, Consistency, Isolation, and Durability.`,
      explanation: 'Data integrity, transaction locks, relational tables optimization.'
    },
    {
      category: 'Aptitude',
      difficulty: 'Easy',
      question: `1. Number series problems.
2. Probability questions.
3. Puzzles and logical reasoning.
4. Time and work.
5. Speed and distance.
6. Coding aptitude questions.`,
      answer: `1. Identify pattern trends (multipliers, additions, or fibonacci sequences) to calculate subsequent elements.
2. Solve probability questions by dividing target outcomes by the total outcomes of sample spaces.
3. Solve puzzles systematically, using logical division steps or deduction cards.
4. Solve work rate problems by adding inverse fractions of temporal capacities (e.g., A + B work capacity = 1/x + 1/y).
5. Solve speed and distance problems with relative speed math, accounting for directions.
6. Predict exact outcomes of logical bit shifting operations and mathematical index updates.`,
      explanation: 'Quant calculations, analytical logic grids, and math models.'
    },
    {
      category: 'Behavioral',
      difficulty: 'Medium',
      question: `1. Explain your project architecture.
2. What technologies did you use?
3. What was your role?
4. What challenges did you face?
5. How did you debug issues?
6. What improvements can be made?
7. Did you use Git/GitHub?`,
      answer: `1. Detail your microservice or client-server database design, outlining the distinct logical layers.
2. Explain the selected languages, frameworks, databases, and microchips used in your implementation.
3. Walk through your individual programming responsibilities in implementing physical registries, driver APIs, or database pipelines.
4. Describe a concrete performance or logic bottleneck you encountered during design.
5. Explain how you systematically isolated issues using log analysis tools or debuggers.
6. Propose solutions, such as implementing database caches or migrating monolithic architectures to microservices.
7. Detail standard Git workflows, including branch models, code reviews, pull requests, and merge strategies.`,
      explanation: 'Practical systems wisdom, debug strategy skills, and execution ownership.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `1. Explain multithreading.
2. What is synchronization?
3. Explain race conditions.
4. What is memory fragmentation?
5. Difference between RISC and CISC?
6. Explain virtualization.
7. What is DMA?
8. Explain compiler phases.
9. What are system calls?
10. Explain Linux kernel basics.`,
      answer: `1. Multithreading enables executing multiple threads concurrently within a single process to maximize CPU Core usage.
2. Synchronization serializes access to shared resources using locks, mutexes, or semaphores, preventing race hazards.
3. A race condition is an execution bug occurring when multi-thread read/write orders are uncoordinated, yielding garbage values.
4. Internal fragmentation allocates oversized blocks; External fragmentation scatters free cells too widely to fulfill large requests.
5. RISC uses simple, single-cycle, low-power instructions (like ARM). CISC employs complex instruction commands (like x86).
6. Virtualization runs multiple operating systems onto single host machines via a Hypervisor layer that abstracts and slices hardware resources.
7. DMA (Direct Memory Access) allows peripheral subsystems to read/write system RAM directly, bypassing CPU overhead.
8. Compiler phases: Lexical Analysis (tokens), Parsing (Syntax Trees), Semantic Analysis (typing), Intermediate Code Gen (IR), Optimization, and Code Gen.
9. System calls are software exceptions that switch execution from safe user space to privileged kernel space to request OS services.
10. Linux kernel basic parts include process scheduling (IFS/CFS), virtual memory managers, disk file systems, and hardware drivers.`,
      explanation: 'Advanced microarchitecture designs, thread safety, low-level compilation structures.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `1. Reverse a string.
2. Check palindrome.
3. Fibonacci series.
4. Find duplicates in array.
5. Two sum problem.
6. Merge two sorted arrays.
7. Implement stack using queue.
8. Check balanced parentheses.
9. Binary tree traversal.
10. Find maximum subarray sum.`,
      answer: `1. Reverse a string using a two-pointer approach, swapping characters from outer ends inwards.
2. Check palindrome by verifying if character sequences read the same forwards and backwards.
3. Write a loop storing the sum of the preceding two numbers iteratively to generate Fibonacci sequences.
4. Find duplicates in an array quickly in O(N) time using a HashSet to track previously visited values.
5. Search a mapping catalog for (Target - currentElement) to locate indices in a single pass.
6. Maintain double pointers reading sorted arrays and writing the smaller element to a dynamic collection.
7. Rotate first-in queue elements upon subsequent elements' insertions to mirror a LIFO stack interface.
8. Store opening brackets in a stack, popping elements to test balance bounds against incoming closing braces.
9. Perform preorder (root-left-right), inorder (left-root-right), or postorder recursive function calls.
10. Track local running sums and overall maximum totals using Kadane's sliding algorithm.`,
      explanation: 'Practical problem solving speed, standard interview algorithm routines.'
    }
  ],
  'paypal': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `1. Tell me about yourself.
2. Why do you want to join PayPal?
3. What do you know about PayPal?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. Describe a difficult situation you handled.
7. What motivates you?
8. Are you comfortable working in teams?
9. What are your career goals?
10. Where do you see yourself in 5 years?
11. Describe a time you failed.
12. How do you handle stress?
13. Describe a conflict in a team.
14. How do you prioritize tasks?
15. Have you shown leadership before?
16. How do you adapt to new technologies?
17. What would you do if you miss a deadline?
18. Describe a situation where you solved a problem creatively.
19. How do you handle criticism?
20. Why PayPal over other companies?`,
      answer: `1. Briefly summarize your education, technical key achievements in full stack or backend, and current career trajectory.
2. Express your enthusiasm for secure, dynamic FinTech scaling, digital wallets, secure payment gateways, and heavy transactional processing.
3. Discuss PayPal's global presence, active merchant databases, peer-to-peer services (Braintree, Venmo), and commitment to democratizing financial services.
4. Highlight concrete skills like meticulous code reviews or debugging as strengths; mention over-analyzing design edge cases as a weakness.
5. Highlight your strong software development fundamentals, API designs, adaptability to high scaling demands, and cooperative team values.
6. Detail a project bug or resource mismatch using STAR. Show how you held collaborative discussions to reach success.
7. Explain your drive to solve distributed system anomalies, optimize user-facing checkout flows, and deliver reliable payment architectures.
8. State that you thrive in diverse teams by employing open communication, detailed Git descriptions, and code review feedback systems.
9. Outline your target to become a senior backend architect, designing reliable multi-tenant microservices or API platforms.
10. See yourself taking technical ownership of critical checkout subsystems, guiding juniors, and maintaining transaction safety standards.
11. Explain a technical issue, taking responsibility, and establishing automated checks to avoid repeats.
12. Keeping calm, viewing logging trace sheets, and breaking down a problem systematically.
13. Discuss a design disagreement solved by running localized performance benchmarks to decide objectively.
14. Use Eisenhower matrix to group tasks by importance/urgency, aligning with manager priorities.
15. Stepping up to coordinate a project code migration or onboard a junior team member smoothly.
16. Dedicate focused time to build isolated mini-prototypes, studying design docs and API guides.
17. Communicate early with stakeholders, suggest scoped-down alternatives, and create recovery paths.
18. Designing a lightweight customized memory-efficient caching middleware to avoid database overloads.
19. Treat criticism objectively as coaching input, asking clarifying questions to improve code/delivery.
20. PayPal's massive transaction density, commitment to microsecond-scale APIs, and Fintech innovation.`,
      explanation: 'Evaluates team cohesion, FinTech interest, conflict resolution, values and behavior metrics.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `1. Difference between C, C++, and Java?
2. What is OOP?
3. Explain inheritance and polymorphism.
4. What is encapsulation?
5. Difference between abstract class and interface?
6. What is exception handling?
7. What are constructors?
8. Explain memory allocation.
9. Difference between stack and heap?
10. What is multithreading?`,
      answer: `1. C is procedural; C++ compiles to machine code adding OOP features; Java compiles to bytecode running on JVM with garbage collection.
2. Object-Oriented Programming models systems with real-world objects using abstraction, encapsulation, inheritance, and polymorphism.
3. Inheritance lets subclasses reuse parent code. Polymorphism allows a single method to take multiple forms (overriding/overloading).
4. Encapsulation wraps data (properties) and code (methods) together as a single class, hiding internal states via private/protected access.
5. Abstract classes can have state and implemented helper methods; Interfaces are stateless behavioral contracts with abstract signatures.
6. Exceptions handle issues sanely to prevent crashes, rollback incomplete payments, and preserve database consistency.
7. Special methods that initialize a newly allocated object, triggering default configurations or accepting parameters.
8. Dynamic memory allocation allocates memory at runtime from heap surfaces, demanding manual or garbage-collected cleanup.
9. Stacks handle rapid, local scope variable storage sequentially; Heaps manage global block allocations dynamically.
10. Executing multiple concurrent execution streams (threads) inside the same process space to leverage multi-core CPUs.`,
      explanation: 'Verifies robust software structure skills, object layouts, concurrency guards, and exception recovery.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. What is binary search?
5. Explain sorting algorithms.
6. What is time complexity?
7. Reverse a linked list.
8. Detect loop in linked list.
9. Explain trees and graphs.
10. What is hashing?
11. Reverse a string.
12. Find palindrome.
13. Fibonacci series.
14. Find duplicates in array.
15. Find largest/smallest element.
16. Two sum problem.
17. Check balanced parentheses.
18. Merge two sorted arrays.
19. Find missing number in array.
20. Implement queue using stacks.`,
      answer: `1. Arrays offer O(1) index access using contiguous slots; Linked Lists offer O(1) insertions using nodes scattered with pointer references.
2. Stacks are Last-In-First-Out elements; Queues are First-In-First-Out structures, matching sequential service rules.
3. A function calling itself recursively to solve smaller subproblems, requiring a base case to prevent infinite loops and stack overflow.
4. An O(log N) search algorithm on sorted arrays that repeatedly cuts the search interval in half by comparing with the middle element.
5. Algorithmic strategies (QuickSort, MergeSort, HeapSort) to order collections, varying from O(N log N) to O(N^2) complexity.
6. The mathematical evaluation using Big O notation of the number of operations/steps a routine executes as input sizes increase.
7. Reverse list pointers iteratively: track previous, current, and next elements to flip node arrows in a single O(N) pass.
8. Run Floyd's Tortoise and Hare algorithm using fast and slow pointers; if they collide, a cyclic loop exists.
9. Trees are hierarchical, acyclic connected nodes with one root; Graphs are networks of vertices mapped via edges (can contain cycles).
10. Transforming a variable-sized key into a fixed-sized integer index via a hash function, storing records in hash tables.
11. Reverse a string by matching double pointers at both ends and swapping characters inwards.
12. Check palindromes by verifying if characters match when comparing from extremities towards the center.
13. Calculate terms iteratively by adding the two previous numbers, or use memoized recursion.
14. Find duplicate elements in O(N) time with a HashSet to store visited elements.
15. Keep a running track of minimum/maximum variables as you traverse the array in a single O(N) pass.
16. Compare (Target - Element) on lookup using a HashMap to register array indexes in a linear run.
17. Put opening brackets on a stack; pop and check compatibility upon encountered closing brackets.
18. Iterate two pointers across both lists, writing the smaller node to the resulting merged index sequentially.
19. Compute expected arithmetic sum of numbers up to N, then subtract actual element sums to isolate the missing value.
20. Maintain two stacks: push items onto input stack; pop from output stack, transferring all entries from input stack when output is empty.`,
      explanation: 'Practical coding logic, linked lists operations, maps, stacks, and complex sorting analysis.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. What is context switching?
7. Explain CPU scheduling.
8. Difference between multitasking and multithreading?
9. What are system calls?
10. Explain synchronization.
11. What is TCP/IP?
12. Difference between TCP and UDP?
13. Explain OSI model.
14. What is DNS?
15. What is HTTP vs HTTPS?
16. What is a firewall?
17. What is subnetting?
18. Explain sockets.
19. What is REST API?
20. What happens when you open a website?`,
      answer: `1. An active instance of a running program that is fully isolated by the OS with its own memory space, parameters, and files.
2. A process has its separate memory address space; Threads are lightweight sub-runs sharing memory space inside their parent process.
3. A blocking anomaly where multiple tasks hold resources each other needs, freezing tasks permanently.
4. An OS memory management technique mapping virtual addresses onto physical RAM or swap disks to simulate extra memory.
5. Dividing virtual memory space into fixed-sized blocks (pages) to map physical frame chunks accurately, avoiding fragmentation.
6. The CPU saving progress context for a current process/thread to load state and execute another task.
7. Algorithmic scheduling rules (FCFS, Round Robin, SJF) used by OS kernels to switch running threads on CPUs.
8. Multitasking runs multiple individual programs/tasks; Multithreading runs multiple execution paths inside one single application.
9. Safe software interfaces allowing unprivileged user-space programs to request privileged services from the OS kernel.
10. Coordination methods like locks, mutexes, and semaphores ensuring concurrent tasks access shared memory boundaries safely.
11. A suite of standard communication protocols organizing packet transfer layers across digital networks (Internet).
12. TCP guarantees reliable, ordered byte delivery with window control and ACKs; UDP is connectionless, fast, and un-tracked.
13. A 7-layer framework mapping network communications: Physical, Data Link, Network, Transport, Session, Presentation, Application layers.
14. The Domain Name System: a distributed index translating human-readable hostnames to network-routable IP addresses.
15. HTTP transfers request datasets in plain text; HTTPS encrypts that payload with SSL/TLS protocols, protecting communications.
16. A security system monitoring and filtering inbound/outbound network traffic using specific access rule boundaries.
17. Segmenting high-IP ranges into smaller, logical sub-networks to reduce collision bounds and optimize traffic routing.
18. Direct communication endpoints combining local IP addresses and physical ports, establishing programmatic network pipes.
19. A RESTful application interface pattern utilizing stateless connections and standard HTTP methods (GET, POST, PUT, DELETE).
20. DNS looks up the IP, TCP negotiates connections, TLS runs key handshakes, HTTP grabs resources, and the browser builds the DOM.`,
      explanation: 'Process management, scheduler logic, network packet layers, and standard communication models.'
    },
    {
      category: 'System Design',
      difficulty: 'Medium',
      question: `1. What is normalization?
2. Difference between SQL and NoSQL?
3. What is a primary key?
4. Explain joins in SQL.
5. What is indexing?
6. Difference between DELETE, DROP, and TRUNCATE?
7. What are ACID properties?
8. What is transaction management?
9. Explain foreign key.
10. What is database optimization?
11. What is API?
12. Explain client-server architecture.
13. What is load balancing?
14. What is caching?
15. Difference between monolith and microservices?
16. What is cloud computing?
17. Explain scalability.
18. What is authentication vs authorization?
19. What is session management?
20. Explain rate limiting.`,
      answer: `1. Structuring relational tables logically (1NF, 2NF, 3NF) to minimize redundant records and prevent insertion anomaly bugs.
2. SQL databases are relational with strict schemas and join capabilities; NoSQL are non-relational, highly scalable document/key-value charts.
3. A unique relational column that prevents duplicates and identify individual rows, hosting a non-null clustered index constraint.
4. Joins query multiple tables: INNER (matching records), LEFT/RIGHT (matching plus unmatched outer), FULL (all combinations).
5. Fast lookup structures (like B-Trees) built on table columns to accelerate query speeds at the expense of slower write operations.
6. DELETE deletes rows conditionally (can rollback); TRUNCATE empties the table instantly; DROP deletes the entire schema.
7. Properties ensuring reliability: Atomicity (all-or-nothing), Consistency (rules/bounds), Isolation (unseen threads), Durability (persisted).
8. Structuring execution blocks safely utilizing COMMIT and ROLLBACK bounds to transition data across valid states.
9. A table column designed to map a child record to the primary key in another parent table, establishing referential integrity.
10. Techniques including query tuning, proper indexing routes, caching database outputs, denormalizing, or horizontal sharding.
11. Application Programming Interface: structured protocols permitting distinct apps to communicate and request services.
12. A layout partitioning tasks where client devices initiate resource requests and centralized servers compute and return results.
13. Distributing incoming API traffic across a redundant cluster of healthy servers to prevent any node overload.
14. Storing temporary, frequently requested values in fast access memory (Redis, RAM) to bypass slow database lookups.
15. Monoliths run all modules in a single compile block; Microservices break modules into independent, API-connected systems.
16. On-demand delivery of virtual compute, storage, databases, and networks via the internet, charging on use.
17. The capacity of digital systems to scale up (bigger nodes) or scale out (more nodes) under increasing transaction loads.
18. Authentication validates who the user is (credentials, JWT); Authorization decides what permissions they possess (Admin, User).
19. Tracking authenticated client identities across requests with cookies or session keys stored server-side.
20. A protective policy capping the number of incoming API requests allowed from a client within a set timeframe.`,
      explanation: 'Relational design rules, web client models, api verification and system throttle policies.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `1. Explain your project.
2. What technologies did you use?
3. What challenges did you face?
4. What was your contribution?
5. How did you debug errors?
6. Did you work in a team?
7. How can your project be improved?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from the project?
11. Explain multithreading and synchronization.
12. What is deadlock prevention?
13. Explain RESTful services.
14. Difference between SQL and NoSQL databases?
15. What is JWT authentication?
16. Explain distributed systems basics.
17. What is encryption and hashing?
18. Explain HTTPS working.
19. What is Docker?
20. Explain CI/CD basics.`,
      answer: `1. Focus on a main full-stack or backend system, outlining its structure and capabilities.
2. Elaborate on options chosen, like React for layouts, Node/Express for APIs, and Firestore.
3. Discuss details like resolving asynchronous callback hell or handling database scaling.
4. Detail your focus (e.g. building API controllers or configuring security patterns).
5. Using structured logging tracers, reviewing browser inspection cards, and tracing network payloads.
6. Detail division of labor, git branches coordination, and planning sprints.
7. Propose integrating distributed caches, upgrading test coverage, or implementing offline modes.
8. State that you aimed to solve a real-world problem (e.g. helping students study for placements).
9. Explain Git workflows, including branch models, code reviews, pull requests, and merge strategies.
10. Embracing async patterns, keeping database rules secure, and writing clean, mockable unit tests.
11. Multithreading runs paths in parallel; synchronization locks critical regions to avoid race conditions.
12. Enforcing resource timeouts, using total ordering of resources, or running Banker's algorithms.
13. Standard architectural styles mapping operations onto standard HTTP verbs in a stateless manner.
14. SQL scales vertically with strong relations; NoSQL scales out with dynamic schema documents.
15. A stateless token format storing cryptographically signed user payloads to identify sessions safely.
16. Coordinated independent computer nodes interacting via networks to appear as a single system.
17. Encryption is two-way (can decrypt with key); Hashing is one-way (cannot reconstruct original text).
18. Leverages TCP handshakes, TLS verification of certificates, and symmetric symmetric secrets for data.
19. Containerization tool bundling an application and its system dependencies to guarantee consistency.
20. Continuous Integration runs tests automatically; Continuous Deployment pushes validated code to servers.`,
      explanation: 'Evaluates your scalability approach, caching structures, microservice communications, and container management.'
    }
  ],
  'salesforce': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `1. Tell me about yourself.
2. Why do you want to join Salesforce?
3. What do you know about Salesforce?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. What are your career goals?
7. Describe a challenge you faced.
8. How do you handle pressure?
9. Are you comfortable working in teams?
10. What motivates you?
11. Describe a time you failed.
12. How do you handle criticism?
13. Describe a conflict in a team.
14. Tell us about a leadership experience.
15. How do you manage deadlines?
16. What would you do if you disagree with your manager?
17. Describe a problem you solved creatively.
18. How do you adapt to new technologies?
19. Why Salesforce over other companies?
20. What values are important in a workplace?`,
      answer: `1. Walk through your technical history, highlighting cloud apps, CRM configurations, or fullstack designs.
2. Align with Salesforce's leadership in cloud SaaS/PaaS CRM, and their high-performing Ohana culture.
3. Salesforce is the pioneer cloud CRM offering comprehensive platforms spanning Sales, Service, Marketing, and custom App creation.
4. Frame visual precision or deep code coverage as strengths; mention sometimes being reluctant to delegate tasks early as a weakness.
5. Highlight your ability to develop secure modular software, design scalable data schemas, and collaborate constructively.
6. Detail your desire to grow into an expert cloud architect, designing resilient enterprise-scale configurations.
7. Explain a difficult technical bottleneck or misaligned system integration, and how you mapped out a solution.
8. Remaining objective, reviewing logs or specs, and prioritizing efforts systematically.
9. State that you thrive in collaborative environments, sharing ideas and doing code reviews constructively.
10. Building functional, secure applications that solve concrete, high-impact business needs.
11. Share a technical error, taking constructive ownership, and putting in place solid automated guards to avoid recurrence.
12. View criticism as high-value coaching, separating personal emotion to concentrate on quality.
13. Outline a design conflict resolved by writing proof-of-concept prototypes to compare objectively.
14. Stepping up to coordinate a project migration or assisting team peers who are struggling with difficult components.
15. Breaking goals into micro-milestones, flagging potential delays early, and managing key tasks first.
16. Discuss your ideas calmly with data, but respect their final decision to keep delivery unified.
17. Building a custom lightweight local state synchronizer to optimize database traffic.
18. Read official documentation, build a test sandbox, and seek coaching from community guidelines.
19. Highlight multi-tenant architecture challenges, focus on reliable scale, and alignment with Salesforce values.
20. Integrity, transparency, customer success, innovation, equality, and robust team collaboration.`,
      explanation: 'Ensures the applicant has studied Salesforce CRM concepts, values cloud SaaS/PaaS models, and possesses collaborative energy.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `1. Difference between C, C++, Java, and Python?
2. What is OOP?
3. Explain inheritance, encapsulation, and polymorphism.
4. What is abstraction?
5. Difference between abstract class and interface?
6. What is exception handling?
7. Explain constructors.
8. Difference between stack and heap memory?
9. What is garbage collection?
10. Explain multithreading.`,
      answer: `1. C is procedural; C++ adds OOP elements compiling to binary; Java compiles to bytecode on a VM; Python is interpreted and dynamic.
2. Object-Oriented Programming models software as real-world objects using abstraction, inheritance, encapsulation, and polymorphism.
3. Inheritance copies parent methods; Encapsulation hides variables; Polymorphism overrides/loads method behaviors.
4. Abstraction hides complex execution mechanics, only showing essential structural features to users.
5. Abstract classes hold states and helper code; Interfaces dictate stateless, abstract behavior contracts.
6. Processing runtime bugs sanely to prevent total application crashes or uncommitted data states.
7. Special software block methods called during variable initialization to set up objects.
8. Stacks allocate temporary variables sequentially; Heaps manage dynamic blocks manually or via garbage collectors.
9. Automatic background routines identifying and purging unreachable items on the memory heap.
10. Spawning concurrent threads in a single process context to run operations in parallel.`,
      explanation: 'OOP frameworks, memory safety, language runtimes, and background garbage cleaners.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. Explain binary search.
5. Difference between BFS and DFS?
6. Explain hashing.
7. What is time complexity?
8. Explain trees and graphs.
9. Reverse a linked list.
10. Find duplicates in array.
11. Reverse a string.
12. Check palindrome.
13. Fibonacci series.
14. Find largest element in array.
15. Merge two sorted arrays.
16. Two sum problem.
17. Check balanced parentheses.
18. Find missing number in array.
19. Remove duplicates from array.
20. Implement stack using queue.`,
      answer: `1. Arrays are contiguous blocks with O(1) index access. Linked lists link scattered nodes via pointer indices.
2. Stack uses LIFO (last-in-first-out) tracking; Queue relies on FIFO (first-in-first-out) processing lists.
3. A routine calling itself recursively, needing a base case to prevent stack overflow issues.
4. An O(log N) search algorithm on sorted arrays that repeatedly cuts the search interval in half by comparing with the middle element.
5. BFS searches coordinates level by level using a queue; DFS searches deeply using stack frames.
6. Converting arbitrary objects or keys into fixed-size integer slots via a hash function.
7. Measuring how a program's computational steps grow in proportion to input size via Big O notation.
8. Trees are hierarchical, acyclic connected nodes with one root; Graphs are networks of vertices mapped via edges (can contain cycles).
9. Update pointers iteratively: store references to previous, current, and next elements to reverse link directions.
10. Find duplicate elements in O(N) time with a HashSet to store visited elements.
11. Reverse a string by matching double pointers at both ends and swapping characters inwards.
12. Check palindromes by verifying if characters match when comparing from extremities towards the center.
13. Calculate terms iteratively by adding the two previous numbers, or use memoized recursion.
14. Maintain a running max reference, updating whenever a larger element is found during array traversal.
15. Iterate two pointers across both lists, writing the smaller node to the resulting merged index sequentially.
16. Two Sum: Search HashMap for (Target - Element) on insertion; if present, return array indices.
17. Store opening brackets in a stack, popping elements to test balance constraints against incoming closing symbols.
18. Compute expected arithmetic sum of numbers up to N, then subtract actual element sums to isolate the missing value.
19. Feed the array values into a Set, or use a two-pointer approach on sorted arrays to overwrite duplicates.
20. Shift items between queues to maintain LIFO behavior on push or pop operations.`,
      explanation: 'Ensures reliable algorithm parsing, loop designs, lookup bounds, and standard collection mutations.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. Explain context switching.
7. What is CPU scheduling.
8. Difference between multitasking and multithreading?
9. What are semaphores?
10. Explain synchronization.
11. What is TCP/IP?
12. Difference between TCP and UDP?
13. Explain OSI model.
14. What is DNS?
15. Difference between HTTP and HTTPS?
16. What is REST API?
17. What is a firewall?
18. What is subnetting?
19. What is socket programming?
20. What happens when you open a website?`,
      answer: `1. A program in active execution, allocated with independent, private memory boundaries.
2. A process runs fully isolated; Threads share the memory space of their parent process.
3. A state where threads are blocked waiting for resources locked by each other.
4. OS memory trick simulating larger RAM by mapping contents onto swap disk space.
5. Segmenting physical and virtual memory into fixed chunks called pages, curbing external fragmenting.
6. The CPU preserving context states of a current thread to load and execute another.
7. CPU scheduling rules determining which process runs next: Round Robin, SJF, or FCFS.
8. Multitasking handles completely distinct applications; Multithreading runs parallel routines inside one process.
9. Integer variables facilitating process/thread synchronization and mutual exclusion via signal/wait functions.
10. Orchestrating concurrent file/memory writes using lock wrappers to preserve variables safely.
11. A core communications protocol suite managing packet tracking and transfers across websites.
12. TCP provides reliable, ordered data transfers with ACKs; UDP is connectionless and high-speed.
13. Standardized 7-layer networking blueprint mapping physical lines to software application interfaces.
14. A worldwide catalog database mapping user hostnames to specific machine IP addresses.
15. HTTP transfers fields in plain text; HTTPS encrypts payloads utilizing SSL/TLS protocols.
16. Standard architecture using standard HTTP methods for stateless resource transactions.
17. A system screening virtual traffic, blocking suspicious access using strict rulesets.
18. Segmenting IP allocations into smaller, separate groups to optimize resource routing.
19. Developing internetwork endpoints enabling processes to stream records over IPs and Ports.
20. DNS returns IP -> TCP connection opens -> TLS Handshake secures pipe -> HTTP requests page elements -> Browser renders DOM.`,
      explanation: 'Relational database systems, OS process management, and default web routing protocols.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `1. What is cloud computing?
2. Difference between SaaS, PaaS, and IaaS?
3. What is CRM?
4. What is Salesforce CRM?
5. What are Salesforce objects?
6. What is Apex in Salesforce?
7. What is Lightning Framework?
8. Explain Salesforce architecture basics.
9. What are workflows in Salesforce?
10. What is API integration?
11. Explain microservices architecture.
12. What is scalability?
13. Explain RESTful services.
14. What is JWT authentication?
15. Difference between SQL and NoSQL databases?
16. Explain caching.
17. What is load balancing?
18. What is Docker?
19. Explain CI/CD basics.
20. What is distributed computing?`,
      answer: `1. Delivery of on-demand compute, databases, networks, and software via the internet, charging on use.
2. SaaS is completely ready software; PaaS supplies app runtimes; IaaS leases raw infrastructure.
3. Customer Relationship Management: Systems to organize, manage, and optimize customer records and interactions.
4. A popular, cloud-native CRM platform that coordinates sales, service, and marketing operations.
5. Database tables inside Salesforce storing specific attributes (e.g., standard Contacts, or custom objects).
6. A strongly typed, object-oriented, Java-like language that runs custom business logic on Salesforce servers.
7. Salesforce UI development system built on standard Web Components for fast responsive layouts.
8. A secure multi-tenant infrastructure where users share resources safely on a single cloud core.
9. Rules that automate basic actions (e.g. sending alerts or updating values) when specific criteria are satisfied.
10. Dynamic communication links using REST or SOAP APIs to connect CRM processes with external servers.
11. Splitting monolithic logical designs into small, decoupled services running on specialized endpoints.
12. The ability of an app to absorb higher transaction loads by building horizontal/vertical server additions.
13. Standard architectural styles mapping operations onto standard HTTP verbs in a stateless manner.
14. Stateless tokens storing cryptographically signed user payloads to identify sessions safely.
15. SQL relies on tabular, relational database schemas; NoSQL implements flexible, horizontal document/key schemas.
16. Storing frequently run query data in fast RAM resources to avoid slow disk lookups.
17. Spreading incoming requests across a group of duplicate servers to prevent overloads.
18. Containerization tool bundling an application and its system dependencies to guarantee consistency.
19. Pipelines that test, build, and deploy new codebase versions to production servers automatically.
20. Clustered network computers collaborating to process queries or carry out computational jobs.`,
      explanation: 'Cloud multi-tenant architectures, PaaS integrations, enterprise database patterns, and modern service topologies.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `1. Explain your project.
2. What technologies did you use?
3. What challenges did you face?
4. What was your role?
5. Did you work in a team?
6. How did you debug issues?
7. What improvements can be made?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from your project?
11. What is normalization?
12. Difference between SQL and NoSQL?
13. Explain SQL joins.
14. What is indexing?
15. What is a primary key and foreign key?
16. Difference between DELETE, DROP, and TRUNCATE?
17. What are ACID properties?
18. What is database optimization?
19. Explain views in SQL.
20. What is transaction management?`,
      answer: `1. Outline a main fullstack or backend coding project, explaining its architecture and goals.
2. Detail choices, like React or TypeScript for frontend, and Node/Express with Firebase.
3. Detail resolving a difficult state mismatch, handling database security, or managing async flows.
4. Detail your focus (e.g. building API controllers or configuring security patterns).
5. Explain collaboration, dividing tasks, review habits, and Git synchronization.
6. Using structured logging tracers, reviewing browser inspection cards, and tracing network payloads.
7. Suggest implementing distributed caches, upgrading test coverage, or implementing offline modes.
8. State that you aimed to solve a real-world problem (e.g. helping students study for placements).
9. Explain Git workflows, including branch models, code reviews, pull requests, and merge strategies.
10. Embracing async patterns, keeping database rules secure, and writing clean, mockable unit tests.
11. Structuring relational tables logically to minimize redundant records and prevent anomalies.
12. SQL uses strict schemas and tables; NoSQL uses flexible dynamic documents and key-value pairs.
13. Joins query multiple tables: INNER (matching records), LEFT/RIGHT (matching plus unmatched outer).
14. Fast lookup structures (like B-Trees) built on table columns to accelerate query speeds.
15. Primary Key uniquely identifies a row; Foreign Key links a row to another table's Primary Key.
16. DELETE deletes rows conditionally (can rollback); TRUNCATE empties the table instantly; DROP deletes the entire schema.
17. Reliable transactional properties: Atomicity, Consistency, Isolation, and Durability.
18. Optimizing indices, query tuning, using SQL views, or denormalizing tables where necessary.
19. SQL Views are virtual tables populated dynamically by saved, pre-configured queries.
20. Structuring transactional sequences with COMMIT/ROLLBACK to keep database records coherent.`,
      explanation: 'Evaluates your direct project ownership, collaborative workflow history, and DBMS relational understanding.'
    }
  ],
  'uber': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `Basic HR Questions

1. Tell me about yourself.
2. Why do you want to join Uber?
3. What do you know about Uber?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. What motivates you?
7. Describe a challenge you faced.
8. How do you handle pressure?
9. Where do you see yourself in 5 years?
10. Are you comfortable working in teams?

---

Behavioral Questions

1. Describe a conflict in a team.
2. Tell us about a time you failed.
3. How do you prioritize tasks?
4. Describe a leadership experience.
5. How do you handle criticism?
6. Describe a situation where you solved a problem creatively.
7. What would you do if you miss a deadline?
8. How do you adapt to new technologies?
9. Why Uber over other companies?
10. What type of work environment do you prefer?`,
      answer: `HR & BEHAVIORAL SOLUTIONS:

1. Tell me about yourself: Walk through your engineering journey, highlight your work on scalable backends/polished interfaces, and align with the role requirements.
2. Why Uber: Pitch your passion for high-throughput networks, low-latency microservices, real-time dispatch systems, and solving large geospatial routing problems.
3. What do you know: Uber is a global transportation powerhouse managing mobility, delivery, and freight via complex dynamic matching, routing, and pricing models.
4. Strengths & Weaknesses: Present technical thoroughness as a strength, and taking too long to configure exhaustive unit tests before shipping as a weakness.
5. Why hire: Highlight your strong algorithmic problem-solving skills, interest in high-concurrency systems, and commitment to code quality.
6. Motivation: Driven by optimizing CPU bounds, building beautiful user experiences, or solving tricky distributed state synchronization bugs.
7. Challenge faced: Share a technical memory leak or tricky bug diagnosis using the STAR model, highlighting ownership and systemic prevention.
8. Pressure: Stay structured, analyze monitoring metrics or error traces, partition problems, and communicate clearly.
9. Five years: Aspire to grow into a senior architect overseeing core transit logistics dispatch, payments, or mobile interface squads.
10. Team player: Value diverse perspectives, constructive code reviews, structured API contracts, and active collaborative documentation.
11. Team conflict: Discuss resolving a design disagreement by building quick localized benchmarks to decide objectively.
12. Failure: Detail a performance bottleneck or missed deadline, taking full personal responsibility and instituting automation to resolve.
13. Prioritization: Filter items via the Eisenhower matrix, and align expectations periodically with project coordinators.
14. Leadership: Coordinated task handoffs during a backend migration, removing developer blockers and ensuring smooth integration.
15. Criticism: Treat feedback as an objective diagnostic tool to elevate coding craft and build better APIs.
16. Creative solution: Implemented lightweight local caching on client state to minimize API calls and server pressure.
17. Missed deadline: Give stakeholders proactive heads-up, explain the bottlenecks, and outline a realistic, prioritized delivery timeframe.
18. New tech: Read documentation, create isolated sandboxes, and inspect open-source implementations to learn best practices.
19. Why Uber: Uber operates at unprecedented physical scales and microsecond-latencies, presenting unmatched scale-engineering challenges.
20. Work environment: A fast-paced, highly collaborative, and transparent atmosphere where trust is high and performance matters.`,
      explanation: 'Evaluates personal leadership style, pressure handling, and alignment with high-performance engineering culture.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `Programming Questions

1. Difference between C, C++, Java, and Python?
2. What is OOP?
3. Explain inheritance and polymorphism.
4. What is encapsulation?
5. Difference between abstract class and interface?
6. What is exception handling?
7. Explain multithreading.
8. Difference between stack and heap memory?
9. What is garbage collection?
10. What are pointers?`,
      answer: `PROGRAMMING SOLUTIONS:

1. C is compiled and procedural; C++ adds OOP and low-level memory; Java compiles to bytecode on a Virtual Machine (JVM); Python is dynamic, interpreted, and fast to read/write.
2. Object-Oriented Programming (OOP) is a framework modeling software after real objects, centering on Encapsulation, Inheritance, Polymorphism, and Abstraction.
3. Inheritance permits subclasses to inherit behaviors of parent classes. Polymorphism lets subclasses override method implementations (dynamic binding).
4. Encapsulation hides private object state data behind structured public methods, ensuring data integrity across caller APIs.
5. Abstract classes can carry non-static state and specify partial implementations; Interfaces are stateless structural action contracts.
6. Exception handling intercepting and recovering from errors gracefully using try-catch blocks to prevent thread/app crashes.
7. Multithreading is spawning multiple lightweight execution threads in a single process boundary to utilize multi-core CPU capabilities.
8. Stacks manage fast, contiguous, local-scoped variable frames; Heaps handle large, dynamic, programmatically allocated memory blocks.
9. Garbage Collection (GC) tracks heap structures, automatically freeing objects that have zero active references.
10. Pointers are low-level memory address coordinates that reference and retrieve values of variables directly.`,
      explanation: 'Language mechanics, runtimes, memory layouts, and OOP design constructs.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `Data Structures & Algorithms

1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. Explain hashing.
5. Difference between BFS and DFS?
6. What is binary search?
7. Explain trees and graphs.
8. What is time complexity?
9. Reverse a linked list.
10. Detect cycle in linked list.

---

Coding Questions

1. Reverse a string.
2. Check palindrome.
3. Fibonacci series.
4. Two sum problem.
5. Merge two sorted arrays.
6. Find duplicates in array.
7. Check balanced parentheses.
8. Find missing number in array.
9. Longest substring without repeating characters.
10. Maximum subarray sum problem.`,
      answer: `DSA & CODING SOLUTIONS:

1. Arrays use contiguous memory for O(1) index lookups; Linked lists use scattered nodes chained together via pointers, requiring O(N) traversal.
2. Stacks are Last-In-First-Out structures (push/pop); Queues are First-In-First-Out channels (enqueue/dequeue).
3. Recursion is a clean execution style where a function invokes itself, requiring a robust base-case to prevent stack overflow.
4. Hashing transforms a variable key into a fixed integer slot via a hash function, storing records inside hash tables.
5. BFS explores nodes level-by-level using a queue; DFS explores branches deeply to terminal nodes using a stack or recursion.
6. Binary Search is an O(log N) algorithm on sorted spaces that repeatedly splits the range in half by checking midpoints.
7. Trees are hierarchical, acyclic, connected nodes; Graphs are maps of vertices bound by edges and can contain cycles.
8. Time complexity is a mathematical metric (Big O) of operations performed relative to input scaling.
9. Reverse List: Iterate through nodes, saving 'curr.next', redirecting 'curr.next' to 'prev', advancing 'prev = curr' and 'curr = next'.
10. Floyd's cycle detection: Move slow (1 step) and fast (2 steps) pointers; if they collide, a cycle loop exists.
11. Reverse string: Keep double pointers at extremities, swap characters inwards until they cross inside O(N).
12. Palindrome: Compare outermost characters inward, ensuring they are identical at each step.
13. Fibonacci: Loop dynamically accumulating the sum of the preceding two elements to achieve linear O(N) runtime.
14. Two Sum: Use a HashMap, storing (Target - Element) key-value pairs during a single loop to find indices in O(N).
15. Merge Sorted: Track dual pointers starting at head indexes, choosing the smaller variable to write to the output.
16. Duplicates: Parse array into a HashSet, returning values that trigger search collisions in O(N).
17. Balanced Parentheses: Push open brackets on a stack; pop and verify matches when a closing bracket is encountered.
18. Missing Number: Compute expected formulaic sum [N*(N+1)/2], subtracting current element sums to locate the missing integer.
19. Longest Substring: Use a sliding window with a HashMap tracking char indexes, shrinking the left bounds on duplicate character presence.
20. Maximum Subarray: Keep dynamic rolling sums, resetting to zero on negative thresholds and tracking global maximums (Kadane's algorithm).`,
      explanation: 'Algorithmic efficiency, sliding windows, stack validation, tree/list traversals, and pointer management.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `Operating Systems Questions

1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. What is context switching?
7. Explain CPU scheduling.
8. What are semaphores?
9. Difference between multitasking and multithreading?
10. Explain synchronization.

---

Networking Questions

1. What is TCP/IP?
2. Difference between TCP and UDP?
3. Explain OSI model.
4. What is DNS?
5. Difference between HTTP and HTTPS?
6. What is REST API?
7. What is a firewall?
8. What is subnetting?
9. What is socket programming?
10. What happens when you type a URL in browser?`,
      answer: `OS & NETWORKING SOLUTIONS:

1. A process is an isolated active execution sandbox of a program, carrying private memory, assets, and OS descriptors.
2. A process has isolated memory; Threads are execution branches running inside a process model, sharing heap spaces.
3. Deadlock occurs when multiple threads/processes are locked infinitely, waiting for resources occupied by one another.
4. Virtual memory maps physical RAM bounds onto disk swaps, optimizing process execution sizes.
5. Paging splits memory ranges into fixed blocks (pages), reducing external scatter/fragmentation.
6. Context switching saves register values of active threads/processes on CPUs to load and swap context to secondary tasks.
7. CPU scheduling refers to policies (FCFS, Round Robin, SJF) used to distribute CPU cycles across processes.
8. Semaphores are integer registers running atomic operations (wait/signal) used to coordinate shared resource slots.
9. Multitasking runs multiple individual programs concurrently; Multithreading runs parallel paths inside one program.
10. Synchronization utilizes mutexes/locks to coordinate resource modifications, preventing race conditions.
11. TCP/IP is the foundational protocol suite (Transmission Control/Internet Protocol) managing internet routing and connections.
12. TCP ensures reliable, sequential, verified packet delivery; UDP is connectionless and low-overhead for real-time streams.
13. OSI Model is a 7-layer hierarchy mapping communication steps: Physical, Data Link, Network, Transport, Session, Presentation, Application.
14. DNS is a distributed dictionary resolving human-readable names to physical target IP addresses.
15. HTTP transmits plain text; HTTPS encrypts payloads using SSL/TLS to prevent interception and manipulation.
16. REST API is a stateless architecture referencing and modifying server assets using default HTTP verbs.
17. A firewall is a network filter that monitors incoming/outgoing traffic, blocking unauthorized access.
18. Subnetting splits massive IP subnet allocations into smaller, isolated networks to improve security and routing efficiency.
19. Socket programming establishes IP-and-port boundaries to exchange streams/datagrams between hosts across networks.
20. Typing URL: DNS resolves IP -> TCP handshake opens pipe -> TLS secure channel negotiated -> HTTP requested -> Browser parses and renders DOM.`,
      explanation: 'Operating system scheduling, thread coordination, socket interfaces, and transport architectures.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `DBMS Questions

1. What is normalization?
2. Difference between SQL and NoSQL?
3. Explain joins in SQL.
4. What is indexing?
5. Difference between DELETE, DROP, and TRUNCATE?
6. What are ACID properties?
7. What is transaction management?
8. Explain primary key and foreign key.
9. What is database optimization?
10. What are stored procedures?`,
      answer: `DATABASE MANAGEMENT SOLUTIONS:

1. Normalization is tabular structuring (1NF, 2NF, 3NF) of a schema to eliminate data redundancy and prevent update anomalies.
2. SQL databases use fixed schemas and relational tables; NoSQL databases offer flexible, schemaless documents and scale horizontally.
3. SQL Joins merge tables: INNER matches occurrences; LEFT returns matches plus unmatched left rows; FULL retrieves everything.
4. Indexes are speed indexes (like B-Trees) built on columns to accelerate queries, sacrificing raw write throughput.
5. DELETE clears rows conditionally (can rollback); TRUNCATE drops all rows instantly; DROP deletes the entire table schema.
6. ACID ensures transactional integrity: Atomicity, Consistency, Isolation, and Durability.
7. Transaction management coordinates safe transactional boundaries (using COMMIT/ROLLBACK) to prevent split states.
8. Primary Key uniquely designates a row; Foreign Key links a row to another table's Primary Key.
9. Optimization encompasses query tailoring, query profiling, columns indexing, caches integration, schemas partition, or sharding.
10. Stored Procedures are pre-compiled SQL scripts stored and executed on database servers to minimize network overhead.`,
      explanation: 'DBMS normalization, joins, caching, query tailoring, indexing, and transactional boundaries.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `System Design Questions

1. Design a ride-booking system like Uber.
2. How would you design a URL shortener?
3. Explain scalability.
4. What is load balancing?
5. What is caching?
6. Difference between monolithic and microservices architecture?
7. How does real-time location tracking work?
8. What is database sharding?
9. How would you design a notification system?
10. Explain distributed systems basics.`,
      answer: `SYSTEM DESIGN SOLUTIONS:

1. Uber Design: Coordinate mobile coordinates to Geospatial Indexes (H3) streaming to a Dispatcher via Redis and Kafka queues.
2. URL Shortener: Map URLs into short strings using Base62 encoding, utilizing a relational metadata datastore and caching hot routes in Redis.
3. Scalability: The systems capability to scale resources to tolerate more load: Vertically (larger nodes) vs Horizontally (more nodes).
4. Load Balancing: Distributing ingress payloads evenly across pools of identical servers to isolate bottlenecks and prevent downtime.
5. Caching: Saving frequently queried records in fast memory layers (e.g., Redis, in-memory caches) to avoid heavy DB scans.
6. Monolith vs Microservices: Monoliths pack everything inside a single code unit; Microservices distribute features into isolated services.
7. Real-Time Tracking: Clients stream GPS coordinate frames via WebSockets/gRPC; dynamic location servers update geo-grids (H3).
8. Database Sharding: Horizontal database partitioning splitting table rows across database nodes by a shard key (e.g., city).
9. Notification System: Push alerts into task queues (Kafka/RabbitMQ); worker fleets transform and dispatch via Apple/FCM gateways.
10. Distributed Systems: Coordinated machines passing messages via networks to complete unified tasks with high availability.`,
      explanation: 'Geospatial indexing, pub-sub messaging, horizontal partitioning, caching strategies, and proxy layers.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `Project-Based Questions

1. Explain your project architecture.
2. What technologies did you use?
3. What was your role?
4. What challenges did you face?
5. How did you debug issues?
6. Did you work in a team?
7. What improvements can be made?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from your project?

---

Advanced Questions

1. Explain multithreading and synchronization.
2. What is race condition?
3. Explain RESTful services.
4. Difference between SQL and NoSQL databases?
5. What is JWT authentication?
6. Explain Docker and containers.
7. What is CI/CD?
8. Explain message queues.
9. What is eventual consistency?
10. Explain distributed caching.`,
      answer: `PROJECT & ADVANCED TECHNICAL SOLUTIONS:

1. Project Architecture: Implemented a classic multi-tier app containing a React client, Express API routes, and Firestore databases.
2. Tech Stack: React, Tailwind for styling, Vite compilation, and Firebase SDKs for authentication and cloud records.
3. Role: Acted as full-stack developer with total ownership over state stores, layout styles, routing logic, and data structures.
4. Challenges: Managing asynchronous data updates, securing Firestore path rules, and designing responsive components.
5. Debugging: Browser inspection consoles, breakpoints, network logs, and backend console printing patterns.
6. Teamwork: Practiced agile routines, feature branch workflows, peer code evaluations, and clean collaborative documentation.
7. Improvements: Implementing server-side caching, expanding automated unit tests, and adding offline database sync capabilities.
8. Why this project: Wanted to create a real-life help platform preparing peers for technical placement sequences.
9. Git/GitHub: Leveraged clean commit messages, pull request evaluations, separate feature branches, and resolving merge conflicts.
10. What you learned: Mastered modern asynchronous reactivity, tailwind layouts, database indexing, and server-side logic patterns.
11. Multithreading & Sync: Running multiple tasks inside a single process while leveraging locks/mutexes to coordinate shared resources.
12. Race Condition: When concurrent execution of reading/writing shared memory corrupts values, resolved by atomic gates.
13. RESTful Services: Stateless interfaces structuring API resources cleanly around uniform HTTP methods.
14. SQL vs NoSQL: SQL ensures strong transaction borders; NoSQL scales horizontal datasets smoothly without schema restrictions.
15. JWT: A secure, cryptographically signed compact token that authorizes client identities statelessly on backend routers.
16. Docker: Sandbox technology containerizing software ecosystems to guarantee execution across deployment hosts.
17. CI/CD: Automated integration pipelines compiling, vetting, and deploying updates securely to production clusters.
18. Message Queues: Buffering transaction streams asynchronously (Kafka, RabbitMQ) to decouple microservice backlogs.
19. Eventual Consistency: Distributed database trade-off where updates propagate across nodes, achieving convergence over time.
20. Distributed Caching: Clustering memory nodes (e.g., Redis Cluster) to scale speed and cache coverage across heavy microservices.`,
      explanation: 'Evaluates production deployment workflows, Docker setups, message queues, and project-specific technical leadership.'
    }
  ],
  'atlassian': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `Basic HR Questions

1. Tell me about yourself.
2. Why do you want to join [Atlassian]
3. What do you know about Atlassian?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. What motivates you?
7. Describe a challenge you faced.
8. How do you handle pressure?
9. Where do you see yourself in 5 years?
10. Are you comfortable working in teams?

---

Behavioral Questions

1. Describe a conflict in a team.
2. Tell us about a time you failed.
3. How do you prioritize tasks?
4. Describe a leadership experience.
5. How do you handle criticism?
6. Describe a situation where you solved a problem creatively.
7. What would you do if you miss a deadline?
8. How do you adapt to new technologies?
9. Why Atlassian over other companies?
10. What kind of work culture do you prefer?`,
      answer: `HR & BEHAVIORAL SOLUTIONS:

1. Tell me about yourself: Share your journey as a software developer, detailing your projects, layout crafting, and cooperative philosophy.
2. Why Atlassian: Express your passion for collaboration solutions (Jira, Confluence, Trello) and facilitating developer productivity global scales.
3. What do you know: Atlassian is an absolute titan in enterprise collaboration and agile workflows, championing honesty ("Don't #@!% the customer") and transparency.
4. Strengths & Weaknesses: Acknowledge structural design thoroughness as a strength, and sometimes devoting excess time refining docs as a weakness.
5. Why hire: Highlight your solid fundamentals, strong REST/GraphQL skills, passion for collaboration, and fit with Atlassian values.
6. Motivation: Motivated by creating neat APIs, polishing visual tools, or streamlining team processes.
7. Challenge: Discuss a past tricky production bug or migration issue solved via testing, collaboration, and post-mortems.
8. Pressure: Map priorities clearly, communicate early with system owners, and divide tasks into incremental targets.
9. Five years: Aiming to grow as a technical leader or domain architect, owning critical features of developer collaboration suites.
10. Team player: Value team-first development, open designs, helpful peer reviews, and shared ownership.
11. Team conflict: Resolved a dispute objectively by writing down a Confluence doc weighing pros/cos and performing a localized code test comparison.
12. Failure: Address a missed task target, taking complete responsibility and setting up automated workflows to verify next deployments.
13. Prioritization: Rank tasks via enterprise backlog scoring, aligning expectations proactively with managers.
14. Leadership: Structured a team transition during a system migration, detailing tasks and pair-programming to resolve developer blockers.
15. Criticism: Treat feedback as an invaluable diagnostic opportunity to refine engineering craft and delivery.
16. Creative solution: Crafted a lightweight client-side state synchronizer to optimize response times and decrease server load.
17. Missed deadline: Provide visibility to stakeholders early, describe the bottlenecks, and map out a structured alternative delivery plan.
18. New tech: Study documentation, establish diagnostic sandboxes, and inspect community open-source implementations.
19. Why Atlassian: Atlassian builds the very tools that define modern agile engineering, scaling transparency and agility globally.
20. Work culture: An open, transparent culture that values empathy, customer success, and high-performance collaboration.`,
      explanation: 'Evaluates collaboration skills, adherence to company values, and developer productivity focus.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `Programming Questions

1. Difference between C, C++, Java, and Python?
2. What is OOP?
3. Explain inheritance and polymorphism.
4. What is encapsulation?
5. Difference between abstract class and interface?
6. What is exception handling?
7. Explain multithreading.
8. Difference between stack and heap memory?
9. What is garbage collection?
10. What are pointers?`,
      answer: `PROGRAMMING SOLUTIONS:

1. C is procedural and compiled; C++ adds OOP constructs and manual memory controls; Java compiles bytecode targeted for a JVM; Python is a high-level interpreted programming language.
2. OOP organizes software around classes and objects, leveraging encapsulation, inheritance, polymorphism, and abstraction.
3. Inheritance enables subclasses to inherit parent features. Polymorphism lets different subclasses implement behaviors differently.
4. Encapsulation combines vars and functions inside classes, restricting exterior direct access through private property gates.
5. Abstract classes can preserve static properties and helper systems; Interfaces represent stateless method contracts.
6. Exception handling intercepting and recovering from errors using try-catch blocks to prevent system execution failure.
7. Multithreading is spawning virtual concurrent processes in a process memory boundary to maximize CPU throughput.
8. Stacks process local variables sequentially and quickly; Heaps handle larger, dynamic, programmatically allocated memory blocks.
9. Garbage Collection (GC) is a runtime system monitoring heap allocations, purging nodes with zero references automatically.
10. Pointers are variables that store physical or virtual memory addresses of other variables.`,
      explanation: 'Language selection, memory mapping, garbage collection, and object-oriented abstractions.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `Data Structures & Algorithms

1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. What is hashing?
5. Difference between BFS and DFS?
6. Explain trees and graphs.
7. What is binary search?
8. What is time complexity?
9. Reverse a linked list.
10. Detect cycle in linked list.

---

Coding Questions

1. Reverse a string.
2. Check palindrome.
3. Fibonacci series.
4. Two sum problem.
5. Merge two sorted arrays.
6. Find duplicates in array.
7. Check balanced parentheses.
8. Find missing number in array.
9. Longest substring without repeating characters.
10. Find maximum subarray sum.`,
      answer: `DSA & CODING SOLUTIONS:

1. Arrays map elements in contiguous memory blocks with O(1) indices lookups; Linked lists chain scattered nodes via pointers.
2. Stacks are Last-In-First-Out architectures; Queues are First-In-First-Out sequences.
3. Recursion is a dynamic coding structure where functions invoke themselves, requiring a strong base condition to succeed.
4. Hashing inputs translates arbitrary values into integer buckets via a hash function for rapid O(1) collection lookup.
5. BFS explores nodes level by level using a queue; DFS explores target paths deeply to terminal bounds using stacks or recursion.
6. Trees are acyclic, hierarchical networks of nodes; Graphs are maps of vertices bound by edges and can contain cycles.
7. Binary Search is an O(log N) search algorithm on sorted ranges, repeatedly halving the search space.
8. Time complexity maps operation count scaling (Big O) relative to incoming input limits.
9. Reverse List: Mutate pointers iteratively: save 'curr.next', set 'curr.next = prev', shift 'prev = curr' and 'curr = next'.
10. Detect Cycle: Use Floyd's two-pointer strategy (slow/fast pointers); a loop exists if they collide.
11. Reverse String: Maintain double pointers on boundaries, swapping elements inward until they intersect.
12. Palindrome: Compare characters from outer margins inward, verifying equality on symmetric pairs.
13. Fibonacci: Generate values using an iterative loop to aggregate preceding counts, avoiding duplicate recursion stacks.
14. Two Sum: Solve inside O(N) by mapping (Target - Element) key-indices inside an active HashMap during traversal.
15. Merge Sorted: Employ two trackers across both arrays, writing the smaller value to the output list sequentially.
16. Duplicates: Traverse variables into a HashSet, returning those that trigger lookup collisions in O(N).
17. Balanced Parentheses: Store incoming open brackets in a stack, popping and verifying matches when closing symbols occur.
18. Missing Number: Compute expected mathematical sum formula, subtracting actual values to identify the gap.
19. Longest Substring: Slide a variable window across string indices, recording characters in a HashMap and shrinking left bounds on duplicates.
20. Maximum Subarray: Traverse values while updating localized accumulation, resetting below zero and retaining the absolute max.`,
      explanation: 'Verifies data structures, sliding windows, stack operations, recursion limits, and key-value lookups.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `Operating Systems Questions

1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. What is context switching?
7. Explain CPU scheduling.
8. What are semaphores?
9. Difference between multitasking and multithreading?
10. Explain synchronization.

---

Networking Questions

1. What is TCP/IP?
2. Difference between TCP and UDP?
3. Explain OSI model.
4. What is DNS?
5. Difference between HTTP and HTTPS?
6. What is REST API?
7. What is a firewall?
8. What is subnetting?
9. What is socket programming?
10. What happens when you type a URL in browser?`,
      answer: `OS & NETWORKING SOLUTIONS:

1. A process is an isolated active execution sandbox of a program, carrying private memory, assets, and OS descriptors.
2. A process has isolated memory; Threads are execution branches running inside a process model, sharing heap spaces.
3. Deadlock occurs when multiple threads/processes are locked infinitely, waiting for resources occupied by one another.
4. Virtual memory maps physical RAM bounds onto disk swaps, optimizing process execution sizes.
5. Paging splits memory ranges into fixed blocks (pages), reducing external scatter/fragmentation.
6. Context switching saves register values of active threads/processes on CPUs to load and swap context to secondary tasks.
7. CPU scheduling refers to policies (FCFS, Round Robin, SJF) used to distribute CPU cycles across processes.
8. Semaphores are integer registers running atomic operations (wait/signal) used to coordinate shared resource slots.
9. Multitasking runs multiple individual programs concurrently; Multithreading runs parallel paths inside one program.
10. Synchronization utilizes mutexes/locks to coordinate resource modifications, preventing race conditions.
11. TCP/IP is the foundational protocol suite (Transmission Control/Internet Protocol) managing internet routing and connections.
12. TCP ensures reliable, sequential, verified packet delivery; UDP is connectionless and low-overhead for real-time streams.
13. OSI Model is a 7-layer hierarchy mapping communication steps: Physical, Data Link, Network, Transport, Session, Presentation, Application.
14. DNS is a distributed dictionary resolving human-readable names to physical target IP addresses.
15. HTTP transmits plain text; HTTPS encrypts payloads using SSL/TLS to prevent interception and manipulation.
16. REST API is a stateless architecture referencing and modifying server assets using default HTTP verbs.
17. A firewall is a network filter that monitors incoming/outgoing traffic, blocking unauthorized access.
18. Subnetting splits massive IP subnet allocations into smaller, isolated networks to improve security and routing efficiency.
19. Socket programming establishes IP-and-port boundaries to exchange streams/datagrams between hosts across networks.
20. Typing URL: DNS resolves IP -> TCP handshake opens pipe -> TLS secure channel negotiated -> HTTP requested -> Browser parses and renders DOM.`,
      explanation: 'Low-latency operating systems, virtual memory, socket programming, HTTP states, and standard routing.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `DBMS Questions

1. What is normalization?
2. Difference between SQL and NoSQL?
3. Explain joins in SQL.
4. What is indexing?
5. Difference between DELETE, DROP, and TRUNCATE?
6. What are ACID properties?
7. What is transaction management?
8. Explain primary key and foreign key.
9. What is database optimization?
10. What are stored procedures?`,
      answer: `DATABASE MANAGEMENT SOLUTIONS:

1. Normalization is tabular structuring (1NF, 2NF, 3NF) of a schema to eliminate data redundancy and prevent update anomalies.
2. SQL databases use fixed schemas and relational tables; NoSQL databases offer flexible, schemaless documents and scale horizontally.
3. SQL Joins merge tables: INNER matches occurrences; LEFT returns matches plus unmatched left rows; FULL retrieves everything.
4. Indexes are speed indexes (like B-Trees) built on columns to accelerate queries, sacrificing raw write throughput.
5. DELETE clears rows conditionally (can rollback); TRUNCATE drops all rows instantly; DROP deletes the entire table schema.
6. ACID ensures transactional integrity: Atomicity, Consistency, Isolation, and Durability.
7. Transaction management coordinates safe transactional boundaries (using COMMIT/ROLLBACK) to prevent split states.
8. Primary Key uniquely designates a row; Foreign Key links a row to another table's Primary Key.
9. Optimization encompasses query tailoring, query profiling, columns indexing, caches integration, schemas partition, or sharding.
10. Stored Procedures are pre-compiled SQL scripts stored and executed on database servers to minimize network overhead.`,
      explanation: 'Data schema structure, transaction boundaries, indexing cost, joins, and access tuning.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `System Design & Backend Questions

1. What is scalability?
2. Explain load balancing.
3. What is caching?
4. Difference between monolithic and microservices architecture?
5. Explain RESTful APIs.
6. What is database sharding?
7. What is rate limiting?
8. Explain distributed systems basics.
9. What is message queue?
10. How would you design a task management system like Jira?`,
      answer: `SYSTEM DESIGN SOLUTIONS:

1. Scalability: A system capability to grow horizontally (adding more host servers) to sustain higher query volumes gracefully.
2. Load Balancing: Distributing client request flows evenly across healthy container pools via algorithms like Round-Robin.
3. Caching: Saving computed or static records in memory (Redis/Memcached) to bypass slow relational queries.
4. Monolith vs Microservices: Monoliths bundle full codebases together; Microservices decouple blocks into separate API deployments.
5. RESTful APIs: Stateless web services organizing server access around traditional HTTP methods (GET, POST, PUT, DELETE).
6. Database Sharding: Partitioning standard database rows horizontally into distinct storage devices based on keys.
7. Rate Limiting: Protecting API backends by dropping traffic peaks exceeding specific thresholds (e.g. Leaky Bucket algorithmic limits).
8. Distributed Keys: Independent server nodes collaborating together via message coordination to serve unified traffic.
9. Message Queue: Async event messaging channels (Kafka, RabbitMQ) buffering stream processing between microservice systems.
10. Jira Design: Microservice entities managing boards, tickets, and user stories. Cache static tickets in Redis. Synchronize active workspace adjustments dynamically via WebSockets.`,
      explanation: 'Task board scaling, distributed locks, rate limiting, pub-sub systems, and client caching.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `Project-Based Questions

1. Explain your project architecture.
2. What technologies did you use?
3. What was your role?
4. What challenges did you face?
5. How did you debug issues?
6. Did you work in a team?
7. What improvements can be made?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from your project?

---

Advanced Questions

1. Explain multithreading and synchronization.
2. What is race condition?
3. Difference between SQL and NoSQL databases?
4. What is JWT authentication?
5. Explain Docker and containers.
6. What is CI/CD?
7. Explain distributed caching.
8. What is eventual consistency?
9. Explain Kubernetes basics.
10. What is API gateway?`,
      answer: `PROJECT & ADVANCED ATASSIAN SOLUTIONS:

1. Project Design: Built a modern full-stack web application with React components, local routes, and Firestore collections.
2. Tech Choices: Leveraged TypeScript, React hooks, Tailwind for quick custom designs, and Firebase cloud services.
3. Development Role: Full-stack engineer developing fluid UI layouts, local state routing, and DB security permissions.
4. Challenges: Resolving coordinate overlaps, securing read/write locks, and maintaining clean execution on small-screen viewports.
5. Tracking Bugs: Inspected browser console prints, verified API network payloads, and used logging pipelines.
6. Team Coordination: Practiced collaborative agile routines: daily alignments, clean commit targets, and feature branches reviews.
7. Project Improvements: Integrating a Redis caching backend layer, expanding testing models, and implementing offline databases.
8. Motivation: Designed to offer peers a dynamic handbook with answers to build confidence during technical interviews.
9. Git Workflows: Maintained consistent commit logs, created isolated pull branches, and resolved branch conflicts.
10. Learned Outcomes: Mastered handling rich asynchronous request cycles, planning table databases, and responsive CSS styling.
11. Multithreading & Sync: Coordinating concurrent tasks in process memory boundaries to maximize CPU cores safely using locks.
12. Race Conditions: Thread execution conflicts causing memory pollution when multiple workers modify shared values concurrently.
13. SQL vs NoSQL: SQL ensures strong relations and consistency; NoSQL supports horizontal document arrays.
14. JWT: Cryptographically structured session verification tokens for secure and stateless identity propagation over API paths.
15. Docker: Light execution environments packing software layers to ensure identical runtime behavior on any server.
16. CI/CD: Automated validation steps compiling, lint-testing, and deploying code directly under system control.
17. Distributed Cache: Distributing cached keys over clusters (Redis) to bypass single server memory ceilings during peaks.
18. Eventual Consistency: Distributed memory approach where database copies synchronize updates in parallel over time.
19. Kubernetes: Container manager automating deployment scaling and network ingress routing of containerized services.
20. API Gateway: Edge router acting as a single entry block managing authentication, routing, and rate-limiting limits for microservices.`,
      explanation: 'Evaluates enterprise integration, container orchestration, project ownership, and CI/CD operations.'
    }
  ],
  'sap': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `Basic HR Questions

1. Tell me about yourself.
2. Why do you want to join [SAP]?
3. What do you know about SAP?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. What motivates you?
7. Describe a challenge you faced.
8. How do you handle pressure?
9. Where do you see yourself in 5 years?
10. Are you comfortable working in teams?

---

Behavioral Questions

1. Describe a conflict in a team.
2. Tell us about a time you failed.
3. How do you prioritize tasks?
4. Describe a leadership experience.
5. How do you handle criticism?
6. Describe a situation where you solved a problem creatively.
7. What would you do if you miss a deadline?
8. How do you adapt to new technologies?
9. Why SAP over other companies?
10. What kind of work culture do you prefer?`,
      answer: `HR & BEHAVIORAL SOLUTIONS:

1. Tell me about yourself: Present yourself as a robust software engineer focused on building highly scalable enterprise cloud ecosystems, databases, and responsive full-stack applications.
2. Why SAP: Highlight your passion for enterprise software, cloud application programming models, SAP HANA, and systems that power global commerce and businesses.
3. What you know about SAP: SAP is the absolute global leader in enterprise resource planning (ERP) software, powering over 85% of global commerce with high-performance suites like S/4HANA.
4. Strengths & Weaknesses: A key strength is your system logic and clean coding principles. A weakness is spending excessive time on perfect documentations and comments.
5. Why should we hire you: Offer a balanced set of strong programmatic OOP logic, databases skills, systems engineering knowledge, and an eager collaborative drive.
6. Motivation: Motivated by building clean, decoupled services that elegantly coordinate massive datasets and simplify operations for users.
7. Challenge faced: Share a story of a system optimization or feature blocker where you utilized step-by-step diagnostic checks and documentation to successfully solve the problem.
8. Handling pressure: Handle pressure by maintaining a structured checklist, communicating with the team early, and tackling critical blockers iteratively.
9. Five years: Aim to progress into a Senior Systems Architect, contributing to high-performance enterprise engines or cloud computing integration networks.
10. Working in teams: Value clear task ownership, asynchronous developer updates, open constructive evaluations, and clean codebase structures.
11. Team conflict: Resolved a peer technical conflict by documenting pros and cons of both designs, setting benchmarks, and reaching a consensus.
12. Failure: Share an instance where a release failed or bug slipped through, taking complete accountability, resolving it swiftly, and adding automated checks.
13. Prioritizing tasks: Map task options by evaluating development urgency against stakeholder impact, keeping schedules visible via Agile boards.
14. Leadership experience: Led a database schema shift, keeping everyone unblocked by outlining steps and pairing with teammates.
15. Handling criticism: Welcome pull-request reviews as diagnostic opportunities to improve standard architecture patterns.
16. Creative solution: Overcame high API costs or data latency by structuring a robust local-storage cache in the browser.
17. Missed deadline: Provide visibility to managers early, explain technical constraints transparently, and output a realistic backlog plan.
18. New technologies: Review the official API document, build an isolated playground project, and trace existing high-quality implementations.
19. Why SAP: SAP offers unmatched structural scale, solving dense real-world data and cloud workflow problems for millions of enterprises daily.
20. Work culture: A collaborative, continuous-learning developer community focusing on software security, code quality, and technical integrity.`,
      explanation: 'Evaluates personal values, team collaboration styles, growth potential, and commitment to enterprise-scale engineering standard principles.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `Programming Questions

1. Difference between C, C++, Java, and Python?
2. What is OOP?
3. Explain inheritance and polymorphism.
4. What is encapsulation?
5. Difference between abstract class and interface?
6. What is exception handling?
7. Explain multithreading.
8. Difference between stack and heap memory?
9. What is garbage collection?
10. What are pointers?`,
      answer: `PROGRAMMING SOLUTIONS:

1. Language Differences: C is procedural and compiled directly to machine instructions; C++ compiles to machine code adding OOP features; Java compiles to bytecode run on the virtual machine (JVM); Python is a dynamic interpreted scripting language.
2. OOP (Object-Oriented Programming): A programming paradigm organized around classes and objects, using encapsulation, inheritance, polymorphism, and abstraction to write modular code.
3. Inheritance & Polymorphism: Inheritance passes properties from a parent class to a subclass. Polymorphism allows subclasses to define custom behavior for those inherited methods.
4. Encapsulation: Bundling data and methods into a Class, while restricting direct external access to fields through private scopes and safe getters/setters.
5. Abstract Class vs Interface: Abstract classes can maintain state variables and default method implementations; Interfaces are pure stateless behavior contracts definition tables.
6. Exception Handling: Structured recovery mechanism (using try-catch blocks) to gracefully manage runtime errors without crashing the running software.
7. Multithreading: Simultaneous execution of multiple threads inside a single process boundary to maximize multi-core processor usage.
8. Stack vs Heap Memory: Stack allocates fast, sequential, auto-cleaned memory for scoped variables; Heap is a large, fragmented reservoir for dynamic memory allocations.
9. Garbage Collection: An automated virtual machine task that tracks heap objects, clearing unused and unreferenced memory regions.
10. Pointers: Variables that store the physical or logical memory address of another variable, enabling low-level memory control.`,
      explanation: 'Verifies core object-oriented knowledge, memory allocation mechanics, compiler behavior, and runtime exception systems.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `Data Structures & Algorithms

1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. What is hashing?
5. Difference between BFS and DFS?
6. Explain trees and graphs.
7. What is binary search?
8. What is time complexity?
9. Reverse a linked list.
10. Detect cycle in linked list.

---

Coding Questions

1. Reverse a string.
2. Check palindrome.
3. Fibonacci series.
4. Two sum problem.
5. Merge two sorted arrays.
6. Find duplicates in array.
7. Check balanced parentheses.
8. Find missing number in array.
9. Longest substring without repeating characters.
10. Find maximum subarray sum.`,
      answer: `DSA & CODING SOLUTIONS:

1. Array vs Linked List: Arrays allocate contiguous memory blocks offering fast O(1) index access; Linked lists chain node structures with pointers requiring sequential O(N) access.
2. Stack vs Queue: Stacks are Last-In-First-Out (LIFO) stacks; Queues are First-In-First-Out (FIFO) channels.
3. Recursion: Programming method where a function calls itself, requiring a solid base case to prevent stack limit crashes.
4. Hashing: Running keys through a mathematical hash function to map them to index spaces, achieving O(1) expected dictionary lookup time.
5. BFS vs DFS: Breadth-First Search traverses graphs level by level using a queue; Depth-First Search goes deep into branches using a stack or recursion.
6. Trees vs Graphs: Trees are hierarchical structures with a single root and no cycles; Graphs represent generic networks of vertices and edges that can loop.
7. Binary Search: An O(log N) lookup algorithm that halves the search space of a sorted array on every comparison step.
8. Time Complexity: Big O represents how execution operations or steps scale relative to the input data growth.
9. Reverse Linked List: Loop elements while pointing current's next to the previous pointer, updating trackers to move forward.
10. Detect Cycle: Use Floyd's Tortoise and Hare algorithm, moving slow and fast pointers. If they meet inside the loop, a cycle exists.
11. Reverse String: Use two pointers at the ends of the string, swapping characters as they move toward the middle.
12. Palindrome Check: Iterate two index pointers inward from the string boundaries, checking character symmetry.
13. Fibonacci Series: Use an iterative loop with two rolling variables to compute preceding numbers in O(N) time and O(1) space.
14. Two Sum: Search a HashMap for target complement values on each element visit, achieving linear O(N) lookup.
15. Merge Sorted Arrays: Track indices of both arrays, continuously writing the smaller element to a new array.
16. Find Duplicates: Insert array elements into a HashSet, identifying duplicates on insertion check.
17. Balanced Parentheses: Push open brackets onto a stack, popping and matching whenever a close bracket is encountered.
18. Find Missing Number: Compute expected sum using [N * (N + 1) / 2] and subtract the array's actual sum to find the missing number.
19. Longest Substring: Use a sliding window HashSet, shifting the left edge when a duplicate character is encountered.
20. Max Subarray Sum: Use Kadane's algorithm, keeping track of the local contiguous block sum and updating the global peak.`,
      explanation: 'Validates algorithmic efficiency analysis, data access speeds, pointer manipulation, and dynamic array indexing logic.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `Operating Systems Questions

1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. What is context switching?
7. Explain CPU scheduling.
8. What are semaphores?
9. Difference between multitasking and multithreading?
10. Explain synchronization.`,
      answer: `OS SOLUTIONS:

1. Process: An active execution environment of a program, complete with isolated physical boundaries, registers, and resources allocated by the OS kernel.
2. Process vs Thread: A process represents individual, isolated memory; a thread is a lightweight worker running on shared heap memory inside a process.
3. Deadlock: A freeze condition where multiple resources wait for dependencies in a circular pattern, with none releasing their holds.
4. Virtual Memory: An abstraction mapping physical RAM to temporary secondary disk partitions (swap spaces), expanding valid address capabilities.
5. Paging: A memory organization system split into fixed-size physical frames, preventing external fragmentation of allocations.
6. Context Switching: The OS operation of saving state registers of an active thread to register files before loading and starting another thread.
7. CPU Scheduling: OS scheduler algorithms (like Round-Robin, Priority, and Shortest Job First) optimizing processor resource sharing.
8. Semaphores: Status-checking integer variables used with atomic operations (wait/signal) to control shared resource gates.
9. Multitasking vs Multithreading: Multitasking concurrent execution of several distinct programs; Multithreading running parallel queues in one program space.
10. Synchronization: Utilizing lock components and boundaries to regulate thread executions and prevent race conditions.`,
      explanation: 'Assesses thread safety, CPU processor architectures, virtual memory bounds, and scheduling engines.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: `Networking Questions

1. What is TCP/IP?
2. Difference between TCP and UDP?
3. Explain OSI model.
4. What is DNS?
5. Difference between HTTP and HTTPS?
6. What is REST API?
7. What is a firewall?
8. What is subnetting?
9. What is socket programming?
10. What happens when you type a URL in browser?`,
      answer: `NETWORKING SOLUTIONS:

1. TCP/IP: The standard internet protocol suite. Transmission Control Protocol (TCP) manages packets, and Internet Protocol (IP) handles network routing.
2. TCP vs UDP: TCP guarantees sequential, verified, error-checked packet delivery; UDP is a low-overhead, connectionless protocol designed for speed.
3. OSI Model: A 7-layer architecture for network flows: Physical, Data Link, Network, Transport, Session, Presentation, Application.
4. DNS: Domain Name System. It acts as the internet's phonebook, translating human-readable domain names into target machine IP addresses.
5. HTTP vs HTTPS: HTTP sends data in plain text; HTTPS wraps the application layer in an SSL/TLS tunnel, encrypting the payload.
6. REST API: Representational State Transfer. A stateless web architectural style using standard HTTP requests to manage resources.
7. Firewall: A network security system that monitors and filters incoming and outgoing traffic based on defined security rules.
8. Subnetting: Segmenting a large IP network block into smaller, isolated networks to optimize speed, routing, and access control.
9. Socket Programming: Directing network socket pathways by binding custom ports to IP interfaces, enabling network message streaming.
10. Typing URL: DNS resolves IP -> TCP handshake opens socket -> SSL/TLS handshakes encrypt channel -> HTTP request sent -> Server processes -> Browser parses and renders HTML/CSS assets.`,
      explanation: 'Evaluates routing logic, transfer protocol structures, SSL/TLS security tunnels, and packet lifecycle flows.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `DBMS Questions

1. What is normalization?
2. Difference between SQL and NoSQL?
3. Explain joins in SQL.
4. What is indexing?
5. Difference between DELETE, DROP, and TRUNCATE?
6. What are ACID properties?
7. What is transaction management?
8. Explain primary key and foreign key.
9. What is database optimization?
10. What are stored procedures?`,
      answer: `DATABASE MANAGEMENT SOLUTIONS:

1. Normalization: Organizing relational table structures (1NF, 2NF, 3NF) to eliminate data redundancy and prevent update anomalies.
2. SQL vs NoSQL: SQL databases are structured, relational, schema-enforced and use robust ACID transactions. NoSQL databases are flexible, JSON/schema-free and scale horizontally.
3. SQL Joins: Joining tables together. INNER maps exact common profiles; LEFT gathers matched files alongside all left table entries; FULL merges both sides.
4. Indexing: Speed directories (B-Trees) created on table columns to accelerate query lookups, with a minor cost to write performance.
5. DELETE vs DROP vs TRUNCATE: DELETE clears selected rows conditionally; TRUNCATE wipes all rows from a table instantly; DROP removes both table columns and the schema entirely.
6. ACID Properties: Safe transaction bounds: Atomicity (all or nothing), Consistency, Isolation (isolated concurrency), and Durability (safely saved to disk).
7. Transaction Management: Controlling execution states using transactional boundaries (COMMIT, ROLLBACK) to guarantee absolute data consistency.
8. Primary vs Foreign Keys: A Primary Key uniquely identifies rows in a table; a Foreign Key points to the Primary Key of another table, maintaining data integrity.
9. Database Optimization: Profiling query schedules, indexing lookup columns, applying server caches, and partitioning massive tables.
10. Stored Procedures: Pre-compiled SQL scripts stored and run directly on relational database engines to optimize network payloads.`,
      explanation: 'Evaluates multi-table design paradigms, relational transaction safety, indexing speeds, and query performance profiles.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `System Design & Backend Questions

1. What is scalability?
2. Explain load balancing.
3. What is caching?
4. Difference between monolithic and microservices architecture?
5. Explain RESTful APIs.
6. What is database sharding?
7. What is distributed computing?
8. What is a message queue?
9. Explain Docker basics.
10. What is CI/CD?`,
      answer: `SYSTEM DESIGN & BACKEND SOLUTIONS:

1. Scalability: A system's capacity to handle increased throughput. Vertical scaling expands a single node's CPU/RAM; Horizontal scaling adds more server nodes.
2. Load Balancing: Distributing client request workloads evenly across identical server pools (using algorithms like Round-Robin or Least Connections).
3. Caching: Storing highly requested records in high-speed memory systems (Redis, local memory) to bypass slow relational db disk lookups.
4. Monolith vs Microservices: Monoliths bundle all features into one executable engine; Microservices decouple features into modular standalone APIs.
5. RESTful APIs: Stateless web interfaces structuring assets elegantly under HTTP methods (GET, POST, PUT, DELETE).
6. Database Sharding: Partitioning a database horizontally to distribute slices of table data across separate database server instances.
7. Distributed Computing: Networking separate computer nodes to communicate and coordinate actions by passing messages to perform a unified task.
8. Message Queue: Asynchronous communication channels (RabbitMQ, Kafka) staging tasks for consumer processing, decoupled from client request flows.
9. Docker: Containerization technology packaging an application and its dependencies into a lightweight image that runs identically anywhere.
10. CI/CD: Automated integration and deployment pipelines that build, lint, test, and release code changes continuously.`,
      explanation: 'Covers scaling microservices, asynchronous message queues, data storage partitioning, and pipeline automations.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `SAP & Cloud Related Questions

1. What is ERP?
2. What is SAP ERP?
3. What are SAP modules?
4. What is SAP HANA?
5. Difference between cloud computing and traditional computing?
6. What is SaaS, PaaS, and IaaS?
7. Explain database management basics.
8. What is API integration?
9. What is data migration?
10. Explain enterprise applications.

---

Project-Based Questions

1. Explain your project architecture.
2. What technologies did you use?
3. What was your role?
4. What challenges did you face?
5. How did you debug issues?
6. Did you work in a team?
7. What improvements can be made?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from your project?

---

Advanced Questions

1. Explain multithreading and synchronization.
2. What is race condition?
3. Difference between SQL and NoSQL databases?
4. What is JWT authentication?
5. Explain distributed caching.
6. What is eventual consistency?
7. Explain Kubernetes basics.
8. What is API gateway?
9. Explain cloud-native applications.
10. What is containerization?`,
      answer: `SAP, PROJECT & ADVANCED SOLUTIONS:

1. ERP (Enterprise Resource Planning): Integrated organizational systems coordinating multiple functions (finance, inventory, HR, sales) into a single enterprise database.
2. SAP ERP: SAP's premier enterprise suite (e.g., SAP ECC or S/4HANA) centralizing core business data flows for real-time visibility.
3. SAP Modules: Dedicated functional segments of SAP software. Examples include MM (Materials Management), SD (Sales & Distribution), FI (Financial Accounting), and HR (Human Resources).
4. SAP HANA: High-performance, columnar, in-memory database. By keeping transactional and analytical data in RAM, HANA runs complex database operations in fractions of a second.
5. Cloud vs Traditional Computing: Traditional computing relies on physical on-premise hardware and local servers; Cloud computing runs on virtual, on-demand infrastructure managed by a third party.
6. SaaS, PaaS, IaaS: Software-as-a-Service provides ready apps (SAP SuccessFactors); Platform-as-a-Service provides runtimes (SAP BTP); Infrastructure-as-a-Service provides virtual servers.
7. Database Management: Designing, querying, and optimizing structured storage (tables, views, indexes) to maintain data integrity.
8. API Integration: Connecting distinct applications programmatically (often using REST, SOAP, or OData) to share data and coordinate actions.
9. Data Migration: The process of extracting, transforming, and loading (ETL) legacy database records into a new target enterprise schema.
10. Enterprise Applications: Robust, high-availability, secure, scalable software platforms designed to run complex processes for large businesses.
11. Project Architecture: Implemented an elegant multi-tier architecture featuring a React SPA with Vite, Express server, and durable Firestore databases.
12. Project Technologies: React 18, Tailwind CSS, Lucide Icons, Recharts, and Google Cloud Firebase Firestore/Authentication SDKs.
13. Developer Role: Complete full-stack developer managing frontend views, state stores, responsive layouts, and database configurations.
14. Project Challenges: Coordinating real-time cloud database updates and ensuring responsive layout sizing on various screen widths.
15. Debugging Methods: Standard browser developer tools, profiling network requests, and logging API payloads.
16. Codebase Teamwork: Practiced agile methodologies, regular development updates, constructive code reviews, and structured pull requests.
17. Future Improvements: Standardizing server-side database caches, adding robust Jest test coverage, and implementing local offline storage support.
18. Project Motivation: Built a responsive, professional prep environment to help peers build confidence for enterprise-grade developer interviews.
19. Git & GitHub: Maintained atomic commits, separated feature branch developments, and resolved branch conflicts through code review.
20. Core Key Learnings: Mastered responsive styling, asynchronous lifecycle hooks, and secure cloud rule structures.
21. Multithreading & Sync: Running parallel threads inside a process while using locks or mutex blocks to synchronize modifications.
22. Race Condition: When concurrent memory reads and writes corrupt states, resolved by locking critical resource execution paths.
23. SQL vs NoSQL: SQL ensures strict ACID transaction borders; NoSQL facilitates rapid horizontal scaling with dynamic JSON schemas.
24. JWT Authentication: Stateless tokens storing signed user profiles on clients to authorize API gateways without db lookups.
25. Distributed Caching: Clustering memory nodes (Redis) to accelerate lookup speeds across separate microservices.
26. Eventual Consistency: Distributed database trade-off where nodes update asynchronously, achieving unified status after latency intervals.
27. Kubernetes Basics: Orchestrating container clusters, managing scheduling, service discovery, self-healing, and horizontal scaling.
28. API Gateway: Unified entry-point service routing, authenticating, and rate-limiting incoming web request payloads at the edge.
29. Cloud-Native Apps: Software designed from the ground up for cloud runtimes, using containers, microservices, and continuous delivery.
30. Containerization: Lightweight, operating-system-level virtualization packaging apps to run isolated over shared OS Kernels.`,
      explanation: 'Evaluates in-memory columnar computing (SAP HANA), ERP modules, multi-tier enterprise systems architectures, and cloud-native container scheduling.'
    }
  ],
  'vmware': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `Basic HR Questions

1. Tell me about yourself.
2. Why do you want to join [VMware]?
3. What do you know about VMware?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. What motivates you?
7. Describe a challenge you faced.
8. How do you handle pressure?
9. Where do you see yourself in 5 years?
10. Are you comfortable working in teams?

---

Behavioral Questions

1. Describe a conflict in a team.
2. Tell us about a time you failed.
3. How do you prioritize tasks?
4. Describe a leadership experience.
5. How do you handle criticism?
6. Describe a situation where you solved a problem creatively.
7. What would you do if you miss a deadline?
8. How do you adapt to new technologies?
9. Why VMware over other companies?
10. What kind of work culture do you prefer?`,
      answer: `HR & BEHAVIORAL SOLUTIONS:

1. Tell me about yourself: Detail your background as a software systems developer, with focus on high-performance infrastructure, cloud architecture, and web applications.
2. Why VMware: Highlight my passion for virtualization technologies, hypervisors, cloud orchestration, and software-defined datacenters which VMware pioneered.
3. What do you know: VMware is a global leader in virtualization, multi-cloud platforms, and network slicing, now integrated with Broadcom to optimize enterprise setups.
4. Strengths & Weaknesses: Present rigorous micro-optimization and debugging skills as a strength, and occasionally dedicating excessive time refining detailed code comments as a weakness.
5. Why hire: Highlight your command over systems programming, virtual networking basics, algorithm design, and modern clean-code architecture.
6. Motivation: Driven by optimizing execution limits, compiling software into fast sandboxes, and organizing decoupled system components.
7. Challenge: Discuss a past memory leak or deployment conflict resolved using profiling tools, logical diagnostics, and collaborative documentations.
8. Pressure: Map priorities clearly, communicate early with system coordinators, and chunk daunting objectives into incremental milestones.
9. Five years: Aiming to grow into a Principal Systems Architect, contributing to VMware's virtualization switching layers or hypervisor core modules.
10. Team collaboration: Value transparent developer contracts, detailed API docs, team-first values, and constructive peer reviews.
11. Team conflict: Resolved a peer technical conflict by documenting pros and cons of both architectures and creating a prototype benchmark to choose objectively.
12. Failure: Address a past performance issue or broken deploy, showing how I took full responsibility, patched the bug, and established automatic safeguards.
13. Prioritizing tasks: Prioritize by evaluating technical urgency against business impact, tracking priorities inside Jira boards.
14. Leadership experience: Guided a group through a critical database design migration, outlining the API changes and pairing with developers to avoid blocking of workflows.
15. Handling criticism: Value peer reviews and code comments as diagnostic assets to refine technical quality and elevate code performance.
16. Creative solution: Designed a lightweight cache on the browser to minimize unnecessary Firestore reads and speed up client loading.
17. Missed deadline: Provide visibility to stakeholders early, describe the technical bottlenecks clearly, and outline a realistic, prioritized patch plan.
18. New technologies: Read original documentation, build isolated diagnostics sandboxes, and inspect high-quality open-source projects.
19. Why VMware: VMware's infrastructure powers the backbone of global enterprise IT, providing unmatched challenges in performance, security, and hardware density.
20. Work culture: A collaborative, open, high-trust environment focusing on engineering excellence, technical ownership, and growth.`,
      explanation: 'Evaluates team leadership capability, core personal values, and alignment with VMware\'s high-trust systems culture.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `Programming Questions

1. Difference between C, C++, Java, and Python?
2. What is OOP?
3. Explain inheritance and polymorphism.
4. What is encapsulation?
5. Difference between abstract class and interface?
6. What is exception handling?
7. Explain multithreading.
8. Difference between stack and heap memory?
9. What is garbage collection?
10. What are pointers?`,
      answer: `PROGRAMMING SOLUTIONS:

1. Language Differences: C is procedural and compiled directly to machine code; C++ adds OOP and low-level memory; Java compiles to bytecode run on the JVM; Python is a dynamic, high-level interpreted scripting language.
2. Object-Oriented Programming: A paradigm structured around classes and objects, leveraging encapsulation, inheritance, polymorphism, and abstraction to enforce reusable architecture.
3. Inheritance & Polymorphism: Inheritance passes attributes/methods from parent to subclass; Polymorphism allows subclasses to provide specific overridden implementations of inherited methods.
4. Encapsulation: The bundling of variables and functions in a class while restricting direct external access, exposing safe methods instead.
5. Abstract Class vs Interface: Abstract classes can maintain state fields and partial method definitions; Interfaces represent stateless contracts of pure method definitions.
6. Exception Handling: Intercepting and recovering from runtime errors (using try-catch blocks) to prevent software execution crashes.
7. Multithreading: Spawning concurrent execution threads in a single process memory boundary to maximize multi-core CPU efficiency.
8. Stack vs Heap Memory: Stack manages fast, sequential, local-scoped variables; Heap manages large, dynamic, programmatically allocated memory.
9. Garbage Collection: A virtual machine process that monitors heap space and automatically reclaims memory occupied by objects with no references.
10. Pointers: Variables that store the direct physical or virtual memory address of another variable, enabling manual memory management.`,
      explanation: 'Verifies systems level programming proficiency, runtime environment execution, and modular OOP architecture.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `Data Structures & Algorithms

1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. What is hashing?
5. Difference between BFS and DFS?
6. Explain trees and graphs.
7. What is binary search?
8. What is time complexity?
9. Reverse a linked list.
10. Detect cycle in linked list.

---

Coding Questions

1. Reverse a string.
2. Check palindrome.
3. Fibonacci series.
4. Two sum problem.
5. Merge two sorted arrays.
6. Find duplicates in array.
7. Check balanced parentheses.
8. Find missing number in array.
9. Longest substring without repeating characters.
10. Find maximum subarray sum.`,
      answer: `DSA & CODING SOLUTIONS:

1. Array vs Linked List: Arrays map elements contiguously in memory for O(1) index access; Linked lists chain scattered nodes with pointers requiring O(N) access.
2. Stack & Queue: Stacks are Last-In-First-Out (LIFO) structures; Queues are First-In-First-Out (FIFO) channels.
3. Recursion: Programming style where a function invokes itself, requiring a robust base-case to prevent stack overflow.
4. Hashing: Transforming an arbitrary key into a fixed integer index via a hash function for rapid O(1) dictionary lookup.
5. BFS vs DFS: BFS explores nodes level-by-level using a queue; DFS traverses paths deeply to terminal leaves using a stack or recursion.
6. Trees & Graphs: Trees are hierarchical, acyclic networks with single root routes; Graphs are networks of nodes/edges that can contain cyclic loops.
7. Binary Search: An O(log N) algorithm looking up a value in a sorted array by repeatedly splitting the search window in half.
8. Time Complexity: Big O notation mapping the growth rate of required algorithm operations relative to the input scaling boundary.
9. Reverse Linked List: Traverse the nodes while redirecting 'curr.next = prev', advancing 'prev = curr' and 'curr = next' inside O(N) time.
10. Detect Cycle: Use Floyd's slow (1 step) and fast (2 steps) pointer collision strategy; if they meet, a cycle exists.
11. Reverse String: Keep pointers on boundary edges, swapping characters inward until they intersect inside O(N) time complexity.
12. Palindrome Check: Compare characters starting from outermost ends inward, verifying symmetric matches on the sequence.
13. Fibonacci: Loop dynamically to accumulate preceding counts, achieving linear O(N) speed without duplicate recursion stacks.
14. Two Sum: Track (Target - Element) values inside an active HashMap during lookup to solve in a single O(N) array pass.
15. Merge Sorted Arrays: Run two comparison trackers starting at head indices of both arrays, writing the smaller index value sequentially.
16. Find Duplicates: Traverse list items into a HashSet, identifying duplicate items on search collision in O(N) time.
17. Balanced Parentheses: Store incoming open brackets in a stack, popping and verifying correct braces matches when a closing symbol is parsed.
18. Find Missing Number: Compute expected mathematical sum formula [N*(N+1)/2], subtracting current element sums to locate the missing gap.
19. Longest Substring: Slide a window tracking character occurrences inside a HashMap, moving left boundary when duplicates occur.
20. Max Subarray Sum: Accumulate elements, updating global maximums and resetting local bounds below zero (Kadane's algorithm).`,
      explanation: 'Evaluates efficiency analysis proficiency, logical manipulation of collections, loops, and index structures.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `Operating Systems Questions

1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. What is context switching?
7. Explain CPU scheduling.
8. What are semaphores?
9. Difference between multitasking and multithreading?
10. Explain synchronization.`,
      answer: `OS SOLUTIONS:

1. Process: An active execution environment of a program allocated private memory space, assets, and file registers by the OS.
2. Process vs Thread: Processes run in isolated memory blocks; Threads run inside a process model, sharing memory heap space.
3. Deadlock: A frozen program state where multiple threads/processes wait infinitely for resources locked by one another.
4. Virtual Memory: An abstraction mapping physical RAM bounds to disk swap segments, optimizing process sizes.
5. Paging: A memory layout partition dividing memory into fixed blocks (pages), eliminating scattering and fragmentations.
6. Context Switching: Saving register CPU states of active tasks to load and swap core execution context to subsequent tasks.
7. CPU Scheduling: OS algorithms (Round-Robin, SJF, FCFS) distributing processor cycles to queue processes efficiently.
8. Semaphores: Integer status counters executing atomic (wait/signal) operations used to synchronize shared resources.
9. Multitasking vs Multithreading: Multitasking hosts multiple distinct applications concurrently; Multithreading hosts parallel execution paths in one process.
10. Synchronization: Utilizing mutex locks and gates to regulate concurrent updates on shared variables.`,
      explanation: 'Focuses on kernel thread pooling, CPU registers switching, virtual partitions safety, and process states.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: `Networking Questions

1. What is TCP/IP?
2. Difference between TCP and UDP?
3. Explain OSI model.
4. What is DNS?
5. Difference between HTTP and HTTPS?
6. What is subnetting?
7. What is NAT?
8. What is virtualization in networking?
9. What is socket programming?
10. What happens when you type a URL in browser?`,
      answer: `NETWORKING SOLUTIONS:

1. TCP/IP: The foundational communication protocol suite (Transmission Control Protocol/Internet Protocol) managing network routing.
2. TCP vs UDP: TCP guarantees sequential, verified, error-checked packet delivery; UDP is low-overhead, connectionless, and built for speed.
3. OSI Model: A 7-layer hierarchy mapping data transfer: Physical, Data Link, Network, Transport, Session, Presentation, Application.
4. DNS: Domain Name System which acts as a global directory, resolving human-readable web addresses to target IP addresses.
5. HTTP vs HTTPS: HTTP serves plain text; HTTPS encrypts payloads using SSL/TLS wrappers to secure packets from interception.
6. Subnetting: Splitting deep IP block networks into smaller, isolated subnets to enhance routing speed and safety.
7. NAT: Network Address Translation mapping private internal subnets to public-facing IP profiles on routers.
8. Network Virtualization: Separating physical network hardware from virtual switching pathways (SDN), managing tunnels programmatically.
9. Socket Programming: Directing communications between hosts by binding standard IP-and-port boundaries to exchange network packets.
10. Typing URL: DNS translates address -> TCP handshake establishes connection -> TLS wraps channel -> HTTP request sent -> Browser renders received assets.`,
      explanation: 'Assesses TCP handshake safety, subnet partitions, DNS mappings, transport logic, and socket sessions.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `DBMS Questions

1. What is normalization?
2. Difference between SQL and NoSQL?
3. Explain joins in SQL.
4. What is indexing?
5. Difference between DELETE, DROP, and TRUNCATE?
6. What are ACID properties?
7. What is transaction management?
8. Explain primary key and foreign key.
9. What is database optimization?
10. What are stored procedures?`,
      answer: `DATABASE MANAGEMENT SOLUTIONS:

1. Normalization: Structuring tables (1NF, 2NF, 3NF) of a relational database schema to prevent data redundancy and anomalies on update.
2. SQL vs NoSQL: SQL uses structured tables with static schemas and ACID guarantees; NoSQL uses dynamic JSON documents or keys, scaling horizontally.
3. SQL Joins: Merging table rows. INNER maps occurrences; LEFT returns matches plus unmatched left rows; FULL retrieves everything.
4. Indexing: Speed directory indexes (like B-Tree branches) built on columns to expedite Queries while slightly lowering insertion rates.
5. DELETE, DROP, TRUNCATE: DELETE clears targeted rows conditionally; TRUNCATE wipes tables instantly; DROP deletes tables and schema entirely.
6. ACID Properties: Safe transactional limits: Atomicity (all or nothing), Consistency, Isolation, and Durability (persisted safely).
7. Transaction Management: Coordinating system states using standard COMMIT and ROLLBACK checkpoints to avoid half-complete states.
8. Primary vs Foreign Keys: Primary Keys uniquely identify table files; Foreign Keys link records to outside tables' Primary Keys.
9. Database Optimization: Profiling query schedules, indexing lookup columns, applying server caches, and partitioning massive tables.
10. Stored Procedures: Pre-compiled SQL scripts stored and run directly on relational database engines to optimize network payloads.`,
      explanation: 'Review relational third-normal layouts, query processing optimization, table joins, and transaction boundaries.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `Cloud & System Design Questions

1. What is cloud computing?
2. Difference between SaaS, PaaS, and IaaS?
3. What is scalability?
4. Explain load balancing.
5. What is caching?
6. Difference between monolithic and microservices architecture?
7. What is distributed computing?
8. Explain RESTful APIs.
9. What is Kubernetes?
10. What is CI/CD?`,
      answer: `CLOUD & SYSTEM DESIGN SOLUTIONS:

1. Cloud Computing: Serving computing resources (vCPU, RAM, databases, block storage) as on-demand services over network lines.
2. SaaS vs PaaS vs IaaS: SaaS delivers final software (Jira); PaaS provides runtime engines (Heroku); IaaS leases raw infrastructures (VMs).
3. Scalability: A systems capability to handle higher transaction throughput: Vertically (larger nodes) vs Horizontally (more nodes).
4. Load Balancing: Distributing client request loads evenly across identical server pools (using Round-Robin or Least-Connections).
5. Caching: Storing highly requested records in fast RAM systems (Redis, local memory) to bypass slow relational db lookups.
6. Monolith vs Microservices: Monoliths package all logic into a single runtime unit; Microservices decouple features into modular standalone APIs.
7. Distributed Computing: Networking separate computer nodes to communicate and synchronize state to perform unified processes.
8. RESTful APIs: Stateless web interfaces structuring assets elegantly under HTTP methods (GET, POST, PUT, DELETE).
9. Kubernetes: An enterprise container orchestration platform that schedules, scales, and manages containerized applications automatically.
10. CI/CD: Continuous Integration/Continuous Deployment workflows that build, lint, test, and containerize updates to production.`,
      explanation: 'Distributed multi-cloud deployments, pipeline automations, stateless microservice scaling, and caching gateways.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `VMware & Virtualization Questions

1. What is virtualization?
2. Difference between virtual machine and physical machine?
3. What is a hypervisor?
4. Difference between Type 1 and Type 2 hypervisor?
5. What is VMware ESXi?
6. What is VMware vSphere?
7. What are snapshots in VMware?
8. Explain virtual networking.
9. What is containerization?
10. Difference between Docker and virtual machines?

---

Project-Based Questions

1. Explain your project architecture.
2. What technologies did you use?
3. What was your role?
4. What challenges did you face?
5. How did you debug issues?
6. Did you work in a team?
7. What improvements can be made?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from your project?

---

Advanced Questions

1. Explain multithreading and synchronization.
2. What is race condition?
3. Difference between SQL and NoSQL databases?
4. What is JWT authentication?
5. Explain distributed caching.
6. What is eventual consistency?
7. Explain API gateway.
8. What is container orchestration?
9. Explain virtualization security.
10. What is software-defined networking (SDN)?`,
      answer: `VMWARE, PROJECT & ADVANCED SOLUTIONS:

1. Virtualization: Standard technology converting a single physical computer's resources into logically separate virtual partitions.
2. Virtual vs Physical: Physical machines use bare-metal hardware directly; VMs run on simulated hardware generated by a hypervisor.
3. Hypervisor: A virtualization orchestrator layer that allocates CPU, memory, and devices to multiple guest operating systems.
4. Type 1 vs Type 2 Hypervisor: Type 1 installs directly on raw hardware (Bare-metal e.g. ESXi); Type 2 runs on top of a host OS.
5. VMware ESXi: A high-performance, enterprise bare-metal Type-1 hypervisor managing guest virtual machines directly on hardware.
6. VMware vSphere: VMware's flagship enterprise cloud computing virtualization suite used to orchestrate clusters of ESXi hypervisors.
7. Snapshots: Capturing historical state points of VM virtual disk and memory files, allowing instant restoration to that exact point.
8. Virtual Networking: Simulating traditional network physical adapters, virtual switches (vSwitches), and routers inside software.
9. Containerization: Lightweight, operating-system-level virtualizations packaging specific apps to run isolated over shared OS Kernels.
10. Docker vs Virtual Machines: VMs run full separate Guest OS instances; Docker containers share the host kernel, minimizing memory footprints.
11. Project Architecture: Constructed a standard multi-tier design featuring a React browser SPA, Express API, and Firestore clouds.
12. Technologies Used: React 18, Tailwind, Lucide Icons, Vite builder, and standard Firebase authentication and database SDKs.
13. Developer Role: Complete full-stack developer managing frontend views, local state stores, responsive layouts, and database schemas.
14. Project Challenges: Synchronizing real-time Firestore updates and ensuring responsive layout sizing on various screen widths.
15. Debugging Methods: Standard browser diagnostics, inspecting network frames, and logging API payloads.
16. Technical Teamwork: Exercised agile Scrum routines, code review documentation, pull-request checksheets, and shared repository flows.
17. Future Improvements: Standardizing server-side database caches, extending automated Jest test suites, and supporting localized offline storage.
18. Project Motivation: Wanted to construct a highly responsive developer preparation portal to optimize classmate career placement rates.
19. Git and GitHub: Practiced atomic commits, separate feature branch developments, pull request reviews, and merge conflict resolutions.
20. Core Key Learnings: Mastered responsive Tailwind styling, asynchronous hooks lifecycles, and Firestore security rules structures.
21. Multithreading & Sync: Running parallel threads inside a process while using locks or mutex blocks to synchronize modifications.
22. Race Condition: When concurrent memory reads and writes corrupt states, resolved by locking critical resource execution paths.
23. SQL vs NoSQL: SQL ensures strict ACID transaction borders; NoSQL facilitates rapid horizontal scaling with dynamic JSON schemas.
24. JWT Authentication: Stateless tokens storing signed user profiles on clients to authorize API gateways without db lookups.
25. Distributed Caching: Clustering memory nodes (Redis) to accelerate lookup speeds across separate microservices.
26. Eventual Consistency: Distributed database trade-off where nodes update asynchronously, achieving unified status after latency intervals.
27. API Gateway: Unified entry-point service routing, authenticating, and rate-limiting incoming web request payloads at the edge.
28. Container Orchestration: Automated systems (Kubernetes) managing lifecycle, scaling, and networks of container clusters.
29. Virtualization Security: Isolating virtual machine files, enforcing role access controls, and encrypting virtual disks in storage.
30. SDN: Software-Defined Networking separating controls from raw physical routers to configure switches programmatically in cloud centers.`,
      explanation: 'Evaluates virtualization nested workloads (vSphere), SDN routing switching, agile teamwork execution, and distributed system architectures.'
    }
  ],
  'servicenow': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `Basic HR Questions

1. Tell me about yourself.
2. Why do you want to join [ServiceNow]?
3. What do you know about ServiceNow?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. What motivates you?
7. Describe a challenge you faced.
8. How do you handle pressure?
9. Where do you see yourself in 5 years?
10. Are you comfortable working in teams?

---

Behavioral Questions

1. Describe a conflict in a team.
2. Tell us about a time you failed.
3. How do you prioritize tasks?
4. Describe a leadership experience.
5. How do you handle criticism?
6. Describe a situation where you solved a problem creatively.
7. What would you do if you miss a deadline?
8. How do you adapt to new technologies?
9. Why ServiceNow over other companies?
10. What kind of work culture do you prefer?`,
      answer: `HR & BEHAVIORAL SOLUTIONS:

1. Tell me about yourself: Present yourself as an engineering-driven software developer dedicated to building highly secure, automated workflow applications, API integrations, and robust cloud platforms.
2. Why ServiceNow: Highlight your enthusiasm for enterprise SaaS/PaaS orchestration, automations, IT service structures, and ServiceNow's rise as the defining workflow management platform.
3. What you know about ServiceNow: ServiceNow is a leading enterprise cloud provider specializing in digital workflow automation with robust ITSM, ITOM, and CSM modules that convert manual work into automated pathways.
4. Strengths & Weaknesses: A key strength is your structured debugging capability and thorough API planning. A weakness is occasionally dedicating excessive time refining detailed documentation comments.
5. Why should we hire you: Offer a balanced combination of solid OOP logic, responsive full-stack implementation skills, clean network/system designs knowledge, and a highly collaborative attitude.
6. Motivation: Motivated by translating complex, manual enterprise processes into clean, automated, humanless software flows.
7. Challenge faced: Share a story of resolving a deployment conflict or data integration race condition using detailed system telemetry and logs.
8. Handling pressure: Stay calm, map requirements to clear checklists, isolate the immediate technical blocker, and communicate with partners early.
9. Five years: Plan to grow into a Principal Software Architect, driving cloud systems design, security frameworks, and workflow automation backbones.
10. Working in teams: Deeply appreciate transparent developer updates, modular task isolation, constructive review cultures, and collaborative documentation.
11. Team conflict: Resolved a team design debate by drawing up objective cost-benefit analyses, mocking up prototypes, and testing performance limits.
12. Failure: Address a past issue (such as a broken release or a missed edge case) where you took full ownership, solved it, and established automated linter configurations to prevent recurrences.
13. Prioritizing tasks: Estimate development urgency and technical constraints against direct business goals, organizing work inside visual Agile boards.
14. Leadership experience: Formulated and executed a cloud database transition, preparing clear step guides and pairing with teammates to avoid any disruptions.
15. Handling criticism: Value peer comments on code or systems architecture as crucial diagnostic inputs for professional growth.
16. Creative solution: Reduced server load and API latency by creating a local index cache on the client-side system.
17. Missed deadline: Acknowledge the block early, provide transparent diagnostic explanations to leads, and output a highly prioritized recovery plan.
18. New technologies: Review the official API manual, set up isolated sandbox testing environments, and inspect verified source setups.
19. Why ServiceNow: ServiceNow's platform sits at the absolute center of digital transformation, resolving high-scale optimization, scripting, and orchestration challenges for global corporations.
20. Work culture: A collaborative, continuous-learning dev environment centered on software security, architecture quality, and robust team coordination.`,
      explanation: 'Assesses personal motivation, team calibration, and alignment with ServiceNow\'s enterprise workflow automation vision.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `Programming Questions

1. Difference between C, C++, Java, and Python?
2. What is OOP?
3. Explain inheritance and polymorphism.
4. What is encapsulation?
5. Difference between abstract class and interface?
6. What is exception handling?
7. Explain multithreading.
8. Difference between stack and heap memory?
9. What is garbage collection?
10. What are pointers?`,
      answer: `PROGRAMMING SOLUTIONS:

1. Language Differences: C is procedural and compiled directly to machine instructions; C++ compiles to machine code adding OOP features; Java compiles to bytecode run on the JVM; Python is a dynamic interpreted scripting language.
2. OOP (Object-Oriented Programming): A programming paradigm organized around classes and objects, using encapsulation, inheritance, polymorphism, and abstraction to write modular code.
3. Inheritance & Polymorphism: Inheritance passes properties from a parent class to a subclass. Polymorphism allows subclasses to define custom behavior for those inherited methods.
4. Encapsulation: Bundling data and methods into a Class, while restricting direct external access to fields through private scopes and safe getters/setters.
5. Abstract Class vs Interface: Abstract classes can maintain state variables and default method implementations; Interfaces are pure stateless behavior contracts definition tables.
6. Exception Handling: Structured recovery mechanism (using try-catch blocks) to gracefully manage runtime errors without crashing the running software.
7. Multithreading: Simultaneous execution of multiple threads inside a single process boundary to maximize multi-core processor usage.
8. Stack vs Heap Memory: Stack allocates fast, sequential, auto-cleaned memory for scoped variables; Heap is a large, fragmented reservoir for dynamic memory allocations.
9. Garbage Collection: An automated virtual machine task that tracks heap objects, clearing unused and unreferenced memory regions.
10. Pointers: Variables that store the physical or logical memory address of another variable, enabling low-level memory control.`,
      explanation: 'Verifies core object-oriented knowledge, memory allocation mechanics, compiler behavior, and runtime exception systems.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `Data Structures & Algorithms

1. Difference between array and linked list?
2. Explain stack and queue.
3. What is recursion?
4. What is hashing?
5. Difference between BFS and DFS?
6. Explain trees and graphs.
7. What is binary search?
8. What is time complexity?
9. Reverse a linked list.
10. Detect cycle in linked list.

---

Coding Questions

1. Reverse a string.
2. Check palindrome.
3. Fibonacci series.
4. Two sum problem.
5. Merge two sorted arrays.
6. Find duplicates in array.
7. Check balanced parentheses.
8. Find missing number in array.
9. Longest substring without repeating characters.
10. Find maximum subarray sum.`,
      answer: `DSA & CODING SOLUTIONS:

1. Array vs Linked List: Arrays allocate contiguous memory blocks offering fast O(1) index access; Linked lists chain node structures with pointers requiring sequential O(N) access.
2. Stack vs Queue: Stacks are Last-In-First-Out (LIFO) stacks; Queues are First-In-First-Out (FIFO) channels.
3. Recursion: Programming method where a function calls itself, requiring a solid base case to prevent stack limit crashes.
4. Hashing: Running keys through a mathematical hash function to map them to index spaces, achieving O(1) expected dictionary lookup time.
5. BFS vs DFS: Breadth-First Search traverses graphs level by level using a queue; Depth-First Search goes deep into branches using a stack or recursion.
6. Trees vs Graphs: Trees are hierarchical structures with a single root and no cycles; Graphs represent generic networks of vertices and edges that can loop.
7. Binary Search: An O(log N) lookup algorithm that halves the search space of a sorted array on every comparison step.
8. Time Complexity: Big O represents how execution operations or steps scale relative to the input data growth.
9. Reverse Linked List: Loop elements while pointing current's next to the previous pointer, updating trackers to move forward.
10. Detect Cycle: Use Floyd's Tortoise and Hare algorithm, moving slow and fast pointers. If they meet inside the loop, a cycle exists.
11. Reverse String: Use two pointers at the ends of the string, swapping characters as they move toward the middle.
12. Palindrome Check: Iterate two index pointers inward from the string boundaries, checking character symmetry.
13. Fibonacci Series: Use an iterative loop with two rolling variables to compute preceding numbers in O(N) time and O(1) space.
14. Two Sum: Search a HashMap for target complement values on each element visit, achieving linear O(N) lookup.
15. Merge Sorted Arrays: Track indices of both arrays, continuously writing the smaller element to a new array.
16. Find Duplicates: Insert array elements into a HashSet, identifying duplicates on insertion check.
17. Balanced Parentheses: Push open brackets onto a stack, popping and matching whenever a close bracket is encountered.
18. Find Missing Number: Compute expected sum using [N * (N + 1) / 2] and subtract the array's actual sum to find the missing number.
19. Longest Substring: Use a sliding window HashSet, shifting the left edge when a duplicate character is encountered.
20. Max Subarray Sum: Use Kadane's algorithm, keeping track of the local contiguous block sum and updating the global peak.`,
      explanation: 'Validates algorithmic efficiency analysis, data access speeds, pointer manipulation, and dynamic array indexing logic.'
    },
    {
      category: 'Operating Systems',
      difficulty: 'Medium',
      question: `Operating Systems Questions

1. What is a process?
2. Difference between process and thread?
3. What is deadlock?
4. Explain virtual memory.
5. What is paging?
6. What is context switching?
7. Explain CPU scheduling.
8. What are semaphores?
9. Difference between multitasking and multithreading?
10. Explain synchronization.`,
      answer: `OS SOLUTIONS:

1. Process: An active execution environment of a program, complete with isolated physical boundaries, registers, and resources allocated by the OS kernel.
2. Process vs Thread: A process represents individual, isolated memory; a thread is a lightweight worker running on shared heap memory inside a process.
3. Deadlock: A freeze condition where multiple resources wait for dependencies in a circular pattern, with none releasing their holds.
4. Virtual Memory: An abstraction mapping physical RAM to temporary secondary disk partitions (swap spaces), expanding valid address capabilities.
5. Paging: A memory organization system split into fixed-size physical frames, preventing external fragmentation of allocations.
6. Context Switching: The OS operation of saving state registers of an active thread to register files before loading and starting another thread.
7. CPU Scheduling: OS scheduler algorithms (like Round-Robin, Priority, and Shortest Job First) optimizing processor resource sharing.
8. Semaphores: Status-checking integer variables used with atomic operations (wait/signal) to control shared resource gates.
9. Multitasking vs Multithreading: Multitasking concurrent execution of several distinct programs; Multithreading running parallel queues in one program space.
10. Synchronization: Utilizing lock components and boundaries to regulate thread executions and prevent race conditions.`,
      explanation: 'Assesses thread safety, CPU processor architectures, virtual memory bounds, and scheduling engines.'
    },
    {
      category: 'Computer Networks',
      difficulty: 'Medium',
      question: `Networking Questions

1. What is TCP/IP?
2. Difference between TCP and UDP?
3. Explain OSI model.
4. What is DNS?
5. Difference between HTTP and HTTPS?
6. What is REST API?
7. What is subnetting?
8. What is firewall?
9. What is socket programming?
10. What happens when you type a URL in browser?`,
      answer: `NETWORKING SOLUTIONS:

1. TCP/IP: The standard internet protocol suite. Transmission Control Protocol (TCP) manages packets, and Internet Protocol (IP) handles network routing.
2. TCP vs UDP: TCP guarantees sequential, verified, error-checked packet delivery; UDP is a low-overhead, connectionless protocol designed for speed.
3. OSI Model: A 7-layer architecture for network flows: Physical, Data Link, Network, Transport, Session, Presentation, Application.
4. DNS: Domain Name System. It acts as the internet's phonebook, translating human-readable domain names into target machine IP addresses.
5. HTTP vs HTTPS: HTTP sends data in plain text; HTTPS wraps the application layer in an SSL/TLS tunnel, encrypting the payload.
6. REST API: Representational State Transfer. A stateless web architectural style using standard HTTP requests to manage resources.
7. Subnetting: Segmenting a large IP network block into smaller, isolated networks to optimize speed, routing, and access control.
8. Firewall: A network security system that monitors and filters incoming and outgoing traffic based on defined security rules.
9. Socket Programming: Directing network socket pathways by binding custom ports to IP interfaces, enabling network message streaming.
10. Typing URL: DNS resolves IP -> TCP handshake opens socket -> SSL/TLS handshakes encrypt channel -> HTTP request sent -> Server processes -> Browser parses and renders HTML/CSS assets.`,
      explanation: 'Evaluates routing logic, transfer protocol structures, SSL/TLS security tunnels, and packet lifecycle flows.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `DBMS Questions

1. What is normalization?
2. Difference between SQL and NoSQL?
3. Explain joins in SQL.
4. What is indexing?
5. Difference between DELETE, DROP, and TRUNCATE?
6. What are ACID properties?
7. What is transaction management?
8. Explain primary key and foreign key.
9. What is database optimization?
10. What are stored procedures?`,
      answer: `DATABASE MANAGEMENT SOLUTIONS:

1. Normalization: Organizing relational table structures (1NF, 2NF, 3NF) to eliminate data redundancy and prevent update anomalies.
2. SQL vs NoSQL: SQL databases are structured, relational, schema-enforced and use robust ACID transactions. NoSQL databases are flexible, JSON/schema-free and scale horizontally.
3. SQL Joins: Joining tables together. INNER maps exact common profiles; LEFT gathers matched files alongside all left table entries; FULL merges both sides.
4. Indexing: Speed directories (B-Trees) created on table columns to accelerate query lookups, with a minor cost to write performance.
5. DELETE vs DROP vs TRUNCATE: DELETE clears selected rows conditionally; TRUNCATE wipes all rows from a table instantly; DROP removes both table columns and the schema entirely.
6. ACID Properties: Safe transaction bounds: Atomicity (all or nothing), Consistency, Isolation (isolated concurrency), and Durability (safely saved to disk).
7. Transaction Management: Controlling execution states using transactional boundaries (COMMIT, ROLLBACK) to guarantee absolute data consistency.
8. Primary vs Foreign Keys: A Primary Key uniquely identifies rows in a table; a Foreign Key points to the Primary Key of another table, maintaining data integrity.
9. Database Optimization: Profiling query schedules, indexing lookup columns, applying server caches, and partitioning massive tables.
10. Stored Procedures: Pre-compiled SQL scripts stored and run directly on relational database engines to optimize network payloads.`,
      explanation: 'Evaluates multi-table design paradigms, relational transaction safety, indexing speeds, and query performance profiles.'
    },
    {
      category: 'System Design',
      difficulty: 'Hard',
      question: `System Design & Backend Questions

1. What is scalability?
2. Explain load balancing.
3. What is caching?
4. Difference between monolithic and microservices architecture?
5. Explain RESTful APIs.
6. What is distributed computing?
7. What is message queue?
8. Explain Docker basics.
9. What is Kubernetes?
10. What is CI/CD?`,
      answer: `SYSTEM DESIGN & BACKEND SOLUTIONS:

1. Scalability: A system's capacity to handle increased throughput. Vertical scaling expands a single node's CPU/RAM; Horizontal scaling adds more server nodes.
2. Load Balancing: Distributing client request workloads evenly across identical server pools (using algorithms like Round-Robin or Least Connections).
3. Caching: Storing highly requested records in high-speed memory systems (Redis, local memory) to bypass slow relational db disk lookups.
4. Monolith vs Microservices: Monoliths bundle all features into one executable engine; Microservices decouple features into modular standalone APIs.
5. RESTful APIs: Stateless web interfaces structuring assets elegantly under HTTP methods (GET, POST, PUT, DELETE).
6. Distributed Computing: Networking separate computer nodes to communicate and coordinate actions by passing messages to perform a unified task.
7. Message Queue: Asynchronous communication channels (RabbitMQ, Kafka) staging tasks for consumer processing, decoupled from client request flows.
8. Docker: Containerization technology packaging an application and its dependencies into a lightweight image that runs identically anywhere.
9. Kubernetes: An enterprise container orchestration platform that schedules, scales, and manages containerized applications automatically.
10. CI/CD: Automated integration and deployment pipelines that build, lint, test, and release code changes continuously.`,
      explanation: 'Covers scaling microservices, asynchronous message queues, data storage partitioning, and pipeline automations.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `ServiceNow & Cloud Questions

1. What is ServiceNow platform?
2. What is ITSM?
3. What are incidents in ServiceNow?
4. What is workflow automation?
5. What is cloud computing?
6. Difference between SaaS, PaaS, and IaaS?
7. What is Service Catalog?
8. What are ServiceNow modules?
9. What is CMDB?
10. Explain APIs and integrations.

---

Project-Based Questions

1. Explain your project architecture.
2. What technologies did you use?
3. What was your role?
4. What challenges did you face?
5. How did you debug issues?
6. Did you work in a team?
7. What improvements can be made?
8. Why did you choose this project?
9. Did you use Git/GitHub?
10. What did you learn from your project?

---

Advanced Questions

1. Explain multithreading and synchronization.
2. What is race condition?
3. Difference between SQL and NoSQL databases?
4. What is JWT authentication?
5. Explain distributed caching.
6. What is eventual consistency?
7. Explain API gateway.
8. What is containerization?
9. Explain cloud-native applications.
10. What is observability in systems?`,
      answer: `SERVICENOW, PROJECT & ADVANCED SOLUTIONS:

1. ServiceNow Platform: A powerful enterprise cloud platform delivering SaaS workflow automation and PaaS customizable business models.
2. ITSM (IT Service Management): A structured IT service frame containing incidents, problems, releases, and service portfolio lifecycles.
3. Incidents: Specific IT service disruptions logged inside ServiceNow, targeted for immediate restoration via ticket queues.
4. Workflow Automation: Designing visual business sequences that execute events and coordinate actions across systems with minimal human steps.
5. Cloud Computing: On-demand distribution of computing nodes, virtual vCPUs, filesystems, and databases over the internet.
6. SaaS vs PaaS vs IaaS: SaaS delivers complete operational software (ServiceNow); PaaS provides runtime application sandboxes (Now Platform); IaaS delivers bare servers.
7. Service Catalog: A user-facing portal allowing enterprise users to request standardized IT assets, software setups, or service tasks.
8. ServiceNow Modules: Segmented operational modules like ITSM (Services), ITOM (Operations), ITAM (Assets), and HRSD (HR Delivery).
9. CMDB (Configuration Management Database): A centralized data warehouse tracking all physical, digital, and logic configuration items (CIs) and relationships.
10. APIs and Integrations: Utilizing REST, SOAP, and Webhooks to bridge ServiceNow catalogs with external cloud databases.
11. Project Architecture: Implemented an elegant multi-tier architecture featuring a React SPA with Vite, Express server, and durable Firestore databases.
12. Project Technologies: React 18, Tailwind CSS, Lucide Icons, Recharts, and Google Cloud Firebase Firestore/Authentication SDKs.
13. Developer Role: Complete full-stack developer managing frontend views, state stores, responsive layouts, and database configurations.
14. Project Challenges: Coordinating real-time cloud database updates and ensuring responsive layout sizing on various screen widths.
15. Debugging Methods: Standard browser developer tools, profiling network requests, and logging API payloads.
16. Codebase Teamwork: Practiced agile methodologies, regular development updates, constructive code reviews, and structured pull requests.
17. Future Improvements: Standardizing server-side database caches, adding robust Jest test coverage, and implementing local offline storage support.
18. Project Motivation: Built a responsive, professional prep environment to help peers build confidence for enterprise-grade developer interviews.
19. Git & GitHub: Maintained atomic commits, separated feature branch developments, and resolved branch conflicts through code review.
20. Core Key Learnings: Mastered responsive styling, asynchronous lifecycle hooks, and secure cloud rule structures.
21. Multithreading & Sync: Running parallel threads inside a process while using locks or mutex blocks to synchronize modifications.
22. Race Condition: When concurrent memory reads and writes corrupt states, resolved by locking critical resource execution paths.
23. SQL vs NoSQL: SQL ensures strict ACID transaction borders; NoSQL facilitates rapid horizontal scaling with dynamic JSON schemas.
24. JWT Authentication: Stateless tokens storing signed user profiles on clients to authorize API gateways without db lookups.
25. Distributed Caching: Clustering memory nodes (Redis) to accelerate lookup speeds across separate microservices.
26. Eventual Consistency: Distributed database trade-off where nodes update asynchronously, achieving unified status after latency intervals.
27. API Gateway: Unified entry-point service routing, authenticating, and rate-limiting incoming web request payloads at the edge.
28. Containerization: Lightweight, operating-system-level virtualization packaging apps to run isolated over shared OS Kernels.
29. Cloud-Native Apps: Software designed from the ground up for cloud runtimes, using containers, microservices, and continuous delivery.
30. System Observability: A telemetry concept assessing system health (via logs, metrics, traces) to optimize high-scale cloud platforms.`,
      explanation: 'Evaluates ServiceNow CMDB tracking, workflow automation, active incident escalation, enterprise system observability, and cloud scalability.'
    }
  ],
  'zoho': [
    {
      category: 'HR Questions',
      difficulty: 'Easy',
      question: `Basic HR Questions

1. Tell me about yourself.
2. Why do you want to join Zoho?
3. What do you know about Zoho Corporation?
4. What are your strengths and weaknesses?
5. Why should we hire you?
6. Where do you see yourself in 5 years?
7. Are you comfortable working under pressure?
8. Describe a challenge you faced and how you handled it.
9. What motivates you?
10. Explain your biggest achievement.

---

Communication & Personality Questions

1. How do you handle criticism?
2. Explain a situation where you worked in a team.
3. How would your friends describe you?
4. What would you do if your teammate is not cooperating?
5. How do you manage your time?
6. What are your hobbies and interests?
7. Explain a conflict you faced in a project.
8. Are you a leader or a follower?
9. How do you learn new technologies quickly?
10. Why do you think communication skills matter in IT companies?

---

Final HR Round Questions

1. Why should Zoho select you?
2. Are you willing to relocate?
3. What salary do you expect?
4. What makes you different from other candidates?
5. Do you have any questions for us?
6. What are your long-term goals?
7. How do you handle failure?
8. What type of work environment do you prefer?
9. Are you open to learning new technologies?
10. Why do you want a career in software development?`,
      answer: `HR, COMMUNICATION & PERSONALITY SOLUTIONS:

1. Tell me about yourself: Present yourself as a dedicated, problem-solving software engineer focusing on clean algorithms, systems design, and craft. Highlight your project portfolio.
2. Why Zoho: Highlight Zoho's unique boot-strapped business model, focus on product engineering rather than short-term valuations, and focus on long-term capital efficiency and employee trust.
3. What you know about Zoho: Zoho is a global SaaS giant offering a suite of over 55 apps (CRM, Mail, Creator) that runs entirely bootstrapped and has over 100 million users worldwide.
4. Strengths & Weaknesses: A key strength is your analytical problem-solving and perseverance. A weakness is sometimes taking too long to optimize small chunks of helper code.
5. Why should we hire you: Offer solid algorithmic fundamentals, collaborative commitment, and a strong work ethic aligned with Zoho's bootstrap mindset.
6. Five years: Aim to progress into a Senior Product Architect and tech lead, designing high-availability web systems or service pipelines.
7. Working under pressure: Maintain a quiet composure, map task requirements, isolate the bottleneck, and tackle code issues systematically.
8. Challenge faced: Share a narrative about debugging an persistent database or api synchronization issue using logical isolation steps.
9. Motivation: Motivated by building software tools that have a tangible, positive impact on users' business workflows.
10. Biggest achievement: Talk about building a high-efficiency prototype or system that achieved real-time updates and solved user issues.
11. Handling criticism: View review comments as technical diagnostic feedback that assists in elevating code design standards.
12. Working in a team: Emphasize clear delegation of tasks, consistent Git branches, transparent daily updates, and constructive feedback.
13. Friends describing you: Reliable, logical, composed under pressure, and always curious to learn how things compile and execute under the hood.
14. Non-cooperative teammate: Sit down with them privately to understand any technical blockers they are facing and pair-program if helpful.
15. Managing time: Prioritize tasks based on urgency and direct impact, using Pomodoro or kanban boards to track progress.
16. Hobbies & interests: Solving algorithmic riddles, reading system architecture blogs, and playing music or strategy sports.
17. Project conflict: Resolved a dispute over database schemas by designing micro-benchmarks to compare performance and query latency objectively.
18. Leader or Follower: Composed to lead features with clear direction, but equally adaptive to follow and execute critical system modules.
19. Learning quickly: Read official API docs, explore github source reference projects, and build a localized sandbox playground.
20. Why communication matters: IT is a team sport; translating technical designs into clear team coordinates saves critical hours of rework.
21. Why Zoho select you: You bring strong core CS knowledge, a passion for product craft, and value long-term technical contributions.
22. Willing to relocate: Yes, excited to work in Zoho's collaborative development campuses.
23. Salary expectations: Open to competitive, standard compensation based on your technical merit, skills, and industry norms.
24. What makes you different: A deep respect for product detail, a self-driven learning style, and zero reliance on high-level mock libraries.
25. Questions for us: Ask about their latest R&D challenges, their plans for generative AI integrations in Zoho Creator, or team mentoring tracks.
26. Long-term goals: Becoming a world-class technology architect, leading key pieces of high-scale enterprise SaaS or PaaS software.
27. Handling failure: Own the failure completely, perform a root-cause diagnostic writeup, and deploy automated test protections.
28. Preferred work environment: Collaborative, metrics-driven, quiet focused environments where engineering capability is valued above style.
29. Learning new technologies: Always eager; Zoho's extensive product stack presents continuous learning opportunities.
30. Why software development career: Fascinated by the power of compiling logic to solve complex enterprise problems instantly.`,
      explanation: 'Evaluates Zoho-specific boots-trapped philosophy alignment, team communication, and personal problem-solving values.'
    },
    {
      category: 'Programming',
      difficulty: 'Medium',
      question: `Programming Fundamentals Questions

1. What is the difference between a compiler and an interpreter?
2. Explain OOP concepts.
3. What is encapsulation?
4. What is polymorphism?
5. Difference between stack and queue.
6. Explain arrays and linked lists.
7. What is recursion?
8. Difference between C, C++, and Java.
9. What is memory allocation?
10. Explain pointers in C.

---

C Programming Questions

1. Write a program to reverse a string.
2. Write a program to check palindrome numbers.
3. Difference between "malloc()" and "calloc()".
4. Explain structures and unions.
5. What are dangling pointers?
6. Write a program for Fibonacci series.
7. Explain call by value and call by reference.
8. Write a program to swap two numbers without a temporary variable.
9. Difference between "break" and "continue".
10. Explain segmentation fault.

---

Java Interview Questions

1. What is JVM?
2. Explain inheritance in Java.
3. Difference between method overloading and overriding.
4. What is abstraction?
5. Explain exception handling.
6. What is multithreading?
7. Difference between ArrayList and LinkedList.
8. Explain constructors in Java.
9. What are access modifiers?
10. Explain garbage collection.`,
      answer: `PROGRAMMING, C & JAVA SOLUTIONS:

1. Compiler vs Interpreter: A compiler translates the entire source code into machine code at once before execution; an interpreter translates and executes code line-by-line.
2. OOP Concepts: Organized around Classes and Objects, featuring Encapsulation, Inheritance, Polymorphism, and Abstraction to structure software cleanly.
3. Encapsulation: Bundling data variables and methods into a single class unit, preventing external direct mutation via private scopes.
4. Polymorphism: The ability of different classes to respond to the same message or method call in custom ways (static or dynamic).
5. Stack vs Queue: A Stack is a LIFO (Last In First Out) structure; a Queue is a FIFO (First In First Out) structure.
6. Array vs Linked List: Arrays are contiguous blocks with O(1) random access; Linked lists are chained node structures with O(n) sequential lookup.
7. Recursion: A programming trick where a function invokes itself to break a large task down, needing base cases to guard against stack overflows.
8. C vs C++ vs Java: C is procedural and compiled; C++ adds classes and low-level memory; Java compiles to bytecode run on the JVM with native memory handling.
9. Memory Allocation: Reserving memory blocks (static on stack, dynamic on heap) to store data buffers during runtimes.
10. Pointers: Variables that store physical or logical memory addresses of other variables, enabling direct hardware control.
11. Reverse a String: Swap characters from ends inward using two pointers: \`for(int i=0, j=len-1; i<j; i++, j--) { char t=s[i]; s[i]=s[j]; s[j]=t; }\`.
12. Palindrome Numbers: Collect reversed digits: \`while(n>0) { rev = rev*10 + n%10; n /= 10; }\` and compare against the starting value.
13. malloc() vs calloc(): \`malloc\` allocates raw uninitialized memory bytes; \`calloc\` allocates zero-initialized buffers using element size and count.
14. Structures vs Unions: Structures assign unique memory offsets for each member; Unions share a single overlapping memory block among all members.
15. Dangling Pointers: A pointer variable pointing to a memory block that has already been deallocated or freed, leading to crash issues.
16. Fibonacci Series: Iterate and compile rolling sums: \`for(int i=2; i<n; i++) { next = prev + curr; prev = curr; curr = next; }\`.
17. Call by Value vs Reference: Call by value copies data arguments (retaining original values); Call by reference passes memory address pointers (mutating original values).
18. Swap without Temp: Swap algebraically: \`a = a + b; b = a - b; a = a - b;\` or use bitwise XOR: \`a ^= b; b ^= a; a ^= b;\`.
19. break vs continue: \`break\` instantly exits the nearest enclosing loop; \`continue\` skips the current iteration and jumps to the next loop evaluation.
20. Segmentation Fault: An operating system memory safety crash occurring when a process tries to access restricted or unmapped memory blocks.
21. JVM (Java Virtual Machine): An abstract computing machine that verifies, compiles, and executes compiled Java bytecode on physical hardware.
22. Java Inheritance: Extending classes (\`class B extends A\`) to reuse fields and methods, supporting single inheritance and multi-inheritance via interfaces.
23. Overloading vs Overriding: Overloading uses identical names with different signatures in a class; Overriding re-defines a parent method in a subclass.
24. Abstraction: Hiding internal system implementation details while exposing only standard essential operations via interfaces or abstract classes.
25. Exception Handling: Safe error recovery using try-catch-finally blocks to handle checked or unchecked errors gracefully.
26. Multithreading: Running concurrent subprocess execution paths inside a program space to make full use of multi-core CPU processors.
27. ArrayList vs LinkedList: ArrayList uses dynamic array storage with O(1) indexing; LinkedList uses double-linked node structures with O(1) point updates.
28. Java Constructors: Special methods invoked during object instantiation (\`new Object()\`) possessing identical class names and no return type.
29. Access Modifiers: Keyword restrictions: \`private\` (class only), \`default\` (package), \`protected\` (package & subclasses), and \`public\` (anywhere).
30. Java Garbage Collection: An automated thread that scans the heap heap space, tracing reference trees to purge unreachable objects and free RAM.`,
      explanation: 'Verifies programmatic understanding around memory management, C and Java syntax structures, and object models.'
    },
    {
      category: 'Databases',
      difficulty: 'Medium',
      question: `Python Interview Questions

1. Why is Python popular?
2. Difference between list and tuple.
3. Explain Python dictionaries.
4. What are lambda functions?
5. Explain decorators in Python.
6. Difference between deep copy and shallow copy.
7. What is PEP 8?
8. Explain file handling in Python.
9. What are Python modules?
10. Explain exception handling in Python.

---

Web Development Questions

1. Difference between HTML and HTML5.
2. Explain CSS box model.
3. What is JavaScript?
4. Difference between "==" and "===".
5. What is DOM?
6. Explain responsive web design.
7. What are APIs?
8. Difference between frontend and backend.
9. Explain HTTP and HTTPS.
10. What is REST API?

---

Database & SQL Questions

1. What is normalization?
2. Difference between DELETE, DROP, and TRUNCATE.
3. Explain primary key and foreign key.
4. What is a JOIN?
5. Difference between WHERE and HAVING clause.
6. Explain indexing in SQL.
7. Write a query to find the second highest salary.
8. What is a view in SQL?
9. Explain ACID properties.
10. Difference between SQL and NoSQL databases.`,
      answer: `PYTHON, WEB DEV & DATABASE SOLUTIONS:

1. Python Popularity: Highly readable syntax, massive standard library, robust community, and flexible capabilities (ML, scripts, web servers).
2. List vs Tuple: Lists are mutable dynamic arrays (\`[]\`); Tuples are immutable static sequences (\`()\`) optimizing lookup speeds.
3. Python Dictionaries: Key-value hash tables storing unique keys with amortized O(1) search, insert, and update operations.
4. Lambda Functions: Small, inline anonymous helper functions defined on-the-fly (\`lambda x, y: x + y\`) to streamline iterator filters.
5. Python Decorators: Wrappers modifying helper functions without changing their source code by taking a function and returning a revised task.
6. Shallow vs Deep Copy: Shallow duplicate maps topmost references while sharing nested objects; Deep copy recursively clones the entire graph.
7. PEP 8: Python Enterprise Proposal specifying standard visual styling rules (4 spaces, spacing around operations, camelCase vs snake_case).
8. File Handling: Using contextual handles (\`with open() as f:\`) to allocate reader systems and ensure files are closed automatically.
9. Python Modules: Packages and scripts hosting reusable classes and methods, imported to namespace code partitions elegantly.
10. Python Exceptions: Catching runtime errors gracefully via clean sequential blocks (\`try...except Exception as e...finally\`).
11. HTML vs HTML5: HTML5 introduces semantic tags (\`<header>\`, \`<video>\`), responsive local storage APIs, and standard inline SVG renderings.
12. CSS Box Model: Margin (spacing), Border (boundaries), Padding (inner space), and Content (the actual element payload).
13. JavaScript: A lightweight, dynamically-typed scripting language with single-threaded asynchronous loops used for highly interactive apps.
14. double-equals vs triple-equals: \`==\` triggers dynamic type-coercion before equality comparison; \`===\` checks both value and strict type.
15. DOM (Document Object Model): An interactive tree representation of HTML documents, exposed to JS scripts to update visual elements.
16. Responsive Web Design: Applying media queries, fluid percentage columns, and responsive flexboxes to adapt the site to multiple screens.
17. APIs (Application Programming Interfaces): Defined endpoints that allow separate programs to exchange datasets securely over networks.
18. Frontend vs Backend: Frontend designs the reactive browser layouts; Backend computes data logic and organizes databases.
19. HTTP vs HTTPS: HTTP passes plain-text channels; HTTPS integrates SSL/TLS security handshakes to encrypt data transferring over web ports.
20. REST APIs: Standardized API architecture utilizing HTTP methods (GET, POST, PUT, DELETE) to manage stateless server resources.
21. Normalization: Organizing schemas (1NF, 2NF, 3NF) to decompose massive tables, avoiding redundant edits and data anomalies.
22. DELETE vs DROP vs TRUNCATE: DELETE wipes rows conditionally (can rollback); TRUNCATE drops all table rows quickly; DROP deletes both table rows and schema.
23. Primary vs Foreign Key: Primary Key guarantees unique row identity; Foreign Key links table rows to parent table entries to secure relational integrity.
24. SQL Joins: Merging row sources. INNER gathers direct matches; LEFT captures everything on the left alongside matched right files; FULL merges everything.
25. WHERE vs HAVING: WHERE filters source table rows BEFORE group accumulation; HAVING filters accumulated results AFTER GROUP BY operations.
26. Indexing: Creating B-Tree arrays on key columns to accelerate query search operations, at a minor cost to disk write steps.
27. Second Highest Salary: \`SELECT MAX(Salary) FROM Employees WHERE Salary < (SELECT MAX(Salary) FROM Employees);\` or use OFFSET loops in Postgres/SQL.
28. SQL Views: Saved virtual table layouts built over query queries, operating as readable targets without duplicate schema storage.
29. ACID Properties: Atomicity (all-or-nothing), Consistency (rules valid), Isolation (concurrency isolated), Durability (written to persistent disk).
30. SQL vs NoSQL: SQL forces structured schemas and strict relationships; NoSQL facilitates horizontal scaling via flexible document stores.`,
      explanation: 'Evaluates scripting proficiency, modern web interface structures, and relational database integrity constraints.'
    },
    {
      category: 'DSA',
      difficulty: 'Medium',
      question: `Aptitude & Logical Reasoning Questions

1. Find the next number in the series: 2, 6, 12, 20, 30, ?
2. A train crosses a pole in 12 seconds and a platform in 20 seconds. Find the length of the platform.
3. What is the probability of getting two heads when tossing two coins?
4. Simplify: (25 × 25) ÷ 5
5. Solve percentage-based profit and loss problems.
6. Find the odd one out in a given sequence.
7. Solve seating arrangement puzzles.
8. Time and work-based questions.
9. Blood relation reasoning questions.
10. Coding-decoding logical questions.

---

Data Structures & Algorithms Questions

1. What is the time complexity of binary search?
2. Explain merge sort.
3. Difference between stack and heap memory.
4. What is a binary tree?
5. Explain linked list traversal.
6. What is dynamic programming?
7. Explain BFS and DFS.
8. What are hash tables?
9. Explain recursion with an example.
10. What is the difference between linear search and binary search?

---

Advanced Technical Questions

1. Explain operating system process scheduling.
2. What is deadlock?
3. Difference between process and thread.
4. Explain TCP/IP model.
5. What is virtualization?
6. Explain cloud computing basics.
7. What are microservices?
8. Difference between monolithic and microservice architecture.
9. Explain multithreading synchronization.
10. What is load balancing?`,
      answer: `APTITUDE, DATA STRUCTURES & TECHNICAL SOLUTIONS:

1. Series Puzzle: The series increases by sequential even numbers: +4, +6, +8, +10. Thus, the next addition is +12, making the next value (30 + 12) = 42.
2. Train Calculation: Let train length be L and speed be S. S = L/12. For platform P, S = (L+P)/20. Thus L/12 = (L+P)/20 => 20L = 12L + 12P => 8L = 12P => P = 2/3 * L.
3. Two Coins Probability: Sample space = {HH, HT, TH, TT}. Favorable output is {HH} (1 case). Probability is 1 / 4 = 25%.
4. Simplification: (25 * 25) / 5 = 625 / 5 = 125.
5. Profit and Loss: Selling Price = Cost Price * (1 + Profit%). If cost is $100 and margin is 20%, selling price is $120. Loss reverses the multiplier.
6. Odd One Out: Group sequences by logical patterns (e.g., primes, squares, letters distance) to find elements that fail the mathematical condition.
7. Seating Arrangement: Set anchor positions relative to fixed constraints (such as "X is immediately left of Y") to map circular or linear arrays.
8. Time and Work: If A takes d1 days and B takes d2 days, combined efficiency is (1/d1 + 1/d2) per day. Total days = (d1 * d2) / (d1 + d2).
9. Blood Relations: Create a family hierarchy tree mapping generations, clarifying pathways like maternal grandparent, niece, or cousin.
10. Coding-Decoding: Identify ASCII alphabet shift offsets (like ROT13, +3, -2) between matching ciphertext inputs to translate characters.
11. Binary Search Complexity: O(log N) operations since the search range is halved at each step, requiring sorted list spaces.
12. Merge Sort: A divide-and-conquer algorithm splitting lists in half, sorting halves recursively, and merging them back in O(N log N) time.
13. Stack vs Heap Memory: Stack stores quick local primitives (auto-cleaned on scope exit); Heap holds large dynamially instantiated class objects.
14. Binary Tree: A hierarchical node structure where each node can have at most two children (left and right).
15. Linked List Traversal: Starting from the head pointer, continuously visiting nodes via their next pointers: \`while(node != null) { node = node.next; }\`.
16. Dynamic Programming: Overcoming overlapping subproblems by storing subproblem solutions in memory grids (memoization or tabulation).
17. BFS vs DFS: BFS explores layer-by-layer using a FIFO queue; DFS travels deep along paths before backtracking using LIFO recursion stacks.
18. Hash Tables: Key-value directories mapping inputs to bucket slots through mathematical hash calculations in amortized O(1) time.
19. Recursion: A function calling itself to break down problems. E.g., Factorial: \`fact(n) = n * fact(n-1)\`, terminating when \`n <= 1\`.
20. Linear vs Binary Search: Linear checks items sequentially in O(N) time; Binary search halves sorted partitions recursively in O(log N) time.
21. Process Scheduling: An OS module choosing active processes for CPU execution using algorithms like Round Robin or Priority schedules.
22. Deadlock: A frozen system state where processing queues lock up waiting on circular resources, with no thread releasing its hold.
23. Process vs Thread: Processes run isolated in distinct physical kernel partitions; Threads split subtask executions inside shared process RAM.
24. TCP/IP Model: A four-layer network stack: Link/Network Access layer, Internet routing, Transport packets (TCP/UDP), and Application data (HTTP).
25. Virtualization: Standard hypervisor abstractions that segment real physical motherboard cards into multiple isolated virtual operating systems.
26. Cloud Computing: Accessing on-demand server processing power, database storage spaces, and system networks on a pay-as-you-go model.
27. Microservices: Decoupled service structures deploying standalone backend processes communicating via lightweight REST or RPC pathways.
28. Monolith vs Microservices: Monoliths manage all operations as one massive file; Microservices split them into independent, modular containers.
29. Multithreading Synchronization: Using mutexes, locks, or semaphores to isolate memory writing processes, preventing fatal concurrency corruptions.
30. Load Balancing: Distributing web request traffic evenly across identical server clusters to optimize uptime and prevent server overload.`,
      explanation: 'Evaluates logical thinking speeds, foundational algorithmic classes, and virtual operating systems environments.'
    },
    {
      category: 'Company Specific',
      difficulty: 'Hard',
      question: `Coding Questions Asked in Zoho

1. Reverse a string without using built-in functions.
2. Find duplicate elements in an array.
3. Check whether a number is prime.
4. Find factorial using recursion.
5. Sort an array without using sorting libraries.
6. Find the largest and smallest element in an array.
7. Implement binary search.
8. Check whether two strings are anagrams.
9. Remove duplicates from a string.
10. Find the frequency of characters in a string.

---

Advanced Coding Challenges

1. Implement a custom linked list.
2. Create an LRU cache.
3. Solve the longest palindrome substring problem.
4. Implement stack using queues.
5. Solve matrix rotation problems.
6. Design a mini banking system.
7. Detect cycles in linked lists.
8. Implement merge sort from scratch.
9. Build a simple compiler parser.
10. Solve graph traversal problems.

---

Zoho System Design & Problem-Solving Questions

1. Design a URL shortener system.
2. Design a chat application.
3. How would you scale a web application?
4. Explain caching mechanisms.
5. Design an online bookstore database.
6. How would you optimize a slow SQL query?
7. Explain load balancing with examples.
8. Design a notification system.
9. How would you secure user data?
10. Explain API rate limiting.`,
      answer: `CODING, ADVANCED ALGORITHMS & SYSTEM DESIGN SOLUTIONS:

1. Reverse a String: Track pointers at indices \`left = 0\` and \`right = length - 1\`, swapping characters until they meet.
2. Find Duplicates: Traverse the array while storing elements in a HashSet; if insertion checks fail, log the element as a duplicate.
3. Prime Check: Test if index factors exist between 2 and \`sqrt(n)\`. If divisibility occurs, the number is composite.
4. Factorial Recursion: Multiply current value by recursive call: \`long fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\`.
5. Manual Sort: Sort using Bubble Sort, looping adjacent elements and swapping if \`arr[j] > arr[j+1]\`, repeating in O(N^2) time.
6. Min and Max: Set \`min = max = arr[0]\`, loop other elements, and adjust values when smaller or larger values are found.
7. Binary Search: Halve sorted ranges dynamically: \`mid = start + (end - start)/2\`. Move pointers depending on comparisons.
8. Anagram Strings: Compare frequency tables of both strings; character counts must match exactly.
9. Remove String Duplicates: Loop characters of the string, inserting them into a LinkedHashSet to retain order, then building the result string.
10. Frequency of Characters: Loop elements while incrementing values in a Map: \`map.put(c, map.getOrDefault(c, 0) + 1)\`.
11. Custom Linked List: Define a Node class with \`T data\` and \`Node next\`. Implement methods like \`head\`, \`insertAtPart\`, and \`delete\`.
12. LRU Cache: Build a combination of a HashMap and a Double Linked List. HashMap handles O(1) lookups; DLL manages node eviction.
13. Longest Palindrome Substring: Track outer boundaries, expanding outward from core midpoints (odd and even lengths) to trace symmetrical patterns.
14. Stack Using Queues: Maintain a primary queue and push elements to a helper queue, swapping them on pop to simulate LIFO behavior.
15. Matrix Rotation: Rotate a matrix 90 degrees by transposing the grid values first, and then reversing every individual row.
16. Mini Banking System: Construct robust state abstractions with private balances, adding synchronized methods for deposit, verify, and transfer.
17. Detect Cycles: Use Floyd's Tortoise and Hare pointers. If the fast pointer meets the slow pointer inside the list, a loop exists.
18. Merge Sort Implementation: Split arrays into left and right halves recursively, sorting them, and then merging them: \`while(l < left.length && r < right.length)\`.
19. Simple Compiler Parser: Build a Lexer to tokenize characters, then feed tokens into a recursive descent Parser to build abstract trees.
20. Graph Traversals: Initialize adjacency list representation matrices, exploring nodes with BFS (queue) or DFS (recursion/stack).
21. URL Shortener Design: Store maps linking Base62 encoded hash strings (such as \`zoho.com/abc\`) to long destination URLs in persistent key-value databases.
22. Chat App Design: Build server socket channels (WebSockets) coordinating client threads, persisting conversations in message storage.
23. Scaling Web Apps: Segment services horizontally, add localized memory caches (Redis), cluster databases, and configure CDN gateways.
24. Caching Mechanisms: Caching keeps active database entries in fast RAM storage, utilizing strategies like Write-Through or eviction.
25. Bookstore Schema: Design relational tables for \`Customers\`, \`Books\`, and \`Orders\` with foreign key relations and indexes.
26. Query Optimization: Run \`EXPLAIN\` to isolate scans, add indexes, structure proper joins, and partition massive transactional records.
27. Load Balancers: Configure reverse proxies (Nginx) to route traffic using Round Robin or IP Hash algorithms, ensuring uptime.
28. Notification System: Construct resilient worker tasks, queuing alert pipelines through publish-subscribe queues (RabbitMQ/Kafka).
29. Securing User Data: Encrypt fields, hash password strings using robust algorithms, force SSL tunnels, and enforce role access.
30. API Rate Limiting: Limit client queries using Token Bucket algorithms on edge gateways, returning HTTP status 429 when limits are breached.`,
      explanation: 'Evaluates Zoho core developer interview expectations: standard pointer algos, raw string parsers, and custom web server scaling configurations.'
    }
  ],
  'tcs': TCS_QUESTIONS,
  'infosys': INFOSYS_QUESTIONS,
  'tech-mahindra': TECH_MAHINDRA_QUESTIONS,
  'wipro': WIPRO_QUESTIONS,
  'accenture': ACCENTURE_QUESTIONS,
  'cognizant': COGNIZANT_QUESTIONS,
  'capgemini': CAPGEMINI_QUESTIONS,
  'ibm': IBM_QUESTIONS,
  'deloitte': DELOITTE_QUESTIONS
};

// Generic fallback patterns to generate a standard, perfect catalog of 10 categories
export const CATEGORY_DEFAULTS: Record<string, { q: string, a: string, e: string, diff: 'Easy' | 'Medium' | 'Hard' }> = {
  'Aptitude': {
    q: 'A train 120 meters long passes an electrical telegraph pole in exactly 9 seconds. Calculate the physical velocity of the train in kilometers per hour.',
    a: 'Speed = Distance / Time = 120m / 9s = 13.33 meters/second. Multiply by (18 / 5) to convert to km/h: 13.33 * 3.6 = 48 km/h.',
    e: 'Direct ratio calculation. Polarity math rules dictate speed = platform length divided by absolute scale of temporal transit.',
    diff: 'Easy'
  },
  'Programming': {
    q: 'Describe the differences between Shallow Copying and Deep Copying in application runtime memory, using TypeScript or Java examples.',
    a: 'Shallow copy duplicates reference addresses so modified nested elements affect both copies. Deep copy recursively duplicates all memory nodes.',
    e: 'Object.assign() creates shallow properties. JSON serialize/deserialize or structuralClone() achieves deep duplicates.',
    diff: 'Easy'
  },
  'Databases': {
    q: 'Explain ACID properties in database management system transactions. Why is Isolation particularly critical?',
    a: 'ACID = Atomicity, Consistency, Isolation, Durability. Isolation prevents concurrent transactions from reading incomplete states.',
    e: 'Enforced via locking mechanics or MVCC. Prevents problems like dirty reads, non-repeatable reads, and phantom anomalies.',
    diff: 'Medium'
  },
  'Operating Systems': {
    q: 'What is a Deadlock? List the four mandatory conditions required for a deadlock to occur.',
    a: 'Deadlock describes absolute lock contention. The four conditions are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
    e: 'Eliminating any one condition defeats deadlocks. Prevent with deadlock detection algorithms or ordered locking.',
    diff: 'Medium'
  },
  'Computer Networks': {
    q: 'Explain the step-by-step process of the TCP Three-Way Handshake connection cycle.',
    a: '1. Client sends SYN (Synchronize). 2. Server responds SYN-ACK (Acknowledge). 3. Client transmits ACK to confirm.',
    e: 'This initializes sequence numbers on both sides, preparing reliable communication frames.',
    diff: 'Easy'
  },
  'System Design': {
    q: 'How does Vertical Scaling differ from Horizontal Scaling, and what is the role of a Load Balancer in the latter?',
    a: 'Vertical is upgrading hardware on one server. Horizontal is adding more servers and using a load balancer to distribute traffic.',
    e: 'Horizontal scaling has high fault-tolerance, while vertical scaling hits a physical performance wall.',
    diff: 'Medium'
  },
  'Behavioral': {
    q: 'Describe a situation where you had to debug a critical production outage under high pressure.',
    a: 'Emphasize your systematic approach: isolate logs, roll back recent deployments, communicate updates, and implement a long-term patch.',
    e: 'Stresses accountability, root cause analysis, composure, and dynamic problem-solving capacity.',
    diff: 'Medium'
  },
  'HR Questions': {
    q: 'Why should we hire you? What makes you unique compared to other candidates?',
    a: 'Highlight your unique mix of rapid software implementation skills, engineering practices checkups, and strong collaborative team attitude.',
    e: 'Demonstrates professional self-awareness, alignment with organizational missions, and high motivation.',
    diff: 'Easy'
  },
  'Company Specific': {
    q: 'Why are you interested in joining our company over other options in the industry?',
    a: 'Detail your connection to the company\'s core products, engineering culture, and the growth opportunities within their high-scale track.',
    e: 'Demonstrates authentic motivation, active research, alignment with product targets, and a long-term focus.',
    diff: 'Easy'
  }
};

export function parseAndExpandQuestions(
  companyId: string,
  rawItems: Omit<InterviewQuestion, "id" | "companyId">[]
): InterviewQuestion[] {
  const categoryKeywords = [
    "round",
    "questions",
    "problems",
    "fundamentals",
    "basics",
    "preparation",
    "algorithms",
    "design",
    "programming",
    "coding",
    "topics"
  ];

  function isCategory(lineText: string): boolean {
    const text = lineText.toLowerCase();
    return categoryKeywords.some(keyword => text.includes(keyword));
  }

  function isValidQuestion(text: string): boolean {
    const trimmed = text.trim();
    if (trimmed.length === 0) return false;

    // Ends with question mark is absolute path
    if (trimmed.endsWith('?')) return true;

    const lower = trimmed.toLowerCase();

    // Check clear intro texts to exclude
    if (
      lower.includes("answer these") ||
      lower.includes("this section") ||
      lower.includes("this comprehensive") ||
      lower.includes("tests coding") ||
      lower.includes("test coding") ||
      lower.includes("practice precise") ||
      lower.includes("explore high-impact") ||
      lower.includes("topics spanning") ||
      lower.includes("most common")
    ) {
      return false;
    }

    const questionVerbs = [
      "tell", "walk", "why", "what", "how", "explain", "describe", "solve", 
      "is", "are", "can", "do", "does", "run", "reverse", "detect", "find", 
      "implement", "design", "evaluate", "compare", "write"
    ];
    const startsWithVerb = questionVerbs.some(verb => lower.startsWith(verb));

    const wordCount = trimmed.split(/\s+/).length;

    // Standalone coding problems name like "Two Sum", "LRU Cache", "Merge Intervals"
    if (wordCount <= 8 && !trimmed.includes(':') && !trimmed.includes('\n')) {
      return true;
    }

    if (trimmed.endsWith('.') && (startsWithVerb || wordCount < 15)) {
      return true;
    }

    return false;
  }

  const expandedList: InterviewQuestion[] = [];
  let idIndex = 1;

  rawItems.forEach(parentItem => {
    // If the question does not contain bullet points or numbered lists or line breaks, keep it as is
    if (!parentItem.question.includes('\n') && !/^\s*\d+\.\s+/.test(parentItem.question)) {
      expandedList.push({
        id: `iq-${companyId}-${idIndex++}`,
        companyId,
        category: parentItem.category,
        difficulty: parentItem.difficulty,
        question: parentItem.question.trim(),
        answer: parentItem.answer,
        explanation: parentItem.explanation
      });
      return;
    }

    // Split parent question into lines
    const lines = parentItem.question.split('\n');
    let currentCategory = parentItem.category;
    let currentDifficulty = parentItem.difficulty;

    const trimmedLines = lines.map(l => l.trim());

    // First, let's identify all numbered items in this parent block
    const itemsToProcess: { 
      text: string; 
      category: string; 
      difficulty: 'Easy' | 'Medium' | 'Hard' 
    }[] = [];

    for (let i = 0; i < trimmedLines.length; i++) {
      const line = trimmedLines[i];
      if (!line) continue;

      // Rule 1: Markdown headings define metadata only
      if (line.startsWith('#')) {
        const cleanHeading = line.replace(/^#+\s*/, '').trim();
        const lowerHeading = cleanHeading.toLowerCase();
        if (lowerHeading.includes('easy')) {
          currentDifficulty = 'Easy';
        } else if (lowerHeading.includes('medium')) {
          currentDifficulty = 'Medium';
        } else if (lowerHeading.includes('hard')) {
          currentDifficulty = 'Hard';
        }
        if (cleanHeading && !cleanHeading.toLowerCase().includes('level')) {
          currentCategory = cleanHeading as any;
        }
        continue;
      }

      // Is it a numbered line?
      const isNumbered = /^\s*(?:\[[A-Za-z]+\]:?\s*)?\d+\.\s+/.test(line);

      if (isNumbered) {
        // Find next non-empty line to check Rule 2
        let nextNonEmptyLine = '';
        for (let j = i + 1; j < trimmedLines.length; j++) {
          if (trimmedLines[j]) {
            nextNonEmptyLine = trimmedLines[j];
            break;
          }
        }

        const isNextNumbered = /^\s*(?:\[[A-Za-z]+\]:?\s*)?\d+\.\s+/.test(nextNonEmptyLine);

        // Rule 2 & 3: Category heading checks
        // We also check if it's NOT a valid question itself so we don't accidentally swallow questions
        if ((isCategory(line) || isNextNumbered) && !isValidQuestion(line)) {
          const cleanCat = line
            .replace(/^\s*(?:\[[A-Za-z]+\]:?\s*)?\d+\.\s+/, '')
            .replace(/\s*\(.*?\)/g, '')
            .replace(/:/g, '')
            .trim();
          if (cleanCat) {
            currentCategory = cleanCat as any;
          }
          continue;
        }
      }

      // Check if this line has multiple inline numbered items
      const hasMultipleNumbers = /,\s*\d+\.\s+/.test(line);

      if (hasMultipleNumbers) {
        const parts = line.split(/,\s*\d+\.\s+/);
        parts.forEach((part, partIdx) => {
          let cleanPart = part.trim();
          if (partIdx === 0) {
            cleanPart = cleanPart.replace(/^\s*(?:\[[A-Za-z]+\]:?\s*)?\d+\.\s+/, '');
          }

          let partDiff = currentDifficulty;
          if (cleanPart.startsWith('[EASY]:')) {
            partDiff = 'Easy';
            cleanPart = cleanPart.substring(7).trim();
          } else if (cleanPart.startsWith('[MEDIUM]:')) {
            partDiff = 'Medium';
            cleanPart = cleanPart.substring(9).trim();
          } else if (cleanPart.startsWith('[HARD]:')) {
            partDiff = 'Hard';
            cleanPart = cleanPart.substring(7).trim();
          }

          if (isValidQuestion(cleanPart)) {
            itemsToProcess.push({
              text: cleanPart,
              category: currentCategory,
              difficulty: partDiff
            });
          }
        });
      } else {
        let cleanQuestion = line.trim();
        if (isNumbered) {
          cleanQuestion = cleanQuestion.replace(/^\s*(?:\[[A-Za-z]+\]:?\s*)?\d+\.\s+/, '');
        }

        let lineDiff = currentDifficulty;
        if (cleanQuestion.startsWith('[EASY]:')) {
          lineDiff = 'Easy';
          cleanQuestion = cleanQuestion.substring(7).trim();
        } else if (cleanQuestion.startsWith('[MEDIUM]:')) {
          lineDiff = 'Medium';
          cleanQuestion = cleanQuestion.substring(9).trim();
        } else if (cleanQuestion.startsWith('[HARD]:')) {
          lineDiff = 'Hard';
          cleanQuestion = cleanQuestion.substring(7).trim();
        }

        if (isValidQuestion(cleanQuestion)) {
          itemsToProcess.push({
            text: cleanQuestion,
            category: currentCategory,
            difficulty: lineDiff
          });
        }
      }
    }

    // Now, let's map each processed item into a final expanded question with custom answer matching
    itemsToProcess.forEach((item, index) => {
      // Find matching answer for index + 1
      let individualAnswer = parentItem.answer;
      const numPrefix = `${index + 1}.`;

      let startIdx = parentItem.answer.indexOf(numPrefix);
      if (startIdx === -1) {
        startIdx = parentItem.answer.search(new RegExp(`\\b${index + 1}\\.\\s`));
      }

      if (startIdx !== -1) {
        // Find next index position
        let endIdx = -1;
        const nextRegex = new RegExp(`\\b${index + 2}\\.\\s`);
        const nextMatch = parentItem.answer.substring(startIdx + 2).match(nextRegex);
        if (nextMatch && nextMatch.index !== undefined) {
          endIdx = startIdx + 2 + nextMatch.index;
        }

        if (endIdx !== -1) {
          individualAnswer = parentItem.answer.substring(startIdx, endIdx).trim();
        } else {
          individualAnswer = parentItem.answer.substring(startIdx).trim();
        }
        
        individualAnswer = individualAnswer.replace(/^\s*\d+\.\s*/, '').trim();
      } else {
        if (parentItem.answer && !parentItem.answer.includes('1.')) {
          individualAnswer = parentItem.answer;
        } else {
          individualAnswer = `Review core engineering patterns and solution approaches for company interview tracks.`;
        }
      }

      expandedList.push({
        id: `iq-${companyId}-${idIndex++}`,
        companyId,
        category: item.category as any,
        difficulty: item.difficulty,
        question: item.text,
        answer: individualAnswer,
        explanation: parentItem.explanation || 'Review standard system implementation patterns.'
      });
    });
  });

  const idsToRemove = [
    'iq-intel-1',
    'iq-intel-12',
    'iq-intel-23',
    'iq-intel-31',
    'iq-intel-39',
    'iq-intel-47',
    'iq-intel-49',
    'iq-intel-50',
    'iq-intel-54',
    'iq-intel-73',
    'iq-intel-84'
  ];

  return expandedList.filter(q => !idsToRemove.includes(q.id));
}

/**
 * Returns a complete, deterministic set of interview questions for the given list of companies,
 * ensuring each company has at least 3-5 solid preparation questions.
 */
export function getFullyFormedSeedInterviewQuestions(companiesList: { id: string; name: string }[]): InterviewQuestion[] {
  const resultList: InterviewQuestion[] = [];

  companiesList.forEach(company => {
    const slug = company.id;
    const tailored = TAILORED_QUESTIONS_MAP[slug];

    if (tailored && tailored.length > 0) {
      // Automatically flatten grouped sections (e.g. apple, netflix) using our strict rules!
      const expandedTailored = parseAndExpandQuestions(slug, tailored);
      
      // Verification log check
      console.log(`Pre-verify verification table for Company: ${slug.toUpperCase()}`);
      console.table(expandedTailored.slice(0, 20));

      resultList.push(...expandedTailored);
    }

    // Now seed additional diverse general categories so every company has custom-tailored coverage across categories
    const categoriesToSeed: InterviewQuestion['category'][] = [
      'Aptitude', 'DSA', 'Databases', 'Operating Systems', 'System Design', 'Behavioral', 'HR Questions', 'Company Specific'
    ];

    categoriesToSeed.forEach((cat) => {
      // Avoid duplicating categories if already added via handcrafted questions
      const hasCat = tailored?.some(t => t.category === cat);
      if (hasCat) return;

      const baseInfo = CATEGORY_DEFAULTS[cat];
      if (baseInfo) {
        let finalQ = baseInfo.q;
        let finalAns = baseInfo.a;
        let finalExpl = baseInfo.e;

        // Brand customize the questions slightly
        if (cat === 'Company Specific') {
          finalQ = `Analyze outstanding product architectures of ${company.name}. What specific design system paradigms or performance constraints differentiate ${company.name} from global competitors?`;
          finalAns = `Joining the ${company.name} engineering track means aligning with their focus on high availability, scalable product design, and continuous engineering excellence.`;
          finalExpl = `Showcases that the candidate understands ${company.name}'s specific space (Product, Service, or Startup) and is excited to tackle their engineering challenges.`;
        }

        resultList.push({
          id: `iq-${slug}-${cat.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
          companyId: slug,
          category: cat,
          difficulty: baseInfo.diff,
          question: finalQ,
          answer: finalAns,
          explanation: finalExpl
        });
      }
    });
  });

  return resultList;
}
