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
  hook: "How long will this actually take? Learn to answer in one letter.",
  time: "~45 min",
  viz: "fComplexity",
  idea: [
    "<p><b>What it is.</b> Big-O is a way to describe how the work your code does grows as the input grows. Not seconds. Not milliseconds. Growth. An O(n) algorithm on input twice as big does twice the work. An O(n^2) algorithm on input twice as big does four times the work. That fact is true on your laptop, on a judge's server, today and in twenty years, because it is a property of the algorithm, not the machine.</p>",
    "<p><b>Why it exists.</b> Seconds are useless for comparing algorithms: they change with hardware, language, compiler flags, even what else the machine is running. Interviewers and problem setters need a machine-independent way to say 'this approach scales, that one does not'. Big-O is that language. When you write a solution, the first question anyone asks is its Big-O. It is the price tag of every idea in this course.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Two courier services. Service A takes 1 minute per parcel. Service B takes 1 minute per <i>pair</i> of parcels, because the driver lines all parcels up and walks the line once per parcel. Ten parcels: A needs 10 minutes, B needs about 100. A thousand parcels: A needs about 17 hours; B needs about 70 days. On five parcels they look identical. Growth is invisible on small inputs, which is exactly why people ship slow code that only melts down in production.</div>",
    "<p><b>The survival numbers.</b> An online judge runs roughly 10^8 simple operations per second. That single fact turns Big-O into concrete rules. n up to about 10^5 or 10^6 demands O(n) or O(n log n). n up to about 2000 tolerates O(n^2). n up to about 25 is the smell of O(2^n) backtracking. n up to about 11 even allows O(n!) brute force. <b>The constraint box at the bottom of every LeetCode problem is quietly telling you the Big-O of the expected solution.</b> Read it before you think.</p><div class='rule'><span class='rule-tag'>Rule</span>The constraints are a leaked answer key: n tells you which Big-O the setter expects.</div>",
    "<div class='rule'><span class='rule-tag'>Rule</span>O(1) jumps. O(log n) halves. O(n) touches once. O(n log n) sorts. O(n^2) pairs. O(2^n) subsets. Say them in one breath.</div><p><b>The six classes you will say out loud.</b> O(1): one direct jump, like an array index or a hashmap lookup, input size irrelevant. O(log n): halve the problem each step, like binary search, a million items in about 20 steps. O(n): touch everything once. O(n log n): what a good sort costs, and the budget of most medium problems. O(n^2): everything against everything, the double loop. O(2^n): every subset, only for tiny n.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>Sequential loops add. Nested loops multiply. Halving loops log.</div><p><b>How to name the cost of real code.</b> Count the dominant loop. Loops in sequence add: two passes over the array is O(n) + O(n) = O(n). Loops nested multiply: a loop of n around a loop of n is O(n^2). A loop that halves its range each step is O(log n). And watch for <b>hidden loops</b>: sort() is O(n log n), count() and find() and string concatenation in a loop are each O(n) inside.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>State time AND space, every time. Saying only time is a half answer.</div><p><b>Space complexity is the same idea for memory.</b> A hashmap holding n entries is O(n) extra space. Recursion spends space too: a function calling itself k levels deep uses O(k) stack. When you state a solution's cost, state both: time and space.</p>"
  ],
  triggers: [
    ["n can be 10^5 or 10^6", "O(n) or O(n log n) only — one pass, maybe a sort"],
    ["n is tiny, like 20 or 25", "O(2^n) backtracking is on the table"],
    ["\"sorted\" appears anywhere", "O(log n) is hinting at binary search"],
    ["your draft has a loop in a loop", "ask what the inner loop is really doing — a map usually kills it"],
    ["the problem repeats the same query", "precompute once (prefix sums), then O(1) per query"]
  ],
  template: {
    title: "The four loop shapes you must recognize on sight",
    lines: [
      "// O(log n) — halve every step: n, n/2, n/4, ... about log2(n) rounds",
      "while (n > 1) n /= 2;",
      "",
      "// O(n) — touch everything once",
      "for (int i = 0; i < n; i++) sum += a[i];",
      "",
      "// O(n log n) — n rounds of halving work, or one good sort",
      "sort(a.begin(), a.end());",
      "",
      "// O(n^2) — everything against everything: n rounds of n work",
      "for (int i = 0; i < n; i++)",
      "    for (int j = 0; j < n; j++)",
      "        check(a[i], a[j]);   // n = 100k? that is 10^10 ops. Dead."
    ],
    hl: [1, 4, 7, 10],
    notes: [
      "<b>Line by line.</b> The halving loop runs once per division by 2, so for n = 1,000,000 it runs about 20 times, because 2^20 is about a million. That is the entire magic of O(log n): exponential shrinkage.",
      "The single pass does n iterations of O(1) work each, so O(n) total. The body being one line or five lines changes the constant, not the class.",
      "<code>sort</code> is the one O(n log n) you will write daily. When sorting first makes the rest easy, the sort is usually within budget, so say 'O(n log n) because of the sort' out loud.",
      "The nested loop runs the inner body n times for each of n outer steps: n * n. If the inner loop started at i + 1 it would be n(n-1)/2, which is still O(n^2), because halving a quadratic is still a quadratic.",
      "<b>Two of these loops in a row is still O(n), not O(2n).</b> Big-O drops constants because the constant is your machine, not your algorithm."
    ]
  },
  examples: [
    {
      title: "A double loop, counted exactly",
      html: "<p>Take the classic pair check on an array of size n: for every i, for every j, compare a[i] with a[j]. Watch the count grow:</p>" +
        '<table class="trace"><tr><th>n</th><th>pairs checked (n^2)</th><th>one-pass work (n)</th><th>judge time for n^2</th></tr>' +
        "<tr><td>5</td><td class='hl'>25</td><td>5</td><td>nothing</td></tr>" +
        "<tr><td>100</td><td class='hl'>10,000</td><td>100</td><td>nothing</td></tr>" +
        "<tr><td>10,000</td><td class='hl'>100,000,000</td><td>10,000</td><td>~1 second</td></tr>" +
        "<tr><td>100,000</td><td class='hl'>10,000,000,000</td><td>100,000</td><td>~100 seconds, time limit exceeded</td></tr>" +
        "<tr><td>1,000,000</td><td class='hl'>10^12</td><td>1,000,000</td><td>~3 hours</td></tr></table>" +
        "<p class='trace-note'>Same algorithm, same machine, same code. The only thing that changed is n, and the growth is what kills you. This is the pair-counting courier from the start of the lesson: fine on ten parcels, seventy days on a thousand. n = 10^5 in the constraint box means the double loop is dead before you write it.</p>"
    },
    {
      title: "Binary search on 16 sorted numbers",
      html: "<p>Say the sorted array is [2, 5, 8, 12, 16, 23, 38, 41, 56, 62, 75, 80, 88, 91, 95, 99] and the target is 62. Each step halves the live range:</p>" +
        '<table class="trace"><tr><th>step</th><th>lo</th><th>hi</th><th>mid</th><th>a[mid]</th><th>decision</th><th>range size after</th></tr>' +
        "<tr><td>1</td><td>0</td><td>15</td><td>7</td><td>41</td><td>62 &gt; 41, go right</td><td class='hl'>8</td></tr>" +
        "<tr><td>2</td><td>8</td><td>15</td><td>11</td><td>80</td><td>62 &lt; 80, go left</td><td class='hl'>4</td></tr>" +
        "<tr><td>3</td><td>8</td><td>10</td><td>9</td><td>62</td><td>found it</td><td class='hl'>1</td></tr></table>" +
        "<p class='trace-note'>16 items, 3 steps. The range went 16, 8, 4, 2, 1: that is log2(16) = 4 halvings. Scale it up: 1,000,000 sorted items need at most 20 steps, because 2^20 is about a million. A linear scan needs up to a million. This is the difference between O(log n) and O(n) you can feel.</p>"
    },
    {
      title: "Two loops in a row are not squared",
      html: "<p>A common miscount: one pass computes the sum, a second pass finds the max. Two loops touching n items each. For n = 4:</p>" +
        '<table class="trace"><tr><th>loop</th><th>iterations</th></tr>' +
        "<tr><td>pass 1: sum += a[i]</td><td class='hl'>4</td></tr>" +
        "<tr><td>pass 2: best = max(best, a[i])</td><td class='hl'>4</td></tr>" +
        "<tr><td>total</td><td class='hl'>8 = 2n</td></tr>" +
        "<tr><td>same loops nested instead</td><td class='hl'>16 = n^2</td></tr></table>" +
        "<p class='trace-note'>Sequential loops add, nested loops multiply. 2n is O(n) because the constant 2 does not change with n. Doubling the input doubles the work either way; that is what makes both 2n and n the same class.</p>"
    }
  ],
  complexityNote: "<p><b>Why we drop constants.</b> 2n and n differ by a factor of 2 forever, no matter how big n gets. That factor says something about your machine and your code style, nothing about how the algorithm scales. Big-O is the scaling story, so the constant goes.</p>" +
    "<p><b>Why we drop smaller terms.</b> n^2 + n at n = 10^6 is 1,000,001,000,000. The n contributes one millionth of the total. As n grows the biggest term eats everything, so only it survives the name.</p>" +
    "<p><b>Why worst case is the default.</b> An interviewer wants a guarantee, not a lucky average. Quicksort is O(n log n) on average but O(n^2) on a bad pivot run, and people still quote both, with the worst case named. When the average differs from the worst, say both: hashmap lookup is O(1) on average, O(n) if every key collides.</p>" +
    "<p><b>Amortized is the one honest exception.</b> vector::push_back occasionally triggers a full copy of the array, an O(n) event, but it happens so rarely that the average cost per push is O(1). The Arrays lesson proves this with real numbers.</p>",
  mistakes: [
    "Calling an O(n^2) brute force done when n can be 10^5. It times out. Always read the constraint box first; it tells you the Big-O of the expected answer.",
    "Forgetting hidden loops: <code>count</code>, <code>find</code>, string <code>+</code> inside a loop are each O(n). A loop around them is O(n^2) in disguise.",
    "Ignoring space. That beautiful O(n) hashmap solution still needs O(n) memory, and some problems explicitly forbid extra space.",
    "Quoting hashmap operations as guaranteed O(1). They are average O(1); the worst case is O(n) on collisions. Say average, and mention the balanced-tree <code>map</code> is O(log n) guaranteed.",
    "Merging two different inputs into one n. Processing an array of a items and a string of b characters is O(a + b), and comparing their elements pairwise is O(a * b). Name them separately."
  ],
  variations: [
    "<b>Best, average, worst.</b> Big-O usually describes the worst case. Quicksort is the famous split personality: O(n log n) on average, O(n^2) when pivots go bad. Interviewers accept the average when you name it.",
    "<b>Amortized analysis.</b> An occasional expensive step averaged over many cheap ones. vector::push_back and unordered_map rehashing live here. The word 'amortized' in an interview signals you know the cost model.",
    "<b>Time-space trade.</b> Most speedups in this course are buying time with memory: a hashmap spends O(n) space to turn O(n) lookups into O(1). Saying the trade out loud is half the answer.",
    "<b>Multiple inputs.</b> Two arrays of sizes m and n give O(m + n) for sequential passes or O(m * n) for pairwise work. Never collapse them into a single n."
  ],
  edgeCases: [
    "<b>Empty input.</b> Your loops should run zero times and survive. Code that reads <code>a[0]</code> before checking <code>a.empty()</code> crashes on the most common hidden test.",
    "<b>n = 1.</b> Binary search loops and two-pointer code love to break here. Walk your loop bounds on a one-element array by hand.",
    "<b>Overflow in the midpoint.</b> <code>(lo + hi) / 2</code> overflows when lo and hi approach 2^31. Write <code>lo + (hi - lo) / 2</code>; same value, no overflow.",
    "<b>Recursion depth.</b> A recursive O(n) algorithm on n = 10^5 can blow the call stack before it finishes. Depth counts as space complexity, and deep recursion sometimes must become a loop.",
    "<b>Log base does not matter.</b> log2, log10, ln differ by a constant factor, and Big-O drops constants. Everyone just writes O(log n)."
  ],
  interview: [
    { q: "What is the time complexity of your solution?", a: "Walk the code out loud, loop by loop: 'one pass over the array, O(1) work per element, so O(n) time; the map holds up to n entries, so O(n) space.' Always volunteer the space. Half the candidates forget it and get asked, which reads as a gap." },
    { q: "Can you do better?", a: "This almost always points at one of three moves: a hashmap to turn an inner lookup into O(1), sorting to unlock two pointers or binary search, or a math trick to delete a loop. Find the bottleneck line first, say what it costs, then say which move removes it." },
    { q: "Why can no comparison sort beat O(n log n)?", a: "n items have n! possible orders, and each comparison gives one bit of information. Distinguishing n! outcomes needs at least log2(n!) comparisons, and log2(n!) grows like n log n. Then mention the escape hatch: counting sort and radix sort beat it by not comparing, on restricted data." },
    { q: "Is unordered_map lookup O(1)?", a: "On average, yes: hashing jumps straight to a bucket. Worst case is O(n) if many keys collide into one bucket. The ordered map trades that for a guaranteed O(log n) via a balanced tree. Naming the difference is the point of the question." }
  ],
  recaps: {
    idea: "Big-O is growth, not seconds. Double the input: O(n) doubles, O(n^2) quadruples, O(log n) gains one step. If you keep one sentence from this section, keep that one.",
    triggers: "The constraint box is a leaked answer key. n up to 10^5 wants O(n) or O(n log n); n up to 25 is begging for backtracking. Check it before you think.",
    examples: "You watched 16 items collapse to 1 in four halvings, and 10^5 items explode into 10^10 pairs. Numbers convince where adjectives never will.",
    code: "Four loop shapes: halve, once, sort, pairs. Train yourself to name the shape of a loop before it finishes loading.",
    complexity: "Drop constants, drop small terms, quote the worst case, and say the word 'amortized' when the expensive step is rare.",
    mistakes: "The unsigned size() wrap and the hidden O(n) inside a loop are the two that actually cost people offers. Read those two twice.",
    edge: "Interviewers grade the saying, not just the handling. Name your edge cases before you write a line.",
    interview: "Walk the loops out loud, state time and space both, and treat 'can you do better' as a signpost to your bottleneck line.",
    links: "Read one external page per topic, no more. The goal is a second voice confirming the same idea, not a dozen open tabs."
  },
  summary: [
    "<b>The courier, one last time.</b> Per-parcel pricing scales. Per-pair pricing does not. Every Big-O question is asking which courier you hired.",
    "<b>The six classes in one breath:</b> O(1) jumps, O(log n) halves, O(n) touches once, O(n log n) sorts, O(n^2) pairs, O(2^n) subsets.",
    "<b>The constraints leak the answer:</b> n ≤ 25 screams 2^n backtracking; 10^5 demands n or n log n. Read the box first.",
    "<b>Counting code:</b> sequential loops add, nested loops multiply, halving loops log. Dominant loop wins.",
    "<b>Naming the cost:</b> drop constants, drop small terms, quote worst case, say 'amortized' when rare expensive steps average out.",
    "<b>Always state time and space together.</b> A hashmap's O(1) lookup was bought with O(n) memory. Say the trade."
  ],
  links: [
    { label: "GeeksforGeeks — Analysis of Algorithms", url: "https://www.geeksforgeeks.org/dsa/analysis-of-algorithms/", note: "The formal version: asymptotic notations, recurrences, more proof." },
    { label: "GeeksforGeeks — Big-O Cheat Sheet", url: "https://www.geeksforgeeks.org/dsa/analysis-algorithms-big-o-analysis/", note: "Cost of every common operation and structure on one page." },
    { label: "VisuAlgo — sorting and searching", url: "https://visualgo.net/en/sorting", note: "Watch the O classes race each other on the same data." }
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
  time: "~50 min",
  viz: "fArrays",
  idea: [
    "<div class='rule'><span class='rule-tag'>Rule</span>address = base + i × slot size. One multiply-add, any i. That formula IS the array.</div><p><b>What it is.</b> An array is values packed shoulder to shoulder in one unbroken row of memory, every slot the same size. That layout is the entire trick. Because the slots are contiguous and equal, the computer finds slot i with one multiplication and one addition: <b>address of a[i] = base + i × slot size</b>. Reading a[0] and reading a[999999] cost exactly the same, one arithmetic step, which is why array indexing is O(1).</p>",
    "<p><b>Why it exists.</b> RAM itself is an array of bytes, so an array is the closest a data structure can get to the physical machine. Nearly everything else in this course, hashmaps, heaps, graph adjacency lists, DP tables, is arrays underneath with rules on top. When you understand what an array is cheap at and expensive at, you understand the cost model of half of DSA.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A street where every house is the same width and houses are numbered 0, 1, 2, 3... You want house 400? You do not walk past 399 houses counting. You compute where 400 must be and go straight there. But squeezing a new house in at number 0 means renumbering every house on the street. That is why inserting at the front of an array costs O(n) while reading costs O(1).</div>",
    "<div class='rule'><span class='rule-tag'>Rule</span>Size is what you use, capacity is what you own. push_back is cheap until capacity runs out.</div><p><b>vector is the array you actually use.</b> A raw C array has a fixed size decided when it is born. <code>vector&lt;int&gt;</code> is the resizable one: it tracks a <b>size</b> (elements in use) and a <b>capacity</b> (slots it owns). <code>push_back</code> writes into spare capacity in O(1). When capacity runs out, the vector allocates a block twice as big, copies everything over, and frees the old one. That copy is expensive but happens so rarely that the average cost per push stays O(1). The worked example below proves it with real numbers.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>Arrays win at the end and by index, lose in the middle. Ask where the edits happen.</div><p><b>The cost table is the lesson.</b> Read or write by index: O(1), one address computation. push_back at the end: amortized O(1). pop_back: O(1). Insert or erase in the middle: O(n), because every element after the gap shifts one slot. Search for a value: O(n) unless the array is sorted, in which case binary search makes it O(log n). Sorting itself: O(n log n). Say these costs unprompted in interviews; it is the fastest credibility signal there is.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>Contiguous memory is fast memory. The vector is the default; everything else needs a reason.</div><p><b>One more practical truth: cache.</b> Because a vector's elements sit in one row, the CPU prefetches the next elements while you read the current one. Linked structures scatter across memory and miss constantly. This is why arrays beat linked lists in real code even when the Big-O looks identical, and why 'just use a vector' is correct advice almost always.</p>"
  ],
  triggers: [
    ["a numbered collection you index into", "vector<int>, always the default"],
    ["fast lookups by position", "array, O(1) by address math"],
    ["values arrive one by one, count unknown", "vector push_back, amortized O(1)"],
    ["many inserts/erases in the middle", "rethink: this is where arrays hurt"],
    ["a grid or matrix", "vector<vector<int>>, rows of arrays"]
  ],
  template: {
    title: "The vector moves you will write ten thousand times",
    lines: [
      "vector<int> a(n, 0);          // n cells, all zero",
      "a.push_back(x);               // append, amortized O(1)",
      "a.pop_back();                 // drop the last, O(1)",
      "for (int i = 0; i < (int)a.size(); i++)  // the cast matters",
      "    sum += a[i];              // O(1): one address computation",
      "swap(a[l], a[r]);             // two-pointer bread and butter",
      "sort(a.begin(), a.end());     // O(n log n), unlocks binary search",
      "bool e = a.empty();           // check before touching a[0]",
      "int w = 0;                    // write index: the overwrite pattern",
      "for (int x : a) if (keep(x)) a[w++] = x;",
      "a.resize(w);                  // trim the tail in one shot"
    ],
    hl: [3, 8, 9],
    notes: [
      "<b>Every line, explained.</b> <code>vector&lt;int&gt; a(n, 0)</code> allocates n cells up front. Prefer this over pushing n times when you know n: one allocation, no reallocation.",
      "<code>push_back</code> appends at the end. Cheap because of spare capacity; the rare doubling copy is what the growth example below counts.",
      "<b>The cast <code>(int)a.size()</code> is not decoration.</b> size() returns an unsigned number. Compare a signed i against it and the compiler quietly converts i to unsigned; on an empty vector, <code>a.size() - 1</code> wraps around to about 18 quintillion. This bug has ended interview loops.",
      "<code>a[i]</code> never checks bounds. Out-of-range reads are undefined behavior, not an exception: you get garbage, or a crash two functions later. While debugging, <code>a.at(i)</code> throws instead and tells you where.",
      "<code>swap(a[l], a[r])</code> is the atom of half the array patterns: reversing, partitioning, Dutch flag. It works in place, O(1).",
      "<code>sort</code> is the unlock move. Sorted arrays open binary search and two pointers, which is why 'should I sort first?' is always worth asking.",
      "<b>The write-index pattern</b> (lines with w) solves every 'remove/compact in place' problem: scan with one pointer, keep survivors at the front with the other, then resize. Remove Element and Move Zeroes are this pattern wearing costumes."
    ]
  },
  examples: [
    {
      title: "The address formula, with real numbers",
      html: "<p>Say a vector of ints starts at memory address 1000 and an int takes 4 bytes. Watch where each element lives:</p>" +
        '<table class="trace"><tr><th>i</th><th>computation</th><th>address of a[i]</th></tr>' +
        "<tr><td>0</td><td>1000 + 0 × 4</td><td class='hl'>1000</td></tr>" +
        "<tr><td>1</td><td>1000 + 1 × 4</td><td class='hl'>1004</td></tr>" +
        "<tr><td>2</td><td>1000 + 2 × 4</td><td class='hl'>1008</td></tr>" +
        "<tr><td>7</td><td>1000 + 7 × 4</td><td class='hl'>1028</td></tr>" +
        "<tr><td>999,999</td><td>1000 + 999,999 × 4</td><td class='hl'>4,000,996</td></tr></table>" +
        "<p class='trace-note'>Every row is one multiply and one add, whether i is 2 or 999,999. That is the street of identical houses doing its job: you never walk the street, you compute the address and teleport. A linked list can not do this; reaching node 999,999 means 999,999 door-to-door hops.</p>"
    },
    {
      title: "push_back growth, counted honestly",
      html: "<p>Push 8 elements into an empty vector that starts with capacity 0 and doubles when full. Count the copies each push pays:</p>" +
        '<table class="trace"><tr><th>push</th><th>size after</th><th>capacity</th><th>copies this push</th></tr>' +
        "<tr><td>1</td><td>1</td><td>0 → 1</td><td class='hl'>0</td></tr>" +
        "<tr><td>2</td><td>2</td><td>1 → 2</td><td class='hl'>1</td></tr>" +
        "<tr><td>3</td><td>3</td><td>2 → 4</td><td class='hl'>2</td></tr>" +
        "<tr><td>4</td><td>4</td><td>4</td><td class='hl'>0</td></tr>" +
        "<tr><td>5</td><td>5</td><td>4 → 8</td><td class='hl'>4</td></tr>" +
        "<tr><td>6, 7, 8</td><td>8</td><td>8</td><td class='hl'>0</td></tr>" +
        "<tr><td><b>total</b></td><td>8</td><td></td><td class='hl'>7 copies</td></tr></table>" +
        "<p class='trace-note'>8 pushes caused 7 copies. In general n pushes cause fewer than 2n copies total, because the doublings happen at sizes 1, 2, 4, 8, ... and 1+2+4+...+n adds to less than 2n. Total work for n pushes is O(n), so the cost <i>per push</i> is O(1) on average. That averaging argument is the word <b>amortized</b>.</p>"
    },
    {
      title: "Remove Element, traced cell by cell",
      html: "<p>Remove every 3 from [3, 2, 2, 3], val = 3, using the write index w. Watch the array and both pointers after each step of i:</p>" +
        '<table class="trace"><tr><th>i</th><th>a[i]</th><th>keep?</th><th>array after</th><th>w</th></tr>' +
        "<tr><td>0</td><td>3</td><td>no</td><td>[3, 2, 2, 3]</td><td class='hl'>0</td></tr>" +
        "<tr><td>1</td><td>2</td><td>yes → a[0]=2</td><td>[2, 2, 2, 3]</td><td class='hl'>1</td></tr>" +
        "<tr><td>2</td><td>2</td><td>yes → a[1]=2</td><td>[2, 2, 2, 3]</td><td class='hl'>2</td></tr>" +
        "<tr><td>3</td><td>3</td><td>no</td><td>[2, 2, 2, 3]</td><td class='hl'>2</td></tr></table>" +
        "<p class='trace-note'>Nothing was deleted. Survivors got written forward over the junk, w ended at 2, and the answer lives in a[0..1]. One pass, O(n) time, O(1) extra space, no shifting. This exact skeleton solves a dozen LeetCode easies.</p>"
    }
  ],
  complexityNote: '<p><b>The full cost table, with the reason for each row:</b></p>' +
    '<table class="trace"><tr><th>operation</th><th>cost</th><th>why</th></tr>' +
    "<tr><td>read / write a[i]</td><td class='hl'>O(1)</td><td>one address computation, base + i × size</td></tr>" +
    "<tr><td>push_back</td><td class='hl'>amortized O(1)</td><td>spare capacity absorbs most pushes; doubling keeps total copies under 2n</td></tr>" +
    "<tr><td>pop_back</td><td class='hl'>O(1)</td><td>just lowers size, no moving</td></tr>" +
    "<tr><td>insert / erase in middle</td><td class='hl'>O(n)</td><td>every element after the gap shifts one slot</td></tr>" +
    "<tr><td>insert / erase at front</td><td class='hl'>O(n)</td><td>everything shifts</td></tr>" +
    "<tr><td>search by value</td><td class='hl'>O(n)</td><td>no shortcut without sortedness</td></tr>" +
    "<tr><td>binary search (sorted)</td><td class='hl'>O(log n)</td><td>halving, from F1</td></tr>" +
    "<tr><td>sort</td><td class='hl'>O(n log n)</td><td>introsort: quicksort with a heapsort floor</td></tr></table>" +
    "<p class='trace-note'>Notice the street pattern in the table: teleporting to a house is free, adding a house at the end of the street is cheap, adding one in the middle means renumbering everyone. Every 'should I use an array here?' question in an interview is answered by asking where the edits happen.</p>",
  mistakes: [
    "<code>i &lt; a.size()</code> with no cast. size() is unsigned; mixing signed and unsigned makes <code>a.size() - 1</code> wrap to a gigantic number on empty vectors. Write <code>(int)a.size()</code>.",
    "Holding a reference, pointer or iterator into a vector across a <code>push_back</code>. If the push reallocates, the old row is freed and your reference dangles. Take the value, or <code>reserve()</code> first.",
    "Erasing inside a forward loop: erase shifts everything left, so the loop skips the element after the erased one. Use the write-index pattern or <code>erase(remove(...))</code> instead.",
    "Expecting <code>a[i]</code> to catch out-of-range. It will not; it is undefined behavior. Use <code>a.at(i)</code> while debugging.",
    "Using <code>vector&lt;bool&gt;</code>. It is a space-optimized bitset in disguise, not a real array of bools, and it breaks normal reference semantics. Use <code>vector&lt;char&gt;</code> or <code>vector&lt;int&gt;</code>."
  ],
  variations: [
    "<b>Fixed C array</b> <code>int a[100]</code>: same contiguous memory, no growth, size fixed at birth. Fine for known small bounds; vector otherwise.",
    "<b>deque</b>: O(1) push and pop at <i>both</i> ends, internally chunked. Reach for it when the front is an edit point, like a sliding window maximum.",
    "<b>string</b>: a char array with conveniences. Everything true about vector costs is true about strings, including O(n) middle inserts.",
    "<b>2D vector</b> <code>vector&lt;vector&lt;int&gt;&gt;</code>: an array of arrays, one allocation per row. grid[r][c] is still O(1): one hop to the row, one hop along it. Know rows can differ in length.",
    "<b>Static global arrays</b>: <code>int cnt[26]</code> for letter counts is the fastest tiny map you will ever use."
  ],
  edgeCases: [
    "<b>Empty vector.</b> Never touch <code>a[0]</code>, <code>a.back()</code> or <code>a.size() - 1</code> before checking <code>a.empty()</code>. This is the most common hidden test in the entire topic.",
    "<b>One element.</b> Two-pointer code with l and r starting equal must not misbehave. Walk it by hand once.",
    "<b>All duplicates.</b> Write-index and two-pointer code must still terminate and count correctly when every element is equal.",
    "<b>Reallocation points.</b> After any push_back that might grow, all saved iterators, pointers and references into the vector are dead. Re-derive them.",
    "<b>Signed index math.</b> <code>i - 1</code> on an unsigned index wraps instead of going negative. Keep indices as plain <code>int</code>."
  ],
  interview: [
    { q: "Why is push_back O(1) if it sometimes copies the whole array?", a: "The magic word is amortized. Doubling means copies happen at sizes 1, 2, 4, 8, ..., and 1+2+4+...+n is less than 2n total copies for n pushes. Total work O(n), average per push O(1). Say the word, then the doubling argument." },
    { q: "What happens to an iterator into a vector after push_back?", a: "If the push exceeded capacity, the vector reallocates and every iterator, pointer and reference into the old block dangles. Using one is undefined behavior. Defenses: reserve() up front when n is known, or store indices instead of iterators." },
    { q: "Array or linked list?", a: "Array: O(1) index access, cache-friendly because contiguous, but O(n) insert in the middle. Linked list: O(1) insert if you already hold the node, but O(n) to reach position i and a cache miss per hop. In practice the array wins almost every matchup, which is why vector is the default." },
    { q: "Implement your own vector in five minutes.", a: "Three members: a pointer to a heap block, size, capacity. push_back grows by doubling when size hits capacity, copying over. operator[] returns data[i]. Destructor frees the block. Sketching that out loud, with the amortized argument attached, is the full expected answer." }
  ],
  recaps: {
    idea: "One formula carries the whole topic: address = base + i × size. O(1) access is arithmetic, not searching. Renumbering the street is why middle edits cost O(n).",
    triggers: "Default to vector. Only leave it when the edits cluster somewhere an array is bad at, like the middle or the front.",
    examples: "You watched the address formula teleport, counted 7 copies across 8 pushes, and saw Remove Element solved by overwriting instead of deleting. Three pictures, keep all three.",
    code: "The cast on size(), the write-index w, and 'check empty before touching a[0]' are the three lines that save you in interviews.",
    complexity: "Free at the end and by index, expensive in the middle, O(n) to search unless sorted. The table is the interview answer.",
    mistakes: "The unsigned size() wrap and the dangling reference after push_back are silent killers. Both compile fine and ruin your run.",
    edge: "Empty vector, one element, all duplicates. Say all three out loud before you code an array problem.",
    interview: "Amortized doubling, invalidation on realloc, array-beats-list on cache, and a five-minute vector sketch. These four cover almost every arrays question asked.",
    links: "The GfG vector reference is the one to bookmark; you will check member signatures there for months."
  },
  summary: [
    "<b>The street, one last time.</b> Identical houses, numbered in a row: teleport to any house by arithmetic, cheap to build at the end, painful to insert in the middle.",
    "<b>One formula:</b> address of a[i] = base + i × slot size. That is why indexing is O(1) at any i.",
    "<b>Two numbers per vector:</b> size is what you use, capacity is what you own. Doubling makes push_back amortized O(1).",
    "<b>The cost shape:</b> index O(1), end O(1), middle O(n), search O(n) unless sorted.",
    "<b>The traps:</b> cast size() to int, never hold a reference across push_back, check empty before a[0], skip vector&lt;bool&gt;.",
    "<b>The pattern:</b> write-index w solves every in-place remove/compact problem without shifting."
  ],
  links: [
    { label: "GeeksforGeeks — Arrays in C++", url: "https://www.geeksforgeeks.org/cpp/array-data-structure/", note: "The reference version: declarations, traversal, more operations." },
    { label: "GeeksforGeeks — vector in C++ STL", url: "https://www.geeksforgeeks.org/cpp/vector-in-cpp-stl/", note: "Every member function with signatures and examples." },
    { label: "W3Schools — C++ Vectors", url: "https://www.w3schools.com/cpp/cpp_vectors.asp", note: "A gentler second pass over the same ground." }
  ],
  problems: [
    { name: "Remove Element", slug: "remove-element", diff: "easy", why: "Overwrite in place, the classic index discipline drill." },
    { name: "Plus One", slug: "plus-one", diff: "easy", why: "Walk from the end carrying a 1. Teaches index care." },
    { name: "Merge Sorted Array", slug: "merge-sorted-array", diff: "easy", why: "Fill from the back so you never shift. First taste of a real trick." },
    { name: "Set Matrix Zeroes", slug: "set-matrix-zeroes", diff: "med", why: "In-place markers on a 2D vector. O(1) space thinking." },
    { name: "Spiral Matrix", slug: "spiral-matrix", diff: "med", why: "Boundary walking on a grid. Index control under pressure." },
    { name: "Rotate Image", slug: "rotate-image", diff: "med", why: "Transpose then reverse. In-place matrix surgery." }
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
