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
  hook: "A banner of letter-tiles glued in a row.",
  time: "~45 min",
  viz: "fStrings",
  idea: [
    "<p><b>What it is.</b> A string is an array of characters. Everything you just learned about arrays applies: the characters sit shoulder to shoulder in memory, <code>s[i]</code> is O(1) address math, and edits in the middle cost O(n) of re-gluing. Think of a banner: letter-tiles glued to a board in a row. Reading tile 400 is instant. Prying one tile out of the middle means re-gluing every tile after it.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>The banner in front of a shop. Swapping two tiles is easy. Replacing the whole message tile by tile is fine too. But inserting one word in the middle? Every tile to the right has to move down the board. That is the whole cost model of strings, and it is the array cost model wearing letters.</div>",
    "<p><b>Why it exists.</b> Text is the most common data shape in the world: names, words, JSON, URLs, DNA. Interviews use strings as the excuse to test array skills plus one extra muscle: <b>character arithmetic</b>.</p>",
    "<p><b>The trick this topic is really about: characters are numbers.</b> Every char is a small integer code. 'a' is 97, 'b' is 98, '0' is 48. So <code>'d' - 'a'</code> is 3, and <code>'a' + 3</code> is 'd'. That one fact gives you the 26-slot frequency array, the fastest string tool in the box: <code>int cnt[26] = {0}; cnt[s[i] - 'a']++;</code> counts letters with zero hashing.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>A string is an array of chars, and a char is a number. c - 'a' turns letters into array indices. Most string problems are array problems after that one move.</div>",
    "<p><b>std::string is mutable, but building has a trap.</b> In C++ you can change a string in place: <code>s[i] = 'x'</code>, <code>s += 'c'</code>, <code>s.push_back('c')</code> all work, and appending is amortized O(1), exactly like vector. The trap is <code>s = s + c</code> in a loop: that builds a brand new banner every time, copying everything. n appends that way cost 1+2+...+n = O(n^2). The worked example counts it.</p>",
    "<p><b>The moves you will use daily.</b> <code>s.size()</code>, <code>s[i]</code>, <code>s.substr(pos, len)</code> (position and LENGTH, not end index), <code>s.find(t)</code> (returns the position or <code>string::npos</code>, not a bool), <code>reverse(s.begin(), s.end())</code>, <code>sort(s.begin(), s.end())</code>, and the <code>&lt;cctype&gt;</code> helpers: <code>tolower</code>, <code>toupper</code>, <code>isalpha</code>, <code>isdigit</code>, <code>isalnum</code>.</p>"
  ],
  triggers: [
    ["letters you must count or compare", "26-slot array: cnt[c - 'a']"],
    ["palindrome or mirror structure", "two pointers, one per end"],
    ["a substring, not a subsequence", "contiguous: sliding window or two pointers"],
    ["words in a sentence", "split by spaces, or walk with a start index"],
    ["build a result character by character", "push_back / +=, never s = s + c"]
  ],
  template: {
    title: "The four string moves that cover 90% of easy problems",
    lines: [
      "// 1. Frequency count - the string hashmap, no hashing",
      "int cnt[26] = {0};",
      "for (char c : s) cnt[c - 'a']++;",
      "",
      "// 2. Two pointers on the banner",
      "int l = 0, r = (int)s.size() - 1;",
      "while (l < r) swap(s[l++], s[r--]);",
      "",
      "// 3. Build a result the cheap way",
      "string out;",
      "for (char c : s) if (keep(c)) out += c;   // amortized O(1) per char",
      "",
      "// 4. Slice and search",
      "string sub = s.substr(2, 4);        // from index 2, length 4",
      "if (s.find(\"abc\") != string::npos) // found it"
    ],
    hl: [1, 5, 9, 13],
    notes: [
      "<b>Every line, explained.</b> The frequency array works because 'a'..'z' are consecutive codes: subtracting 'a' maps them to 0..25. This is O(n) with a 26-cell memory, faster and simpler than any map for lowercase letters.",
      "<code>while (l &lt; r) swap(s[l++], s[r--])</code> reverses in place in O(n) and O(1) space. l++ and r-- happen inside the swap call; the loop stops when the pointers cross, so the middle character of an odd-length string correctly stays put.",
      "<code>out += c</code> appends in amortized O(1) because std::string keeps spare capacity, same doubling story as vector. <code>out = out + c</code> looks identical and is a disaster; the example below shows why.",
      "<code>substr(pos, len)</code> takes a LENGTH as the second argument, not an end index. <code>s.substr(2, 4)</code> is characters 2,3,4,5. Getting this backwards is a top-three string bug.",
      "<code>find</code> returns a position or the special constant <code>string::npos</code>. Never write <code>if (s.find(t))</code>: position 0 is falsy-looking to the careless eye, and npos is a huge number, which is truthy. Compare against npos explicitly."
    ]
  },
  examples: [
    {
      title: "Character arithmetic: counting banana",
      html: "<p>Count the letters of \"banana\" with a 26-slot array. The only machinery is <code>c - 'a'</code>:</p>" +
        '<table class="trace"><tr><th>char c</th><th>c - \'a\'</th><th>slot after</th></tr>' +
        "<tr><td>b</td><td class='hl'>1</td><td>cnt[1] = 1</td></tr>" +
        "<tr><td>a</td><td class='hl'>0</td><td>cnt[0] = 1</td></tr>" +
        "<tr><td>n</td><td class='hl'>13</td><td>cnt[13] = 1</td></tr>" +
        "<tr><td>a</td><td class='hl'>0</td><td>cnt[0] = 2</td></tr>" +
        "<tr><td>n</td><td class='hl'>13</td><td>cnt[13] = 2</td></tr>" +
        "<tr><td>a</td><td class='hl'>0</td><td>cnt[0] = 3</td></tr></table>" +
        "<p class='trace-note'>Six additions total, O(n), 26 cells of memory. Anagrams, first-unique-character, most-frequent-letter: all of them are this exact loop. Memorize the codes: '0' is 48, 'A' is 65, 'a' is 97. Everything else is subtraction.</p>"
    },
    {
      title: "The O(n^2) banner: s = s + c, counted",
      html: "<p>Build \"aaaa\" two ways and count characters copied:</p>" +
        '<table class="trace"><tr><th>step</th><th>s = s + c (copies)</th><th>s += c (copies, capacity doubling)</th></tr>' +
        "<tr><td>1</td><td class='hl'>copies 0, writes 1</td><td class='hl'>writes 1</td></tr>" +
        "<tr><td>2</td><td class='hl'>copies 1, writes 1</td><td class='hl'>copies 1 on grow, writes 1</td></tr>" +
        "<tr><td>3</td><td class='hl'>copies 2, writes 1</td><td class='hl'>writes 1</td></tr>" +
        "<tr><td>4</td><td class='hl'>copies 3, writes 1</td><td class='hl'>copies 2 on grow, writes 1</td></tr>" +
        "<tr><td><b>total</b></td><td class='hl'>6 copies for 4 chars</td><td class='hl'>3 copies for 4 chars</td></tr></table>" +
        "<p class='trace-note'>The left column copies the whole banner every step: n appends cost 1+2+...+(n-1) = n(n-1)/2, which is O(n^2). The right column re-glues only on doublings, the vector story from F2: total copies under 2n, so O(n). On a 100,000-character build that is 5 billion copies versus 200 thousand.</p>"
    },
    {
      title: "Reverse Vowels on \"hello\", pointer by pointer",
      html: "<p>Reverse only the vowels of \"hello\" (answer: \"holle\"). l hunts vowels from the left, r from the right:</p>" +
        '<table class="trace"><tr><th>l</th><th>r</th><th>s[l]</th><th>s[r]</th><th>action</th><th>string</th></tr>' +
        "<tr><td>0</td><td>4</td><td>h</td><td>o</td><td>h not vowel, l++</td><td>hello</td></tr>" +
        "<tr><td>1</td><td>4</td><td>e</td><td>o</td><td class='hl'>both vowels: swap, l=2, r=3</td><td class='hl'>holle</td></tr>" +
        "<tr><td>2</td><td>3</td><td>l</td><td>l</td><td>neither vowel, l=3, r=2</td><td>holle</td></tr>" +
        "<tr><td>3</td><td>2</td><td></td><td></td><td>l &gt; r, stop</td><td class='hl'>holle</td></tr></table>" +
        "<p class='trace-note'>One pass, O(n), in place. Each pointer only moves inward, and the skip rules (advance while not a vowel) are the whole algorithm. Every two-pointer string problem is this skeleton with a different skip condition.</p>"
    }
  ],
  complexityNote: '<p><b>The string cost table, each row earned:</b></p>' +
    '<table class="trace"><tr><th>operation</th><th>cost</th><th>why</th></tr>' +
    "<tr><td>s[i] read/write</td><td class='hl'>O(1)</td><td>address math, same as arrays</td></tr>" +
    "<tr><td>push_back / +=</td><td class='hl'>amortized O(1)</td><td>spare capacity, doubling growth</td></tr>" +
    "<tr><td>s = s + c in a loop</td><td class='hl'>O(n^2) total</td><td>full copy every iteration</td></tr>" +
    "<tr><td>substr(pos, len)</td><td class='hl'>O(len)</td><td>builds a new string</td></tr>" +
    "<tr><td>find(t)</td><td class='hl'>O(n*m) worst</td><td>naive scan; fine at LC scale</td></tr>" +
    "<tr><td>s1 == s2</td><td class='hl'>O(n)</td><td>compares character by character</td></tr>" +
    "<tr><td>sort / reverse</td><td class='hl'>O(n log n) / O(n)</td><td>plain array algorithms on chars</td></tr></table>" +
    "<p class='trace-note'>Two rows surprise people: substr is not free (it copies), and comparing strings is not O(1) (it walks). Both matter when they hide inside a loop.</p>",
  mistakes: [
    "<code>for (int i = 0; i &lt;= s.size(); i++)</code> — the classic off-by-one plus the unsigned trap. Use <code>i &lt; (int)s.size()</code>.",
    "<code>substr(start, end)</code> thinking. The second argument is a length. <code>substr(2, s.size())</code> happily runs to the end, but <code>substr(2, 5)</code> takes five characters, not 'up to index 5'.",
    "<code>if (s.find(t))</code>. find returns a position or <code>string::npos</code>, never a bool. Write <code>!= string::npos</code>.",
    "Building with <code>s = s + c</code> in a loop. O(n^2). Use <code>push_back</code> or <code>+=</code>.",
    "Quoting wrong: <code>'a'</code> is a char, <code>\"a\"</code> is a string. <code>s + 'a'</code> and <code>s + \"a\"</code> both compile; mixing them into char arithmetic does not."
  ],
  variations: [
    "<b>stringstream</b>: split a sentence into words in three lines — <code>stringstream ss(s); string w; while (ss &gt;&gt; w) ...</code>. The standard answer to 'process each word'.",
    "<b>getline(cin, s)</b> for full lines with spaces; <code>cin &gt;&gt; s</code> stops at whitespace. Know the difference before your first OA.",
    "<b>stoi / stoll / to_string</b>: the bridge between numbers and their digit strings. Plus One and Multiply Strings live on this bridge.",
    "<b>string_view</b> (C++17): a non-owning window into a string, no copies. Mention it when an interviewer asks how you would avoid substr copies.",
    "<b>Palindrome family</b>: checking, reversing, partitioning. All are two-pointer or DP problems on the same banner."
  ],
  edgeCases: [
    "<b>Empty string.</b> size 0; two pointers start crossed (l=0, r=-1). Make sure the loop body never runs and nothing reads s[0].",
    "<b>One character.</b> Every palindrome check is trivially true; every window is itself.",
    "<b>All identical characters</b> like \"aaaa\": frequency code must not miscount, and pointer loops must still terminate.",
    "<b>Non-letter characters.</b> isalpha/isdigit/isalnum exist because 'A' and 'a' and '7' and ' ' all show up in the same input. tolower returns an int; cast it back to char before comparing.",
    "<b>ASCII assumption.</b> cnt[26] works for lowercase a-z. If the problem allows uppercase or digits, widen the array to 128 and index by the char itself."
  ],
  interview: [
    { q: "How is a string actually stored?", a: "Contiguous characters, exactly like a vector of char, null-terminator optional in std::string. Nice depth point: short strings live inside the object itself (small string optimization), no heap at all, until about 15 characters." },
    { q: "Reverse a string in place.", a: "Two pointers, swap and walk in. O(n) time, O(1) space. Then say the follow-up before they ask: words in a sentence reverse by reversing the whole string, then each word." },
    { q: "Check if two strings are anagrams.", a: "26-slot frequency array: count up for s, down for t, any negative or leftover kills it. O(n) time, O(1) space. A hashmap is the general answer; the array is the fast one." },
    { q: "Why is repeated string concatenation slow?", a: "Because s = s + c copies the whole string every iteration: n appends cost O(n^2). Append in place with +=, which has spare capacity and doubling growth, amortized O(1) per char. If they push further: rope and string builder exist because of exactly this." }
  ],
  recaps: {
    idea: "A string is an array of chars, and a char is a number. c - 'a' is the master key: it turns letters into array indices.",
    triggers: "Count letters with a 26-slot array, mirror with two pointers, build with +=. Three moves cover most easy strings.",
    examples: "You counted banana in six additions, watched s = s + c burn n^2 copies, and reversed vowels with two inward pointers. Keep all three pictures.",
    code: "substr takes a length, find returns npos, size() needs a cast. The template's four moves are the daily drivers.",
    complexity: "Free at the index, cheap to append, n-squared to rebuild. substr and == both walk; remember they are not free inside loops.",
    mistakes: "substr's length, find's npos, and the s = s + c trap are the three that actually show up on tests.",
    edge: "Empty, one char, all-same, mixed case. Say them before coding and the follow-ups answer themselves.",
    interview: "Storage is an array with SSO, reversal is two pointers, anagrams are a 26-slot count, and s = s + c is O(n^2). Four answers, memorize all four.",
    links: "The GfG string page is the deep reference; W3Schools is the gentle recap. One per topic is enough."
  },
  summary: [
    "<b>The banner, one last time.</b> Letter-tiles in a row: read any tile instantly, re-glue everything after a middle edit.",
    "<b>Chars are numbers:</b> 'a' is 97, so c - 'a' maps letters to 0..25. The 26-slot frequency array is your string hashmap.",
    "<b>Build with += or push_back.</b> s = s + c in a loop is O(n^2): the whole banner re-glued per tile.",
    "<b>Two pointers</b> handle mirrors and palindromes; <b>substr(pos, len)</b> takes a length; <b>find</b> answers with npos.",
    "<b>Costs:</b> index O(1), append amortized O(1), substr and compare O(n).",
    "<b>Say the edge cases:</b> empty, one char, all-same, mixed case and digits."
  ],
  links: [
    { label: "GeeksforGeeks — Strings in C++", url: "https://www.geeksforgeeks.org/cpp/strings-in-cpp/", note: "The full std::string reference with examples." },
    { label: "W3Schools — C++ Strings", url: "https://www.w3schools.com/cpp/cpp_strings.asp", note: "A gentler second pass over the same ground." },
    { label: "GeeksforGeeks — String Data Structure", url: "https://www.geeksforgeeks.org/dsa/string-data-structure/", note: "The algorithm side: pattern matching and friends." }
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
  time: "~45 min",
  viz: "fHash",
  idea: [
    "<p><b>What it is.</b> A hashmap stores key to value pairs; a hashset stores bare keys. Both answer the same question in O(1): 'where does this key live?' Behind the curtain there is an array of buckets and a <b>hash function</b>, a clerk who reads your key and instantly computes which bucket it belongs in. Store goes to that bucket; lookup goes straight back to it. No scanning.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A cloakroom with a thousand numbered hooks and a clerk with an uncanny memory rule: hand him anything, a red scarf, a blue umbrella, and he immediately says 'hook 427'. Not because he searched; because his rule turns the item itself into a number. Two items can land on the same hook (a <b>collision</b>): they share it as a small chain, and the clerk checks the chain item by item. As long as chains stay short, every hand-off is instant.</div>",
    "<p><b>Why it exists.</b> The single most repeated question in all of DSA is 'have I seen this before?' Duplicates, complements, frequencies, groups: all of it. Without hashing each answer costs a scan, O(n) per question, O(n^2) per problem. With hashing each answer costs one bucket jump. Buying O(1) time with O(n) memory is the most common trade in this course, and this is the structure that makes it.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>The moment a problem asks 'have I seen this', 'does the partner exist', or 'how many of each', reach for a set or map. Do not scan twice.</div>",
    "<p><b>What can go wrong: collisions.</b> If the clerk's rule sends every key to one hook, the chain is the whole collection and lookup degrades to O(n). Good hash functions make this rare, so the honest quote is: <b>average O(1), worst O(n)</b>. When chains grow too long (the <b>load factor</b> crosses a threshold), the map rehashes into twice as many buckets, the vector-doubling story again, which keeps the average at O(1).</p>",
    "<p><b>unordered_map vs map: know both.</b> <code>unordered_map</code> is the hash table: average O(1), no order. <code>map</code> is a balanced red-black tree: guaranteed O(log n), and keys come out sorted, which unlocks <code>lower_bound</code> and <code>upper_bound</code> for 'nearest key' questions. Default to unordered; switch to map when you need order or a hard guarantee.</p>",
    "<p><b>The moves.</b> <code>m[key] = v</code> inserts or overwrites. <code>m.count(key)</code> answers membership without side effects. <code>m.at(key)</code> reads or throws. <code>m.find(key)</code> returns an iterator or <code>m.end()</code>. <code>s.insert(x)</code>, <code>s.count(x)</code>, <code>s.erase(x)</code> for sets. And the trap: <b>reading <code>m[key]</code> on a missing key inserts it</b> with a default value. Membership tests use count or find, never the bracket.</p>"
  ],
  triggers: [
    ["have I seen this before / duplicates", "unordered_set"],
    ["find a pair that adds to a target", "unordered_map of seen values"],
    ["count frequency of anything", "unordered_map key -> count"],
    ["group things that are the same somehow", "map with a smart key (sorted letters, coordinates)"],
    ["need keys in sorted order or nearest key", "map (tree), not unordered_map"]
  ],
  template: {
    title: "The four map/set moves you will write daily",
    lines: [
      "// 1. Frequency count",
      "unordered_map<int,int> freq;",
      "for (int x : a) freq[x]++;",
      "",
      "// 2. Membership without side effects",
      "unordered_set<int> seen;",
      "if (seen.count(x)) { /* already here */ }",
      "seen.insert(x);",
      "",
      "// 3. Safe read: find, not brackets",
      "auto it = m.find(key);",
      "if (it != m.end()) ans = it->second;",
      "",
      "// 4. Ordered map: sorted keys, nearest-key queries",
      "map<int,int> om;",
      "om.lower_bound(k);  // first key >= k"
    ],
    hl: [5, 10, 15],
    notes: [
      "<b>Every line, explained.</b> The frequency loop is the single most useful snippet in DSA: one pass, and every 'how many' question becomes a lookup.",
      "<code>count</code> returns 1 or 0 and touches nothing. Compare <code>m[key]</code>: on a missing key it CREATES the key with a zero value. Using brackets to test membership silently grows your map and corrupts later logic. This is the #1 map bug.",
      "<code>find</code> gives you the pair or end(). Slightly more typing than brackets, zero side effects. In interviews, using find signals you know the bracket trap.",
      "Sets have no duplicates by construction: <code>s.insert(x)</code> twice stores one x. Deduping a vector is <code>unordered_set&lt;int&gt;(a.begin(), a.end())</code> in one line.",
      "<code>lower_bound(k)</code> on an ordered map is the nearest-key answer in O(log n). It is the reason to choose map over unordered_map, say that reason out loud when you choose it."
    ]
  },
  examples: [
    {
      title: "Frequency map on [a, b, a, c, b, a], step by step",
      html: "<p>Watch the clerk file six items. The map is the state; every step is one O(1) hand-off:</p>" +
        '<table class="trace"><tr><th>item</th><th>clerk reads</th><th>map after</th></tr>' +
        "<tr><td>a</td><td>no entry for a, make one</td><td class='hl'>{a:1}</td></tr>" +
        "<tr><td>b</td><td>no entry for b</td><td class='hl'>{a:1, b:1}</td></tr>" +
        "<tr><td>a</td><td>a exists, bump it</td><td class='hl'>{a:2, b:1}</td></tr>" +
        "<tr><td>c</td><td>new</td><td class='hl'>{a:2, b:1, c:1}</td></tr>" +
        "<tr><td>b</td><td>bump</td><td class='hl'>{a:2, b:2, c:1}</td></tr>" +
        "<tr><td>a</td><td>bump</td><td class='hl'>{a:3, b:2, c:1}</td></tr></table>" +
        "<p class='trace-note'>Six O(1) steps, and now every question is free: most frequent? a. Distinct values? 3. Did d appear? No. Without the map each of those questions is another full scan.</p>"
    },
    {
      title: "A collision, up close",
      html: "<p>Say the hash rule sends both 'cat' and 'dog' to bucket 4. The bucket becomes a small chain:</p>" +
        '<table class="trace"><tr><th>action</th><th>bucket 4 contents</th><th>cost</th></tr>' +
        "<tr><td>insert cat</td><td>[cat]</td><td class='hl'>1 step</td></tr>" +
        "<tr><td>insert dog</td><td>[cat, dog]</td><td class='hl'>1 step to land, chain grows</td></tr>" +
        "<tr><td>find dog</td><td>walk: cat? no. dog? yes</td><td class='hl'>2 steps</td></tr></table>" +
        "<p class='trace-note'>Chains stay short because the map rehashes into more buckets when they grow. But if EVERY key collided, the chain is the whole map and lookup is O(n): that is the worst case behind 'average O(1)'. This is also why a good hash on custom keys matters, and why adversarial inputs can be used to attack hash tables.</p>"
    },
    {
      title: "First unique character of \"leetcode\", both passes",
      html: "<p>Pass 1 counts with a frequency map (or 26-slot array), pass 2 scans for the first count of 1:</p>" +
        '<table class="trace"><tr><th>pass</th><th>index</th><th>char</th><th>state</th></tr>' +
        "<tr><td>1</td><td>0-7</td><td>l,e,e,t,c,o,d,e</td><td class='hl'>counts: l:1 e:3 t:1 c:1 o:1 d:1</td></tr>" +
        "<tr><td>2</td><td>0</td><td>l</td><td class='hl'>count 1: answer is index 0</td></tr></table>" +
        "<p class='trace-note'>The insight is the split: counting must finish before judging, because a character's final count is not known until the string ends. Two O(n) passes, O(1) answer per lookup. 'Count first, scan second' is a rhythm you will reuse constantly.</p>"
    }
  ],
  complexityNote: '<p><b>The cost table, with the reasoning:</b></p>' +
    '<table class="trace"><tr><th>operation</th><th>unordered_map / set</th><th>map / set (tree)</th></tr>' +
    "<tr><td>insert</td><td class='hl'>avg O(1), worst O(n)</td><td class='hl'>O(log n)</td></tr>" +
    "<tr><td>find / count</td><td class='hl'>avg O(1), worst O(n)</td><td class='hl'>O(log n)</td></tr>" +
    "<tr><td>erase</td><td class='hl'>avg O(1), worst O(n)</td><td class='hl'>O(log n)</td></tr>" +
    "<tr><td>iteration order</td><td class='hl'>none</td><td class='hl'>sorted by key</td></tr>" +
    "<tr><td>nearest key (lower_bound)</td><td class='hl'>not available</td><td class='hl'>O(log n)</td></tr>" +
    "<tr><td>space</td><td class='hl'>O(n)</td><td class='hl'>O(n)</td></tr></table>" +
    "<p class='trace-note'>The worst case is a collision pile-up; the rehash keeps it rare. Choose unordered for speed, tree-map for order or guarantees, and be able to defend the choice in one sentence each way.</p>",
  mistakes: [
    "Testing membership with <code>m[key]</code>. On a missing key it INSERTS a default value. Use <code>m.count(key)</code> or <code>m.find(key)</code>.",
    "Assuming iteration order. An unordered_map hands keys back in bucket order, not insertion order. If you need sorted, use map; if you need insertion order, keep a vector alongside.",
    "Using pair or custom struct keys in unordered_map. There is no built-in hash for them: encode the key (a string or <code>x * N + y</code>) or use map with a comparator.",
    "Erasing while range-iterating. <code>for (auto&amp; kv : m) m.erase(...)</code> invalidates the iterator mid-loop. Collect keys first, erase after.",
    "Quoting unordered_map as guaranteed O(1). Average O(1), worst O(n). Say both; interviewers are listening for exactly that."
  ],
  variations: [
    "<b>map / set (ordered)</b>: red-black tree inside. O(log n) everything, sorted iteration, and lower_bound/upper_bound for nearest-key questions like Time Based Key-Value Store.",
    "<b>multimap / multiset</b>: same keys allowed multiple times. Rarely needed; a map of vectors usually reads better.",
    "<b>Frequency array</b>: when keys are small ints or letters, <code>int cnt[26]</code> or <code>cnt[1001]</code> beats any map: no hashing, no collisions, cache-friendly.",
    "<b>unordered_set for dedupe</b>: one-liner <code>unordered_set&lt;int&gt;(v.begin(), v.end())</code>. Sort + unique is the O(1)-space alternative when order is allowed to change.",
    "<b>Custom hash</b>: on LeetCode, adversarial tests can target the default hash of unordered_map. A splitmix64-based custom hash is the known armor; know it exists."
  ],
  edgeCases: [
    "<b>Missing key reads.</b> at() throws, [] inserts, find returns end(). Pick the one that matches your intent and say which you picked.",
    "<b>Empty map.</b> count returns 0, find returns end(), and both are safe: the danger is only the bracket insert.",
    "<b>Keys that hash alike.</b> Coordinates and pairs need a deliberate key: string encoding, or <code>x * 10001 + y</code> when bounds allow.",
    "<b>Negative numbers as keys.</b> Fine in a map; a frequency ARRAY cannot index them without an offset. Choose the container to fit the key range.",
    "<b>Huge key ranges.</b> A map stores only what was inserted; an array of size 10^9 does not exist. Sparse keys mean map, dense small keys mean array."
  ],
  interview: [
    { q: "How does a hashmap work?", a: "An array of buckets plus a hash function. The key hashes to a bucket index; collisions chain inside the bucket. When chains grow past a load factor, the table doubles and rehashes, which is what keeps the average O(1). Four sentences, that is the whole answer." },
    { q: "Why average O(1) but worst O(n)?", a: "If every key lands in one bucket, the chain is the whole map and lookup walks it. Good hashing plus rehashing makes that astronomically unlikely on real data, hence average O(1) and an honest worst of O(n)." },
    { q: "unordered_map or map?", a: "unordered_map for pure speed with no order. map when I need sorted iteration or nearest-key queries via lower_bound, or a hard O(log n) guarantee. Naming the trade unprompted is the point of the question." },
    { q: "Count the frequency of everything in a stream.", a: "unordered_map key to count, one increment per item, O(1) per update. If keys are letters or small ints, a plain array is faster and simpler. Then the follow-up, top-k, is a heap or bucket sort over the counts." }
  ],
  recaps: {
    idea: "The clerk turns the key itself into a hook number. Store and lookup jump straight to the hook: average O(1), worst O(n) if the hook gets crowded.",
    triggers: "Seen-before, pair-finding, counting, grouping: four faces of one reflex. The reflex is a set or a map.",
    examples: "You watched six items get filed, two keys share a hook, and a two-pass count find the first unique char. Filing, collision, count-then-scan: three pictures to keep.",
    code: "count for membership, find for reads, brackets only when you MEAN insert-or-overwrite. lower_bound is the reason ordered maps exist.",
    complexity: "Average O(1), worst O(n), space O(n). The tree map trades to guaranteed O(log n) and throws in sorted order for free.",
    mistakes: "The bracket-insert trap is the one that bites in real code. count and find never bite.",
    edge: "Sparse or negative keys mean map; dense small keys mean a frequency array. Fit the container to the key range.",
    interview: "Buckets plus hash plus chains plus rehash is the four-sentence answer. Average O(1) vs worst O(n) is the honesty check.",
    links: "Skim the GfG hashing page once; the collision-resolution picture there pairs well with the clerk."
  },
  summary: [
    "<b>The clerk, one last time.</b> His rule turns any key into a hook number. That is the entire hashmap: rule, hook, done.",
    "<b>Four triggers, one reflex:</b> seen-before, pair, count, group. Set or map, never a second scan.",
    "<b>Brackets insert.</b> count and find do not. The #1 map bug is using [] to ask a question.",
    "<b>Average O(1), worst O(n), space O(n).</b> You are buying time with memory, say the trade out loud.",
    "<b>unordered_map for speed, map for order and guarantees.</b> lower_bound is the superpower only the tree has.",
    "<b>Small dense keys beat hashing:</b> letters and small ints want a plain frequency array."
  ],
  links: [
    { label: "GeeksforGeeks — Hashing in C++", url: "https://www.geeksforgeeks.org/cpp/hashing-in-cpp/", note: "The formal version: hash functions, collision resolution, load factor." },
    { label: "GeeksforGeeks — unordered_map", url: "https://www.geeksforgeeks.org/cpp/unordered_map-in-cpp-stl/", note: "Every member function with signatures and examples." },
    { label: "W3Schools — C++ Maps", url: "https://www.w3schools.com/cpp/cpp_maps.asp", note: "The gentle second pass." }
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
  time: "~40 min",
  viz: "fStackQueue",
  idea: [
    "<p><b>What they are.</b> Two structures that store items in order and differ in exactly one rule: which end you take from. A <b>stack</b> is a pile of plates: you add to the top and take from the top, so the last plate in is the first plate out (LIFO). A <b>queue</b> is a line at the counter: you join at the back and leave from the front, so the first one in is the first one out (FIFO).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>The cafeteria plate stack and the lunch line are the same room with two disciplines. The stack is rude but useful: the plate you just washed is the next one grabbed. The line is fair: whoever waited longest gets served. Every stack or queue problem is asking which discipline the situation needs.</div>",
    "<p><b>Why they exist.</b> Order discipline is the entire point. Anything that must undo in reverse, match in nesting order, or replay backwards is a stack: undo buttons, the browser back button, bracket matching, and every DFS, including recursion itself, which IS a stack. Anything that must be fair or spread outward evenly is a queue: BFS levels, task scheduling, message buffers.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>Most-recent-first means stack. First-come-first-served means queue. Name the discipline in words before you touch the code; the container chooses itself after that.</div>",
    "<p><b>In C++.</b> <code>std::stack&lt;int&gt;</code> has <code>push</code>, <code>pop</code>, <code>top</code>, <code>empty</code>. <code>std::queue&lt;int&gt;</code> has <code>push</code>, <code>pop</code>, <code>front</code>, <code>back</code>. Both are O(1) per operation, and both share the famous trap: <b>pop() returns nothing</b>. You read with top()/front() first, then pop() to discard. Two lines, always. Neither container lets you iterate; they are deliberately sealed, and that seal is what makes the discipline unbreakable.</p>",
    "<p><b>The connection you must see: recursion is a stack.</b> Every function call pushes a plate (local variables, return address); every return pops one. So any recursive DFS can be rewritten with an explicit std::stack, and an explicit stack never overflows the way deep recursion can. When a tree is 10^5 deep, this stops being trivia.</p>"
  ],
  triggers: [
    ["brackets, nesting, matching pairs", "stack"],
    ["undo / back / most recent first", "stack"],
    ["process level by level, wave by wave", "queue (BFS)"],
    ["minimum or maximum while sliding", "monotonic stack or deque"],
    ["a fair waiting line, first come first served", "queue"]
  ],
  template: {
    title: "The three moves: stack, queue, and the empty check",
    lines: [
      "// 1. Stack: bracket matching skeleton",
      "stack<char> st;",
      "for (char c : s) {",
      "  if (c == '(') st.push(c);",
      "  else { if (st.empty()) return false; st.pop(); }",
      "}",
      "return st.empty();",
      "",
      "// 2. Queue: BFS skeleton",
      "queue<int> q; q.push(start);",
      "while (!q.empty()) {",
      "  int cur = q.front(); q.pop();",
      "  // visit cur, push its neighbors",
      "}",
      "",
      "// 3. The rule that saves you: never pop or peek an empty one"
    ],
    hl: [4, 10],
    notes: [
      "<b>Every line, explained.</b> The bracket skeleton pushes openers and demands a matching partner for every closer. It works because of the pile-of-plates rule: the opener on top is always the most recent unmatched one, which is exactly the partner the current closer needs. Nesting and LIFO are the same shape.",
      "<code>front()</code> reads, <code>pop()</code> discards, and neither does both. <code>int cur = q.front(); q.pop();</code> is the two-step you will type a thousand times. Java's poll() spoiled people; C++ makes you do the steps yourself.",
      "The BFS skeleton pulls the oldest waiting node, so nodes leave the queue in waves of increasing distance. That single property is why queues and BFS are married.",
      "<code>st.empty()</code> before every pop and peek. top() or pop() on an empty container is undefined behavior: no exception, just garbage or a crash, the worst kind of bug.",
      "Both are adapters over <code>deque</code> by default. If you ever need both ends (sliding window maximum), reach for <code>deque</code> itself: push_back, pop_front, everything O(1)."
    ]
  },
  examples: [
    {
      title: "Bracket matching on \"([)]\", plate by plate",
      html: "<p>Watch the pile as each character arrives. The failure tells the whole story:</p>" +
        '<table class="trace"><tr><th>char</th><th>action</th><th>stack after (top on right)</th></tr>' +
        "<tr><td>(</td><td>push</td><td class='hl'>[ ( ]</td></tr>" +
        "<tr><td>[</td><td>push</td><td class='hl'>[ (, [ ]</td></tr>" +
        "<tr><td>)</td><td>top is [ , not ( : mismatch</td><td class='hl'>FAIL</td></tr></table>" +
        "<p class='trace-note'>The closer ')' needed the most recent opener, and the stack handed it '[' . That is the entire algorithm: LIFO order is nesting order, so a mismatch is always caught at the top of the pile. Compare with \"([])\": ( push, [ push, ] matches [, ) matches (, end with empty pile: valid.</p>"
    },
    {
      title: "RPN \"2 1 + 3 *\", evaluated by hand",
      html: "<p>Numbers push, operators pop two and push the result:</p>" +
        '<table class="trace"><tr><th>token</th><th>action</th><th>stack (top on right)</th></tr>' +
        "<tr><td>2</td><td>push</td><td class='hl'>[2]</td></tr>" +
        "<tr><td>1</td><td>push</td><td class='hl'>[2, 1]</td></tr>" +
        "<tr><td>+</td><td>pop 1, pop 2, push 2+1</td><td class='hl'>[3]</td></tr>" +
        "<tr><td>3</td><td>push</td><td class='hl'>[3, 3]</td></tr>" +
        "<tr><td>*</td><td>pop 3, pop 3, push 9</td><td class='hl'>[9]</td></tr></table>" +
        "<p class='trace-note'>RPN works because an operator always needs the two most recent values, and 'most recent first' is the stack's one job. This is how your calculator's expression engine actually works inside.</p>"
    },
    {
      title: "Queue via two stacks: push 1,2,3 then pop",
      html: "<p>Implement a fair line using only plates. Two piles, in and out; pop pours only when out is empty:</p>" +
        '<table class="trace"><tr><th>op</th><th>in</th><th>out (top right)</th><th>result</th></tr>' +
        "<tr><td>push 1,2,3</td><td class='hl'>[1,2,3]</td><td>[]</td><td></td></tr>" +
        "<tr><td>pop</td><td>[]</td><td class='hl'>pour: [3,2,1]</td><td class='hl'>serves 1</td></tr>" +
        "<tr><td>pop</td><td>[]</td><td class='hl'>[3,2]</td><td class='hl'>serves 2</td></tr></table>" +
        "<p class='trace-note'>Pouring reverses the pile, and reversing twice restores the original order: LIFO twice equals FIFO. Each element pours exactly once in its life, so n operations cost O(n) total, which is amortized O(1) per op. That amortized argument is the interview answer.</p>"
    }
  ],
  complexityNote: '<p><b>The cost table:</b></p>' +
    '<table class="trace"><tr><th>operation</th><th>stack</th><th>queue</th></tr>' +
    "<tr><td>push</td><td class='hl'>O(1)</td><td class='hl'>O(1)</td></tr>" +
    "<tr><td>pop</td><td class='hl'>O(1)</td><td class='hl'>O(1)</td></tr>" +
    "<tr><td>top / front</td><td class='hl'>O(1)</td><td class='hl'>O(1)</td></tr>" +
    "<tr><td>random access / iterate</td><td class='hl'>not possible</td><td class='hl'>not possible</td></tr>" +
    "<tr><td>space</td><td class='hl'>O(n)</td><td class='hl'>O(n)</td></tr></table>" +
    "<p class='trace-note'>Every allowed operation touches one end, and one end is always O(1). The seal (no indexing, no iteration) is a feature: it makes the O(1) promise unbreakable and forces the discipline you chose the container for.</p>",
  mistakes: [
    "<code>int x = st.pop();</code> — pop() returns void. Read with top()/front(), then pop(). Two lines, every time.",
    "top(), front() or pop() on an empty container. Undefined behavior, no exception. Guard with empty() before every peek and pop.",
    "Trying to iterate a stack or queue. They are sealed by design. If you need to scan inside, you wanted a vector or deque.",
    "Using a queue where the discipline is LIFO (or vice versa). The bug is not the code, it is the discipline; name it in words first.",
    "Forgetting that recursion IS the stack. Deep recursion on a 10^5-deep tree blows the call stack; an explicit std::stack on the heap does not."
  ],
  variations: [
    "<b>deque</b>: both ends open, all four operations O(1). It is the engine inside stack and queue, and the right tool for sliding window maximum.",
    "<b>Monotonic stack</b>: a stack kept in sorted order by popping smaller rivals. Next greater element, daily temperatures, largest rectangle. Big enough to be its own pattern page.",
    "<b>Min stack</b>: two stacks in lockstep, one for values and one for the running minimum, so getMin is O(1). A classic interview problem in its own right.",
    "<b>Two stacks make a queue</b>, and two queues make a stack. Both are the same 'reversal cancels reversal' trick in opposite directions.",
    "<b>priority_queue</b>: the queue that serves the largest first instead of the oldest. It is a heap, not a true queue, and it gets its own foundation topic."
  ],
  edgeCases: [
    "<b>Empty pops and peeks.</b> The only operations that can crash you. Guard every single one.",
    "<b>One element.</b> It is simultaneously top and bottom, front and back. Two-stack queues and min stacks both have a special feel at size one; test it.",
    "<b>All openers, no closers</b> like \"((((\": the bracket loop ends with a nonempty stack, which must mean invalid. The final empty() check is part of the algorithm, not a formality.",
    "<b>Pour-twice ordering.</b> In the two-stack queue, popping without checking that out is empty breaks the line. Only pour when out is empty; that one rule is the whole fairness guarantee.",
    "<b>Size discipline.</b> size() is O(1) here; there is never a reason to count by hand."
  ],
  interview: [
    { q: "Implement a queue using two stacks.", a: "Push onto 'in'. For pop or front, if 'out' is empty pour all of 'in' onto 'out', then serve from 'out'. Each element moves twice in its lifetime, so amortized O(1) per operation. Draw the pour once and the interviewer is satisfied." },
    { q: "Design a stack with O(1) getMin.", a: "Two stacks in lockstep: values, and the running minimum at each depth. Push compares against the current min; pop pops both. getMin reads the top of the min stack. O(1) everything, O(n) extra space, and you can mention the single-stack encoded variant if they ask to save space." },
    { q: "Why does a stack match brackets?", a: "Because nesting is LIFO by definition: the bracket that must close next is always the most recently opened unmatched one, which is exactly what sits on top of a stack. The data structure and the problem have the same shape." },
    { q: "When do you replace recursion with an explicit stack?", a: "When depth is unbounded, like a skewed tree of 10^5 nodes. The call stack is small and fixed; an explicit std::stack lives on the heap and grows. Same algorithm, different real estate." }
  ],
  recaps: {
    idea: "Stack is the plate pile (LIFO), queue is the lunch line (FIFO). Same storage, one rule different: which end you take from.",
    triggers: "Reverse order or nesting is a stack; fairness and waves are a queue. Say the discipline in words and the container picks itself.",
    examples: "You caught a bracket mismatch at the top of the pile, evaluated RPN with 'most recent two', and watched a pour turn LIFO into FIFO. Three pictures, keep them all.",
    code: "Peek and pop are two separate calls, and empty() comes before both. That is ninety percent of stack and queue bugs gone.",
    complexity: "Everything O(1) because everything touches one end. The seal is what keeps the promise.",
    mistakes: "pop returns void, empty peeks crash, and recursion is a stack with a size limit. Three facts, all tested.",
    edge: "Guard the empty case, end bracket matching with an empty() check, and only pour when out is empty.",
    interview: "Two-stack queue, min stack, and 'recursion is a stack' are the three greatest hits. All three are one drawing each.",
    links: "The GfG pages have the formal versions if you want them; the plate pile and the lunch line are enough for almost everything."
  },
  summary: [
    "<b>One rule separates them.</b> Stack takes from the top (LIFO); queue takes from the front (FIFO).",
    "<b>Stack = reverse order:</b> brackets, undo, DFS, and recursion itself. <b>Queue = fair order:</b> BFS waves and waiting lines.",
    "<b>pop() returns void.</b> Peek with top()/front(), then pop(). Guard both with empty().",
    "<b>Everything is O(1)</b> because everything touches one end. No iteration, by design.",
    "<b>Two stacks make a queue;</b> the pour reverses twice, and amortized O(1) is the argument.",
    "<b>Recursion is a stack</b> with a fixed size; an explicit stack is the fix for deep recursion."
  ],
  links: [
    { label: "GeeksforGeeks — Stack in C++ STL", url: "https://www.geeksforgeeks.org/cpp/stack-in-cpp-stl/", note: "Member functions and formal definition." },
    { label: "GeeksforGeeks — Queue in C++ STL", url: "https://www.geeksforgeeks.org/cpp/queue-cpp-stl/", note: "Same treatment for the queue." },
    { label: "W3Schools — C++ Stacks", url: "https://www.w3schools.com/cpp/cpp_stacks.asp", note: "The gentle recap." }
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
  time: "~40 min",
  viz: "fLinkedList",
  idea: [
    "<p><b>What it is.</b> A linked list stores its elements in nodes scattered anywhere in memory. Each node holds a value and a pointer to the next node; the last one points to nothing (nullptr). The only thing you keep is <code>head</code>, the pointer to the first node. That head pointer IS the list: lose it and the nodes are still in memory but unreachable, like a treasure hunt where you lost the first clue.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A treasure hunt through a city. Each clue names the location of the next clue, and that is the only way forward. You cannot teleport to clue 7; you must follow clues 1 through 6 to find it. But if you are standing at clue 3 holding clue 4, inserting a new clue between them costs two pen strokes. That asymmetry, expensive travel but cheap local surgery, is the entire linked list.</div>",
    "<p><b>Why it exists.</b> Arrays keep everything in one contiguous row, which makes edits in the middle cost O(n) of sliding. A linked list pays nothing to insert or delete when you already hold the neighbor: change two pointers and you are done, O(1). The price is indexing: reaching node k costs k hops of pointer-chasing, so random access is O(n). You trade fast travel for fast surgery.</p>",
    "<div class='rule'><span class='rule-tag'>Rule</span>Linked list edits are O(1) only when you already hold the node BEFORE the edit point. Holding the node itself is not enough for a delete; you need its predecessor. This single fact drives half of all linked list technique, including the dummy node.</div>",
    "<p><b>In C++.</b> The node is a tiny struct: <code>struct ListNode { int val; ListNode* next; };</code> On LeetCode it is given to you. You never allocate arrays of nodes; you get <code>head</code> and you walk. The four moves are: <b>traverse</b> (<code>cur = cur-&gt;next</code>), <b>insert after a node</b> (relink two pointers, new node first), <b>delete the next node</b> (skip it: <code>prev-&gt;next = prev-&gt;next-&gt;next</code>), and the <b>dummy head</b> (a fake node before head so the real head is never a special case).</p>",
    "<p><b>The dummy head deserves its own sentence.</b> Deleting the first node is the only delete with no predecessor, so without a dummy every delete code has an 'if it is the head' branch. A dummy node parked before head makes the head ordinary: every node has a predecessor, one code path, no branches. Return <code>dummy-&gt;next</code> at the end. Experienced engineers reach for the dummy automatically; interviewers notice when you do.</p>"
  ],
  triggers: [
    ["remove or insert with no index given", "find the predecessor, relink"],
    ["the head itself might be deleted", "dummy node"],
    ["find the middle / detect a cycle / nth from end", "fast and slow pointers"],
    ["reverse the list or a part of it", "three pointers: prev, cur, nxt"],
    ["merge two sorted lists", "two pointers with a dummy"]
  ],
  template: {
    title: "The four moves: traverse, delete, dummy, fast-and-slow",
    lines: [
      "// 1. Traverse",
      "for (ListNode* cur = head; cur; cur = cur->next) { /* visit */ }",
      "",
      "// 2. Delete the node after prev",
      "ListNode* dead = prev->next;",
      "prev->next = dead->next;",
      "delete dead;   // free it, or LC leaks",
      "",
      "// 3. Dummy head: makes the head an ordinary node",
      "ListNode* dummy = new ListNode(0, head);",
      "// ... work ... return dummy->next;",
      "",
      "// 4. Fast and slow: find the middle",
      "ListNode *slow = head, *fast = head;",
      "while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }"
    ],
    hl: [4, 9, 14],
    notes: [
      "<b>Every line, explained.</b> The traversal loop's condition is <code>cur</code> itself: when cur becomes nullptr the hunt is over. <code>cur-&gt;next</code> is 'read the next clue'.",
      "The delete is one relink: <code>prev-&gt;next = dead-&gt;next</code> routes the chain around the victim. Save <code>dead</code> first so you can <code>delete</code> it; skipping the delete still passes on LeetCode but an interviewer will ask where the memory went.",
      "The dummy turns 'delete maybe-the-head' into an ordinary 'delete the node after prev'. One extra allocation removes an entire branch of special cases. Always return <code>dummy-&gt;next</code>, never the original head, which may be deleted by now.",
      "Fast moves two clues per step, slow moves one. When fast falls off the end, slow is at the middle, because fast traveled exactly twice the distance. The condition checks <code>fast &amp;&amp; fast-&gt;next</code> in that order; reversed, you dereference null.",
      "Never write <code>cur = cur-&gt;next</code> before saving anything you still need from cur. In a treasure hunt you do not burn the clue you are holding until you have used it."
    ]
  },
  examples: [
    {
      title: "Deleting the 3 from 1 -> 2 -> 3 -> 4",
      html: "<p>We hold <code>prev</code> at node 2 (the predecessor). Two lines do the surgery:</p>" +
        '<table class="trace"><tr><th>line</th><th>effect</th><th>list now</th></tr>' +
        "<tr><td>dead = prev->next</td><td>dead points at 3</td><td class='hl'>1 -> 2 -> 3 -> 4</td></tr>" +
        "<tr><td>prev->next = dead->next</td><td>2's clue now names 4</td><td class='hl'>1 -> 2 -----> 4 (3 stranded)</td></tr>" +
        "<tr><td>delete dead</td><td>3's memory freed</td><td class='hl'>1 -> 2 -> 4</td></tr></table>" +
        "<p class='trace-note'>No sliding, no copying: O(1). The only requirement was holding the predecessor, which is why 'find the predecessor' is the real first step of every delete. If the target had been the head, there would be no predecessor: that is the case the dummy node eliminates.</p>"
    },
    {
      title: "Dummy head: remove every 2 from 1 -> 2 -> 2 -> 3",
      html: "<p>Dummy parked before head, <code>cur</code> inspects <code>cur->next</code> and either skips it or advances:</p>" +
        '<table class="trace"><tr><th>cur at</th><th>cur->next</th><th>action</th><th>chain</th></tr>' +
        "<tr><td>dummy</td><td>1</td><td>keep, advance</td><td class='hl'>d -> 1 -> 2 -> 2 -> 3</td></tr>" +
        "<tr><td>1</td><td>2</td><td class='hl'>skip: 1->next = second 2</td><td class='hl'>d -> 1 ----> 2 -> 3</td></tr>" +
        "<tr><td>1</td><td>2</td><td class='hl'>skip: 1->next = 3</td><td class='hl'>d -> 1 -------> 3</td></tr>" +
        "<tr><td>1</td><td>3</td><td>keep, advance</td><td class='hl'>d -> 1 -> 3</td></tr>" +
        "<tr><td>3</td><td>null</td><td>stop; return dummy->next</td><td class='hl'>1 -> 3</td></tr></table>" +
        "<p class='trace-note'>Notice what never happened: no special case for the head, even though the head could have been a 2. The dummy made every node deletable by the same one rule. One pattern fits every 'remove all X' list problem.</p>"
    },
    {
      title: "Fast and slow on 1 -> 2 -> 3 -> 4 -> 5",
      html: "<p>Fast takes two clues per step, slow takes one:</p>" +
        '<table class="trace"><tr><th>step</th><th>slow</th><th>fast</th></tr>' +
        "<tr><td>start</td><td class='hl'>1</td><td class='hl'>1</td></tr>" +
        "<tr><td>1</td><td class='hl'>2</td><td class='hl'>3</td></tr>" +
        "<tr><td>2</td><td class='hl'>3</td><td class='hl'>5</td></tr>" +
        "<tr><td>3</td><td>3</td><td class='hl'>fast->next is null, stop</td></tr></table>" +
        "<p class='trace-note'>Slow stops at 3, the exact middle, with zero counting. The same pair detects cycles (if fast ever catches slow, the clues loop), and finds the nth from the end (give fast an n-step head start). One trick, three famous problems.</p>"
    }
  ],
  complexityNote: '<p><b>Linked list vs array, the honest table:</b></p>' +
    '<table class="trace"><tr><th>operation</th><th>linked list</th><th>array</th></tr>' +
    "<tr><td>read element k</td><td class='hl'>O(n): k hops</td><td class='hl'>O(1): address math</td></tr>" +
    "<tr><td>insert/delete at front</td><td class='hl'>O(1)</td><td class='hl'>O(n): slide everyone</td></tr>" +
    "<tr><td>insert/delete after a held node</td><td class='hl'>O(1)</td><td class='hl'>O(n)</td></tr>" +
    "<tr><td>search for a value</td><td class='hl'>O(n)</td><td class='hl'>O(n)</td></tr>" +
    "<tr><td>memory per element</td><td class='hl'>value + pointer, scattered</td><td class='hl'>value only, contiguous</td></tr>" +
    "<tr><td>cache behavior</td><td class='hl'>poor: nodes anywhere</td><td class='hl'>great: one neighborhood</td></tr></table>" +
    "<p class='trace-note'>The list wins only when edits cluster at places you already hold (front, or after a known node) and random access is not needed. In real software arrays win far more often than textbooks imply, because caches love contiguity. In interviews the list wins constantly, because pointer discipline is what the interviewer is testing.</p>",
  mistakes: [
    "Losing the head. Reassigning <code>head = head-&gt;next</code> and then needing the start again. Keep a saved pointer, or better, a dummy.",
    "Relinking before saving. <code>cur-&gt;next = X</code> destroys the old clue; save <code>nxt = cur-&gt;next</code> first in any multi-step relink (reversal lives on this).",
    "Null dereference: <code>cur-&gt;next-&gt;next</code> when cur-&gt;next is null. Check pointers in the order you use them: <code>fast &amp;&amp; fast-&gt;next</code>.",
    "Special-casing the head by hand when a dummy node would remove the branch. Branchy pointer code is where null derefs breed.",
    "Returning the original head after edits. It may have been deleted. Return dummy-&gt;next.",
    "Leaking deleted nodes. LeetCode tolerates it; interviewers ask about it; production dies from it. <code>delete</code> what you unlink."
  ],
  variations: [
    "<b>Doubly linked list</b>: each node also points backward. Deletes no longer need the predecessor hunt, at the cost of one pointer per node. This is the list inside LRU Cache.",
    "<b>Circular list</b>: the tail points back to the head. Round-robin scheduling; also what you get accidentally when a relink goes wrong, which is one way cycles are born.",
    "<b>Fast and slow family</b>: middle, cycle detection (Floyd's), nth from end, palindrome check. One pointer pair, four classics.",
    "<b>Reversal</b>: the three-pointer relink is the single most asked linked list problem. It gets its own pattern page.",
    "<b>Skip list</b>: a linked list with express lanes for O(log n) search. Mention it only if asked why Redis sorted sets are not arrays."
  ],
  edgeCases: [
    "<b>Empty list.</b> head is nullptr. The traversal loop body never runs; make sure nothing touches head-&gt;val before the check.",
    "<b>One node.</b> Fast-and-slow: fast-&gt;next is null immediately, slow stays at the middle-of-one. Deletes: the dummy earns its keep.",
    "<b>Two nodes.</b> The smallest case where fast and slow both move. Middle-of-two lands on the first node with the standard loop; if the problem wants the second, adjust the start.",
    "<b>Deleting the head.</b> Only delete with no predecessor. Dummy, every time.",
    "<b>All nodes deleted.</b> The answer is nullptr, and dummy-&gt;next says so naturally. Empty output is a valid list."
  ],
  interview: [
    { q: "Array or linked list?", a: "Array for random access and cache-friendliness, which is most real workloads. Linked list when inserts and deletes cluster at positions I already hold and indexing is rare. Then the depth point: per-element pointer overhead and cache misses make the list's theoretical wins smaller in practice than on paper." },
    { q: "Reverse a linked list.", a: "Three pointers: prev, cur, nxt. Save nxt, point cur back to prev, advance both. O(n) time, O(1) space. It has its own pattern page here because interviewers ask it constantly." },
    { q: "Detect a cycle.", a: "Fast and slow from the head; if the clues loop, fast laps slow and they meet. If fast reaches null, no cycle. That is Floyd's algorithm, and the meeting point even locates the cycle's entrance with a second pass." },
    { q: "Why use a dummy node?", a: "Deleting the head is the only delete with no predecessor, so it forces a special branch. A dummy before the head gives every node a predecessor: one code path, no branches, and you return dummy->next. Fewer branches, fewer null dereferences." }
  ],
  recaps: {
    idea: "Nodes scattered in memory, each holding the next clue. Travel is slow (k hops to node k), surgery is instant when you hold the predecessor.",
    triggers: "No index given means relink; head might die means dummy; middle, cycle, or nth-from-end means fast and slow.",
    examples: "You deleted node 3 with one relink, removed every 2 with zero special cases thanks to the dummy, and found the middle without counting. Three pictures.",
    code: "Save before you relink, check pointers in the order you dereference them, and return dummy->next. That is the discipline.",
    complexity: "O(1) surgery at a held position, O(n) everything else. Arrays win on caches; lists win when the edit point is already in your hand.",
    mistakes: "Losing head, relinking before saving, and dereferencing null are the three ways list code dies. The dummy and the save-first rule kill all three.",
    edge: "Empty, one, two, head-deleted, all-deleted. Run your pointer code against those five before submitting.",
    interview: "Array-vs-list, reversal, cycle detection, and the dummy justification. Four questions, all answered with one drawing each.",
    links: "The GfG page has the formal struct and every operation coded; read it once after the treasure hunt has settled."
  },
  summary: [
    "<b>The treasure hunt, one last time.</b> Each clue names the next location; losing the first clue loses the hunt.",
    "<b>O(1) surgery needs the predecessor,</b> not the target. That one fact explains the dummy node and half of all technique.",
    "<b>Dummy head:</b> park a fake node first, and the head stops being special. Return dummy->next.",
    "<b>Fast and slow</b> finds middles, cycles, and nth-from-end without counting anything.",
    "<b>Save before you relink.</b> Overwriting a pointer destroys the clue it held.",
    "<b>Costs:</b> index O(n), insert/delete at a held spot O(1), memory one pointer per node, caches unhappy."
  ],
  links: [
    { label: "GeeksforGeeks — Linked List in C++", url: "https://www.geeksforgeeks.org/cpp/linked-list-in-cpp/", note: "The formal version: struct, insertion, deletion, traversal." },
    { label: "GeeksforGeeks — Linked List Data Structure", url: "https://www.geeksforgeeks.org/dsa/linked-list-data-structure/", note: "The full menu of operations and variants." },
    { label: "VisuAlgo — Linked List", url: "https://visualgo.net/en/list", note: "Animated insertions and deletions; watch the pointers move." }
  ],
  problems: [
    { name: "Delete Node in a Linked List", slug: "delete-node-in-a-linked-list", diff: "easy", why: "A trick question that teaches you what a node really is." },
    { name: "Remove Linked List Elements", slug: "remove-linked-list-elements", diff: "easy", why: "prev + cur surgery, and the dummy node earning its keep." },
    { name: "Palindrome Linked List", slug: "palindrome-linked-list", diff: "easy", why: "Middle + reverse + compare. Three list moves in one problem." }
  ]
},

];
