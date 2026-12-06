// sorted. — NeetCode 150 coverage: fills each topic's set to full NC150 coverage.
// Loaded after all other data files; appends problems into existing topics by slug.

__ncAdd("hashing", [
  { name: "Valid Sudoku", slug: "valid-sudoku", diff: "med", why: "Hashset per row, col and box. The box index trick is the lesson." },
  { name: "Encode and Decode Strings", slug: "encode-and-decode-strings", diff: "med", why: "Length-prefix encoding. Design round, say the delimiter trap out loud." },
  { name: "Detect Squares", slug: "detect-squares", diff: "med", why: "Count points, query the fourth corner. Hashmap of counts." },
]);
__ncAdd("two-pointers", [
  { name: "Find the Duplicate Number", slug: "find-the-duplicate-number", diff: "med", why: "Floyd's cycle detection on the array as a linked list. Beautiful." },
]);
__ncAdd("sliding-window", [
  { name: "Sliding Window Maximum", slug: "sliding-window-maximum", diff: "hard", why: "Monotonic deque. The window problem that graduates you." },
]);
__ncAdd("linked-list", [
  { name: "Add Two Numbers", slug: "add-two-numbers", diff: "med", why: "Digit-by-digit with a carry. Dummy head earns its keep." },
  { name: "Copy List with Random Pointer", slug: "copy-list-with-random-pointer", diff: "med", why: "Interleave copies, split apart. The no-hashmap trick." },
  { name: "Reverse Nodes in k-Group", slug: "reverse-nodes-in-k-group", diff: "hard", why: "Reversal as a subroutine. The hardest pointer workout here." },
  { name: "LRU Cache", slug: "lru-cache", diff: "med", why: "Hashmap + doubly linked list. The design classic." },
]);
__ncAdd("trees", [
  { name: "Balanced Binary Tree", slug: "balanced-binary-tree", diff: "easy", why: "Height and balance in one post-order pass." },
  { name: "Subtree of Another Tree", slug: "subtree-of-another-tree", diff: "easy", why: "isSameTree reused as a subroutine." },
  { name: "Lowest Common Ancestor of a Binary Search Tree", slug: "lowest-common-ancestor-of-a-binary-search-tree", diff: "med", why: "BST ordering tells you which side to walk." },
  { name: "Binary Tree Right Side View", slug: "binary-tree-right-side-view", diff: "med", why: "BFS, take the last of each level." },
  { name: "Count Good Nodes in Binary Tree", slug: "count-good-nodes-in-binary-tree", diff: "med", why: "DFS carrying the max-so-far down." },
  { name: "Construct Binary Tree from Preorder and Inorder Traversal", slug: "construct-binary-tree-from-preorder-and-inorder-traversal", diff: "med", why: "First preorder element splits the inorder. Recurse." },
  { name: "Binary Tree Maximum Path Sum", slug: "binary-tree-maximum-path-sum", diff: "hard", why: "Return one thing, update another. The global-variable pattern." },
  { name: "Serialize and Deserialize Binary Tree", slug: "serialize-and-deserialize-binary-tree", diff: "hard", why: "Preorder with nulls. Design round royalty." },
]);
__ncAdd("heaps", [
  { name: "Merge k Sorted Lists", slug: "merge-k-sorted-lists", diff: "hard", why: "Heap of k heads, or pairwise merge. Know both." },
  { name: "Design Twitter", slug: "design-twitter", diff: "med", why: "Merge k feeds with a heap. Design meets the pattern." },
]);
__ncAdd("backtracking", [
  { name: "Subsets II", slug: "subsets-ii", diff: "med", why: "Sort, then skip duplicates at the same depth." },
  { name: "Generate Parentheses", slug: "generate-parentheses", diff: "med", why: "Two counters, two rules. The cleanest backtracker." },
  { name: "Combination Sum II", slug: "combination-sum-ii", diff: "med", why: "Each value once: sort, skip siblings, advance past self." },
  { name: "Palindrome Partitioning", slug: "palindrome-partitioning", diff: "med", why: "Backtrack on cuts, prune on palindrome checks." },
]);
__ncAdd("graphs", [
  { name: "Clone Graph", slug: "clone-graph", diff: "med", why: "DFS with a old->new map. The visited set that carries data." },
  { name: "Walls and Gates", slug: "walls-and-gates", diff: "med", why: "Multi-source BFS from every gate at once." },
  { name: "Surrounded Regions", slug: "surrounded-regions", diff: "med", why: "Flood from the border; whatever survives is captured." },
  { name: "Reconstruct Itinerary", slug: "reconstruct-itinerary", diff: "hard", why: "Hierholzer's Euler path. Greedy from JFK, reverse at the end." },
]);
__ncAdd("dp", [
  { name: "Min Cost Climbing Stairs", slug: "min-cost-climbing-stairs", diff: "easy", why: "Stairs with prices. The friendliest dp[] you'll ever write." },
  { name: "House Robber II", slug: "house-robber-ii", diff: "med", why: "The circle breaks into two straight-line House Robbers." },
  { name: "Longest Palindromic Substring", slug: "longest-palindromic-substring", diff: "med", why: "Expand around centers, or dp[l][r]. Both worth knowing." },
  { name: "Palindromic Substrings", slug: "palindromic-substrings", diff: "med", why: "Same centers trick, count instead of max." },
  { name: "Maximum Product Subarray", slug: "maximum-product-subarray", diff: "med", why: "Track min too - a negative flips it into the max." },
]);
__ncAdd("intervals", [
  { name: "Meeting Rooms II", slug: "meeting-rooms-ii", diff: "med", why: "Starts vs ends sweep, or a min-heap of end times." },
  { name: "Minimum Interval to Include Each Query", slug: "minimum-interval-to-include-each-query", diff: "hard", why: "Sort intervals, sweep queries offline with a heap." },
]);
__ncAdd("greedy", [
  { name: "Hand of Straights", slug: "hand-of-straights", diff: "med", why: "Ordered map, always start a group from the smallest card." },
  { name: "Merge Triplets to Form Target Triplet", slug: "merge-triplets-to-form-target-triplet", diff: "med", why: "Keep triplets that never overshoot, check the merge." },
]);
__ncAdd("advanced-dp", [
  { name: "Coin Change II", slug: "coin-change-ii", diff: "med", why: "Unbounded knapsack counting ways. Loop order decides combinations vs permutations." },
  { name: "Best Time to Buy and Sell Stock with Cooldown", slug: "best-time-to-buy-and-sell-stock-with-cooldown", diff: "med", why: "State machine DP: held, sold, resting." },
  { name: "Interleaving String", slug: "interleaving-string", diff: "med", why: "2D table over both strings' prefixes." },
  { name: "Distinct Subsequences", slug: "distinct-subsequences", diff: "hard", why: "Count matches, skip or consume. Edit distance's cousin." },
  { name: "Longest Increasing Path in a Matrix", slug: "longest-increasing-path-in-a-matrix", diff: "hard", why: "DFS with memo on the grid. DAG DP in disguise." },
]);
__ncAdd("bit-manipulation", [
  { name: "Reverse Bits", slug: "reverse-bits", diff: "easy", why: "Shift out, shift in, 32 times." },
]);
__ncAdd("binary-search", [
  { name: "Search a 2D Matrix", slug: "search-a-2d-matrix", diff: "med", why: "Treat the matrix as one sorted array. Index math does the rest." },
  { name: "Time Based Key-Value Store", slug: "time-based-key-value-store", diff: "med", why: "Hashmap of sorted timelines, binary search the timestamp." },
]);
__ncAdd("arrays", [
  { name: "Set Matrix Zeroes", slug: "set-matrix-zeroes", diff: "med", why: "First row and col as flags. O(1) space trick." },
  { name: "Spiral Matrix", slug: "spiral-matrix", diff: "med", why: "Four boundaries, walk the peel. Pure index discipline." },
  { name: "Rotate Image", slug: "rotate-image", diff: "med", why: "Transpose then flip. The two-step in-place rotation." },
]);
__ncAdd("strings", [
  { name: "Multiply Strings", slug: "multiply-strings", diff: "med", why: "Grade-school multiplication, digit array. No big-int cheating." },
]);
__ncAdd("recursion", [
  { name: "Pow(x, n)", slug: "powx-n", diff: "med", why: "Fast power: halve the exponent, square the base. Recursion that saves work." },
]);
__ncAdd("stack-queue", [
  { name: "Evaluate Reverse Polish Notation", slug: "evaluate-reverse-polish-notation", diff: "med", why: "The stack's home turf. Pop two, operate, push." },
]);

function __ncAdd(topic, probs) {
  const t = PATTERNS.find(function(p) { return p.slug === topic; }) || FOUNDATIONS.find(function(f) { return f.slug === topic; });
  if (t) probs.forEach(function(p) { t.problems.push(p); });
}
