// sorted. — advanced data (tries, union-find, segment trees, bits, greedy, heavier DP, shortest paths, topo sort)
// Same shape as PATTERNS. Loaded after data.js and pushed in, so no app changes needed.

GROUPS.push(
  { id: "g5", label: "Advanced structures — tries, disjoint sets, ranges, bits" },
  { id: "g6", label: "Advanced moves — greedy, heavier DP, shortest paths, ordering" }
);

PATTERNS.push(
{
  slug: "tries",
  group: "g5",
  title: "Tries",
  hook: "A tree where the path is the word.",
  time: "~25 min",
  viz: "trie",
  idea: [
    "<p>A trie stores words as a path of letters. Root is empty. Every edge is one character. Walk down spelling the word; the node you land on carries a flag saying \"a word ends here.\" Two words that share a prefix share that stretch of road — that sharing is the entire point.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>The autocomplete on your phone. You type <code>c-a-t</code> and it already knows every word that starts there, because it is not searching a list of a million words — it is walking three steps down a road it has already built. Each keystroke is one step, not a new search.</div>",
    "<p>Why not a hashset? A hashset answers \"is this exact word in here\" in O(1). A trie answers that <b>plus every prefix question</b>: words starting with \"ca\", longest common prefix, spell-check suggestions. Hashsets go blind the moment the question has a prefix in it.</p>",
    "<p>Cost: one node per character, each holding a small array or map of children. Memory is heavier than a hashset; lookup is O(word length), which in practice is O(1) since words are short. Interviews use tries for exactly two shapes: prefix problems and \"try every word on a grid\" (word search II).</p>"
  ],
  triggers: [
    ["prefix anything — autocomplete, startsWith, common prefix", "Trie"],
    ["store a dictionary, then query it many ways", "Trie of the dictionary"],
    ["grid + word list (word search II)", "Trie + backtracking on the grid"],
    ["max XOR of a pair", "Binary trie of the numbers, 32 levels"],
    ["the word \"dictionary\" in the problem", "Build a trie, thank me later"]
  ],
  template: {
    title: "Trie — insert and search in one struct",
    lines: [
      "struct TrieNode {",
      "    TrieNode* ch[26] = {};   // one slot per letter, null = no road",
      "    bool end = false;        // a word finishes here",
      "};",
      "",
      "void insert(TrieNode* root, string w) {",
      "    TrieNode* cur = root;",
      "    for (char c : w) {",
      "        int i = c - 'a';",
      "        if (!cur->ch[i]) cur->ch[i] = new TrieNode();  // build the road",
      "        cur = cur->ch[i];",
      "    }",
      "    cur->end = true;         // plant the flag",
      "}",
      "",
      "bool search(TrieNode* root, string w) {",
      "    TrieNode* cur = root;",
      "    for (char c : w) {",
      "        cur = cur->ch[c - 'a'];",
      "        if (!cur) return false;   // road ends, word not here",
      "    }",
      "    return cur->end;   // a path is not enough — needs the flag",
      "}"
    ],
    hl: [10, 13, 21],
    notes: [
      "<b>The flag matters.</b> Insert \"app\" and \"apple\": the second 'p' node is on apple's path but is not itself a word unless its flag is set. Forgetting <code>end = true</code> is the classic bug.",
      "<b>Prefix queries reuse the same walk.</b> <code>startsWith</code> is <code>search</code> without the flag check — just return true when the walk survives.",
      "<code>c - 'a'</code> turns a letter into 0..25. For bigger alphabets swap the array for an <code>unordered_map&lt;char, TrieNode*&gt;</code>.",
      "LeetCode's memory limits are fine with new-per-character. In real code you'd pool-allocate, but never do that in an interview — clarity wins."
    ]
  },
  mistakes: [
    "Walking the path and returning true without checking <code>end</code> — that is how \"app\" pretends to be in the dictionary because \"apple\" is.",
    "Indexing <code>ch[c]</code> instead of <code>ch[c - 'a']</code> — instant out-of-bounds, and sometimes it even runs, which is worse.",
    "Reaching for a trie when one exact-match lookup is all the problem needs — a hashset is shorter to write. Trie is for prefix questions.",
    "In Word Search II, not pruning: once the current cell path is not a trie prefix, stop. That prune is the difference between AC and TLE."
  ],
  problems: [
    { name: "Implement Trie (Prefix Tree)", slug: "implement-trie-prefix-tree", diff: "med", why: "Write the template above until it is muscle memory." },
    { name: "Design Add and Search Words Data Structure", slug: "design-add-and-search-words-data-structure", diff: "med", why: "Adds '.' wildcards — DFS over the trie instead of one walk." },
    { name: "Replace Words", slug: "replace-words", diff: "med", why: "Prefix lookup with a purpose: stop at the first flag you meet." },
    { name: "Word Search II", slug: "word-search-ii", diff: "hard", why: "Trie + backtracking together. The hard one that makes the structure click." },
    { name: "Maximum XOR of Two Numbers in an Array", slug: "maximum-xor-of-two-numbers-in-an-array", diff: "hard", why: "A trie of bits, 32 levels deep. Same idea, new alphabet." }
  ]
},
{
  slug: "union-find",
  group: "g5",
  title: "Union-Find",
  hook: "Which club are you in? Two questions, nearly O(1).",
  time: "~25 min",
  viz: "unionFind",
  idea: [
    "<p>Union-Find (disjoint set union) tracks which group each element belongs to as groups merge. Every element points to a parent; the root of that chain is the group's name. Two questions: <b>find(x)</b> — who is your root — and <b>union(a, b)</b> — merge a's group with b's.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Fresher week clubs. Everyone starts in their own one-person club. When two clubs merge, you do not reprint everyone's membership card — the smaller club's president just starts reporting to the bigger one. To check if two people are in the same club, follow the chain of presidents to the top and compare.</div>",
    "<p>Two tricks make it nearly O(1) per operation. <b>Path compression:</b> on every find, point everyone on the chain straight at the root — future finds are one hop. <b>Union by size/rank:</b> always hang the smaller tree under the bigger, so chains stay short.</p>",
    "<p>Use it when the problem is about <b>connectivity that only grows</b>: edges arrive one by one and you ask \"are these two connected yet?\" or \"how many groups are left?\" It beats running BFS per query by miles. If edges get deleted, union-find cannot help — that needs heavier machinery.</p>"
  ],
  triggers: [
    ["\"number of connected components / provinces\"", "Union-Find, count roots"],
    ["edges arrive and you must answer connected?", "Union-Find online"],
    ["detect a cycle in an undirected graph", "Edge whose ends already share a root"],
    ["merge accounts / emails / groups of the same thing", "Union-Find on the shared key"],
    ["Kruskal's MST", "Sort edges, union-find to skip cycles"]
  ],
  template: {
    title: "DSU — 10 lines you will paste forever",
    lines: [
      "struct DSU {",
      "    vector<int> p, sz;",
      "    DSU(int n) : p(n), sz(n, 1) {",
      "        iota(p.begin(), p.end(), 0);   // everyone their own boss",
      "    }",
      "    int find(int x) {",
      "        if (p[x] != x) p[x] = find(p[x]);   // path compression",
      "        return p[x];",
      "    }",
      "    bool unite(int a, int b) {",
      "        a = find(a); b = find(b);",
      "        if (a == b) return false;      // already same club",
      "        if (sz[a] < sz[b]) swap(a, b); // big swallows small",
      "        p[b] = a; sz[a] += sz[b];",
      "        return true;",
      "    }",
      "};"
    ],
    hl: [7, 14, 15],
    notes: [
      "<code>unite</code> returning false means the edge was redundant — its ends were already connected. Redundant Connection is exactly that line.",
      "<b>Path compression is the if on line 7.</b> One assignment, and the tree flattens itself over time. Never skip it.",
      "Count components: start at n, subtract one every time <code>unite</code> returns true.",
      "For 1-indexed problems just size the vectors n + 1 and ignore slot 0."
    ]
  },
  mistakes: [
    "Union without find — <code>p[b] = a</code> when a and b are not roots glues two random members and corrupts both trees.",
    "Skipping path compression \"to save a line\" — worst case degrades to a linked list and a judgely n=10^5 kills you.",
    "Using union-find when edges can be deleted — it only grows. Deletions need DFS per query or fancier structures.",
    "Counting components by counting distinct roots <i>while unions are still happening</i> — compress first or count via unite's return."
  ],
  problems: [
    { name: "Number of Provinces", slug: "number-of-provinces", diff: "med", why: "Adjacency matrix in, component count out. The hello world." },
    { name: "Redundant Connection", slug: "redundant-connection", diff: "med", why: "The first edge whose unite returns false is the answer." },
    { name: "Accounts Merge", slug: "accounts-merge", diff: "med", why: "Union emails that share an account. Real-world shaped." },
    { name: "Number of Connected Components in an Undirected Graph", slug: "number-of-connected-components-in-an-undirected-graph", diff: "med", why: "n minus successful unions. (Premium — know the idea cold.)" },
    { name: "Graph Valid Tree", slug: "graph-valid-tree", diff: "med", why: "A tree is n-1 edges and no cycle — union-find checks both. (Premium.)" }
  ]
},
{
  slug: "segment-tree-basics",
  group: "g5",
  title: "Segment Trees: Basics",
  hook: "Any range question, answered and updated in O(log n).",
  time: "~30 min",
  viz: "segTree",
  idea: [
    "<p>Prefix sums answer \"sum of a range\" in O(1) but break the moment one element changes — every prefix after it is stale. A segment tree keeps the array as leaves and stores each range's answer in a node above it: the root covers everything, its children cover halves, and so on down.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A tournament bracket. Leaves are the players (array elements). Each match node stores the winner of its bracket (the sum, the min — whatever you are aggregating). Change one player's score and you only replay the matches on their path to the final: log n updates, not the whole bracket.</div>",
    "<p>Query works the same way: any range [l, r] splits into O(log n) bracket nodes that exactly tile it, so you combine O(log n) stored answers. Both operations are O(log n), and the tree takes 4n space if you build it as an array.</p>",
    "<p>Reach for it when the problem mixes <b>range queries with point updates</b>, and the thing you aggregate merges cleanly (sum, min, max, gcd). If updates are also ranges you need lazy propagation — a level beyond basics, but knowing it exists earns points in the room.</p>"
  ],
  triggers: [
    ["range sum/min/max + \"update index i\"", "Segment tree or Fenwick"],
    ["prefix sums + updates", "Prefix sums are stale — upgrade to a tree"],
    ["many queries, interleaved updates", "Segment tree, both O(log n)"],
    ["count smaller numbers to the right", "Fenwick over compressed values"],
    ["range aggregate that merges (sum, min, gcd)", "Segment tree; max-prefix tricks fail with updates"]
  ],
  template: {
    title: "Segment tree — sum with point updates",
    lines: [
      "int n; vector<int> t;               // t size 4n",
      "",
      "void build(vector<int>& a, int v, int lo, int hi) {",
      "    if (lo == hi) { t[v] = a[lo]; return; }",
      "    int mid = (lo + hi) / 2;",
      "    build(a, 2*v, lo, mid); build(a, 2*v+1, mid+1, hi);",
      "    t[v] = t[2*v] + t[2*v+1];         // merge",
      "}",
      "",
      "void update(int v, int lo, int hi, int i, int val) {",
      "    if (lo == hi) { t[v] = val; return; }",
      "    int mid = (lo + hi) / 2;",
      "    if (i <= mid) update(2*v, lo, mid, i, val);",
      "    else          update(2*v+1, mid+1, hi, i, val);",
      "    t[v] = t[2*v] + t[2*v+1];",
      "}",
      "",
      "int query(int v, int lo, int hi, int l, int r) {",
      "    if (r < lo || hi < l) return 0;    // outside: neutral element",
      "    if (l <= lo && hi <= r) return t[v];   // fully inside: take it",
      "    int mid = (lo + hi) / 2;",
      "    return query(2*v, lo, mid, l, r) + query(2*v+1, mid+1, hi, l, r);",
      "}"
    ],
    hl: [7, 19, 20],
    notes: [
      "<b>Children of v are 2v and 2v+1</b> when the root is 1 — heap indexing, no pointers.",
      "Line 19 is the neutral element: 0 for sum, INT_MAX for min. Wrong neutral = silently wrong answers.",
      "Fenwick (BIT) does sum queries in ~10 lines and half the constant; learn it after this one. Min/max still need the full segment tree.",
      "Allocate 4n. The classic 2n underestimate segfaults on exactly the test cases you cannot see."
    ]
  },
  mistakes: [
    "Using prefix sums when updates exist — every update costs O(n) and the whole point was O(log n).",
    "Wrong neutral element in query — returning 0 from a min query's dead branch poisons every answer above it.",
    "Off-by-one on inclusive ranges — pick one convention ([lo, hi] inclusive everywhere) and never mix.",
    "Building with size 2n and wondering why it crashes — the tree needs up to 4n nodes."
  ],
  problems: [
    { name: "Range Sum Query - Mutable", slug: "range-sum-query-mutable", diff: "med", why: "The exact template above. Build, update, query." },
    { name: "Count of Smaller Numbers After Self", slug: "count-of-smaller-numbers-after-self", diff: "hard", why: "Fenwick over coordinate-compressed values. The classic use." },
    { name: "Reverse Pairs", slug: "reverse-pairs", diff: "hard", why: "Same trick as count-smaller, with a 2x twist. Stretch goal." }
  ]
},
{
  slug: "bit-manipulation",
  group: "g5",
  title: "Bit Manipulation",
  hook: "The answer was inside the number the whole time.",
  time: "~20 min",
  viz: "bits",
  idea: [
    "<p>Every int is 32 switches. Bit tricks read and flip those switches directly — no loops, no extra space. The five moves that cover 95% of interview bit problems: <code>&</code> (mask), <code>|</code> (set), <code>^</code> (toggle/XOR), <code>&lt;&lt; &gt;&gt;</code> (shift), and <code>x & (x-1)</code> (erase the lowest set bit).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A row of light switches and one rule: XOR is a toggle. Flip the same switch twice and you are back where you started. That is why <code>a ^ a = 0</code> and <code>a ^ 0 = a</code> — XOR every element of an array and every duplicate cancels itself, leaving the one number that appeared once.</div>",
    "<p>XOR is the star: it is addition without carries, and it is its own inverse. \"Single number\", \"missing number\", swapping without a temp — all XOR. <code>x & (x-1)</code> is the runner-up: it deletes the rightmost 1, so looping <code>while (x) { x &= x-1; count++; }</code> counts set bits in proportion to how many there are, not 32 always.</p>",
    "<p>Do not force bits everywhere. They win when the problem is already about parity, pairs-canceling, subsets of small sets (bitmask DP), or powers of two. If the bit version saves nothing, write the readable version — but know the tricks, because interviewers ask them directly.</p>"
  ],
  triggers: [
    ["\"every element appears twice except one\"", "XOR everything"],
    ["count set bits / hamming", "x & (x-1) loop"],
    ["is it a power of two", "x > 0 && (x & (x-1)) == 0"],
    ["add without +", "XOR is the sum, AND<<1 is the carry, loop"],
    ["enumerate subsets of <= 20 things", "bitmask 0..(1<<n)-1"]
  ],
  template: {
    title: "The five moves, exercised",
    lines: [
      "int singleNumber(vector<int>& a) {",
      "    int x = 0;",
      "    for (int v : a) x ^= v;   // pairs cancel, loner survives",
      "    return x;",
      "}",
      "",
      "int countBits(int x) {",
      "    int c = 0;",
      "    while (x) { x &= (x - 1); c++; }  // erase lowest 1 each round",
      "    return c;",
      "}",
      "",
      "bool isPowerOfTwo(int x) { return x > 0 && !(x & (x - 1)); }",
      "",
      "int add(int a, int b) {",
      "    while (b) { int carry = (a & b) << 1; a = a ^ b; b = carry; }",
      "    return a;",
      "}"
    ],
    hl: [3, 9, 16],
    notes: [
      "<code>x & (x-1)</code> works because subtracting 1 flips the lowest set bit and everything below it; the AND erases exactly that bit.",
      "In the adder: <code>a ^ b</code> is the sum ignoring carries, <code>(a & b) << 1</code> is exactly where the carries land. Repeat until no carries.",
      "Watch signed overflow in the adder — judges accept it here, but mention <code>unsigned</code> in the room to show you know.",
      "<code>1 << i</code> builds a mask for bit i; <code>(x >> i) & 1</code> reads it. Two lines, endless uses."
    ]
  },
  mistakes: [
    "Writing <code>x & x-1</code> without parentheses — <code>-</code> binds tighter than <code>&</code> so it happens to work, but <code>x & (x-1) == 0</code> parses wrong without parens. Always parenthesize bit soup.",
    "Shifting by 32 or more — undefined behavior in C++, and judges do feed you that case.",
    "Using XOR-cancel on \"appears twice except two numbers\" — you get the XOR of the two answers and must split by a differing bit (Single Number III).",
    "Reaching for bits to look clever when a hashmap solves it in the same big-O — clever that nobody can read costs you in review."
  ],
  problems: [
    { name: "Single Number", slug: "single-number", diff: "easy", why: "XOR everything. The trick in its purest form." },
    { name: "Number of 1 Bits", slug: "number-of-1-bits", diff: "easy", why: "The x & (x-1) loop, one line of body." },
    { name: "Counting Bits", slug: "counting-bits", diff: "easy", why: "DP on bits: f(x) = f(x >> 1) + (x & 1)." },
    { name: "Missing Number", slug: "missing-number", diff: "easy", why: "XOR the indexes with the values; the missing one survives." },
    { name: "Sum of Two Integers", slug: "sum-of-two-integers", diff: "med", why: "The half-adder loop. Know it cold." },
    { name: "Reverse Integer", slug: "reverse-integer", diff: "med", why: "Not a bit trick — overflow handling. Interviewers bundle it with this set." }
  ]
},
{
  slug: "greedy",
  group: "g6",
  title: "Greedy",
  hook: "Take the best-looking move. Prove you never regret it.",
  time: "~25 min",
  viz: "greedy",
  idea: [
    "<p>A greedy algorithm builds the answer one locally-best choice at a time and never looks back. Sort by the right key, walk once, grab what is obviously best now. When it works it is O(n log n) for the sort and a single pass — about as cheap as algorithms get.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Jump Game as a fuel gauge. Each position tells you how far you could reach from there. You never decide which stone to land on — you just keep the gauge full: track the farthest reach seen so far, and if the gauge ever reads less than where you stand, you are stranded. One pass, no backtracking.</div>",
    "<p>The hard part is never the code, it is the <b>proof that local best leads to global best</b>. The standard argument is an exchange: take any optimal solution, show swapping its first choice for your greedy choice never makes it worse, repeat. If you cannot find that argument, greedy is probably wrong and the problem wants DP.</p>",
    "<p>How to tell greedy from DP: if a choice's fallout depends on future unknowns, it is DP; if sorting by some key makes the right choice at each step obvious, it is greedy. Classic greedy shapes: intervals (earliest end time), reachability (farthest reach), two-sided constraints (match smallest need with smallest offer).</p>"
  ],
  triggers: [
    ["interval scheduling / merging / covering", "Sort by end, take greedily"],
    ["can you reach the end (jump)", "Track farthest reach, one pass"],
    ["min/max number of something, sorted helps", "Greedy after the right sort"],
    ["pair the smallest with the smallest (boats, matches)", "Sort, two pointers, greedy"],
    ["choice feels obvious but global", "Try to break it; if you can't, greedy"] 
  ],
  template: {
    title: "Jump Game — greedy reach in one pass",
    lines: [
      "bool canJump(vector<int>& a) {",
      "    int reach = 0;                 // farthest index reachable so far",
      "    for (int i = 0; i < (int)a.size(); i++) {",
      "        if (i > reach) return false;  // standing beyond reach: stranded",
      "        reach = max(reach, i + a[i]); // best jump from here extends it",
      "        if (reach >= (int)a.size() - 1) return true;",
      "    }",
      "    return true;",
      "}",
      "",
      "// Jump Game II (min jumps): same scan, count layers.",
      "int jump(vector<int>& a) {",
      "    int jumps = 0, curEnd = 0, reach = 0;",
      "    for (int i = 0; i + 1 < (int)a.size(); i++) {",
      "        reach = max(reach, i + a[i]);",
      "        if (i == curEnd) { jumps++; curEnd = reach; }  // spent one jump",
      "    }",
      "    return jumps;",
      "}"
    ],
    hl: [4, 5, 15],
    notes: [
      "<b>The greedy invariant:</b> reach is always the true farthest reachable index. If you ever stand past it, no choice could have done better — that is the exchange argument in one line.",
      "Jump Game II's <code>curEnd</code> is the edge of the current BFS layer; crossing it spends exactly one jump. Greedy and BFS agree here.",
      "Greedy templates are short. The interview is you justifying why the local choice is safe — say the exchange argument out loud.",
      "When greedy fails it fails on a small counterexample. Test [3,2,1,0,4]-shaped traps before committing."
    ]
  },
  mistakes: [
    "Greedy because the code is short, without the proof — coin change with weird coins is the canonical trap (DP, not greedy).",
    "Sorting by the wrong key — intervals by start instead of end silently breaks the take-earliest-ending argument.",
    "Off-by-one in Jump Game: <code>i > reach</code> vs <code>i >= reach</code> decides whether [0] and [0,1] pass.",
    "Recomputing reach from scratch inside the loop — the whole point is one running max."
  ],
  problems: [
    { name: "Maximum Subarray", slug: "maximum-subarray", diff: "med", why: "Kadane's: drop a negative-running sum. Greedy wearing a DP hat." },
    { name: "Jump Game", slug: "jump-game", diff: "med", why: "The template above. Reach-tracking in one pass." },
    { name: "Jump Game II", slug: "jump-game-ii", diff: "med", why: "Same scan, count the layers. Two new variables." },
    { name: "Gas Station", slug: "gas-station", diff: "med", why: "If total gas < total cost, impossible; else restart after each negative tank." },
    { name: "Partition Labels", slug: "partition-labels", diff: "med", why: "Extend the cut to the last occurrence of everything seen so far." },
    { name: "Valid Parenthesis String", slug: "valid-parenthesis-string", diff: "med", why: "Track the min and max possible open count. Greedy with a range." }
  ]
},
{
  slug: "advanced-dp",
  group: "g6",
  title: "DP, Level Two",
  hook: "Two indexes, knapsacks, and intervals.",
  time: "~35 min",
  viz: "dpGrid",
  idea: [
    "<p>1D DP carries one running answer. Level two is when the state needs more room: <b>two strings</b> (edit distance, LCS), a <b>capacity</b> (knapsack, subset sum), or a <b>range</b> (burst balloons, palindrome partitioning). The recipe never changes — state, transition, base cases, order — only the table gets wider.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Edit distance as two film reels you must align. At each pair of frames you have three moves: advance both (match or substitute), advance the left (delete), advance the right (insert). The table cell (i, j) is just \"cost of aligning the first i frames of reel A with the first j of reel B.\" Fill the grid, read the last cell.</div>",
    "<p><b>Knapsack shape:</b> items, each usable once (0/1) or freely (unbounded), a capacity or target. <code>dp[c] = best using capacity c</code>. Loop capacity <b>backwards</b> for 0/1 (each item once), <b>forwards</b> for unbounded (reuse allowed). That loop direction is the whole difference — and the classic follow-up question.</p>",
    "<p><b>Interval shape:</b> <code>dp[l][r]</code> = best answer for subarray l..r, built from smaller intervals, filled in increasing length order. Burst Balloons is the king: think about the <i>last</i> balloon to pop, not the first, and the subproblems stop interacting.</p>"
  ],
  triggers: [
    ["two strings, align/compare/transform", "2D table dp[i][j]"],
    ["pick items under a target/capacity", "Knapsack — mind the loop direction"],
    ["partition / palindrome / burst over a range", "Interval DP by length"],
    ["count ways AND the answer explodes combinatorially", "DP, not backtracking"],
    ["1D DP ran out of state to remember", "Add the dimension you keep needing"]
  ],
  template: {
    title: "Edit distance — the 2D grid every string DP borrows",
    lines: [
      "int minDistance(string a, string b) {",
      "    int n = a.size(), m = b.size();",
      "    vector<vector<int>> dp(n+1, vector<int>(m+1));",
      "    for (int i = 0; i <= n; i++) dp[i][0] = i;  // delete all",
      "    for (int j = 0; j <= m; j++) dp[0][j] = j;  // insert all",
      "    for (int i = 1; i <= n; i++)",
      "        for (int j = 1; j <= m; j++) {",
      "            if (a[i-1] == b[j-1])",
      "                dp[i][j] = dp[i-1][j-1];            // free match",
      "            else",
      "                dp[i][j] = 1 + min({dp[i-1][j-1],   // replace",
      "                                    dp[i-1][j],     // delete",
      "                                    dp[i][j-1]});   // insert",
      "        }",
      "    return dp[n][m];",
      "}"
    ],
    hl: [9, 11],
    notes: [
      "<b>Row/col 0 are the base cases:</b> transforming into an empty string costs its length. Every string-alignment DP starts with this frame.",
      "The three moves on line 11 are the whole problem. Match this template onto LCS (match-only credit) and distinct subsequences.",
      "Space squeezes to O(m) with two rows — do it only after the 2D version passes.",
      "Knapsack reminder: 0/1 loops capacity downwards, unbounded upwards. Write a comment saying which, every time."
    ]
  },
  mistakes: [
    "0/1 knapsack with a forward capacity loop — items get reused silently and you just wrote unbounded knapsack with extra steps.",
    "Forgetting row/col 0 in string DP — every cell built on missing bases inherits garbage.",
    "Interval DP filled in i,j order instead of increasing length — you read cells that are not computed yet.",
    "Burst Balloons thinking \"first to pop\" — subproblems keep interacting. Think last, and they split cleanly."
  ],
  problems: [
    { name: "Word Break", slug: "word-break", diff: "med", why: "1D, but the dictionary check teaches state design." },
    { name: "Partition Equal Subset Sum", slug: "partition-equal-subset-sum", diff: "med", why: "0/1 knapsack on target = sum/2. The loop direction matters here." },
    { name: "Target Sum", slug: "target-sum", diff: "med", why: "Turns into subset-count knapsack with one algebra step." },
    { name: "Edit Distance", slug: "edit-distance", diff: "med", why: "The template. The grid every string DP borrows." },
    { name: "Burst Balloons", slug: "burst-balloons", diff: "hard", why: "Interval DP. Think last-to-pop, not first." },
    { name: "Regular Expression Matching", slug: "regular-expression-matching", diff: "hard", why: "2D with '*' rules. The final boss of string DP." }
  ]
},
{
  slug: "dijkstra",
  group: "g6",
  title: "Dijkstra",
  hook: "BFS grew up and learned weights.",
  time: "~30 min",
  viz: "dijkstra",
  idea: [
    "<p>BFS finds shortest paths when every edge costs 1. When edges have different costs, the frontier is no longer a queue — it is a <b>priority queue ordered by distance-so-far</b>. That is Dijkstra: always finish the cheapest pending node first, and when you pop a node its best distance is final.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Traffic rippling out from your house. With equal roads, the wave reaches places in rings (BFS). With highways and alleys, the wave moves fast along cheap roads and crawls along expensive ones — so you always extend from wherever the wave has gotten <i>cheapest so far</i>, not wherever is fewest turns away.</div>",
    "<p>Why popping is final: every edge weight is non-negative, so any other route to the popped node must leave the frontier at a node with cost >= the popped one and only add more. <b>This is also why negative edges break it</b> — a negative edge can undercut an already-finalized node. Negative weights need Bellman-Ford.</p>",
    "<p>The pattern stretches: \"minimum effort\", \"minimum delay\", \"cheapest with k stops\" are all Dijkstra with a different state in the queue — sometimes (node), sometimes (node, stops). If the cost of a path is not a plain sum (max edge, min capacity), swap the relax rule, keep the skeleton.</p>"
  ],
  triggers: [
    ["shortest path + weighted edges (non-negative)", "Dijkstra with a min-heap"],
    ["network delay / travel time / signal", "Dijkstra, answer is the max dist"],
    ["minimize the max edge on the path", "Dijkstra, relax = max so far"],
    ["cheapest with at most k stops", "State = (node, stops used)"],
    ["negative weights", "Not Dijkstra — Bellman-Ford"]
  ],
  template: {
    title: "Dijkstra — the skeleton you will adapt",
    lines: [
      "vector<int> dijkstra(int n, vector<vector<pair<int,int>>>& g, int src) {",
      "    vector<int> dist(n, INT_MAX);",
      "    dist[src] = 0;",
      "    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;",
      "    pq.push({0, src});               // (distance so far, node)",
      "    while (!pq.empty()) {",
      "        auto [d, u] = pq.top(); pq.pop();",
      "        if (d > dist[u]) continue;    // stale entry, skip",
      "        for (auto [v, w] : g[u]) {",
      "            if (dist[u] + w < dist[v]) {",
      "                dist[v] = dist[u] + w;  // relax",
      "                pq.push({dist[v], v});",
      "            }",
      "        }",
      "    }",
      "    return dist;",
      "}"
    ],
    hl: [8, 11],
    notes: [
      "<b>Line 8 is the lazy deletion trick.</b> Heaps do not support decrease-key, so you push duplicates and skip stale ones on pop. Everyone does this; own it.",
      "<code>greater<></code> flips the C++ priority_queue into a min-heap. Forgetting it turns Dijkstra into a very slow random walk.",
      "Complexity: O((V + E) log V). Dense graphs are fine; say the bound in the room.",
      "Adapting: change what sits in the tuple (dist, node, stops) and the relax condition. The skeleton never changes."
    ]
  },
  mistakes: [
    "Missing the stale-entry check — the heap holds outdated entries and you relax from them, doubling work and sometimes the answer.",
    "Using it with negative edges — finalized nodes get undercut. Bellman-Ford or reweight, and say why in the interview.",
    "Marking visited at push time instead of pop time — pushes happen with non-final distances; only pops are final.",
    "Forgetting <code>greater<></code> and getting a max-heap — no crash, just wrong answers."
  ],
  problems: [
    { name: "Network Delay Time", slug: "network-delay-time", diff: "med", why: "The template, verbatim. Answer = max of dist." },
    { name: "Path with Minimum Effort", slug: "path-with-minimum-effort", diff: "med", why: "Relax = max(effort so far, edge). Dijkstra with a new cost." },
    { name: "Cheapest Flights Within K Stops", slug: "cheapest-flights-within-k-stops", diff: "med", why: "State = (node, stops). Dijkstra or Bellman-Ford-lite." },
    { name: "Swim in Rising Water", slug: "swim-in-rising-water", diff: "hard", why: "Minimize the max cell on the path. Grid Dijkstra." },
    { name: "Min Cost to Connect All Points", slug: "min-cost-to-connect-all-points", diff: "med", why: "MST via Prim — Dijkstra's twin. (Premium-free on LC.)" }
  ]
},
{
  slug: "topological-sort",
  group: "g6",
  title: "Topological Sort",
  hook: "Prerequisites first. Everything else after.",
  time: "~25 min",
  viz: "topoSort",
  idea: [
    "<p>Some graphs are really to-do lists: course B needs course A, task Y needs task X. A topological sort lines the nodes up so every dependency points backwards. It exists exactly when the directed graph has <b>no cycle</b> — and finding out whether one exists is usually the actual question.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Getting dressed. Socks before shoes, shirt before jacket. You never plan the full order up front — you just keep putting on the thing that has nothing left blocking it. Kahn's algorithm is exactly that: start with everything whose prerequisite list is empty, remove it, and see what that unblocks.</div>",
    "<p><b>Kahn's (BFS):</b> count in-degrees, queue every node with in-degree 0, pop and decrement neighbors, enqueue whatever hits 0. If you output n nodes, done; fewer means a cycle ate the rest. <b>DFS flavor:</b> post-order with a visited/on-stack split — a back edge to an on-stack node is your cycle.</p>",
    "<p>Course Schedule asks \"is an order possible\" (cycle check). Course Schedule II asks for the order (Kahn's output). Alien Dictionary builds the graph from adjacent words first, then toposorts it — the graph-building is the hard half there.</p>"
  ],
  triggers: [
    ["prerequisites / dependencies / build order", "Topo sort, Kahn's first"],
    ["is this schedule even possible", "Cycle detection on the DAG"],
    ["derive an ordering from pairwise constraints", "Build edges, then topo"],
    ["alien alphabet / unknown symbol order", "Compare adjacent words, topo the letters"],
    ["longest path in a DAG", "Relax in topological order"]
  ],
  template: {
    title: "Kahn's algorithm — peel the unblocked",
    lines: [
      "vector<int> topo(int n, vector<vector<int>>& pre) {",
      "    vector<vector<int>> g(n); vector<int> indeg(n, 0);",
      "    for (auto& e : pre) { g[e[1]].push_back(e[0]); indeg[e[0]]++; }",
      "    queue<int> q;",
      "    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);",
      "    vector<int> order;",
      "    while (!q.empty()) {",
      "        int u = q.front(); q.pop();",
      "        order.push_back(u);",
      "        for (int v : g[u])",
      "            if (--indeg[v] == 0) q.push(v);   // unblocked",
      "    }",
      "    return order.size() == n ? order : vector<int>{};  // short = cycle",
      "}"
    ],
    hl: [3, 11, 13],
    notes: [
      "<b>Edge direction:</b> prerequisite -> dependent. Get this backwards and the answer comes out reversed — the most common topo bug on the planet.",
      "Line 13 is the cycle test: a cycle's nodes never reach in-degree 0, so the output comes up short.",
      "Any valid order is accepted unless the problem ranks them — do not waste time making it \"nice\".",
      "DFS version: three-color the nodes (white/gray/black); a gray neighbor is a cycle. Use it when you also need the recursion for something else."
    ]
  },
  mistakes: [
    "Building the edges backwards — dependent pointing at prerequisite reverses every answer and passes small tests by luck.",
    "Returning the short order when a cycle exists instead of reporting impossible — Course Schedule grades exactly that.",
    "Forgetting a node with no edges at all in the graph build — it still belongs in the output.",
    "In Alien Dictionary, missing the invalid prefix case (\"abc\" before \"ab\") — no topo pass saves a contradiction you never checked."
  ],
  problems: [
    { name: "Course Schedule II", slug: "course-schedule-ii", diff: "med", why: "Kahn's end to end, output and cycle check together." },
    { name: "Find Eventual Safe States", slug: "find-eventual-safe-states", diff: "med", why: "Reverse the graph and peel — topo in disguise." },
    { name: "Alien Dictionary", slug: "alien-dictionary", diff: "hard", why: "Build the letter graph from adjacent words, then Kahn's. (Premium.)" }
  ]
}
);
