// sorted. — viz scenes: foundations (complexity, arrays, strings, maps/sets, stack/queue, linked list)

// ---------- Big-O: watch the work explode as n doubles ----------
VIZ.fComplexity = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "work done, as n doubles", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const nT = T(svg, 470, 34, "n = 8", { size: 16, bold: true, mono: true });
  const rows = [
    { name: "O(log n)", color: VC.accent, f: function(n) { return Math.round(Math.log2(n)); } },
    { name: "O(n)", color: VC.blue, f: function(n) { return n; } },
    { name: "O(n log n)", color: VC.amber, f: function(n) { return Math.round(n * Math.log2(n)); } },
    { name: "O(n^2)", color: VC.red, f: function(n) { return n * n; } }
  ];
  const bars = rows.map(function(r, i) {
    const y = 62 + i * 56;
    T(svg, 60, y + 16, r.name, { size: 12, mono: true, anchor: "start", fill: VC.dim });
    const rect = S("rect", { x: 170, y, width: 2, height: 24, rx: 4, fill: r.color }, svg);
    anim(rect, 500);
    const val = T(svg, 178, y + 17, "0", { size: 12, mono: true, anchor: "start", fill: VC.text });
    return { rect, val, f: r.f, name: r.name };
  });
  const SCALE = 300 / (64 * 64); // fits n=64 worst case
  let n = 8;
  function apply() {
    nT.textContent = "n = " + n;
    bars.forEach(function(b) {
      const w = Math.max(2, b.f(n) * SCALE);
      b.rect.setAttribute("width", w);
      b.val.setAttribute("x", 178 + w);
      b.val.textContent = b.f(n) + " steps";
    });
  }
  const lines = [
    "// O(log n): while (n > 1) n /= 2;",
    "// O(n):     for (i = 0; i < n; i++)",
    "// O(n log n): sort(a.begin(), a.end());",
    "// O(n^2):   for (i..n) for (j..n)"
  ];
  const steps = [
    { line: 1, cap: "n = 8. Everything is cheap when input is small. Watch what doubling does.", run: apply },
    { line: 0, cap: "Double n to 16. O(log n) barely notices: 3 steps become 4.", run: function() { n = 16; apply(); } },
    { line: 2, cap: "O(n) doubles. O(n log n) a bit more than doubles. Both still fine.", run: function() { n = 32; apply(); } },
    { line: 3, cap: "n = 64. O(n^2) is at 4096 steps and sprinting. At n = 10^5 that bar is 10 billion long — timeout.", run: function() { n = 64; apply(); } },
    { line: 3, cap: "The lesson: <b>n's max value picks your Big-O.</b> Big n means the red bar is banned.", run: function() {} }
  ];
  return { lines, intro: "Four complexities race as the input doubles. The red one always loses.", steps };
};

// ---------- Arrays: O(1) jump vs O(n) scan ----------
VIZ.fArrays = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "int a[6] in memory", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 60, 70, [4, 8, 15, 16, 23, 42], { size: 46 });
  indexRow(svg, row, 138);
  row.cells.forEach(function(c, i) {
    T(svg, c.cx, 66, String(100 + i * 4), { size: 9, mono: true, fill: VC.faint });
  });
  T(svg, 60, 170, "addresses: base = 100, each int takes 4 bytes", { size: 11, fill: VC.faint, anchor: "start" });
  const scanPtr = ptr(svg, "scan", VC.red, row.cells[0].cx, 152);
  const formula = T(svg, 60, 210, "", { size: 14, mono: true, anchor: "start", fill: VC.accent });
  const note = T(svg, 60, 240, "", { size: 13, anchor: "start" });
  function cell(i, on, color) {
    row.cells[i].rect.style.fill = on ? (color === "a" ? VC.accentSoft : VC.dead) : VC.card;
    row.cells[i].rect.style.stroke = on ? (color === "a" ? VC.accent : VC.line) : VC.line;
  }
  const lines = [
    "int a[6] = {4, 8, 15, 16, 23, 42};",
    "// read a[4]: NO walking",
    "address = 100 + 4 * 4   // = 116",
    "int x = a[4];           // O(1) — teleport",
    "// a scan for value 23 would touch 0,1,2,3,4 — O(n)"
  ];
  const steps = [
    { line: 4, cap: "First the slow way: scan for 23. Check index 0. Not it.", run: function() { cell(0, true); scanPtr.moveTo(row.cells[0].cx); } },
    { line: 4, cap: "index 1, 2, 3... each check is a step.", run: function() { cell(0, false); [1, 2, 3].forEach(function(i) { cell(i, true); }); scanPtr.moveTo(row.cells[3].cx); } },
    { line: 4, cap: "index 4: found 23. Five touches. On a million items, a million touches.", run: function() { cell(4, true); scanPtr.moveTo(row.cells[4].cx); } },
    { line: 2, cap: "Now the array's superpower. You want a[4]? Compute where it lives.", run: function() { [0, 1, 2, 3, 4].forEach(function(i) { cell(i, false); }); scanPtr.hide(); formula.textContent = "address(a[4]) = 100 + 4 × 4 = 116"; } },
    { line: 3, cap: "Jump straight to address 116. One step, any index, any size. <b>That is O(1).</b>", run: function() { cell(4, true, "a"); note.textContent = "read or write any index in one jump"; } }
  ];
  return { lines, intro: "Why arrays rule: any index is one multiplication away.", steps };
};

// ---------- Strings: two-pointer reverse ----------
VIZ.fStrings = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  const word = "leetcode".split("");
  T(svg, 60, 34, 'string s = "leetcode"', { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 84, 80, word, { size: 44 });
  indexRow(svg, row, 146);
  const iP = ptr(svg, "i", VC.accent, row.cells[0].cx, 162);
  const jP = ptr(svg, "j", VC.blue, row.cells[7].cx, 162);
  const stat = T(svg, 280, 220, "", { size: 14, mono: true });
  function swapAnim(a, b) {
    const ca = row.cells[a], cb = row.cells[b];
    const ta = ca.label.textContent, tb = cb.label.textContent;
    anim(ca.label); anim(cb.label);
    ca.label.setAttribute("transform", "translate(" + (cb.cx - ca.cx) + ",0)");
    cb.label.setAttribute("transform", "translate(" + (ca.cx - cb.cx) + ",0)");
    ca.label.textContent = tb; cb.label.textContent = ta;
    ca.label.setAttribute("transform", ""); cb.label.setAttribute("transform", "");
  }
  function cell(i, on, c) {
    row.cells[i].rect.style.fill = on ? (c === "b" ? "rgba(125,211,252,.15)" : VC.accentSoft) : VC.card;
    row.cells[i].rect.style.stroke = on ? (c === "b" ? VC.blue : VC.accent) : VC.line;
  }
  const lines = [
    "int i = 0, j = (int)s.size() - 1;",
    "while (i < j) {",
    "    swap(s[i], s[j]);",
    "    i++;",
    "    j--;",
    "}"
  ];
  const steps = [
    { line: 0, cap: "i at the start, j at the end.", run: function() { cell(0, true); cell(7, true, "b"); } },
    { line: 2, cap: "Swap <b>l</b> and <b>e</b>.", run: function() { swapAnim(0, 7); stat.textContent = "swap l <-> e"; } },
    { line: 3, cap: "i moves in.", run: function() { cell(0, false); cell(7, false); iP.moveTo(row.cells[1].cx); cell(1, true); stat.textContent = ""; } },
    { line: 2, cap: "Swap <b>e</b> and <b>d</b>.", run: function() { swapAnim(1, 6); stat.textContent = "swap e <-> d"; } },
    { line: 2, cap: "Again: swap <b>e</b> and <b>o</b>.", run: function() { cell(1, false); cell(6, false); iP.moveTo(row.cells[2].cx); jP.moveTo(row.cells[5].cx); swapAnim(2, 5); stat.textContent = "swap e <-> o"; } },
    { line: 2, cap: "Last pair: swap <b>t</b> and <b>c</b>.", run: function() { cell(2, false); cell(5, false); iP.moveTo(row.cells[3].cx); jP.moveTo(row.cells[4].cx); swapAnim(3, 4); stat.textContent = "swap t <-> c"; } },
    { line: 1, cap: "i meets j — done. <b>\"edocteel\"</b>, reversed in place, n/2 swaps, zero extra memory.", run: function() { cell(3, false); cell(4, false); iP.hide(); jP.hide(); stat.textContent = "i == j, stop"; stat.setAttribute("fill", VC.accent); } }
  ];
  return { lines, intro: "A string is an array of chars — the two-pointer trick works untouched.", steps };
};

// ---------- Hashing basics: buckets and a collision ----------
VIZ.fHash = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "hash(key) % 5 decides the bucket", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const buckets = [];
  for (let b = 0; b < 5; b++) {
    const x = 60 + b * 92;
    S("rect", { x, y: 80, width: 80, height: 40, rx: 8, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    T(svg, x + 40, 74, "bucket " + b, { size: 10, fill: VC.faint });
    buckets.push({ x, count: 0 });
  }
  function put(key, b) {
    const bk = buckets[b];
    const g = S("g", { opacity: 0 }, svg); anim(g);
    const cy = 150 + bk.count * 26;
    S("rect", { x: bk.x + 14, y: cy, width: 52, height: 22, rx: 6, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1 }, g);
    T(g, bk.x + 40, cy + 15, String(key), { size: 12, mono: true, fill: VC.accent });
    S("line", { x1: bk.x + 40, y1: cy - 4, x2: bk.x + 40, y2: cy, stroke: VC.accent, "stroke-width": 1.2 }, g);
    requestAnimationFrame(function() { g.style.opacity = 1; });
    bk.count++;
    return g;
  }
  const hashT = T(svg, 60, 60, "", { size: 14, mono: true, anchor: "start", fill: VC.text });
  const stat = T(svg, 60, 300, "", { size: 13, anchor: "start", bold: true });
  function flash(b, on) {
    // highlight bucket b
  }
  const bucketRects = svg.querySelectorAll("rect");
  function hb(b, on) {
    const r = bucketRects[b];
    r.style.fill = on ? VC.accentSoft : VC.card;
    r.style.stroke = on ? VC.accent : VC.line;
  }
  const lines = [
    "unordered_map<int,string> m;",
    "m[12] = \"a\";   // 12 % 5 = 2",
    "m[7] = \"b\";    // 7 % 5 = 2 — collision!",
    "m[9] = \"c\";    // 9 % 5 = 4",
    "m.count(7)       // walk bucket 2's chain"
  ];
  const steps = [
    { line: 1, cap: "Insert 12. hash(12) % 5 = <b>2</b>. Straight into bucket 2.", run: function() { hashT.textContent = "12 % 5 = 2"; hb(2, true); put(12, 2); } },
    { line: 2, cap: "Insert 7. hash(7) % 5 = <b>2</b> again — a <b>collision</b>. No panic: bucket 2 keeps a short chain.", run: function() { hashT.textContent = "7 % 5 = 2"; put(7, 2); } },
    { line: 3, cap: "Insert 9. hash(9) % 5 = <b>4</b>. Its own bucket.", run: function() { hashT.textContent = "9 % 5 = 4"; hb(2, false); hb(4, true); put(9, 4); } },
    { line: 4, cap: "Look up 7: hash it — bucket 2. Check the chain: 12? no. 7? <b>yes</b>. A couple of checks, not a scan of everything.", run: function() { hashT.textContent = "find 7: 7 % 5 = 2"; hb(4, false); hb(2, true); stat.textContent = "chain walk: 12 -> 7, found"; stat.setAttribute("fill", VC.accent); } },
    { line: 4, cap: "Average O(1): the hash jumps to the bucket, the chain is short. That is the whole machine.", run: function() { stat.textContent = "O(1) average — jump, not scan"; } }
  ];
  return { lines, intro: "Maps hash every key into a bucket. Collisions just chain up inside the bucket.", steps };
};

// ---------- Stack vs Queue ----------
VIZ.fStackQueue = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 140, 34, "STACK — last in, first out", { size: 13, bold: true, fill: VC.amber });
  T(svg, 420, 34, "QUEUE — first in, first out", { size: 13, bold: true, fill: VC.amber });
  S("line", { x1: 280, y1: 50, x2: 280, y2: 290, stroke: VC.line, "stroke-width": 1 }, svg);
  // stack: vertical slots
  const stCells = [];
  for (let i = 0; i < 3; i++) {
    const r = S("rect", { x: 100, y: 220 - i * 40, width: 80, height: 34, rx: 7, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r);
    stCells.push(r);
  }
  T(svg, 140, 282, "bottom", { size: 10, fill: VC.faint });
  // queue: horizontal slots
  const qCells = [];
  for (let i = 0; i < 3; i++) {
    const r = S("rect", { x: 330 + i * 60, y: 110, width: 52, height: 34, rx: 7, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r);
    qCells.push(r);
  }
  T(svg, 320, 132, "front ->", { size: 10, fill: VC.faint, anchor: "end" });
  T(svg, 522, 132, "<- back", { size: 10, fill: VC.faint, anchor: "start" });
  const stLabels = [], qLabels = [];
  function stPush(v, i) {
    const t = T(svg, 140, 220 - i * 40 + 22, String(v), { size: 14, mono: true, fill: VC.accent });
    stCells[i].style.fill = VC.accentSoft; stCells[i].style.stroke = VC.accent;
    stLabels[i] = t;
  }
  function stPop(i) {
    if (stLabels[i]) { stLabels[i].remove(); stLabels[i] = null; }
    stCells[i].style.fill = VC.card; stCells[i].style.stroke = VC.line;
  }
  function qPush(v, i) {
    const t = T(svg, 330 + i * 60 + 26, 132, String(v), { size: 14, mono: true, fill: VC.blue });
    qCells[i].style.fill = "rgba(125,211,252,.15)"; qCells[i].style.stroke = VC.blue;
    qLabels[i] = t;
  }
  function qPop(i) {
    if (qLabels[i]) { qLabels[i].remove(); qLabels[i] = null; }
    qCells[i].style.fill = VC.card; qCells[i].style.stroke = VC.line;
  }
  const stT = T(svg, 140, 70, "", { size: 12, mono: true });
  const qT = T(svg, 420, 70, "", { size: 12, mono: true });
  const lines = [
    "stack<int> st;   queue<int> q;",
    "st.push(1); st.push(2); st.push(3);",
    "q.push(1);  q.push(2);  q.push(3);",
    "st.pop();   // removes 3 (last in)",
    "q.pop();    // removes 1 (first in)"
  ];
  const steps = [
    { line: 1, cap: "Push 1, 2, 3 onto the stack — each lands on top.", run: function() { stPush(1, 0); stPush(2, 1); stPush(3, 2); stT.textContent = "top = 3"; } },
    { line: 2, cap: "Same 1, 2, 3 into the queue — they line up in order.", run: function() { qPush(1, 0); qPush(2, 1); qPush(3, 2); qT.textContent = "front = 1"; } },
    { line: 3, cap: "Stack pops: <b>3</b> leaves. Last in, first out.", run: function() { stPop(2); stT.textContent = "popped 3"; stT.setAttribute("fill", VC.red); } },
    { line: 4, cap: "Queue pops: <b>1</b> leaves. First in, first out.", run: function() { qPop(0); qT.textContent = "popped 1"; qT.setAttribute("fill", VC.red); } },
    { line: 0, cap: "Same three values, opposite exit order. Pick the container by the order you need.", run: function() {} }
  ];
  return { lines, intro: "One rule each: stacks rewind, queues serve in order.", steps };
};

// ---------- Linked list: insert in the middle ----------
VIZ.fLinkedList = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "insert C between B and D", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  function node(x, y, name, val) {
    const g = S("g", {}, svg); anim(g);
    S("rect", { x, y, width: 70, height: 40, rx: 8, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, g);
    T(g, x + 35, y + 18, name, { size: 14, bold: true });
    T(g, x + 35, y + 33, "val " + val, { size: 9, mono: true, fill: VC.faint });
    return g;
  }
  function arrow(x1, y1, x2, y2, color) {
    const l = S("line", { x1, y1, x2, y2, stroke: color || VC.dim, "stroke-width": 2, "marker-end": "url(#arr)" }, svg);
    anim(l);
    return l;
  }
  const defs = S("defs", {}, svg);
  const marker = S("marker", { id: "arr", markerWidth: 8, markerHeight: 8, refX: 7, refY: 3, orient: "auto" }, defs);
  S("path", { d: "M0,0 L7,3 L0,6 Z", fill: VC.dim }, marker);
  node(60, 90, "A", 1); node(200, 90, "B", 2); node(340, 90, "D", 4);
  T(svg, 460, 115, "-> null", { size: 12, mono: true, fill: VC.faint, anchor: "start" });
  arrow(130, 110, 200, 110);
  const bd = arrow(270, 110, 340, 110);
  arrow(410, 110, 450, 110);
  const cG = S("g", { opacity: 0 }, svg); anim(cG);
  S("rect", { x: 200, y: 190, width: 70, height: 40, rx: 8, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1.5 }, cG);
  T(cG, 235, 208, "C", { size: 14, bold: true, fill: VC.accent });
  T(cG, 235, 223, "val 3", { size: 9, mono: true, fill: VC.accent });
  const cd = arrow(270, 210, 355, 130, VC.accent); cd.style.opacity = 0;
  const bc = arrow(235, 130, 235, 190, VC.accent); bc.style.opacity = 0;
  const stat = T(svg, 60, 280, "", { size: 13, anchor: "start", bold: true });
  const lines = [
    "ListNode* c = new ListNode(3);",
    "c->next = b->next;   // C grabs D first",
    "b->next = c;         // then B points to C",
    "// order matters — lose D and it is gone"
  ];
  const steps = [
    { line: 0, cap: "Chain so far: A -> B -> D. We want C after B. Make the node.", run: function() { cG.style.opacity = 1; stat.textContent = "new node C created"; stat.setAttribute("fill", VC.accent); } },
    { line: 1, cap: "<b>Step 1:</b> C->next = B->next. C grabs D. The old B->D link still holds — D is safe.", run: function() { cd.style.opacity = 1; stat.textContent = "C now holds D"; } },
    { line: 2, cap: "<b>Step 2:</b> B->next = C. Only now does B let go of D.", run: function() { bc.style.opacity = 1; bd.style.opacity = 0.15; stat.textContent = "B -> C -> D"; } },
    { line: 3, cap: "Done: A -> B -> <b>C</b> -> D. No shifting, no copying — two pointer writes, O(1). Swap the order and D falls off the world.", run: function() { stat.textContent = "two writes. O(1)."; } }
  ];
  return { lines, intro: "Lists do not shift elements — they rewire arrows. Order of the rewires is everything.", steps };
};

// ---------- Recursion: the call stack ----------
VIZ.fRecursion = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "fact(4) — the call stack", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const frames = [];
  function pushFrame(label, note) {
    const i = frames.length;
    const g = S("g", { opacity: 0 }, svg); anim(g);
    S("rect", { x: 120, y: 240 - i * 52, width: 200, height: 44, rx: 8, fill: VC.card, stroke: VC.accent, "stroke-width": 1.2 }, g);
    T(g, 220, 240 - i * 52 + 20, label, { size: 14, mono: true });
    const nt = T(g, 220, 240 - i * 52 + 36, note, { size: 10, fill: VC.faint });
    requestAnimationFrame(function() { g.style.opacity = 1; });
    frames.push({ g, nt });
  }
  function resolveTop(val) {
    const top = frames[frames.length - 1];
    top.nt.textContent = "returns " + val;
    top.nt.setAttribute("fill", VC.accent);
    top.g.style.opacity = 0.35;
    frames.pop();
  }
  const ret = T(svg, 400, 150, "", { size: 16, mono: true, bold: true, fill: VC.accent });
  T(svg, 120, 300, "the call stack — newest frame on top", { size: 10, fill: VC.faint, anchor: "start" });
  const lines = [
    "int fact(int n) {",
    "    if (n <= 1) return 1;",
    "    return n * fact(n - 1);",
    "}"
  ];
  const steps = [
    { line: 2, cap: "fact(4) needs fact(3) first — so fact(4) waits on the stack.", run: function() { pushFrame("fact(4)", "waiting: 4 x fact(3)"); } },
    { line: 2, cap: "fact(3) needs fact(2). Another frame.", run: function() { pushFrame("fact(3)", "waiting: 3 x fact(2)"); } },
    { line: 2, cap: "fact(2) needs fact(1).", run: function() { pushFrame("fact(2)", "waiting: 2 x fact(1)"); } },
    { line: 1, cap: "fact(1) is the <b>base case</b> — no more calls. It answers 1.", run: function() { pushFrame("fact(1)", "base case!"); ret.textContent = "returns 1"; } },
    { line: 2, cap: "fact(1) returns 1. fact(2) wakes up: 2 x 1 = 2.", run: function() { resolveTop(1); ret.textContent = "2 x 1 = 2"; } },
    { line: 2, cap: "fact(3) wakes up: 3 x 2 = 6.", run: function() { resolveTop(2); ret.textContent = "3 x 2 = 6"; } },
    { line: 2, cap: "fact(4) wakes up: 4 x 6 = <b>24</b>. Stack empty, answer handed back.", run: function() { resolveTop(6); resolveTop(24); ret.textContent = "fact(4) = 24"; } }
  ];
  return { lines, intro: "Calls stack up to the base case, then unwind, combining answers on the way down.", steps };
};

// ---------- Sorting: bubble sort bars ----------
VIZ.fSorting = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  const vals = [5, 3, 4, 1, 2];
  T(svg, 60, 34, "bubble sort: swap out-of-order neighbors, repeat", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const bars = [], N = vals.length, bw = 52, gap = 18, base = 270, uh = 34;
  const xs = [];
  for (let i = 0; i < N; i++) {
    const x = 90 + i * (bw + gap);
    xs.push(x);
    const h = vals[i] * uh;
    const r = S("rect", { x, y: base - h, width: bw, height: h, rx: 6, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r, 300);
    const t = T(svg, x + bw / 2, base - h - 10, String(vals[i]), { size: 13, mono: true });
    anim(t, 300);
    bars.push({ r, t, v: vals[i], x });
  }
  function drawBar(b, x) {
    b.x = x;
    b.r.setAttribute("x", x);
    b.t.setAttribute("x", x + bw / 2);
  }
  function paint(i, color) {
    bars[i].r.style.fill = color ? color : VC.card;
    bars[i].r.style.stroke = color ? color : VC.line;
  }
  // precompute the bubble trace
  const trace = [];
  (function() {
    const a = vals.slice();
    for (let pass = 0; pass < N - 1; pass++) {
      let swapped = false;
      for (let j = 0; j < N - 1 - pass; j++) {
        trace.push({ type: "cmp", j, pass });
        if (a[j] > a[j + 1]) { trace.push({ type: "swap", j, l: a[j], r: a[j + 1] }); const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; swapped = true; }
      }
      trace.push({ type: "lock", idx: N - 1 - pass });
      if (!swapped) break;
    }
  })();
  const live = vals.slice();
  const lines = [
    "for (int pass = 0; pass < n - 1; pass++)",
    "    for (int j = 0; j < n - 1 - pass; j++)",
    "        if (a[j] > a[j + 1])",
    "            swap(a[j], a[j + 1]);   // big bubbles right"
  ];
  const steps = [];
  trace.forEach(function(ev) {
    if (ev.type === "cmp") {
      steps.push({ line: 2, cap: "Compare positions " + ev.j + " and " + (ev.j + 1) + ".", run: function() {
        bars.forEach(function(b, i) { if (b.r.style.fill === "rgba(125,211,252,.15)" || b.r.style.fill === "rgb(125, 211, 252)") paint(i, null); });
        paint(ev.j, "rgba(125,211,252,.15)"); paint(ev.j + 1, "rgba(125,211,252,.15)");
        bars[ev.j].r.style.stroke = VC.blue; bars[ev.j + 1].r.style.stroke = VC.blue;
      } });
    } else if (ev.type === "swap") {
      steps.push({ line: 3, cap: "<b>" + ev.l + " &gt; " + ev.r + "</b> — swap. The bigger value bubbles one step right.", run: function() {
        const A = bars[ev.j], B = bars[ev.j + 1];
        drawBar(A, xs[ev.j + 1]); drawBar(B, xs[ev.j]);
        bars[ev.j] = B; bars[ev.j + 1] = A;
        const t = live[ev.j]; live[ev.j] = live[ev.j + 1]; live[ev.j + 1] = t;
      } });
    } else {
      steps.push({ line: 0, cap: "Pass done — the biggest unsorted value is locked at the back. One less position to check.", run: function() {
        paint(ev.idx, VC.accentSoft); bars[ev.idx].r.style.stroke = VC.accent;
      } });
    }
  });
  steps.push({ line: 3, cap: "Sorted. About n^2/2 comparisons — fine for 5 bars, fatal for 100,000. Merge sort in the template does it in n log n.", run: function() {} });
  return { lines, intro: "Bubble sort on [5, 3, 4, 1, 2]: every swap pushes the biggest remaining value to its final home.", steps };
};

// ---------- Binary search basics ----------
VIZ.fBinarySearch = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  const a = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19], target = 13;
  T(svg, 60, 34, "sorted array, target = 13", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 42, 90, a, { size: 42, gap: 6 });
  indexRow(svg, row, 156);
  const loP = ptr(svg, "lo", VC.accent, row.cells[0].cx, 172);
  const hiP = ptr(svg, "hi", VC.blue, row.cells[9].cx, 172);
  const midP = ptr(svg, "mid", VC.amber, row.cells[4].cx, 60);
  midP.g.setAttribute("transform", "translate(" + row.cells[4].cx + ",58)");
  const stat = T(svg, 280, 230, "", { size: 14, mono: true });
  const range = S("rect", { x: row.cells[0].bx - 4, y: 86, width: 48 * 10 + 2, height: 50, rx: 8, fill: "none", stroke: VC.accent, "stroke-width": 1, "stroke-dasharray": "4 4", opacity: 0.5 }, svg);
  anim(range);
  function setRange(lo, hi) {
    range.setAttribute("x", row.cells[lo].bx - 4);
    range.setAttribute("width", row.cells[hi].bx - row.cells[lo].bx + 42 + 8);
  }
  function deadUpto(lo, hi) {
    row.cells.forEach(function(c, i) {
      if (i < lo || i > hi) { c.rect.style.fill = VC.dead; c.rect.style.stroke = VC.line; c.label.setAttribute("fill", VC.faint); }
    });
  }
  function mark(i) {
    row.cells[i].rect.style.fill = VC.accentSoft; row.cells[i].rect.style.stroke = VC.accent;
  }
  const lines = [
    "int lo = 0, hi = a.size() - 1;",
    "while (lo <= hi) {",
    "    int mid = lo + (hi - lo) / 2;",
    "    if (a[mid] == target) return mid;",
    "    if (a[mid] < target) lo = mid + 1;",
    "    else hi = mid - 1;",
    "}"
  ];
  const steps = [
    { line: 2, cap: "mid = (0 + 9) / 2 = 4. a[4] = <b>9</b>.", run: function() { midP.g.setAttribute("transform", "translate(" + row.cells[4].cx + ",58)"); stat.textContent = "a[4] = 9"; mark(4); } },
    { line: 4, cap: "9 &lt; 13 — everything at mid and left is dead. lo jumps to 5. <b>Half the array gone in one check.</b>", run: function() { loP.moveTo(row.cells[5].cx); deadUpto(5, 9); setRange(5, 9); stat.textContent = "lo = 5"; } },
    { line: 2, cap: "mid = (5 + 9) / 2 = 7. a[7] = <b>15</b>.", run: function() { midP.g.setAttribute("transform", "translate(" + row.cells[7].cx + ",58)"); stat.textContent = "a[7] = 15"; mark(7); } },
    { line: 5, cap: "15 &gt; 13 — right half dies. hi drops to 6.", run: function() { hiP.moveTo(row.cells[6].cx); deadUpto(5, 6); setRange(5, 6); stat.textContent = "hi = 6"; } },
    { line: 2, cap: "mid = (5 + 6) / 2 = 5. a[5] = <b>11</b> &lt; 13. lo moves to 6.", run: function() { midP.g.setAttribute("transform", "translate(" + row.cells[5].cx + ",58)"); deadUpto(6, 6); loP.moveTo(row.cells[6].cx); setRange(6, 6); stat.textContent = "lo = 6"; } },
    { line: 3, cap: "mid = 6. a[6] = <b>13</b>. Found in 4 checks out of 10 items — a million items would take about 20.", run: function() { midP.g.setAttribute("transform", "translate(" + row.cells[6].cx + ",58)"); mark(6); stat.textContent = "return 6"; stat.setAttribute("fill", VC.accent); } }
  ];
  return { lines, intro: "Every check kills half of what is left. That is O(log n).", steps };
};

// ---------- Trees: BFS level order ----------
VIZ.fTrees = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "BFS — visit level by level, with a queue", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const pos = { 1: [280, 80], 2: [180, 150], 3: [380, 150], 4: [120, 220], 5: [240, 220], 6: [320, 220], 7: [440, 220] };
  const kids = { 1: [2, 3], 2: [4, 5], 3: [6, 7] };
  const edges = [];
  Object.keys(kids).forEach(function(p) {
    kids[p].forEach(function(c) {
      edges.push(S("line", { x1: pos[p][0], y1: pos[p][1], x2: pos[c][0], y2: pos[c][1], stroke: VC.line, "stroke-width": 1.5 }, svg));
    });
  });
  const nodes = {};
  Object.keys(pos).forEach(function(k) {
    const c = S("circle", { cx: pos[k][0], cy: pos[k][1], r: 20, fill: VC.card, stroke: VC.line, "stroke-width": 1.5 }, svg);
    anim(c);
    T(svg, pos[k][0], pos[k][1] + 5, k, { size: 14, mono: true });
    nodes[k] = c;
  });
  T(svg, 60, 290, "queue:", { size: 12, fill: VC.faint, anchor: "start" });
  const qT = T(svg, 110, 290, "", { size: 14, mono: true, anchor: "start", fill: VC.accent });
  const outT = T(svg, 300, 290, "", { size: 14, mono: true, anchor: "start", fill: VC.amber });
  const q = [], out = [];
  function visit(k) { nodes[k].style.fill = VC.accentSoft; nodes[k].style.stroke = VC.accent; }
  function paint() {
    qT.textContent = "[ " + q.join(", ") + " ]";
    outT.textContent = "visited: " + out.join(" ");
  }
  const lines = [
    "queue<TreeNode*> q; q.push(root);",
    "while (!q.empty()) {",
    "    auto* n = q.front(); q.pop();",
    "    visit(n);",
    "    if (n->left)  q.push(n->left);",
    "    if (n->right) q.push(n->right);",
    "}"
  ];
  const steps = [
    { line: 0, cap: "Start: root in the queue.", run: function() { q.push(1); paint(); } },
    { line: 3, cap: "Pop <b>1</b>, visit it.", run: function() { q.shift(); out.push(1); visit(1); paint(); } },
    { line: 4, cap: "Push its children: 2, 3.", run: function() { q.push(2, 3); paint(); } },
    { line: 3, cap: "Pop <b>2</b>, visit it.", run: function() { q.shift(); out.push(2); visit(2); paint(); } },
    { line: 4, cap: "Push 2's children: 4, 5. The queue is now one whole level.", run: function() { q.push(4, 5); paint(); } },
    { line: 3, cap: "Pop <b>3</b>, visit, push 6 and 7.", run: function() { q.shift(); out.push(3); visit(3); q.push(6, 7); paint(); } },
    { line: 3, cap: "Leaves pop one by one: 4, 5, 6, 7.", run: function() { q.length = 0; [4, 5, 6, 7].forEach(function(k) { out.push(k); visit(k); }); paint(); } },
    { line: 1, cap: "Order: <b>1 2 3 4 5 6 7</b> — perfectly level by level. That is BFS, and it is why queues exist.", run: function() {} }
  ];
  return { lines, intro: "Seven nodes, three levels, one queue. BFS never skips a level.", steps };
};

// ---------- Graphs: BFS on an adjacency list ----------
VIZ.fGraphs = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "BFS on a graph — the visited set is the lifeline", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const pos = { 0: [90, 110], 1: [210, 70], 2: [210, 170], 3: [340, 110], 4: [460, 110] };
  const adj = { 0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2, 4], 4: [3] };
  const drawn = {};
  Object.keys(adj).forEach(function(u) {
    adj[u].forEach(function(v) {
      const key = [Math.min(u, v), Math.max(u, v)].join("-");
      if (drawn[key]) return; drawn[key] = 1;
      S("line", { x1: pos[u][0], y1: pos[u][1], x2: pos[v][0], y2: pos[v][1], stroke: VC.line, "stroke-width": 1.5 }, svg);
    });
  });
  const nodes = {};
  Object.keys(pos).forEach(function(k) {
    const c = S("circle", { cx: pos[k][0], cy: pos[k][1], r: 19, fill: VC.card, stroke: VC.line, "stroke-width": 1.5 }, svg);
    anim(c);
    T(svg, pos[k][0], pos[k][1] + 5, k, { size: 13, mono: true });
    nodes[k] = c;
  });
  T(svg, 60, 262, "adj: 0->[1,2]  1->[0,3]  2->[0,3]  3->[1,2,4]  4->[3]", { size: 11, mono: true, fill: VC.faint, anchor: "start" });
  const qT = T(svg, 60, 292, "queue: [ ]", { size: 13, mono: true, anchor: "start", fill: VC.accent });
  const sT = T(svg, 330, 292, "seen: { }", { size: 13, mono: true, anchor: "start", fill: VC.amber });
  const q = [], seen = {};
  function paint() {
    qT.textContent = "queue: [ " + q.join(", ") + " ]";
    sT.textContent = "seen: { " + Object.keys(seen).join(", ") + " }";
  }
  function mark(k, col) {
    nodes[k].style.fill = col || VC.accentSoft;
    nodes[k].style.stroke = col === VC.dead ? VC.line : VC.accent;
  }
  const lines = [
    "q.push(0); seen[0] = true;",
    "while (!q.empty()) {",
    "    int u = q.front(); q.pop();",
    "    for (int v : adj[u])",
    "        if (!seen[v]) {",
    "            seen[v] = true;",
    "            q.push(v);",
    "        }",
    "}"
  ];
  const steps = [
    { line: 0, cap: "Push 0, mark seen immediately.", run: function() { q.push(0); seen[0] = 1; mark(0); paint(); } },
    { line: 2, cap: "Pop <b>0</b>. Neighbors 1 and 2 — both unseen, both join.", run: function() { q.shift(); q.push(1, 2); seen[1] = 1; seen[2] = 1; mark(1); mark(2); paint(); } },
    { line: 2, cap: "Pop <b>1</b>. Neighbors: 0 (seen — skip, the cycle dies here) and 3 (new).", run: function() { q.shift(); q.push(3); seen[3] = 1; mark(3); paint(); } },
    { line: 2, cap: "Pop <b>2</b>. Neighbors: 0 and 3, both already seen. Nothing to add.", run: function() { q.shift(); paint(); } },
    { line: 2, cap: "Pop <b>3</b>. Neighbor 4 is new — push and mark.", run: function() { q.shift(); q.push(4); seen[4] = 1; mark(4); paint(); } },
    { line: 2, cap: "Pop <b>4</b>. Its only neighbor 3 is seen. Queue empty — every node reached exactly once.", run: function() { q.shift(); paint(); } },
    { line: 4, cap: "<b>seen[] is what stops the 1-3-2-0-1 loop from spinning forever.</b> Mark at push time, always.", run: function() {} }
  ];
  return { lines, intro: "Graphs have cycles. The visited set is the difference between a walk and a loop.", steps };
};
