// sorted. — curriculum data
// idea[]: html paragraphs. triggers: [what you see, what to think].
// template.lines: raw C++ lines; template.hl: indexes of the money lines.
// problems: LeetCode slugs, ordered easy -> hard, in grind order.

const GROUPS = [
  { id: "g1", label: "Start here — arrays and the patterns that crush them" },
  { id: "g2", label: "Core structures — search, lists, stacks, ranges" },
  { id: "g3", label: "Trees, heaps and trying everything" },
  { id: "g4", label: "Graphs and dynamic programming" }
];

const PATTERNS = [

{
  slug: "hashing",
  group: "g1",
  title: "Hashing",
  hook: "Stop searching. Just ask the bucket.",
  time: "~20 min",
  viz: "hashing",
  idea: [
    "<p>A hashmap is a row of labeled lockers. You hand it a key, it tells you instantly what is inside that locker. No walking down the row checking each one. That is the whole idea: <b>lookup in O(1)</b> instead of O(n).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>You are checking names off a guest list at a wedding. Unsorted list of 500 names: every guest makes you scan the whole sheet. A hashmap is the same list sorted into boxes by first letter, then some magic that jumps straight to the right box. Guest says a name, you open one box, done.</div>",
    "<p>In DSA the killer move is this: <b>store what you have already seen, so you never look twice.</b> The moment a problem asks \"have I seen this before?\" or \"does the partner of this exist?\", a hashmap turns an O(n^2) double loop into a single O(n) pass.</p>",
    "<p>Cost: you trade memory for speed. The map can hold up to n entries, so space is O(n). Interviews love that trade and accept it almost every time.</p>"
  ],
  triggers: [
    ["\"have I seen this before\" / duplicates", "Hashset"],
    ["find a pair that adds to a target", "Hashmap of seen values"],
    ["count frequency of anything", "Hashmap key -> count"],
    ["group things that are \"the same\" somehow", "Hashmap with a smart key"],
    ["need O(1) lookup inside a loop", "Hashmap, always"]
  ],
  template: {
    title: "Two Sum — the hashing hello world",
    lines: [
      "vector<int> twoSum(vector<int>& nums, int target) {",
      "    unordered_map<int,int> seen;   // value -> index",
      "    for (int i = 0; i < (int)nums.size(); i++) {",
      "        int need = target - nums[i];",
      "        if (seen.count(need))        // partner already seen?",
      "            return { seen[need], i };",
      "        seen[nums[i]] = i;           // remember me for later",
      "    }",
      "    return {};",
      "}"
    ],
    hl: [4, 6],
    notes: [
      "<b>Check first, store after.</b> Store after the check so an element never pairs with itself.",
      "<b>Map stores value -> index</b> because the answer wants indexes. Store whatever the answer needs.",
      "<code>seen.count(need)</code> is O(1). That one line replaces the entire inner loop.",
      "Cast <code>size()</code> to <code>int</code> — it returns unsigned, and unsigned math bites back."
    ]
  },
  mistakes: [
    "<code>seen[need]</code> without <code>.count()</code> first — operator[] creates the key if missing and silently corrupts your map.",
    "Storing before checking, so <code>target = 6, nums = [3]</code> happily returns [0, 0].",
    "Using a map when the array is already sorted — sorted means two pointers, which is O(1) space. Pick the right one."
  ],
  problems: [
    { name: "Contains Duplicate", slug: "contains-duplicate", diff: "easy", why: "30-second hashset warmup. Feel the O(1) lookup." },
    { name: "Valid Anagram", slug: "valid-anagram", diff: "easy", why: "Frequency counting, the most common map use." },
    { name: "Two Sum", slug: "two-sum", diff: "easy", why: "The pattern above. Do it in one pass, no nested loops." },
    { name: "Group Anagrams", slug: "group-anagrams", diff: "med", why: "Teaches you to invent a key: sorted word groups anagrams." },
    { name: "Top K Frequent Elements", slug: "top-k-frequent-elements", diff: "med", why: "Frequency map + bucket trick. Interview staple." },
    { name: "Longest Consecutive Sequence", slug: "longest-consecutive-sequence", diff: "med", why: "Hashset + only start counting at sequence starts. Sneaky O(n)." }
  ]
},

{
  slug: "two-pointers",
  group: "g1",
  title: "Two Pointers",
  hook: "One from each end. Skip half the work.",
  time: "~25 min",
  viz: "twoPointers",
  idea: [
    "<p>Two pointers means two indexes walking through the array, usually one from the left and one from the right, until they meet. Each step throws away one element that cannot possibly be in the answer. That is how O(n^2) becomes O(n).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Buffet with a friend. You start at the salad end, they start at the dessert end, you walk toward each other. Together you taste everything exactly once. Nobody backtracks, nobody tastes twice.</div>",
    "<p>The magic ingredient is <b>sorted order</b>. If the array is sorted and your pair-sum is too small, moving the left pointer right is the <i>only</i> way to make it bigger. Too big? Moving the right pointer left is the only way down. One end is always provably useless, so you throw it away with total confidence.</p>",
    "<p>A cousin pattern: <b>read-write pointers</b>. One pointer reads every element, a second one marks where the next good element goes. That is how you remove duplicates or move zeros in place.</p>"
  ],
  triggers: [
    ["sorted array + find a pair / triplet", "Two pointers from both ends"],
    ["palindrome check or reverse in place", "Both ends, walk in"],
    ["remove / partition in place", "Read-write pointers"],
    ["\"largest area / most water\" style", "Two pointers, move the weak side"],
    ["unsorted array, pair with a sum", "Not this — use hashing instead"]
  ],
  template: {
    title: "Pair sum in a sorted array",
    lines: [
      "int l = 0, r = n - 1;",
      "while (l < r) {",
      "    int sum = a[l] + a[r];",
      "    if (sum == target) return {l, r};",
      "    else if (sum < target) l++;   // too small: only way up",
      "    else r--;                      // too big: only way down",
      "}"
    ],
    hl: [4, 5],
    notes: [
      "<b>l &lt; r, not l &lt;= r</b> — when they meet you are done; equality means pairing an element with itself.",
      "Every move is forced by the sorted order. That is why it is correct, not just fast.",
      "Unsorted input? Either sort first (O(n log n)) or switch to the hashing pattern."
    ]
  },
  mistakes: [
    "Using two pointers on an <b>unsorted</b> array without sorting first — the discard logic stops being provable and the whole thing falls apart.",
    "<code>while (l <= r)</code> and then counting the meeting point as a pair.",
    "In 3Sum, forgetting to skip duplicate values after moving a pointer — that is how you get triple the answer."
  ],
  problems: [
    { name: "Valid Palindrome", slug: "valid-palindrome", diff: "easy", why: "Both ends walking in. Purest form." },
    { name: "Two Sum II (sorted)", slug: "two-sum-ii-input-array-is-sorted", diff: "easy", why: "The exact template above." },
    { name: "Move Zeroes", slug: "move-zeroes", diff: "easy", why: "Read-write pointer cousin, in place." },
    { name: "Container With Most Water", slug: "container-with-most-water", diff: "med", why: "Move the shorter wall — greedy discard logic." },
    { name: "3Sum", slug: "3sum", diff: "med", why: "Fix one number, two-pointer the rest. Interview classic." },
    { name: "Trapping Rain Water", slug: "trapping-rain-water", diff: "hard", why: "Boss fight. Two pointers tracking max walls." }
  ]
},
{
  slug: "sliding-window",
  group: "g1",
  title: "Sliding Window",
  hook: "One pass, never recount what you already know.",
  time: "~25 min",
  viz: "slidingWindow",
  idea: [
    "<p>Any problem about a <b>contiguous</b> chunk — longest substring without repeats, max sum of any k elements, smallest window containing something — is begging for a sliding window. Two pointers form the window's left and right edges, and the window slides forward, growing and shrinking, but never restarting.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>You are on a train counting trees through the window. When a new tree enters on the right, you add one. When one leaves on the left, you subtract one. You never recount all the trees in the window from scratch — you just update what changed. That is the entire trick.</div>",
    "<p>Each element enters the window once and leaves once. So the total work is 2n steps, which is O(n). The naive way — try every start, try every end, recount inside — is O(n^2) or worse, and it recounts the same elements a hundred times.</p>",
    "<p>The window's state lives in a variable (current sum) or a small hashmap (counts of what is inside). Grow right until the window breaks the rule, then shrink left until it is valid again. Record the best valid window along the way.</p>"
  ],
  triggers: [
    ["\"contiguous\" subarray / substring", "Sliding window"],
    ["longest / shortest chunk with a property", "Sliding window"],
    ["max sum of exactly k elements", "Fixed-size window"],
    ["\"without repeating\" characters", "Window + last-seen map"],
    ["subarray of any length anywhere", "Not a window — think prefix sum or Kadane"]
  ],
  template: {
    title: "Longest substring without repeating characters",
    lines: [
      "unordered_map<char,int> last;   // char -> last index seen",
      "int l = 0, best = 0;",
      "for (int r = 0; r < (int)s.size(); r++) {",
      "    if (last.count(s[r]) && last[s[r]] >= l)",
      "        l = last[s[r]] + 1;      // shrink past the repeat",
      "    last[s[r]] = r;",
      "    best = max(best, r - l + 1);",
      "}",
      "return best;"
    ],
    hl: [4, 6],
    notes: [
      "<b>Right pointer owns the loop</b>, left pointer only ever moves forward. Neither restarts: O(n).",
      "The map stores where each char was <b>last seen</b>, so a repeat tells you exactly where the new left edge must go.",
      "Fixed-size window is even simpler: add the new element, subtract the one that fell off."
    ]
  },
  mistakes: [
    "Shrinking with a <code>while</code> that can move left backwards — left must be monotonic. Use <code>l = max(l, ...)</code> style updates.",
    "Updating the answer only when the window is invalid. Record the best when the window is <b>valid</b>.",
    "Recomputing the window contents from scratch each step — that silently turns it back into O(n^2)."
  ],
  problems: [
    { name: "Best Time to Buy and Sell Stock", slug: "best-time-to-buy-and-sell-stock", diff: "easy", why: "A window of one decision: track the min so far." },
    { name: "Longest Substring Without Repeating", slug: "longest-substring-without-repeating-characters", diff: "med", why: "The template above, word for word." },
    { name: "Longest Repeating Character Replacement", slug: "longest-repeating-character-replacement", diff: "med", why: "Window valid if replacements fit in k." },
    { name: "Permutation in String", slug: "permutation-in-string", diff: "med", why: "Fixed window + frequency counts." },
    { name: "Minimum Window Substring", slug: "minimum-window-substring", diff: "hard", why: "Grow to cover, shrink to minimize. The final boss of windows." }
  ]
},

{
  slug: "prefix-sum",
  group: "g1",
  title: "Prefix Sum",
  hook: "Answer any range question in O(1), forever.",
  time: "~20 min",
  viz: "prefixSum",
  idea: [
    "<p>A prefix sum is a running total. <code>pre[i]</code> = sum of everything up to index i. Once you have it, the sum of any range [l..r] is just <code>pre[r] - pre[l-1]</code> — one subtraction, no loop.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A odometer in a car. It only shows total distance since day one. How far did you drive on Tuesday? Read the odometer Tuesday night, subtract Monday night's reading. Two reads, one subtraction — you never retrace the route.</div>",
    "<p>The interview upgrade pairs prefix sums with a hashmap: <b>\"subarrays that sum to k\"</b>. If the running sum is now S and you have seen S - k before, then everything between that old point and now sums to exactly k. The map remembers every running sum you have seen, so each check is O(1).</p>",
    "<p>Whenever you hear \"count subarrays with sum X\" or answer many range-sum questions, prefix sum is the tool. It converts \"add up this range\" from O(n) per question to O(1).</p>"
  ],
  triggers: [
    ["many range-sum queries on a fixed array", "Prefix sum array"],
    ["count subarrays summing to k", "Prefix sum + hashmap"],
    ["subarray sums with mod / divisible", "Prefix sum of remainders"],
    ["product of array except self", "Prefix products from both sides"],
    ["positive numbers only, sum exactly k", "Sliding window works too — shorter code"]
  ],
  template: {
    title: "Subarray Sum Equals K",
    lines: [
      "unordered_map<int,int> seen;",
      "seen[0] = 1;                    // empty prefix counts once",
      "int sum = 0, ans = 0;",
      "for (int x : nums) {",
      "    sum += x;                   // running total",
      "    ans += seen[sum - k];       // an old sum k less => a match",
      "    seen[sum]++;",
      "}",
      "return ans;"
    ],
    hl: [1, 5],
    notes: [
      "<b>seen[0] = 1 before the loop</b> — the most-forgotten line in DSA. Without it, subarrays starting at index 0 never count.",
      "Check first, then record — same discipline as Two Sum.",
      "Negatives are fine here. That is exactly when sliding window fails and this wins."
    ]
  },
  mistakes: [
    "Forgetting <code>seen[0] = 1</code>. Write it before you write the loop, every time.",
    "Off-by-one on <code>pre[r] - pre[l-1]</code> — index 0 has no l-1, so prefix arrays are often built 1-indexed: <code>pre[0] = 0</code>.",
    "Using sliding window when negatives exist — a window cannot shrink safely when numbers can go down."
  ],
  problems: [
    { name: "Range Sum Query - Immutable", slug: "range-sum-query-immutable", diff: "easy", why: "Build pre[] once, answer in O(1). The raw idea." },
    { name: "Subarray Sum Equals K", slug: "subarray-sum-equals-k", diff: "med", why: "The template. Asked constantly." },
    { name: "Contiguous Array", slug: "contiguous-array", diff: "med", why: "Turn 0 into -1, then it is sum-equals-zero." },
    { name: "Product of Array Except Self", slug: "product-of-array-except-self", diff: "med", why: "Prefix products from both directions, no division." },
    { name: "Subarray Sums Divisible by K", slug: "subarray-sums-divisible-by-k", diff: "med", why: "Same map trick on remainders." }
  ]
},
{
  slug: "binary-search",
  group: "g2",
  title: "Binary Search",
  hook: "Halve the world until the answer has nowhere to hide.",
  time: "~30 min",
  viz: "binarySearch",
  idea: [
    "<p>Sorted data means you never scan. Look at the middle: if it is too small, everything left of it is dead; too big, everything right is dead. One comparison deletes half the array. n becomes n/2, then n/4, then n/8 — a million elements need about 20 looks. That is O(log n).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Dictionary. You want \"mango\". You open the book roughly in the middle, land on \"guitar\" — m comes after g, so the entire first half of the book is dead to you. You never flip page by page. You did binary search at age eight.</div>",
    "<p>The grown-up version interviews actually ask: <b>binary search on the answer</b>. When the answer is a number and you can write a <code>check(x)</code> that says \"is x good enough?\" — and good-enough is monotone (once true, always true) — binary search the answer space itself. Koko eating bananas, ship packages in D days, minimum speed to arrive on time: all the same skeleton.</p>",
    "<p>Rotated sorted array is the other classic. One half is always properly sorted; check which half contains the target and kill the other.</p>"
  ],
  triggers: [
    ["sorted array, find a value / position", "Binary search"],
    ["first / last occurrence, lower bound", "Binary search with a bias"],
    ["sorted but rotated", "One sorted half — find it, kill the other"],
    ["\"minimum X so that...\" with a checkable condition", "Binary search on answer"],
    ["O(log n) mentioned anywhere", "It is binary search. It is always binary search"]
  ],
  template: {
    title: "The skeleton — memorize this exact shape",
    lines: [
      "int lo = 0, hi = n - 1;",
      "while (lo <= hi) {",
      "    int mid = lo + (hi - lo) / 2;   // overflow-safe",
      "    if (a[mid] == target) return mid;",
      "    else if (a[mid] < target) lo = mid + 1;",
      "    else hi = mid - 1;",
      "}",
      "return -1;   // or lo, for insert position"
    ],
    hl: [2, 4, 5],
    notes: [
      "<b>mid = lo + (hi - lo) / 2</b>, never <code>(lo + hi) / 2</code> — two big ints overflow and you fail on huge inputs.",
      "This shape (lo &lt;= hi, mid+1 / mid-1) terminates for every input. Other shapes need proof.",
      "Binary search on answer: same skeleton, but <code>a[mid] &lt; target</code> becomes <code>check(mid)</code>."
    ]
  },
  mistakes: [
    "<code>lo = mid</code> or <code>hi = mid</code> in the wrong variant — the classic infinite loop. Trace a 2-element array before submitting.",
    "<code>(lo + hi) / 2</code> overflowing. One character fix, interviewers watch for it.",
    "Binary searching an unsorted array because the constraints looked small. Sorted or monotone is the entry ticket."
  ],
  problems: [
    { name: "Binary Search", slug: "binary-search", diff: "easy", why: "The skeleton, no tricks." },
    { name: "Search Insert Position", slug: "search-insert-position", diff: "easy", why: "Return lo instead of -1. Teaches what lo means." },
    { name: "Find Minimum in Rotated Sorted Array", slug: "find-minimum-in-rotated-sorted-array", diff: "med", why: "Which half is sorted? The rotation tells you." },
    { name: "Search in Rotated Sorted Array", slug: "search-in-rotated-sorted-array", diff: "med", why: "The rotated boss. Same idea, one more check." },
    { name: "Koko Eating Bananas", slug: "koko-eating-bananas", diff: "med", why: "Binary search on the answer. Spot the monotone check." },
    { name: "Median of Two Sorted Arrays", slug: "median-of-two-sorted-arrays", diff: "hard", why: "Binary search on partitions. Stretch goal." }
  ]
},

{
  slug: "linked-list",
  group: "g2",
  title: "Linked List",
  hook: "Three pointers and zero fear.",
  time: "~30 min",
  viz: "reverseList",
  idea: [
    "<p>A linked list is a chain of nodes; each node holds a value and a pointer to the next. No indexes, no random access — you can only walk. Every linked list question is one of three moves: <b>reverse pointers</b>, <b>two pointers at different speeds</b>, or <b>merge/split chains</b>.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A treasure hunt. Each clue tells you where the next clue is. You cannot jump to clue 10 — you must follow the chain. To reverse the hunt, you flip each clue to point back at where you came from, one clue at a time.</div>",
    "<p><b>Reversal</b> is the hello world: keep three pointers — <code>prev</code>, <code>curr</code>, <code>next</code>. Save next, flip curr to prev, advance everyone. Five lines, and it shows up inside harder problems constantly.</p>",
    "<p><b>Fast and slow</b> is the other star. Slow moves one step, fast moves two. If there is a cycle, fast eventually laps slow — they meet. No cycle, fast falls off the end. Middle of the list? When fast hits the end, slow is exactly in the middle. One pass, no counting.</p>"
  ],
  triggers: [
    ["reverse the list (or a sublist)", "prev / curr / next"],
    ["cycle? where does it start?", "Fast & slow pointers"],
    ["middle / nth from end", "Fast & slow with a head start"],
    ["merge two sorted lists", "Dummy head + tail pointer"],
    ["reorder / split / rotate", "Find middle, cut, rewire"]
  ],
  template: {
    title: "Reverse a linked list",
    lines: [
      "ListNode* prev = nullptr;",
      "ListNode* curr = head;",
      "while (curr) {",
      "    ListNode* next = curr->next;   // save before you break",
      "    curr->next = prev;             // the flip",
      "    prev = curr;",
      "    curr = next;",
      "}",
      "return prev;   // old tail is the new head"
    ],
    hl: [3, 4, 8],
    notes: [
      "<b>Save next before the flip.</b> The moment you change curr-&gt;next, the rest of the list is unreachable unless you saved it.",
      "Return <code>prev</code>, not <code>curr</code> — curr ends as nullptr.",
      "Draw three boxes and arrows on paper once. From then on your hand writes it alone."
    ]
  },
  mistakes: [
    "Losing the rest of the list: writing <code>curr->next = prev</code> before saving <code>curr->next</code>.",
    "Null checks. <code>fast->next->next</code> crashes when <code>fast->next</code> is null — guard with <code>fast && fast->next</code>.",
    "Forgetting the dummy head on merge problems, then writing special-case code for the first node."
  ],
  problems: [
    { name: "Reverse Linked List", slug: "reverse-linked-list", diff: "easy", why: "The template. Do it until it is muscle memory." },
    { name: "Middle of the Linked List", slug: "middle-of-the-linked-list", diff: "easy", why: "Fast & slow, first taste." },
    { name: "Linked List Cycle", slug: "linked-list-cycle", diff: "easy", why: "The lap logic. One line of insight." },
    { name: "Merge Two Sorted Lists", slug: "merge-two-sorted-lists", diff: "easy", why: "Dummy head technique you will reuse forever." },
    { name: "Remove Nth Node From End", slug: "remove-nth-node-from-end-of-list", diff: "med", why: "Fast gets an n-step head start." },
    { name: "Reorder List", slug: "reorder-list", diff: "med", why: "Middle + reverse + merge. Everything combined." }
  ]
},
{
  slug: "monotonic-stack",
  group: "g2",
  title: "Monotonic Stack",
  hook: "A stack that stays sorted answers \"next greater\" for everyone at once.",
  time: "~25 min",
  viz: "dailyTemp",
  idea: [
    "<p>\"Next greater element\", \"next warmer day\", \"largest rectangle\" — all one pattern. Walk through the array keeping a stack of elements still <b>waiting</b> for their answer. The stack stays in decreasing order, so when a bigger element arrives, it is the answer for everyone it knocks off the stack.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A queue of people waiting to see someone taller than them. They stand in height order, shortest hopes at the back. A tall person walks in — everyone at the back who is shorter finally sees their answer, shouts thanks, and leaves. The tall person joins the queue. Everyone gets answered exactly once.</div>",
    "<p>Because each element enters the stack once and leaves once, the whole thing is O(n) — even though there is a <code>while</code> inside a <code>for</code>. That inner while does not multiply the work; it just collects debts the stack owes.</p>",
    "<p>Store <b>indexes</b> on the stack, not values — the answer usually wants a distance (\"how many days until warmer\"), and indexes give you both the value and the distance.</p>"
  ],
  triggers: [
    ["next greater / next smaller element", "Monotonic stack"],
    ["days until warmer / higher", "Monotonic stack of indexes"],
    ["largest rectangle / trapping water", "Monotonic stack"],
    ["stock span, previous smaller", "Same stack, other direction"],
    ["string parsing with brackets", "Plain stack, not monotonic"]
  ],
  template: {
    title: "Daily Temperatures",
    lines: [
      "vector<int> ans(n, 0);",
      "stack<int> st;                  // indexes, temps decreasing",
      "for (int i = 0; i < n; i++) {",
      "    while (!st.empty() && t[i] > t[st.top()]) {",
      "        int j = st.top(); st.pop();",
      "        ans[j] = i - j;         // warmer day found",
      "    }",
      "    st.push(i);",
      "}",
      "return ans;"
    ],
    hl: [3, 5],
    notes: [
      "<b>The stack holds indexes</b>, and the temperatures at those indexes are decreasing. New warmer day pops everything colder.",
      "Anyone left on the stack at the end never gets a warmer day — answer 0, already the default.",
      "Amortized O(n): every index is pushed once and popped at most once. The while is not a nested loop in disguise."
    ]
  },
  mistakes: [
    "Pushing values instead of indexes, then having no way to compute distances.",
    "Fearing the <code>while</code> inside <code>for</code> and reaching for O(n^2) instead — learn the amortized argument once.",
    "Wrong comparison direction: decreasing stack answers \"next greater\"; increasing stack answers \"next smaller\". Flip it, fail it."
  ],
  problems: [
    { name: "Valid Parentheses", slug: "valid-parentheses", diff: "easy", why: "Plain stack warmup. Match what you open." },
    { name: "Next Greater Element I", slug: "next-greater-element-i", diff: "easy", why: "The pattern with training wheels." },
    { name: "Min Stack", slug: "min-stack", diff: "med", why: "A second stack tracking minimums. Design classic." },
    { name: "Daily Temperatures", slug: "daily-temperatures", diff: "med", why: "The template above." },
    { name: "Car Fleet", slug: "car-fleet", diff: "med", why: "Sort + stack logic in disguise." },
    { name: "Largest Rectangle in Histogram", slug: "largest-rectangle-in-histogram", diff: "hard", why: "The famous one. Pop = the popped bar's best rectangle." }
  ]
},

{
  slug: "intervals",
  group: "g2",
  title: "Intervals",
  hook: "Sort by start time and the chaos becomes a line.",
  time: "~20 min",
  viz: "intervals",
  idea: [
    "<p>Intervals are just ranges on a number line: meetings, bookings, coverage. Unsorted, they are spaghetti. <b>Sorted by start time</b>, they become a left-to-right story you read once: each new interval either overlaps the one you are building (merge them) or starts after it (close it out).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Merging overlapping calendar meetings. Put all meetings in start-time order, then sweep through your day: if the next meeting starts before the current one ends, they are really one long meeting. Otherwise the gap is real and you move on.</div>",
    "<p>That single sweep solves merge intervals, insert interval, and counting overlaps. The only real decisions are the sort key (start, almost always) and the merge rule (new end = max of the two ends).</p>"
  ],
  triggers: [
    ["overlapping ranges / merge meetings", "Sort by start, sweep"],
    ["insert a new interval", "Sweep: before, overlap-merge, after"],
    ["minimum removals to kill overlaps", "Greedy: keep earliest end"],
    ["count rooms / resources needed", "Sort starts and ends separately"],
    ["ranges with no order given", "Sorting IS the pattern"]
  ],
  template: {
    title: "Merge Intervals",
    lines: [
      "sort(v.begin(), v.end());        // by start time",
      "vector<vector<int>> out;",
      "for (auto& iv : v) {",
      "    if (out.empty() || iv[0] > out.back()[1])",
      "        out.push_back(iv);       // a real gap",
      "    else",
      "        out.back()[1] = max(out.back()[1], iv[1]); // extend",
      "}",
      "return out;"
    ],
    hl: [3, 6],
    notes: [
      "<b>Sort first.</b> The entire pattern is one sort plus one linear pass.",
      "Overlap test: <code>iv[0] &lt;= out.back()[1]</code> — next start within the current end.",
      "Merged end is the <b>max</b> of the two ends, never just the new end — a short interval can sit inside a long one."
    ]
  },
  mistakes: [
    "Extending with <code>out.back()[1] = iv[1]</code> instead of the max. [1,10] meets [2,3] and shrinks — wrong.",
    "Touching walls: does [1,2] overlap [2,3]? Read the problem — usually yes (&lt;=).",
    "Solving without sorting because the sample input happened to be sorted."
  ],
  problems: [
    { name: "Meeting Rooms", slug: "meeting-rooms", diff: "easy", why: "Can you attend all? Sort and look for one overlap." },
    { name: "Merge Intervals", slug: "merge-intervals", diff: "med", why: "The template. The sweep in its purest form." },
    { name: "Insert Interval", slug: "insert-interval", diff: "med", why: "Three zones: before, merge, after." },
    { name: "Non-overlapping Intervals", slug: "non-overlapping-intervals", diff: "med", why: "Greedy twist: always keep the one that ends first." },
    { name: "Interval List Intersections", slug: "interval-list-intersections", diff: "med", why: "Two sorted lists, two pointers." }
  ]
},
{
  slug: "trees",
  group: "g3",
  title: "Trees: BFS & DFS",
  hook: "Every tree problem is recursion with a return value.",
  time: "~35 min",
  viz: "levelOrder",
  idea: [
    "<p>A tree is a linked list that got ambitious: each node points at children instead of one next. Two ways to walk it. <b>DFS</b> dives to the bottom first (recursion). <b>BFS</b> goes level by level (a queue).</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>DFS is reading a thread with all its replies: you open a comment, then its replies, then their replies, all the way down, before the next top-level comment. BFS is reading only the top-level comments first, then all first replies, then all second replies. Same comments, different order.</div>",
    "<p>The DFS secret: <b>every recursive tree function answers one small question for its node</b>. Depth? 1 + max of children. Balanced? children balanced and heights close. Diameter? longest path through me is left depth + right depth. You never think about the whole tree — you trust the recursion and handle one node.</p>",
    "<p>BFS runs on a queue: push the root, then loop — pop a node, take its value, push its children. Track the queue size at each level to know where levels end. Level order, zigzag, right-side view, shortest depth: all this one loop.</p>",
    "<p>BST bonus: inorder traversal of a BST yields sorted values. \"Kth smallest\", \"is it valid\", \"LCA\" all lean on that ordering.</p>"
  ],
  triggers: [
    ["depth / height / diameter / balanced", "DFS returning numbers"],
    ["level by level / zigzag / side view", "BFS with a queue"],
    ["path sums, root-to-leaf paths", "DFS carrying state down"],
    ["BST + kth / validate / range", "Inorder = sorted order"],
    ["shortest path in a tree", "BFS — nearest level wins"]
  ],
  template: {
    title: "Level order traversal (BFS)",
    lines: [
      "queue<TreeNode*> q; q.push(root);",
      "while (!q.empty()) {",
      "    int sz = q.size();           // this level's width",
      "    for (int i = 0; i < sz; i++) {",
      "        auto* node = q.front(); q.pop();",
      "        /* use node->val */",
      "        if (node->left)  q.push(node->left);",
      "        if (node->right) q.push(node->right);",
      "    }",
      "}"
    ],
    hl: [2, 3],
    notes: [
      "<b>Snapshot q.size() before the inner loop</b> — children pushed during the level must wait for the next one.",
      "DFS version of any problem: handle null, recurse children, combine. Three sentences of thought.",
      "Ask \"what does my function return for one node?\" — that question dissolves tree problems."
    ]
  },
  mistakes: [
    "No null check at the top of recursion. Segfault on the empty tree, which judges always test.",
    "Using BFS queue logic but pushing children <i>before</i> reading <code>sz = q.size()</code> — levels blur together.",
    "Recomputing depth at every node (O(n^2)) when one DFS can return height and answer together."
  ],
  problems: [
    { name: "Invert Binary Tree", slug: "invert-binary-tree", diff: "easy", why: "The meme. Swap children, recurse. Feel the trust." },
    { name: "Maximum Depth of Binary Tree", slug: "maximum-depth-of-binary-tree", diff: "easy", why: "1 + max of children. The return-value mindset." },
    { name: "Same Tree", slug: "same-tree", diff: "easy", why: "Two pointers walking two trees at once." },
    { name: "Binary Tree Level Order", slug: "binary-tree-level-order-traversal", diff: "med", why: "The BFS template above." },
    { name: "Validate BST", slug: "validate-binary-search-tree", diff: "med", why: "Carry the allowed range down, not just parent value." },
    { name: "Kth Smallest in a BST", slug: "kth-smallest-element-in-a-bst", diff: "med", why: "Inorder = sorted. Count while you walk." },
    { name: "Diameter of Binary Tree", slug: "diameter-of-binary-tree", diff: "easy", why: "Depth function with a global best. Sneaky-good." }
  ]
},

{
  slug: "heaps",
  group: "g3",
  title: "Heaps & Top K",
  hook: "A self-sorting pile that only keeps what matters.",
  time: "~25 min",
  viz: "heap",
  idea: [
    "<p>A heap is a binary tree stored flat in an array, with one rule: every parent beats its children. Min-heap: parent is smaller — so the smallest element is always on top, in O(1). Push and pop stay O(log n) because the fix only travels one root-to-leaf path.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A tournament bracket where the best player is always at the top. When the champion leaves, the best of the runners-up bubbles up to replace them. You never re-run the whole tournament — just the path to the top.</div>",
    "<p>The interview move is <b>Top K</b>. Want the K largest of a stream? Keep a <b>min-heap of size K</b>. It holds the current K largest, and its top is the weakest of them — the Kth largest. Anything smaller than the top gets bounced instantly. Counterintuitive until it clicks: K largest, min-heap. K smallest, max-heap.</p>",
    "<p>In C++: <code>priority_queue&lt;int&gt;</code> is a max-heap. <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code> is the min-heap. Ugly spelling, learn it once.</p>"
  ],
  triggers: [
    ["Kth largest / top K / K closest", "Heap of size K"],
    ["median or anything from a stream", "Two heaps, halves balanced"],
    ["repeatedly grab the min / max", "Heap — that is its whole job"],
    ["merge K sorted lists", "Heap of current heads"],
    ["sort the whole thing first", "Only if K is near n — else heap wins"]
  ],
  template: {
    title: "Kth largest — min-heap of size K",
    lines: [
      "priority_queue<int, vector<int>, greater<int>> pq;",
      "for (int x : nums) {",
      "    pq.push(x);",
      "    if ((int)pq.size() > k) pq.pop();  // weakest leaves",
      "}",
      "return pq.top();   // smallest of the K largest = Kth"
    ],
    hl: [3, 5],
    notes: [
      "<b>K largest = min-heap of size K.</b> Say it backwards once and it sticks: the heap keeps the elite, top is the weakest elite.",
      "Each push/pop is O(log k), total O(n log k). Sorting everything is O(n log n). With k small, this flies.",
      "greater&lt;int&gt; flips it to min-heap. Default is max-heap. Mix them up and every answer is inverted."
    ]
  },
  mistakes: [
    "Min vs max mix-up: K largest wants the min-heap. If your answers are exactly wrong-end, this is why.",
    "Forgetting the size check inside the loop — the heap grows to n and you lose the whole point.",
    "Reaching for <code>sort()</code> on a stream. Streams have no end to sort; heaps eat streams alive."
  ],
  problems: [
    { name: "Kth Largest in a Stream", slug: "kth-largest-element-in-a-stream", diff: "easy", why: "The size-K heap as a living object." },
    { name: "Last Stone Weight", slug: "last-stone-weight", diff: "easy", why: "Max-heap, smash, repeat. Pure heap feel." },
    { name: "K Closest Points to Origin", slug: "k-closest-points-to-origin", diff: "med", why: "Heap of pairs, distance as key." },
    { name: "Kth Largest Element", slug: "kth-largest-element-in-an-array", diff: "med", why: "The template. Then learn quickselect later." },
    { name: "Task Scheduler", slug: "task-scheduler", diff: "med", why: "Greedy + heap. The cooldown puzzle." },
    { name: "Find Median from Data Stream", slug: "find-median-from-data-stream", diff: "hard", why: "Two heaps leaning on each other. Beautiful." }
  ]
},
{
  slug: "backtracking",
  group: "g3",
  title: "Backtracking",
  hook: "Try it, un-try it, try the next. Politely brute force.",
  time: "~30 min",
  viz: "subsets",
  idea: [
    "<p>Backtracking builds answers one choice at a time, and when a choice leads nowhere, it <b>undoes</b> it and tries the next. It is brute force with manners: it explores a decision tree and walks back up instead of starting over.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>A maze with chalk. You mark your path as you walk. Dead end? Walk back to the last junction, rub out the marks from there, try the other corridor. The chalk is your state: add a mark going down, erase it coming back.</div>",
    "<p>Every backtracking solution has the same skeleton: <b>choose</b> (add to path), <b>explore</b> (recurse), <b>un-choose</b> (remove from path). The un-choose line is the soul of it — forget it and every path bleeds into the next.</p>",
    "<p>Subsets: for each element, two choices — take it or skip it. That is a binary tree of depth n, 2^n leaves, 2^n subsets. Permutations: at each position, choose any unused element. Combination sum: choose a coin, stay on the same coin if it still fits. Same skeleton, different choice lists.</p>"
  ],
  triggers: [
    ["all subsets / all combinations", "Take-or-skip decision tree"],
    ["all permutations / arrangements", "Choose any unused, mark used"],
    ["constraint satisfaction (sudoku, queens)", "Choose, check, recurse, undo"],
    ["path exists in a grid with rules", "DFS + undo the visited mark"],
    ["find ONE valid answer fast", "Backtracking, return true early"]
  ],
  template: {
    title: "Subsets — the mother of all backtracking",
    lines: [
      "void bt(int i, vector<int>& nums,",
      "        vector<int>& path, vector<vector<int>>& out) {",
      "    if (i == (int)nums.size()) { out.push_back(path); return; }",
      "    path.push_back(nums[i]);       // take it",
      "    bt(i + 1, nums, path, out);",
      "    path.pop_back();               // un-take it",
      "    bt(i + 1, nums, path, out);    // skip it",
      "}"
    ],
    hl: [3, 5],
    notes: [
      "<b>push, recurse, pop.</b> The pop is not optional — it restores the world for the next branch.",
      "The leaf at i == n is one complete set of choices. Every leaf is one subset: 2^n of them.",
      "Pruning (returning early on impossible branches) turns exponential into survivable."
    ]
  },
  mistakes: [
    "Missing <code>pop_back()</code> — the single most common backtracking bug. Path leaks into sibling branches.",
    "Copying the path at every node instead of pushing at leaves only, and wondering why memory exploded.",
    "Mutating a shared <code>used[]</code> and not resetting it after the recursive call. Un-choose means un-mark too."
  ],
  problems: [
    { name: "Subsets", slug: "subsets", diff: "med", why: "The template. Two choices per element." },
    { name: "Permutations", slug: "permutations", diff: "med", why: "Any unused element at each slot." },
    { name: "Combination Sum", slug: "combination-sum", diff: "med", why: "Reuse allowed: recurse on the same index." },
    { name: "Letter Combinations of a Phone Number", slug: "letter-combinations-of-a-phone-number", diff: "med", why: "One choice list per digit." },
    { name: "Word Search", slug: "word-search", diff: "med", why: "Grid DFS with the chalk-mark undo." },
    { name: "N-Queens", slug: "n-queens", diff: "hard", why: "Constraint checking per branch. The coronation." }
  ]
},

{
  slug: "graphs",
  group: "g4",
  title: "Graphs: BFS & DFS",
  hook: "A grid is a graph. A friendship is a graph. Everything is a graph.",
  time: "~35 min",
  viz: "islands",
  idea: [
    "<p>A graph is nodes plus connections — no structure, no rules. That freedom scares people, but 90% of interview graphs are one of two shapes: a <b>grid</b> (cells are nodes, neighbors are edges) or an <b>adjacency list</b> you build once. And the algorithms are just BFS and DFS with a visited set.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Flood fill in MS Paint. Click a white pixel and the paint spreads to every connected white pixel, never crossing a colored border. That click is a DFS/BFS. \"Number of islands\" is just clicking every unpainted land cell and counting your clicks.</div>",
    "<p><b>DFS</b> (recursion) is perfect for \"explore everything connected to this\": islands, flood fill, clone a graph. <b>BFS</b> (queue, level by level) is for \"nearest / shortest in an unweighted graph\": rotting oranges, word ladder, shortest exit.</p>",
    "<p>The visited set is not optional decoration. Without it you revisit the same node forever and the program never ends. Mark visited <b>when you push</b>, not when you pop — marking on pop lets duplicates flood the queue.</p>",
    "<p>Dependencies (course schedule, build order) are a different flavor: detect a cycle, or produce a valid order — topological sort. One idea: repeatedly take nodes whose dependencies are all done.</p>"
  ],
  triggers: [
    ["grid + connected regions / islands", "DFS flood fill per unvisited cell"],
    ["shortest path, unweighted / fewest steps", "BFS, levels = distance"],
    ["spreading process (rot, infection, fire)", "Multi-source BFS"],
    ["dependencies / course order", "Topological sort"],
    ["weighted shortest path", "Dijkstra — BFS with a priority queue"]
  ],
  template: {
    title: "Number of Islands — flood fill",
    lines: [
      "void dfs(vector<vector<char>>& g, int r, int c) {",
      "    if (r<0 || c<0 || r>=g.size() || c>=g[0].size()",
      "        || g[r][c] != '1') return;   // off map or water",
      "    g[r][c] = '0';                   // sink it = visited",
      "    dfs(g, r+1, c); dfs(g, r-1, c);",
      "    dfs(g, r, c+1); dfs(g, r, c-1);",
      "}",
      "// main: for every '1' cell, count++ and dfs(g,r,c)"
    ],
    hl: [3, 4],
    notes: [
      "<b>Sinking visited land to water</b> is the visited set, free of extra memory. If the grid must be preserved, use a visited set instead.",
      "Every dfs call paints exactly one island, so counting calls counts islands.",
      "BFS version: same idea, queue of cells, mark when pushing."
    ]
  },
  mistakes: [
    "Marking visited on pop, not push — the queue fills with duplicates and dies on big grids.",
    "Bounds-checking after reading <code>g[r][c]</code>. Check bounds first, always.",
    "Forgetting diagonals question: 4 directions or 8? Read the problem; default is 4."
  ],
  problems: [
    { name: "Flood Fill", slug: "flood-fill", diff: "easy", why: "The paint bucket. The gentlest graph problem alive." },
    { name: "Number of Islands", slug: "number-of-islands", diff: "med", why: "The template. Count your clicks." },
    { name: "Max Area of Island", slug: "max-area-of-island", diff: "med", why: "Same flood, return a size." },
    { name: "Rotting Oranges", slug: "rotting-oranges", diff: "med", why: "Multi-source BFS, levels are minutes." },
    { name: "Pacific Atlantic Water Flow", slug: "pacific-atlantic-water-flow", diff: "med", why: "Flood backwards from the oceans. Genius flip." },
    { name: "Course Schedule", slug: "course-schedule", diff: "med", why: "Can you graduate = is there no cycle." },
    { name: "Word Ladder", slug: "word-ladder", diff: "hard", why: "Words are nodes, one-letter edits are edges. BFS." }
  ]
},
{
  slug: "dp",
  group: "g4",
  title: "Dynamic Programming",
  hook: "Never solve the same subproblem twice.",
  time: "~40 min",
  viz: "coinChange",
  idea: [
    "<p>DP is recursion with a memory. When a problem asks for the best or the count, and solving it means solving smaller versions of the same problem, a table can remember every answer so each is computed once. That is the entire idea — the fear around it is marketing.</p>",
    "<div class='analogy'><span class='a-label'>Picture this</span>Climbing stairs 1 or 2 steps at a time. Ways to reach step 5 = ways to reach step 4 (then one step) + ways to reach step 3 (then two steps). If you remember answers to 3 and 4 when you need them, step 5 is one addition. If you do not, you recompute step 3 a dozen times like a goldfish.</div>",
    "<p>Every DP answer is built the same way: <b>1)</b> define what dp[i] means in plain words, <b>2)</b> write how dp[i] is built from earlier entries, <b>3)</b> fill the table from the smallest case up. Step 1 is the whole battle; steps 2 and 3 are typing.</p>",
    "<p>Coin change is the perfect first: dp[a] = fewest coins to make amount a. For each amount, try every coin: dp[a] = min(dp[a], dp[a - coin] + 1). A small table, filled left to right, and the answer is dp[target].</p>",
    "<p>Space hack you will use forever: when dp[i] only needs the previous one or two entries, drop the array and keep two variables. O(n) space becomes O(1) — free points in interviews.</p>"
  ],
  triggers: [
    ["count ways / number of paths", "DP: dp = sum of ways to get here"],
    ["min / max cost to reach", "DP: dp = best of (subproblem + this step)"],
    ["\"can you achieve\" yes/no", "DP: dp = reachable booleans"],
    ["same subproblems solved over and over", "Memoize the recursion"],
    ["each state only needs last few states", "Two variables, O(1) space"]
  ],
  template: {
    title: "Coin Change — fewest coins",
    lines: [
      "vector<int> dp(amount + 1, INT_MAX);",
      "dp[0] = 0;                       // zero coins for zero",
      "for (int a = 1; a <= amount; a++)",
      "    for (int c : coins)",
      "        if (c <= a && dp[a - c] != INT_MAX)",
      "            dp[a] = min(dp[a], dp[a - c] + 1);",
      "return dp[amount] == INT_MAX ? -1 : dp[amount];"
    ],
    hl: [1, 5],
    notes: [
      "<b>dp[a] means, in words:</b> fewest coins to make exactly a. If you cannot say the sentence, you cannot write the loop.",
      "INT_MAX means impossible — guard it or +1 overflows.",
      "Order: amounts outer, coins inner, counts min-coins. Coins outer counts combinations. Same letters, different problem."
    ]
  },
  mistakes: [
    "Writing the loop before defining dp[i] in a sentence. Vague definition, wrong answer, every time.",
    "Forgetting the impossible case — unreachable states must stay marked, and the final answer must check for them.",
    "Jumping to 2D DP because the problem feels hard. Most 1D problems (rob, climb, coin) need one array and honesty."
  ],
  problems: [
    { name: "Climbing Stairs", slug: "climbing-stairs", diff: "easy", why: "Fibonacci in a trench coat. The dp handshake." },
    { name: "House Robber", slug: "house-robber", diff: "med", why: "Rob or skip: max(dp[i-1], dp[i-2] + houses[i])." },
    { name: "Coin Change", slug: "coin-change", diff: "med", why: "The template above." },
    { name: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", diff: "med", why: "dp[i] = best sequence ending at i." },
    { name: "Decode Ways", slug: "decode-ways", diff: "med", why: "Stairs with string rules and zero traps." },
    { name: "Unique Paths", slug: "unique-paths", diff: "med", why: "Grid DP: from top + from left." },
    { name: "Longest Common Subsequence", slug: "longest-common-subsequence", diff: "med", why: "The 2D gatekeeper. Earn it after the 1D set." }
  ]
}

];
