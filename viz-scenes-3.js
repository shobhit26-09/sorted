// sorted. — viz scenes: tree BFS, heap, backtracking, graph flood fill, DP

VIZ.levelOrder = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 360", width: "100%" }, canvas);
  T(svg, 50, 26, "level order — visit floor by floor", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const pos = { 1: [280, 60], 2: [185, 130], 3: [375, 130], 4: [125, 200], 5: [245, 200], 6: [315, 200], 7: [435, 200] };
  const kids = { 1: [2, 3], 2: [4, 5], 3: [6, 7], 4: [], 5: [], 6: [], 7: [] };
  for (const p in kids) kids[p].forEach(function(c) {
    S("line", { x1: pos[p][0], y1: pos[p][1] + 18, x2: pos[c][0], y2: pos[c][1] - 18, stroke: VC.line, "stroke-width": 1.6 }, svg);
  });
  const circles = {}, visited = {};
  for (const n in pos) {
    const g = S("g", {}, svg);
    const c = S("circle", { cx: pos[n][0], cy: pos[n][1], r: 18, fill: VC.card, stroke: VC.line, "stroke-width": 1.6 }, g);
    anim(c);
    T(g, pos[n][0], pos[n][1] + 5, n, { size: 14, mono: true, bold: true });
    circles[n] = c;
  }
  T(svg, 50, 262, "queue", { size: 12, fill: VC.faint, anchor: "start" });
  T(svg, 50, 312, "output", { size: 12, fill: VC.faint, anchor: "start" });
  const qG = S("g", {}, svg);
  const outG = S("g", {}, svg);
  let q = [], outX = 110, outY = 300;
  function drawQ() {
    qG.innerHTML = "";
    q.forEach(function(v, i) {
      const x = 110 + i * 36, yy = 250;
      S("rect", { x, y: yy, width: 30, height: 24, rx: 6, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1 }, qG);
      T(qG, x + 15, yy + 17, String(v), { size: 12, mono: true });
    });
    if (!q.length) T(qG, 110, 268, "empty", { size: 11, fill: VC.faint });
  }
  function addOut(vals) {
    T(outG, outX, outY + 17, "[" + vals.join(" ") + "]", { size: 13, mono: true, bold: true, fill: VC.accent, anchor: "start" });
    outX += 28 + vals.join(" ").length * 8.5;
  }
  const lines = [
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
  ];
  const steps = [
    { line: 0, cap: "Push the root. The queue is the whole machine.", run() { q = [1]; drawQ(); } },
    { line: 2, cap: "sz = 1 — this level has exactly one node. Snapshotting the size is what keeps levels separate.", run() {} },
    { line: 4, cap: "Pop <b>1</b>, visit it, push its children 2 and 3 — they wait in line for the next level.", run() { q = [2, 3]; circles[1].style.fill = VC.accentSoft; circles[1].style.stroke = VC.accent; drawQ(); } },
    { line: 3, cap: "Level 0 done: output <b>[1]</b>. The queue now holds exactly level 1.", run() { addOut([1]); } },
    { line: 2, cap: "sz = 2. Level 1 begins.", run() {} },
    { line: 4, cap: "Pop <b>2</b>, visit, push 4 and 5.", run() { q = [3, 4, 5]; circles[2].style.fill = VC.accentSoft; circles[2].style.stroke = VC.accent; drawQ(); } },
    { line: 4, cap: "Pop <b>3</b>, visit, push 6 and 7.", run() { q = [4, 5, 6, 7]; circles[3].style.fill = VC.accentSoft; circles[3].style.stroke = VC.accent; drawQ(); } },
    { line: 3, cap: "Level 1 done: output <b>[2 3]</b>. The queue held exactly the next level the whole time.", run() { addOut([2, 3]); } },
    { line: 2, cap: "sz = 4 — the entire bottom level, queued up by their parents.", run() {} },
    { line: 4, cap: "Pop <b>4</b>. No children.", run() { q = [5, 6, 7]; circles[4].style.fill = VC.accentSoft; circles[4].style.stroke = VC.accent; drawQ(); } },
    { line: 4, cap: "Pop <b>5</b>. No children.", run() { q = [6, 7]; circles[5].style.fill = VC.accentSoft; circles[5].style.stroke = VC.accent; drawQ(); } },
    { line: 4, cap: "Pop <b>6</b>, then <b>7</b>. Queue drains.", run() { q = []; circles[6].style.fill = VC.accentSoft; circles[6].style.stroke = VC.accent; circles[7].style.fill = VC.accentSoft; circles[7].style.stroke = VC.accent; drawQ(); } },
    { line: 1, cap: "Queue empty. Output: <b>[1] [2 3] [4 5 6 7]</b>. BFS = the queue never lets a grandchild jump the line.", run() { addOut([4, 5, 6, 7]); } }
  ];
  return { lines, intro: "A queue forces fairness: finish a whole level before touching the next.", steps };
};

VIZ.heap = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 340", width: "100%" }, canvas);
  const nums = [3, 2, 1, 5, 6, 4], k = 2;
  T(svg, 50, 28, "nums = [3, 2, 1, 5, 6, 4], find the 2nd largest", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const inRow = boxRow(svg, 50, 56, nums, { size: 36 });
  indexRow(svg, inRow, 108);
  const iP = ptr(svg, "i", VC.blue, inRow.cells[0].cx, 122);
  T(svg, 50, 190, "min-heap, size at most k = 2  (weakest elite on top)", { size: 12, fill: VC.faint, anchor: "start" });
  const heapG = S("g", {}, svg);
  let heap = [];
  function drawHeap() {
    heapG.innerHTML = "";
    heap.forEach(function(v, i) {
      const x = 50 + i * 46, y = 204;
      const r = S("rect", { x, y, width: 40, height: 34, rx: 8, fill: i === 0 ? VC.accentSoft : VC.card, stroke: i === 0 ? VC.accent : VC.line, "stroke-width": 1.4 }, heapG);
      T(heapG, x + 20, y + 22, String(v), { size: 15, mono: true, bold: i === 0 });
    });
    if (heap.length) T(heapG, 50, 262, "top = " + heap[0] + "  (the answer so far)", { size: 11.5, fill: VC.accent, anchor: "start", mono: true });
  }
  const lines = [
    "priority_queue<int, vector<int>, greater<int>> pq;",
    "for (int x : nums) {",
    "    pq.push(x);",
    "    if ((int)pq.size() > k) pq.pop();  // weakest leaves",
    "}",
    "return pq.top();   // smallest of the K largest = Kth"
  ];
  const trace = [
    { x: 3, after: [3], popped: null, note: "heap: [3]. Only one member — it is both the elite and the weakest." },
    { x: 2, after: [2, 3], popped: null, note: "2 floats above 3 — min-heap keeps the smallest on top. Size 2 = k, no eviction." },
    { x: 1, after: [2, 3], popped: 1, note: "1 sneaks in, then the heap is over capacity — <b>pop the weakest (1)</b>. It never stood a chance." },
    { x: 5, after: [3, 5], popped: 2, note: "5 joins, heap over k, <b>2 is evicted</b>. The elite club just got stricter." },
    { x: 6, after: [5, 6], popped: 3, note: "6 joins, <b>3 evicted</b>. Top is now 5." },
    { x: 4, after: [5, 6], popped: 4, note: "4 joins, and is immediately bounced. Top stays 5." }
  ];
  const steps = [];
  trace.forEach(function(e, i) {
    steps.push({ line: 2, cap: "Push <b>" + e.x + "</b>.", run() {
      iP.moveTo(inRow.cells[i].cx);
      inRow.cells[i].rect.style.fill = VC.accentSoft;
      heap = heap.concat([e.x]); drawHeap();
    } });
    steps.push({ line: 3, cap: e.note.replace(/<[^>]+>/g, "").length > 0 ? e.note : e.note, run() {
      heap = e.after.slice(); drawHeap();
    }, html: true });
  });
  steps.push({ line: 5, cap: "Return pq.top() = <b>5</b> — the smallest of the 2 largest is the 2nd largest. O(n log k).", run() { iP.hide(); } });
  // make captions html-safe
  steps.forEach(function(st) { if (st.html) st.cap = st.cap; });
  return { lines, intro: "A min-heap of size k keeps the k largest seen so far. The weakest member sits on top, ready to be evicted.", steps };
};

VIZ.subsets = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 380", width: "100%" }, canvas);
  T(svg, 50, 24, "subsets of [1, 2, 3] — every element: take it or skip it", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const pos = [
    [280, 56],
    [170, 106], [390, 106],
    [115, 156], [225, 156], [335, 156], [445, 156],
    [82, 210], [148, 210], [192, 210], [258, 210], [302, 210], [368, 210], [412, 210], [478, 210]
  ];
  const edges = [];
  for (let i = 0; i < 7; i++) edges.push([i, 2 * i + 1, true], [i, 2 * i + 2, false]);
  edges.forEach(function(e) {
    const [a, b, take] = e;
    S("line", { x1: pos[a][0], y1: pos[a][1] + 10, x2: pos[b][0], y2: pos[b][1] - 10, stroke: take ? VC.accent : VC.dead, "stroke-width": take ? 1.8 : 1.4 }, svg);
  });
  const nodes = pos.map(function(p, i) {
    const c = S("circle", { cx: p[0], cy: p[1], r: i < 7 ? 11 : 9, fill: VC.card, stroke: VC.line, "stroke-width": 1.4 }, svg);
    anim(c);
    return c;
  });
  const leafSet = ["[1,2,3]", "[1,2]", "[1,3]", "[1]", "[2,3]", "[2]", "[3]", "[ ]"];
  const leafT = leafSet.map(function(s, i) {
    return T(svg, pos[7 + i][0], pos[7 + i][1] + 28, s, { size: 10, mono: true, fill: VC.faint });
  });
  T(svg, 50, 268, "path", { size: 12, fill: VC.faint, anchor: "start" });
  T(svg, 50, 322, "out", { size: 12, fill: VC.faint, anchor: "start" });
  const pathT = T(svg, 100, 268, "[ ]", { size: 15, mono: true, bold: true, anchor: "start" });
  const outT = T(svg, 100, 322, "", { size: 12.5, mono: true, fill: VC.accent, anchor: "start" });
  let out = [];
  const lines = [
    "void bt(int i, vector<int>& nums,",
    "        vector<int>& path, vector<vector<int>>& out) {",
    "    if (i == (int)nums.size()) { out.push_back(path); return; }",
    "    path.push_back(nums[i]);       // take it",
    "    bt(i + 1, nums, path, out);",
    "    path.pop_back();               // un-take it",
    "    bt(i + 1, nums, path, out);    // skip it",
    "}"
  ];
  function at(n) {
    nodes.forEach(function(c, j) { c.style.fill = j === n ? VC.accentSoft : VC.card; c.style.stroke = j === n ? VC.accent : VC.line; });
  }
  function setPath(p) { pathT.textContent = "[ " + p.join(" ") + (p.length ? " " : "") + "]"; }
  function emit(sub, leafIdx) {
    out.push(sub);
    outT.textContent = out.join("   ");
    nodes[leafIdx].style.fill = VC.accentSoft; nodes[leafIdx].style.stroke = VC.accent;
    leafT[leafIdx - 7].setAttribute("fill", VC.accent);
  }
  const steps = [
    { line: 0, cap: "bt(i = 0), path = []. Every node asks one question about one element.", run() { at(0); setPath([]); } },
    { line: 3, cap: "<b>Take 1.</b> path = [1]. Go down the green branch.", run() { at(1); setPath([1]); } },
    { line: 3, cap: "<b>Take 2.</b> path = [1, 2].", run() { at(3); setPath([1, 2]); } },
    { line: 3, cap: "<b>Take 3.</b> path = [1, 2, 3].", run() { at(7); setPath([1, 2, 3]); } },
    { line: 2, cap: "i = 3, nothing left to decide. This leaf is one complete answer: <b>[1,2,3]</b> goes into out.", run() { emit("[1,2,3]", 7); } },
    { line: 5, cap: "Walk back up and <b>un-take 3</b> — pop_back. The chalk rub-out. path = [1, 2].", run() { at(3); setPath([1, 2]); } },
    { line: 6, cap: "<b>Skip 3.</b> path stays [1, 2].", run() { at(8); setPath([1, 2]); } },
    { line: 2, cap: "Leaf: <b>[1,2]</b>.", run() { emit("[1,2]", 8); } },
    { line: 5, cap: "Back up, <b>un-take 2</b>. path = [1]. Without pop_back, the 2 would leak into every answer that follows.", run() { at(1); setPath([1]); } },
    { line: 6, cap: "<b>Skip 2.</b>", run() { at(4); setPath([1]); } },
    { line: 3, cap: "<b>Take 3.</b> path = [1, 3].", run() { at(9); setPath([1, 3]); } },
    { line: 2, cap: "Leaf: <b>[1,3]</b>.", run() { emit("[1,3]", 9); } },
    { line: 5, cap: "Un-take 3, skip it this time. path = [1].", run() { at(10); setPath([1]); } },
    { line: 2, cap: "Leaf: <b>[1]</b>.", run() { emit("[1]", 10); } },
    { line: 5, cap: "All the way back to the root: <b>un-take 1</b>. path = []. Now the whole skip-1 half.", run() { at(0); setPath([]); } },
    { line: 6, cap: "<b>Skip 1.</b>", run() { at(2); setPath([]); } },
    { line: 3, cap: "<b>Take 2</b>, then <b>take 3</b>. path = [2, 3].", run() { at(11); setPath([2, 3]); } },
    { line: 2, cap: "Leaf: <b>[2,3]</b>.", run() { emit("[2,3]", 11); } },
    { line: 5, cap: "Un-take 3, skip it. path = [2].", run() { at(12); setPath([2]); } },
    { line: 2, cap: "Leaf: <b>[2]</b>.", run() { emit("[2]", 12); } },
    { line: 6, cap: "Skip 2 as well. Take 3: path = [3].", run() { at(13); setPath([3]); } },
    { line: 2, cap: "Leaf: <b>[3]</b>.", run() { emit("[3]", 13); } },
    { line: 2, cap: "Last leaf: skip everything = <b>the empty set</b>. 8 leaves, 8 subsets, 2^3. The tree drew itself from one rule: take it or skip it.", run() { emit("[ ]", 14); at(14); } }
  ];
  return { lines, intro: "One decision tree, 2^n leaves. Choose, explore, un-choose. Watch the pop_back line do its job.", steps };
};

VIZ.islands = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 360", width: "100%" }, canvas);
  T(svg, 50, 26, "count the islands — 1 = land, 0 = water", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const grid = [
    [1, 1, 0, 0, 0],
    [1, 0, 0, 1, 1],
    [0, 0, 0, 1, 0],
    [0, 1, 1, 0, 0],
    [0, 1, 0, 0, 1]
  ];
  const cs = 44, gx = 60, gy = 50;
  const shades = ["#34d399", "#7dd3fc", "#fbbf24", "#f472b6"];
  const cells = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const land = grid[r][c] === 1;
    const rect = S("rect", { x: gx + c * cs, y: gy + r * cs, width: cs - 4, height: cs - 4, rx: 7,
      fill: land ? "#1c2b26" : "#0c1218", stroke: land ? "#2c4a3f" : "#152030", "stroke-width": 1.2 }, svg);
    anim(rect);
    T(svg, gx + c * cs + (cs - 4) / 2, gy + r * cs + (cs - 4) / 2 + 4.5, String(grid[r][c]), { size: 12, mono: true, fill: land ? VC.dim : "#233246" });
    cells.push({ rect, land, r, c });
  }
  const countT = T(svg, 420, 300, "islands: 0", { size: 16, bold: true, mono: true, fill: VC.accent });
  const lines = [
    "void dfs(vector<vector<char>>& g, int r, int c) {",
    "    if (r<0 || c<0 || r>=g.size() || c>=g[0].size()",
    "        || g[r][c] != '1') return;   // off map or water",
    "    g[r][c] = '0';                   // sink it = visited",
    "    dfs(g, r+1, c); dfs(g, r-1, c);",
    "    dfs(g, r, c+1); dfs(g, r, c-1);",
    "}",
    "// main: for every '1' cell, count++ and dfs(g,r,c)"
  ];
  const at = function(r, c) { return cells[r * 5 + c]; };
  let count = 0;
  function flood(cellList, shadeIdx, cb) { /* steps built below */ }
  const islandsDef = [
    { start: [0, 0], order: [[0, 0], [1, 0], [0, 1]] },
    { start: [1, 3], order: [[1, 3], [2, 3], [1, 4]] },
    { start: [3, 1], order: [[3, 1], [4, 1], [3, 2]] },
    { start: [4, 4], order: [[4, 4]] }
  ];
  const steps = [
    { line: 7, cap: "Scan every cell. Water gets skipped; the first land cell starts a count.", run() {} }
  ];
  islandsDef.forEach(function(isl, k) {
    steps.push({ line: 7, cap: "Land at (" + isl.start[0] + "," + isl.start[1] + ") — not visited. <b>Island " + (k + 1) + "</b>. Flood it.", run() {
      count++; countT.textContent = "islands: " + count;
    } });
    isl.order.forEach(function(rc) {
      steps.push({ line: 3, cap: "dfs(" + rc[0] + "," + rc[1] + "): paint it, sink it, spread to 4 neighbors.", run() {
        const cell = at(rc[0], rc[1]);
        cell.rect.style.fill = shades[k]; cell.rect.style.stroke = shades[k];
        cell.rect.style.opacity = .9;
      } });
    });
    steps.push({ line: 1, cap: "Every neighbor is water or sunk — the flood stops on its own. Island " + (k + 1) + " fully painted. Keep scanning.", run() {} });
  });
  steps.push({ line: 7, cap: "Scan finished. <b>4 clicks, 4 islands.</b> Each dfs painted exactly one island — counting calls counts islands.", run() {} });
  return { lines, intro: "Click every unpainted land cell; the paint spreads until water stops it. Count the clicks.", steps };
};

VIZ.coinChange = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  const coins = [1, 2, 5], amount = 11;
  T(svg, 50, 26, "coins = [1, 2, 5], amount = 11 — fewest coins", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  T(svg, 50, 62, "dp[a] = fewest coins to make exactly a", { size: 12, fill: VC.faint, anchor: "start" });
  const cells = [];
  for (let a = 0; a <= amount; a++) {
    const x = 50 + a * 40, y = 76;
    const r = S("rect", { x, y, width: 34, height: 34, rx: 7, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r);
    const t = T(svg, x + 17, y + 22, a === 0 ? "0" : "?", { size: 14, mono: true, bold: true });
    T(svg, x + 17, y + 50, "dp[" + a + "]", { size: 8.5, mono: true, fill: VC.faint });
    cells.push({ r, t });
  }
  const calcT = T(svg, 50, 168, "", { size: 13, mono: true, fill: VC.text, anchor: "start" });
  const bestT = T(svg, 50, 194, "", { size: 13, mono: true, fill: VC.accent, anchor: "start", bold: true });
  const lines = [
    "vector<int> dp(amount + 1, INT_MAX);",
    "dp[0] = 0;                       // zero coins for zero",
    "for (int a = 1; a <= amount; a++)",
    "    for (int c : coins)",
    "        if (c <= a && dp[a - c] != INT_MAX)",
    "            dp[a] = min(dp[a], dp[a - c] + 1);",
    "return dp[amount] == INT_MAX ? -1 : dp[amount];"
  ];
  const dp = [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3];
  function triesFor(a) {
    const parts = [];
    coins.forEach(function(c) {
      if (c <= a) parts.push("1+dp[" + (a - c) + "]=" + (1 + dp[a - c]));
    });
    return parts.join("  vs  ");
  }
  const steps = [
    { line: 1, cap: "dp[0] = 0. The seed every DP needs: making zero costs zero.", run() { cells[0].r.style.fill = VC.accentSoft; cells[0].r.style.stroke = VC.accent; } }
  ];
  for (let a = 1; a <= amount; a++) {
    (function(a) {
      steps.push({ line: 5, cap: "dp[" + a + "]: " + triesFor(a) + "  →  best is <b>" + dp[a] + "</b>.", run() {
        cells.forEach(function(c, j) { c.r.style.stroke = (j === a || (a - j === 1 && j < a) || (a - j === 2 && j < a) || (a - j === 5 && j < a)) && j !== a ? VC.amber : VC.line; c.r.setAttribute("stroke-width", 1.2); });
        cells[a].r.style.fill = VC.accentSoft; cells[a].r.style.stroke = VC.accent;
        cells[a].t.textContent = String(dp[a]);
        calcT.textContent = "try every coin:  " + triesFor(a);
        bestT.textContent = "dp[" + a + "] = " + dp[a];
      } });
    })(a);
  }
  steps.push({ line: 6, cap: "dp[11] = <b>3</b> (5 + 5 + 1). Each cell computed once, reused forever — that is the whole idea of DP.", run() {
    cells[11].r.setAttribute("stroke-width", 2.6);
  } });
  return { lines, intro: "Fill the table left to right. Each cell: try every coin, take the cheapest. Watch the amber cells — those are the subproblems being reused.", steps };
};
