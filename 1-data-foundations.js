// sorted. — foundations data (the base every pattern stands on)
// Same shape as PATTERNS: idea[], triggers[], template{lines,hl,notes}, mistakes[], problems[].

const F_GROUPS = [
  { id: "fg1", label: "The absolute base — how code scales, and the array" },
  { id: "fg2", label: "Containers that do your bookkeeping" },
  { id: "fg3", label: "Order and structure — links, recursion, sorting" },
  { id: "fg4", label: "The two big shapes — trees and graphs" }
];

const FOUNDATIONS = [

{
  slug: "complexity",
  group: "fg1",
  title: "Big-O & Complexity",
  hook: "How long will this actually take? Say it in one letter.",
  time: "~15 min",
  viz: "fComplexity",
  idea: [
    "<p>Big-O is a way to say how your code's work grows as the input grows. Not seconds — <b>growth</b>. An O(n) loop on a million items is fine. An O(n^2) double loop on the same input is roughly a trillion steps, and your interviewer is already writing \"no\".</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Finding a name in a phone book. Reading every page from page 1 is O(n). Opening the book in the middle, deciding left or right, and repeating is O(log n) — a million-page book takes about 20 opens. Reading every page once for every page is O(n^2) — that is reading the whole book a million times. Nobody survives that.</div>",
    "<p>The four you will say every day: <b>O(1)</b> — one lookup, input size irrelevant. <b>O(log n)</b> — halve the problem each step. <b>O(n)</b> — touch everything once. <b>O(n log n)</b> — what good sorting costs. And the warning sign: <b>O(n^2)</b>, touching everything once for everything.</p>",
    "<p>Rules of thumb: n up to about 10^5 wants O(n) or O(n log n). n up to about 500 tolerates O(n^2). n up to 20 screams backtracking, O(2^n). Space complexity is the same idea for memory — a hashmap of n entries is O(n) extra space.</p>"
  ],
  triggers: [
    ["n can be 10^5 or 10^6", "O(n) or O(n log n) only — one loop, maybe a sort"],
    ["n is tiny, like 20", "O(2^n) backtracking is on the table"],
    ["\"sorted\" appears anywhere", "O(log n) is hinting at binary search"],
    ["your solution has a loop in a loop", "ask what the inner loop is really doing — usually a map kills it"]
  ],
  template: {
    title: "The three loop shapes you must recognize on sight",
    lines: [
      "// O(log n) — halve every step",
      "while (n > 1) n /= 2;",
      "",
      "// O(n) — touch everything once",
      "for (int i = 0; i < n; i++) sum += a[i];",
      "",
      "// O(n^2) — everything against everything",
      "for (int i = 0; i < n; i++)",
      "    for (int j = 0; j < n; j++)",
      "        check(a[i], a[j]);   // a million items? dead."
    ],
    hl: [1, 4, 7],
    notes: [
      "<b>Nested loop on the same array is the interview red flag.</b> The fix is usually a hashmap, two pointers, or sorting first.",
      "Two sequential O(n) loops are still O(n), not O(2n). Constants drop.",
      "<b>O(n log n) is sorting.</b> If sorting first makes the rest easy, the sort is free — it was already the budget.",
      "Count the dominant term only: O(n^2 + n) is O(n^2)."
    ]
  },
  mistakes: [
    "Calling an O(n^2) brute force \"done\" when n can be 10^5 — it times out. Always check the constraint box first; it tells you the expected Big-O.",
    "Forgetting hidden loops: <code>count</code>, <code>find</code>, string <code>+</code> in a loop are each O(n). A loop around them is O(n^2) in disguise.",
    "Ignoring space. That beautiful O(n) hashmap solution still needs O(n) memory, and some problems explicitly forbid it."
  ],
  problems: [
    { name: "Number of Good Pairs", slug: "number-of-good-pairs", diff: "easy", why: "Solve it the O(n^2) way, then the O(n) way. Feel both." },
    { name: "Jewels and Stones", slug: "jewels-and-stones", diff: "easy", why: "Nested scan vs one set. Thirty seconds each, worlds apart." },
    { name: "How Many Numbers Are Smaller Than the Current Number", slug: "how-many-numbers-are-smaller-than-the-current-number", diff: "easy", why: "Brute force is O(n^2). Sorting first makes it O(n log n). Spot why." }
  ]
},

{
  slug: "arrays",
  group: "fg1",
  title: "Arrays & Vectors",
  hook: "Numbered lockers in a row. Jump straight to any one.",
  time: "~15 min",
  viz: "fArrays",
  idea: [
    "<p>An array is values packed shoulder to shoulder in memory, each in a numbered slot. Because they sit contiguous, the computer finds slot i with one multiplication: <b>address = base + i × size</b>. That is why reading <code>a[4]</code> is O(1) — no walking, just arithmetic.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A street where every house is the same width and houses are numbered 0, 1, 2, 3... House 400? You do not walk past 399 houses counting — you compute where 400 must be and teleport. But building a new house at the front means renumbering everyone, which is why inserting at index 0 costs O(n).</div>",
    "<p>In C++ you almost always use <code>vector&lt;int&gt;</code>, the array that grows. It keeps extra capacity behind the scenes; <code>push_back</code> is O(1) on average, and when it runs out of room it copies everything to a bigger block — rare enough that it stays cheap.</p>",
    "<p>Know the costs cold: read/write by index O(1), <code>push_back</code> O(1), insert/erase in the middle O(n) (everything after shifts), search for a value O(n) unless sorted.</p>"
  ],
  triggers: [
    ["need random access by position", "array / vector, index math is O(1)"],
    ["\"return the k-th element\"", "indexing — no loop needed"],
    ["lots of appends, few middle inserts", "vector + push_back"],
    ["matrix or grid", "vector<vector<int>>, index as [r][c]"]
  ],
  template: {
    title: "Vector moves you will type in your sleep",
    lines: [
      "vector<int> a = {2, 7, 11, 15};",
      "a.push_back(18);            // append, O(1)",
      "a[2] = 10;                  // write by index, O(1)",
      "int x = a[4];               // read by index, O(1)",
      "",
      "for (int i = 0; i < (int)a.size(); i++)",
      "    sum += a[i];            // index walk",
      "",
      "for (int v : a)             // value walk, no index",
      "    sum += v;"
    ],
    hl: [1, 3],
    notes: [
      "<code>push_back</code> appends at the end — the only insert that is O(1).",
      "<code>a.size()</code> returns unsigned; cast to <code>int</code> before subtracting or comparing, or <code>size() - 1</code> on an empty vector explodes into a huge number.",
      "Prefer <code>for (int v : a)</code> when you do not need the index — fewer ways to be wrong.",
      "Pass vectors to functions as <code>vector&lt;int&gt;&amp;</code> — by value means a full O(n) copy."
    ]
  },
  mistakes: [
    "<code>a[a.size()]</code> — valid indexes run 0 to size-1. One past the end is undefined behavior, not an error message.",
    "Erasing inside the loop that is iterating — indexes shift under you and you skip elements. Erase after, or iterate backwards.",
    "Comparing <code>i &lt; a.size() - 1</code> when a might be empty — unsigned math makes <code>0 - 1</code> gigantic and the loop runs off the end."
  ],
  problems: [
    { name: "Remove Element", slug: "remove-element", diff: "easy", why: "Overwrite in place, the classic index discipline drill." },
    { name: "Plus One", slug: "plus-one", diff: "easy", why: "Walk from the end carrying a 1. Teaches index care." },
    { name: "Merge Sorted Array", slug: "merge-sorted-array", diff: "easy", why: "Fill from the back so you never shift. First taste of a real trick." }
  ]
},

{
  slug: "strings",
  group: "fg1",
  title: "Strings",
  hook: "An array of characters with trust issues.",
  time: "~15 min",
  viz: "fStrings",
  idea: [
    "<p>A string is an array where every slot holds a character. Everything you know about arrays applies: index in O(1), walk in O(n), and the same two-pointer and sliding-window tricks work untouched.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Scrabble tiles on a rack. Swapping two tiles is instant. But gluing a new tile to the end of a full rack means getting a bigger rack and moving every tile — that is why building a string with <code>s += c</code> in a tight loop can quietly cost O(n^2) in languages where strings are immutable. In C++, <code>std::string</code> grows like a vector, so appending is fine.</div>",
    "<p>Each character is really a number (ASCII): <code>'a'</code> is 97, <code>'b'</code> is 98. So <code>c - 'a'</code> maps a lowercase letter to 0-25, which is exactly how frequency arrays of size 26 work — the single most-used string trick in interviews.</p>",
    "<p>Toolkit: <code>s.size()</code>, <code>s[i]</code>, <code>s.substr(pos, len)</code>, <code>isdigit(c)</code>, <code>islower(c)</code>, <code>tolower(c)</code>, and <code>reverse(s.begin(), s.end())</code>.</p>"
  ],
  triggers: [
    ["count letters", "int freq[26] = {}; freq[c - 'a']++"],
    ["palindrome", "two pointers, one at each end"],
    ["reverse words / reverse string", "reverse whole, then reverse parts"],
    ["compare ignoring case", "normalize with tolower first"]
  ],
  template: {
    title: "Reverse a string in place — two pointers, the string hello world",
    lines: [
      "void reverseString(string& s) {",
      "    int i = 0, j = (int)s.size() - 1;",
      "    while (i < j) {",
      "        swap(s[i], s[j]);   // trade the ends",
      "        i++;",
      "        j--;",
      "    }",
      "}"
    ],
    hl: [3],
    notes: [
      "<b>Two pointers on a string</b> is the same pattern as on an array — the data structure changed, the thinking did not.",
      "<code>c - 'a'</code> turns a letter into 0-25: <code>vector&lt;int&gt; freq(26, 0); freq[s[i] - 'a']++;</code> beats a hashmap for lowercase letters.",
      "In C++ strings are mutable — <code>s[0] = 'z'</code> just works, unlike Java or Python.",
      "<code>s.substr(pos, len)</code> copies — O(len). Fine for answers, heavy inside loops."
    ]
  },
  mistakes: [
    "Using <code>s.size() - 1</code> as an int without casting — empty string, unsigned wraparound, access at index 4 billion.",
    "Forgetting that comparing <code>char</code> values is case-sensitive — 'A' is 65, 'a' is 97, and they are not equal.",
    "Reversing with a second string when the problem says in-place — interviewers ask for in-place specifically to see pointer control."
  ],
  problems: [
    { name: "Reverse String", slug: "reverse-string", diff: "easy", why: "The template above, verbatim. Two minutes." },
    { name: "Reverse Vowels of a String", slug: "reverse-vowels-of-a-string", diff: "easy", why: "Two pointers with a skip condition. One idea added." },
    { name: "Longest Common Prefix", slug: "longest-common-prefix", diff: "easy", why: "Compare character by character across strings. Index care again." }
  ]
},

{
  slug: "maps-sets",
  group: "fg2",
  title: "Hashing Basics: Maps & Sets",
  hook: "The clerk who files everything instantly.",
  time: "~20 min",
  viz: "fHash",
  idea: [
    "<p>A hashmap stores key → value pairs so that lookup, insert and delete are all <b>O(1)</b> on average. The trick: run the key through a hash function, get a number, use that number as the slot. No scanning, ever.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A clerk with 100 labeled drawers. You hand him anything — a name, a number — and his rule (the hash function) instantly tells him which drawer it lives in. Two things sometimes land in the same drawer (a collision), so each drawer holds a short list, and he checks that list in seconds. That is the entire machine.</div>",
    "<p>In C++: <code>unordered_map&lt;K, V&gt;</code> for key → value, <code>unordered_set&lt;K&gt;</code> for \"just membership\". The <code>unordered_</code> part means O(1) average but no order. <code>map</code> and <code>set</code> (no prefix) keep things sorted using a tree — O(log n) instead of O(1), worth it when you need order.</p>",
    "<p>The core loop of half of all DSA: put things in a set as you go, and ask \"have I seen this?\" in O(1). Every \"find the duplicate\", \"find the pair\", \"count the frequency\" problem is this in a costume.</p>"
  ],
  triggers: [
    ["membership question — \"does X exist\"", "unordered_set"],
    ["count or remember something per key", "unordered_map"],
    ["need keys in sorted order", "map / set (the tree ones)"],
    ["group or index by a computed key", "map with a key you invent"]
  ],
  template: {
    title: "Frequency counter — the map pattern everything else decorates",
    lines: [
      "unordered_map<int,int> freq;",
      "for (int v : nums)",
      "    freq[v]++;              // create-or-bump in O(1)",
      "",
      "unordered_set<int> seen;",
      "for (int v : nums) {",
      "    if (seen.count(v))      // been here?",
      "        return true;        // duplicate found",
      "    seen.insert(v);",
      "}",
      "return false;"
    ],
    hl: [2, 6],
    notes: [
      "<code>m.count(k)</code> asks safely. <code>m[k]</code> <b>creates</b> the key with a zero value if missing — convenient for counting, dangerous for checking.",
      "Average O(1), worst case O(n) if collisions pile up. Interviews accept average case.",
      "Iterating an unordered_map gives keys in no particular order. Do not rely on it.",
      "For 26 lowercase letters, a plain <code>int freq[26]</code> beats a hashmap — less overhead, same idea."
    ]
  },
  mistakes: [
    "Checking membership with <code>if (m[k])</code> — it inserts the key as a side effect and a stored 0 reads as \"absent\". Use <code>.count()</code>.",
    "Expecting <code>unordered_map</code> iteration order to match insertion order. It will not. Use <code>map</code> if order matters.",
    "Hashing something mutable — if the key changes after insertion, the map can never find it again. Keep keys simple values."
  ],
  problems: [
    { name: "First Unique Character in a String", slug: "first-unique-character-in-a-string", diff: "easy", why: "Frequency map, then one more pass. The standard two-pass." },
    { name: "Intersection of Two Arrays", slug: "intersection-of-two-arrays", diff: "easy", why: "One set for membership, one pass to collect. Pure hashing." },
    { name: "Happy Number", slug: "happy-number", diff: "easy", why: "A set catches the loop. Teaches \"seen state\" thinking." }
  ]
},

{
  slug: "stack-queue",
  group: "fg2",
  title: "Stacks & Queues",
  hook: "A pile of plates vs a line at the counter.",
  time: "~15 min",
  viz: "fStackQueue",
  idea: [
    "<p>Two containers with one rule each. A <b>stack</b> is LIFO — last in, first out: you add and remove from the same end. A <b>queue</b> is FIFO — first in, first out: add at the back, remove from the front. That single rule is the whole data structure; everything else is using it at the right moment.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A stack is the pile of plates at a hostel mess — the plate you grab is the last one washed. A queue is the chai line — first person in line gets served first, newcomers join the back. Your browser's back button is a stack. Your printer's job list is a queue.</div>",
    "<p>Where each shines: stacks for anything nested or \"most recent first\" — matching brackets, undo, DFS, \"the nearest bigger thing behind me\". Queues for anything \"in arrival order\" — BFS level by level, task scheduling, sliding windows of recent events.</p>",
    "<p>C++: <code>stack&lt;int&gt;</code> has <code>push / pop / top</code>. <code>queue&lt;int&gt;</code> has <code>push / pop / front</code>. Both are O(1) per operation. Always check <code>empty()</code> before <code>top()</code> or <code>front()</code>.</p>"
  ],
  triggers: [
    ["matching, nesting, brackets, undo", "stack"],
    ["process in arrival order, level by level", "queue"],
    ["\"most recent\" thing matters", "stack"],
    ["BFS of any kind", "queue, always"]
  ],
  template: {
    title: "Both APIs, side by side",
    lines: [
      "stack<int> st;               // LIFO",
      "st.push(1); st.push(2); st.push(3);",
      "int a = st.top();            // 3 — last in",
      "st.pop();                    // removes 3",
      "",
      "queue<int> q;                // FIFO",
      "q.push(1); q.push(2); q.push(3);",
      "int b = q.front();           // 1 — first in",
      "q.pop();                     // removes 1",
      "",
      "if (!st.empty()) st.top();   // never top an empty one"
    ],
    hl: [3, 8],
    notes: [
      "<b>top/front reads, pop removes</b> — pop returns nothing in C++, so read first, then pop.",
      "A <code>deque</code> does both ends — the sliding-window maximum pattern lives on it.",
      "Recursion is an invisible stack: every call pushes a frame, every return pops one.",
      "BFS = queue + a visited set. Forget the visited set and you loop forever on graphs."
    ]
  },
  mistakes: [
    "Calling <code>top()</code> or <code>pop()</code> on an empty stack — undefined behavior. Guard with <code>!empty()</code> every time.",
    "Using a stack when arrival order matters (or the reverse). If your BFS looks wrong, check you did not reach for a stack.",
    "Expecting <code>pop()</code> to return the removed value like Python. In C++ it returns void — read with <code>top()</code> first."
  ],
  problems: [
    { name: "Baseball Game", slug: "baseball-game", diff: "easy", why: "Undo and replay the last entry — a stack doing stack things." },
    { name: "Implement Queue using Stacks", slug: "implement-queue-using-stacks", diff: "easy", why: "Two stacks faking a queue. Classic, and it rewires how you see both." },
    { name: "Backspace String Compare", slug: "backspace-string-compare", diff: "easy", why: "Typing with deletes is push-and-pop. Five lines once you see it." }
  ]
},

{
  slug: "linked-list-basics",
  group: "fg3",
  title: "Linked List Basics",
  hook: "A treasure hunt: every node holds the next clue.",
  time: "~20 min",
  viz: "fLinkedList",
  idea: [
    "<p>A linked list is a chain of nodes. Each node holds a value and a pointer to the next node. No slots in a row, no indexes — you reach node 5 only by following the chain from the head, one hop at a time. Random access is O(n); that is the price.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A treasure hunt. Each clue card says where the next clue is hidden. Adding a new clue in the middle is easy — rewrite two cards and done. Finding clue 40 means reading 39 clues first. Compare that with an array's numbered lockers: instant lookup, painful insertion.</div>",
    "<p>Why bother? Inserting or deleting in the middle is O(1) once you are there — rewire two pointers, no shifting a million elements. Arrays shift, lists rewire.</p>",
    "<p>The C++ shape LeetCode gives you: <code>struct ListNode { int val; ListNode* next; }</code>. The whole skill is pointer surgery: draw the arrows, change one arrow at a time, and never lose the rest of the chain.</p>"
  ],
  triggers: [
    ["insert or delete in the middle, often", "linked list — rewire, do not shift"],
    ["given \"ListNode* head\"", "pointer walk; keep a prev if you might delete"],
    ["cycle / find the middle", "fast and slow pointers"],
    ["need O(1) splice with a known position", "list beats vector"]
  ],
  template: {
    title: "Walk the chain, and insert after a node",
    lines: [
      "// walk",
      "for (ListNode* cur = head; cur; cur = cur->next)",
      "    visit(cur->val);",
      "",
      "// insert c after b:  b -> d   becomes   b -> c -> d",
      "ListNode* c = new ListNode(3);",
      "c->next = b->next;   // 1. c grabs d first",
      "b->next = c;         // 2. only then b lets go of d"
    ],
    hl: [6, 7],
    notes: [
      "<b>Order is everything.</b> Set the new node's <code>next</code> before cutting the old link, or the tail of the list is gone forever.",
      "Keep a <code>prev</code> pointer when deleting — singly linked nodes cannot look backwards.",
      "A dummy head node (<code>new ListNode(0)</code> before the real head) deletes all the special cases around inserting at position 0.",
      "The chain ends at <code>nullptr</code>. Loop while <code>cur</code> is not null, not while <code>cur->next</code> — that skips the last node."
    ]
  },
  mistakes: [
    "<code>b->next = c</code> before <code>c->next = b->next</code> — you just dropped every node after b. Draw the arrows before typing.",
    "Dereferencing <code>cur->next</code> when cur might be <code>nullptr</code> — the classic segfault. Check first.",
    "Losing the head: if you advance <code>head</code> itself in the loop, you cannot return the list. Walk with a <code>cur</code> copy."
  ],
  problems: [
    { name: "Delete Node in a Linked List", slug: "delete-node-in-a-linked-list", diff: "easy", why: "A trick question that teaches you what a node really is." },
    { name: "Remove Linked List Elements", slug: "remove-linked-list-elements", diff: "easy", why: "prev + cur surgery, and the dummy node earning its keep." },
    { name: "Palindrome Linked List", slug: "palindrome-linked-list", diff: "easy", why: "Middle + reverse + compare. Three list moves in one problem." }
  ]
},

{
  slug: "recursion",
  group: "fg3",
  title: "Recursion",
  hook: "Solve the small one. Trust the rest.",
  time: "~20 min",
  viz: "fRecursion",
  idea: [
    "<p>Recursion is a function that calls itself on a smaller version of the problem, until the problem is so small the answer is free. Every recursive function has two parts: a <b>base case</b> (the tiny problem answered directly) and a <b>recursive case</b> (shrink, call, combine).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>You are in a stadium row and want to know your row number. You ask the person in front: \"what row are you?\" They ask the person in front of them. It ripples to row 1, who knows: \"1!\" Then the answers ripple back, each person adding one. You never counted anything yourself — you delegated a smaller problem and trusted the answer.</div>",
    "<p>The mental model that makes it click: the <b>call stack</b>. Every call pushes a frame with its own variables; a return pops the frame and hands the value back. fact(4) waits on fact(3), which waits on fact(2), which waits on fact(1), which finally answers — then the whole stack unwinds, multiplying on the way down.</p>",
    "<p>The leap of faith: when writing <code>fact(n)</code>, assume <code>fact(n-1)</code> already works. Do not trace the whole tree in your head. Base case + one level of logic is the whole job.</p>"
  ],
  triggers: [
    ["problem defined in terms of itself", "recursion: base case + smaller call"],
    ["trees, nested structure, \"all combinations\"", "DFS recursion"],
    ["\"n-th\" of a sequence", "recursion or DP — same skeleton"],
    ["divide the problem in halves", "divide and conquer: split, recurse, merge"]
  ],
  template: {
    title: "Factorial — the three lines every recursion copies",
    lines: [
      "int fact(int n) {",
      "    if (n <= 1) return 1;        // base case: answer is free",
      "    return n * fact(n - 1);      // shrink, trust, combine",
      "}"
    ],
    hl: [1, 2],
    notes: [
      "<b>Base case first.</b> Missing or wrong base case = infinite recursion = stack overflow.",
      "Every call must move toward the base case. <code>fact(n)</code> calling <code>fact(n)</code> never ends.",
      "The combine step happens on the way back up: fact(4) = 4 × fact(3) multiplies only after fact(3) returns.",
      "Recomputing the same subproblem? That is the signal to memoize — which is the door to DP."
    ]
  },
  mistakes: [
    "No base case, or a base case the calls never reach — the stack grows until the program dies. Always ask: does every path shrink the input?",
    "Re-solving from scratch what the recursive call already solves — you get O(n^2) or worse where O(n) was free.",
    "Deep recursion on huge n (10^5+) — each frame costs stack memory; an iterative loop is safer there."
  ],
  problems: [
    { name: "Fibonacci Number", slug: "fibonacci-number", diff: "easy", why: "Two-line recursion — then notice the waste it makes. Sets up DP." },
    { name: "Power of Two", slug: "power-of-two", diff: "easy", why: "Halve until the base case. Recursion as repeated division." },
    { name: "Binary Tree Preorder Traversal", slug: "binary-tree-preorder-traversal", diff: "easy", why: "Recursion's home turf. Three lines once the faith kicks in." }
  ]
},

{
  slug: "sorting",
  group: "fg3",
  title: "Sorting",
  hook: "O(n^2) sorts are for understanding. O(n log n) sorts are for using.",
  time: "~25 min",
  viz: "fSorting",
  idea: [
    "<p>Sorting puts everything in order so that other algorithms get superpowers: binary search needs sorted, two pointers need sorted, duplicates become neighbors, the k-th smallest is just an index. Half of DSA is \"sort first, then the problem gets shy.\"</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Sorting a hand of cards. You probably do <b>insertion sort</b>: pick the next card, slide it into its place among the sorted ones. <b>Bubble sort</b> is the annoying kid who walks the row swapping every adjacent pair that is out of order, again and again, until nobody swaps. <b>Merge sort</b> is two friends each sorting half the deck, then zipping the two sorted halves together.</div>",
    "<p>The simple sorts — bubble, selection, insertion — are O(n^2). Learn them to understand comparisons and invariants, not to use. The real ones — <b>merge sort</b> and <b>quick sort</b> — split the problem and hit O(n log n), which is provably the best a comparison sort can do.</p>",
    "<p>Merge sort: split in half, sort each half, merge the two sorted runs — stable and always O(n log n), costs O(n) extra space. Quick sort: pick a pivot, park smaller things left and bigger things right, recurse on both sides — O(n log n) on average, in-place, but O(n^2) if pivots are cursed. In practice: <code>sort(a.begin(), a.end())</code> and move on with your life.</p>"
  ],
  triggers: [
    ["intervals, pairs, \"closest\", \"k-th\"", "sort first, then walk"],
    ["duplicates or grouping equal values", "sort — equals become adjacent"],
    ["need O(n log n) and order helps", "sort + two pointers / binary search"],
    ["custom order (by length, by end time)", "sort with a lambda comparator"]
  ],
  template: {
    title: "Merge sort — the one O(n log n) sort worth being able to write",
    lines: [
      "void mergeSort(vector<int>& a, int lo, int hi) {",
      "    if (hi - lo <= 1) return;            // one element: sorted",
      "    int mid = lo + (hi - lo) / 2;",
      "    mergeSort(a, lo, mid);               // sort left half",
      "    mergeSort(a, mid, hi);               // sort right half",
      "    vector<int> t;",
      "    int i = lo, j = mid;",
      "    while (i < mid && j < hi)            // zip the halves",
      "        t.push_back(a[i] <= a[j] ? a[i++] : a[j++]);",
      "    while (i < mid) t.push_back(a[i++]);",
      "    while (j < hi)  t.push_back(a[j++]);",
      "    copy(t.begin(), t.end(), a.begin() + lo);",
      "}"
    ],
    hl: [1, 4, 5, 8],
    notes: [
      "<b>Split is free, merge does the work.</b> Two sorted halves zip together in one O(n) pass.",
      "Quick sort sketch: <code>partition</code> around a pivot, recurse both sides. Average O(n log n), no extra array.",
      "In real code: <code>sort(a.begin(), a.end())</code>, or with a rule: <code>sort(a.begin(), a.end(), [](int x, int y){ return x > y; })</code>.",
      "Insertion sort earns its keep on tiny or nearly-sorted arrays — that is why real <code>sort</code> implementations switch to it on small ranges."
    ]
  },
  mistakes: [
    "Reaching for bubble sort in an interview solution — O(n^2) on n = 10^5 times out. Know it, do not ship it.",
    "Writing your own sort when the problem just needs order — <code>std::sort</code> is faster to type than to debug.",
    "Quick sort with a bad pivot on already-sorted input degrades to O(n^2). Random or middle pivots dodge it."
  ],
  problems: [
    { name: "Relative Sort Array", slug: "relative-sort-array", diff: "easy", why: "Custom order with counting. Sorting is not always by value." },
    { name: "Sort Colors", slug: "sort-colors", diff: "med", why: "Three-way partition in one pass — quick sort's partition, solo." },
    { name: "Sort an Array", slug: "sort-an-array", diff: "med", why: "Write merge sort for real, on the judge, no std::sort allowed." }
  ]
},

{
  slug: "binary-search-basics",
  group: "fg3",
  title: "Binary Search Basics",
  hook: "Halve the world until the answer has nowhere to hide.",
  time: "~15 min",
  viz: "fBinarySearch",
  idea: [
    "<p>On a sorted array, you never need to look at every element. Look at the middle: if the target is bigger, the entire left half is dead; if smaller, the right half is dead. Repeat. Every step kills half of what is left, so n = 1,000,000 takes about 20 checks — <b>O(log n)</b>.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>The number game: \"I am thinking of a number from 1 to 100.\" You say 50. \"Higher.\" 75. \"Lower.\" 63. Every guess halves the possibilities, and you always win in 7 or fewer. Nobody guesses 1, 2, 3, 4 in order — that is linear search, and it is how people lose.</div>",
    "<p>The requirement is monotonicity: the values must go one way so \"too small / too big\" means something. Sorted array is the obvious case, but the sneaky one is searching <b>on the answer</b> — when \"is x achievable?\" flips from false to true at some point and stays there, binary search finds that point.</p>",
    "<p>The template below is the one to memorize. Ninety percent of binary search bugs are boundary bugs; this version's boundaries are disciplined: search space is always <code>[lo, hi]</code>, both inclusive, and both pointers move past mid.</p>"
  ],
  triggers: [
    ["sorted array, find a value", "binary search, O(log n)"],
    ["\"minimum k such that condition holds\"", "binary search on the answer"],
    ["rotated / nearly sorted", "binary search with one extra check"],
    ["O(log n) demanded outright", "it is binary search. It is always binary search"]
  ],
  template: {
    title: "The canonical binary search — no infinite loops, no off-by-one",
    lines: [
      "int lo = 0, hi = (int)a.size() - 1;   // both inclusive",
      "while (lo <= hi) {",
      "    int mid = lo + (hi - lo) / 2;     // overflow-safe",
      "    if (a[mid] == target) return mid;",
      "    if (a[mid] < target)",
      "        lo = mid + 1;                 // mid is dead, go right",
      "    else",
      "        hi = mid - 1;                 // mid is dead, go left",
      "}",
      "return -1;"
    ],
    hl: [1, 3, 5, 7],
    notes: [
      "<b>Both moves pass mid</b> — <code>mid + 1</code> and <code>mid - 1</code>. Using <code>mid</code> itself is how infinite loops are born.",
      "<code>lo + (hi - lo) / 2</code> not <code>(lo + hi) / 2</code> — the second overflows on huge indexes in C++.",
      "Loop while <code>lo &lt;= hi</code> because the search space is inclusive both ends.",
      "Variants (lower_bound, first true, rotated) are this template with the comparison changed. Learn this one cold first."
    ]
  },
  mistakes: [
    "<code>lo = mid</code> or <code>hi = mid</code> — the interval stops shrinking and the loop spins forever. Move past mid.",
    "Running it on unsorted data. \"Too small\" means nothing if order is broken.",
    "<code>(lo + hi) / 2</code> overflowing int — the famous bug that lived in textbooks for decades."
  ],
  problems: [
    { name: "Guess Number Higher or Lower", slug: "guess-number-higher-or-lower", diff: "easy", why: "The number game, judged. Pure template." },
    { name: "First Bad Version", slug: "first-bad-version", diff: "easy", why: "Find the first true — the most useful variant there is." },
    { name: "Sqrt(x)", slug: "sqrtx", diff: "easy", why: "Binary search on the answer before that phrase makes sense." }
  ]
},

{
  slug: "trees-basics",
  group: "fg4",
  title: "Trees: The Basics",
  hook: "A family tree that only grows down.",
  time: "~20 min",
  viz: "fTrees",
  idea: [
    "<p>A tree is nodes connected with no cycles: one root at the top, every node with children below it, and exactly one path between any two nodes. A <b>binary</b> tree caps children at two, left and right. Leaves are the nodes with no children — the end of every branch.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>An org chart. CEO at the top (root), managers below, each person reports to exactly one boss, and nobody's report chain loops back up. Interns at the bottom with no reports are the leaves. A linked list is just the saddest tree — one long chain of single children.</div>",
    "<p>Two numbers describe any tree: <b>depth</b> (how far a node is from the root) and <b>height</b> (the longest path down). A balanced binary tree with n nodes has height about log n — that is why tree operations are O(log n) when the tree behaves, and O(n) when it degenerates into a chain.</p>",
    "<p>Walking a tree has two moods. <b>DFS</b> dives to the leaves first — preorder (node, left, right), inorder (left, node, right — visits a BST in sorted order), postorder (children first). <b>BFS</b> goes level by level with a queue. DFS is three lines of recursion; BFS is a queue and a loop.</p>"
  ],
  triggers: [
    ["hierarchy, nesting, no cycles", "tree"],
    ["BST mentioned", "inorder gives sorted order — free lunch"],
    ["\"level by level\"", "BFS with a queue"],
    ["anything root-to-leaf", "DFS recursion carrying state down"]
  ],
  template: {
    title: "The three DFS orders — change one line, get a different walk",
    lines: [
      "// preorder: node, left, right   (copy a tree)",
      "// inorder:  left, node, right   (BST -> sorted!)",
      "// postorder: left, right, node  (delete a tree)",
      "void dfs(TreeNode* n) {",
      "    if (!n) return;              // base case: empty branch",
      "    visit(n->val);               // move this line for the order",
      "    dfs(n->left);",
      "    dfs(n->right);",
      "}"
    ],
    hl: [4, 5],
    notes: [
      "<b>Inorder on a BST visits values sorted</b> — the most-used free fact in tree problems.",
      "Every recursive tree problem is: base case on null, something at the node, recurse children, combine.",
      "BFS: push the root in a queue; while not empty, pop, visit, push children. Level sizes come from snapshotting the queue size.",
      "Unbalanced trees degenerate to O(n). Balanced ones (and BSTs that stay balanced) keep O(log n)."
    ]
  },
  mistakes: [
    "Forgetting the null base case — recursion falls off a leaf and segfaults.",
    "Confusing depth (from the top) with height (to the bottom) — problems use both, deliberately.",
    "Assuming a binary tree is a BST. Left-smaller-right-bigger is a property the problem must give you, not a default."
  ],
  problems: [
    { name: "Binary Tree Inorder Traversal", slug: "binary-tree-inorder-traversal", diff: "easy", why: "left, node, right. Three lines, and BSTs start paying rent." },
    { name: "Binary Tree Postorder Traversal", slug: "binary-tree-postorder-traversal", diff: "easy", why: "Children first. Same skeleton, one line moved." },
    { name: "Symmetric Tree", slug: "symmetric-tree", diff: "easy", why: "Two pointers walking a mirror. Recursion on pairs." }
  ]
},

{
  slug: "graphs-basics",
  group: "fg4",
  title: "Graphs: The Basics",
  hook: "Everything is a graph once you squint.",
  time: "~20 min",
  viz: "fGraphs",
  idea: [
    "<p>A graph is nodes (vertices) plus connections (edges). Roads between cities, followers on social media, courses with prerequisites, pixels in an image — all graphs. Trees are just graphs with no cycles and one root; linked lists are just skinny trees. Graphs are the most general shape, so half of DSA secretly lives here.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A metro map. Stations are nodes, lines between them are edges. \"Can I get from A to B?\" is reachability. \"Fewest stops?\" is BFS. Edges can be one-way (directed — one-way streets) or two-way (undirected), and can carry weights (travel time), which is where Dijkstra will come in later.</div>",
    "<p>How you store one: an <b>adjacency list</b> — <code>vector&lt;vector&lt;int&gt;&gt; adj</code> where <code>adj[u]</code> lists the neighbors of u. That is the interview default; matrices only for dense graphs. A grid is a hidden graph: each cell is a node, its 4 neighbors are the edges.</p>",
    "<p>Walking a graph is like walking a tree with one extra rule: <b>keep a visited set</b>, because cycles mean you can come back to where you started. BFS (queue) finds shortest paths in unweighted graphs and spreads level by level. DFS (recursion) explores deep first and is the shape behind backtracking, cycle detection and topo sort.</p>"
  ],
  triggers: [
    ["connections, networks, relationships", "graph — build an adjacency list"],
    ["grid, matrix, \"island\"", "hidden graph; neighbors are 4-directional"],
    ["shortest path, unweighted", "BFS from the source"],
    ["prerequisites, ordering", "cycles matter — DFS or topo sort"]
  ],
  template: {
    title: "BFS on an adjacency list — the graph walk everything else extends",
    lines: [
      "vector<vector<int>> adj(n);      // adj[u] = neighbors of u",
      "vector<bool> seen(n, false);",
      "queue<int> q;",
      "q.push(0); seen[0] = true;",
      "while (!q.empty()) {",
      "    int u = q.front(); q.pop();",
      "    visit(u);",
      "    for (int v : adj[u])",
      "        if (!seen[v]) {",
      "            seen[v] = true;      // mark AT push time",
      "            q.push(v);",
      "        }",
      "}"
    ],
    hl: [3, 8, 9],
    notes: [
      "<b>Mark visited when you push, not when you pop</b> — or every neighbor enqueues the same node and the queue floods.",
      "BFS distance is in edges. Distances with weights need Dijkstra — that comes in the advanced section.",
      "Building the adjacency list is half the problem: edges given as pairs <code>[u, v]</code> mean <code>adj[u].push_back(v)</code> (and back for undirected).",
      "DFS version: <code>void dfs(u) { seen[u]=1; for (v : adj[u]) if (!seen[v]) dfs(v); }</code>. Same visited rule."
    ]
  },
  mistakes: [
    "No visited set — a cycle sends BFS/DFS around forever. This is the #1 graph bug.",
    "Marking visited at pop time instead of push time — duplicates pile up in the queue.",
    "Treating a directed edge as two-way (or the reverse). Read the problem's arrows carefully before building adj."
  ],
  problems: [
    { name: "Find the Town Judge", slug: "find-the-town-judge", diff: "easy", why: "In-degrees and out-degrees without writing the word. Graph thinking, zero traversal." },
    { name: "Find Center of Star Graph", slug: "find-center-of-star-graph", diff: "easy", why: "Two edges tell you everything. Reads the structure, not the walk." },
    { name: "Keys and Rooms", slug: "keys-and-rooms", diff: "med", why: "BFS/DFS with a visited set, exactly the template." }
  ]
}

];
