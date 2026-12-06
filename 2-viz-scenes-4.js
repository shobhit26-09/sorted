// sorted. — viz scenes: advanced (trie, union-find, segment tree, bits, greedy, 2D DP, dijkstra, topo sort)

// ---------- Trie: insert "cat" and "car", share the "ca" road ----------
VIZ.trie = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "inserting: cat, car", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const nodes = {
    root: { x: 100, y: 90, l: "root" },
    c: { x: 200, y: 90, l: "c" },
    a: { x: 300, y: 90, l: "a" },
    t: { x: 400, y: 60, l: "t" },
    r: { x: 400, y: 130, l: "r" }
  };
  const circles = {}, flags = {};
  Object.keys(nodes).forEach(function(k) {
    const n = nodes[k];
    circles[k] = S("circle", { cx: n.x, cy: n.y, r: 17, fill: VC.card, stroke: VC.line, "stroke-width": 1.4 }, svg);
    anim(circles[k]);
    T(svg, n.x, n.y + 4.5, n.l, { size: 13, mono: true });
    flags[k] = S("circle", { cx: n.x, cy: n.y, r: 23, fill: "none", stroke: VC.accent, "stroke-width": 2, opacity: 0 }, svg);
  });
  function edge(a, b) {
    const e = S("line", { x1: nodes[a].x, y1: nodes[a].y, x2: nodes[b].x, y2: nodes[b].y, stroke: VC.faint, "stroke-width": 1.4 }, svg);
    anim(e);
    return e;
  }
  const e1 = edge("root", "c"), e2 = edge("c", "a");
  const e3 = edge("a", "t"), e4 = edge("a", "r");
  const flagNote = T(svg, 400, 175, "", { size: 11, fill: VC.accent });
  const walk = S("circle", { cx: 100, cy: 90, r: 7, fill: VC.amber, opacity: 0 }, svg);
  anim(walk);
  function go(k) { walk.setAttribute("cx", nodes[k].x); walk.setAttribute("cy", nodes[k].y); }
  function faint(el, on) { el.setAttribute("opacity", on ? 0.15 : 1); }
  const lines = [
    "if (!cur->ch[i]) cur->ch[i] = new TrieNode();",
    "cur = cur->ch[i];",
    "cur->end = true;"
  ];
  const steps = [
    { line: 0, cap: "Insert <b>cat</b>: root has no 'c' road, so build one.", run: function() { walk.style.opacity = 1; go("c"); } },
    { line: 1, cap: "Walk down. No 'a' road either — build and walk again.", run: function() { go("a"); } },
    { line: 2, cap: "'t' built. End of the word: plant the flag.", run: function() { go("t"); flags.t.setAttribute("opacity", 1); flagNote.textContent = "end of \"cat\""; } },
    { line: 0, cap: "Insert <b>car</b>: the c-a road already exists. <b>Reuse it</b> — that sharing is the whole point.", run: function() { go("a"); flagNote.textContent = ""; flags.r.setAttribute("opacity", 0); } },
    { line: 2, cap: "Only the 'r' branch is new. One node, done.", run: function() { go("r"); flags.r.setAttribute("opacity", 1); flagNote.textContent = "end of \"car\""; } },
    { line: 1, cap: "Search <b>cap</b>: c-a exists, then no 'p' road — false, instantly. A hashset can't answer prefix questions at all.", run: function() { go("a"); flags.r.setAttribute("opacity", 0); flagNote.textContent = ""; } }
  ];
  return { lines, intro: "Two words, one shared road. Watch 'cat' and 'car' move in.", steps };
};

// ---------- Union-Find: clubs merge, path compression flattens ----------
VIZ.unionFind = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 34, "edges: (0,1) (2,3) (1,3)  then find(0) vs find(2)", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const pos = [{ x: 90, y: 240 }, { x: 190, y: 240 }, { x: 330, y: 240 }, { x: 430, y: 240 }, { x: 260, y: 130 }];
  const labels = ["0", "1", "2", "3", "root"];
  const circles = pos.map(function(p, i) {
    const c = S("circle", { cx: p.x, cy: p.y, r: 18, fill: VC.card, stroke: VC.line, "stroke-width": 1.4 }, svg);
    anim(c);
    T(svg, p.x, p.y + 4.5, labels[i], { size: 13, mono: true });
    return c;
  });
  const arrows = [];
  function arrow(a, b, color) {
    const l = S("line", {
      x1: pos[a].x, y1: pos[a].y - 18, x2: pos[b].x, y2: pos[b].y + 18,
      stroke: color || VC.blue, "stroke-width": 2, "marker-end": "url(#ufw)"
    }, svg);
    anim(l);
    arrows.push(l);
    return l;
  }
  const defs = S("defs", {}, svg);
  const mk = S("marker", { id: "ufw", markerWidth: 8, markerHeight: 8, refX: 6, refY: 3, orient: "auto" }, defs);
  S("path", { d: "M0,0 L6,3 L0,6 Z", fill: VC.blue }, mk);
  const note = T(svg, 60, 296, "", { size: 12, fill: VC.accent, anchor: "start" });
  let A = [];
  function clearArrows() { A.forEach(function(l) { l.remove(); }); A = []; }
  function hi(i, on) { circles[i].setAttribute("stroke", on ? VC.amber : VC.line); circles[i].setAttribute("stroke-width", on ? 2.4 : 1.4); }
  const lines = [
    "unite(0, 1);  // 1 reports to 0",
    "unite(2, 3);  // 3 reports to 2",
    "unite(1, 3);  // club {0,1} swallows {2,3}",
    "p[x] = find(p[x]);  // path compression"
  ];
  const steps = [
    { line: 0, cap: "Everyone starts solo. <b>unite(0,1)</b>: 1's boss becomes 0.", run: function() { clearArrows(); A.push(arrow(1, 0)); note.textContent = ""; } },
    { line: 1, cap: "<b>unite(2,3)</b>: same thing on the other side.", run: function() { A.push(arrow(3, 2)); } },
    { line: 2, cap: "<b>unite(1,3)</b>: find both roots (0 and 2), hang the smaller tree under the bigger. One club of four.", run: function() { A.push(arrow(2, 0)); note.textContent = "root of 3 is now 0 — two hops"; } },
    { line: 3, cap: "<b>find(3)</b> walks 3->2->0 and path-compresses: 3 now points straight at the root. Future finds are one hop.", run: function() { A[1].remove(); A.splice(1, 1); A.push(arrow(3, 0)); hi(3, true); hi(0, true); note.textContent = "3 -> 0 directly. nearly O(1) forever after."; } }
  ];
  return { lines, intro: "Four elements, three unions. Watch the club merge and flatten.", steps };
};

// ---------- Segment tree: update one leaf, only its path to the root changes ----------
VIZ.segTree = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  T(svg, 60, 34, "sum tree over 8 elements — update a[3] = 10", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const xs = [70, 160, 250, 340, 430, 520];
  // leaves: 8 boxes at y=250; internal nodes above
  const leafX = [60, 122, 184, 246, 308, 370, 432, 494];
  const leaves = leafX.map(function(x, i) {
    const r = S("rect", { x: x - 24, y: 240, width: 48, height: 34, rx: 6, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r);
    const t = T(svg, x, 261, String([2, 5, 1, 4, 6, 3, 0, 7][i]), { size: 13, mono: true });
    return { r, t, v: [2, 5, 1, 4, 6, 3, 0, 7][i] };
  });
  function node(x, y, w, label) {
    const r = S("rect", { x: x - w / 2, y: y - 15, width: w, height: 30, rx: 6, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r);
    const t = T(svg, x, y + 5, label, { size: 12, mono: true });
    return { r, t };
  }
  // level 1 pairs, level 2 quads, root
  const p1 = [node(91, 190, 70, "7"), node(215, 190, 70, "5"), node(339, 190, 70, "9"), node(463, 190, 70, "7")];
  const p2 = [node(153, 130, 80, "12"), node(401, 130, 80, "16")];
  const root = node(277, 70, 90, "28");
  function wire(ax, ay, bx, by) { S("line", { x1: ax, y1: ay, x2: bx, y2: by, stroke: VC.line, "stroke-width": 1.1 }, svg); }
  leafX.forEach(function(x, i) { wire(x, 240, [91, 91, 215, 215, 339, 339, 463, 463][i], 205); });
  p1.forEach(function(p, i) { wire([91, 215, 339, 463][i], 175, i < 2 ? 153 : 401, 145); });
  wire(153, 115, 277, 85); wire(401, 115, 277, 85);
  function mark(o, on) { o.r.setAttribute("stroke", on ? VC.amber : VC.line); o.r.setAttribute("stroke-width", on ? 2.4 : 1.2); }
  const note = T(svg, 60, 310, "", { size: 12, fill: VC.accent, anchor: "start" });
  const lines = [
    "if (lo == hi) { t[v] = val; return; }",
    "if (i <= mid) update(2*v, ...); else update(2*v+1, ...);",
    "t[v] = t[2*v] + t[2*v+1];   // re-merge on the way up"
  ];
  const steps = [
    { line: 0, cap: "a[3] becomes 10. Only the leaf holding index 3 changes first.", run: function() { leaves[3].t.textContent = "10"; mark(leaves[3], true); note.textContent = "1 node touched"; } },
    { line: 1, cap: "Walk up the path: the pair covering [2..3] re-merges: 1 + 10 = 11.", run: function() { p1[1].t.textContent = "11"; mark(p1[1], true); note.textContent = "2 nodes touched"; } },
    { line: 2, cap: "The quad [0..3] re-merges: 7 + 11 = 18.", run: function() { p2[0].t.textContent = "18"; mark(p2[0], true); note.textContent = "3 nodes touched"; } },
    { line: 2, cap: "The root re-merges: 18 + 16 = 34. Total work: <b>4 nodes, log2(8) + 1</b>. A prefix-sum array would have rebuilt 5 entries — and it gets worse as n grows.", run: function() { root.t.textContent = "34"; mark(root, true); note.textContent = "log n nodes. done."; } }
  ];
  return { lines, intro: "Change one element. Only its path to the root re-merges.", steps };
};

// ---------- Bits: XOR cancels pairs ----------
VIZ.bits = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 300", width: "100%" }, canvas);
  T(svg, 60, 34, "single number: XOR everything — pairs cancel", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const vals = [4, 1, 2, 1, 2];
  const row = boxRow(svg, 60, 80, vals, { size: 52 });
  indexRow(svg, row, 152);
  const acc = S("rect", { x: 430, y: 80, width: 80, height: 52, rx: 8, fill: VC.dead, stroke: VC.line, "stroke-width": 1.4 }, svg);
  T(svg, 470, 70, "x (running XOR)", { size: 10, fill: VC.faint });
  const accT = T(svg, 470, 111, "0", { size: 16, mono: true, bold: true, fill: VC.accent });
  anim(accT);
  const bits = T(svg, 470, 150, "000", { size: 11, mono: true, fill: VC.dim });
  const p = ptr(svg, "i", VC.amber, row.cells[0].cx, 165);
  p.hide();
  const note = T(svg, 60, 230, "", { size: 12, fill: VC.accent, anchor: "start" });
  const caps = [
    "x = 0. XOR with 0 changes nothing — that is why we start here.",
    "4 walks in alone. x = 4.",
    "1 joins. x = 4 ^ 1 = 5.",
    "2 joins. x = 5 ^ 2 = 7.",
    "The second 1 <b>cancels</b> the first: 7 ^ 1 = 6... watch the bits: 111 ^ 001 = 110.",
    "The second 2 cancels too: 110 ^ 010 = 100. <b>Only 4 survives.</b> No hashmap, O(1) space."
  ];
  const accs = [0, 4, 5, 7, 6, 4];
  const lines = ["for (int v : a) x ^= v;"];
  const steps = caps.map(function(cap, i) {
    return { line: 0, cap: cap, run: function() {
      p.show();
      if (i > 0) p.moveTo(row.cells[Math.min(i - 1, 4)].cx);
      accT.textContent = String(accs[i]);
      bits.textContent = (accs[i] >>> 0).toString(2).padStart(3, "0");
      note.textContent = i === 5 ? "answer: 4" : "";
    } };
  });
  return { lines, intro: "Five numbers, two pairs, one loner. XOR finds the loner.", steps };
};

// ---------- Greedy: Jump Game reach ----------
VIZ.greedy = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 300", width: "100%" }, canvas);
  T(svg, 60, 34, "jump game: [2, 3, 1, 1, 4] — track the farthest reach", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const a = [2, 3, 1, 1, 4];
  const row = boxRow(svg, 60, 80, a, { size: 56 });
  indexRow(svg, row, 156);
  const reachBar = S("rect", { x: 60, y: 175, width: 0, height: 10, rx: 5, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1 }, svg);
  anim(reachBar, 600);
  const reachT = T(svg, 60, 205, "reach = 0", { size: 13, mono: true, fill: VC.accent, anchor: "start" });
  const p = ptr(svg, "i", VC.amber, row.cells[0].cx, 60);
  p.hide();
  const cw = row.s + row.gap;
  function setReach(idx) {
    reachBar.setAttribute("width", Math.max(0, (idx + 1) * cw - row.gap));
    reachT.textContent = "reach = " + idx;
  }
  const note = T(svg, 60, 245, "", { size: 12, fill: VC.dim, anchor: "start" });
  const lines = [
    "if (i > reach) return false;",
    "reach = max(reach, i + a[i]);"
  ];
  const data = [
    { i: 0, r: 2, cap: "i = 0, a[0] = 2: from here we can reach index 2. reach = 2." },
    { i: 1, r: 4, cap: "i = 1 is inside reach. a[1] = 3 jumps to 4 — <b>reach extends to the last index</b>." },
    { i: 2, r: 4, cap: "i = 2, 3: both inside reach, nothing new. We never decided where to land — the gauge just stayed full." },
    { i: 4, r: 4, cap: "reach >= last index: <b>done, true.</b> One pass, no backtracking, no DP table." }
  ];
  const steps = data.map(function(d) {
    return { line: d.i === 0 ? 1 : (d.i === 4 ? 0 : 1), cap: d.cap, run: function() {
      p.show(); p.moveTo(row.cells[d.i].cx); setReach(d.r);
      note.textContent = d.i === 4 ? "O(n) time, O(1) space" : "";
    } };
  });
  return { lines, intro: "Never pick a stone. Just keep the fuel gauge full.", steps };
};

// ---------- 2D DP: edit distance grid fills up ----------
VIZ.dpGrid = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  T(svg, 60, 30, 'edit distance: "horse" -> "ros"', { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const A = " horse", B = " ros";
  const x0 = 110, y0 = 60, cs = 52;
  // header row/col
  for (let j = 0; j < B.length; j++) T(svg, x0 + j * cs + cs / 2, y0 - 18, "'" + B[j] + "'", { size: 12, mono: true, fill: VC.dim });
  for (let i = 0; i < A.length; i++) T(svg, x0 - 24, y0 + i * cs + cs / 2 + 4, "'" + A[i] + "'", { size: 12, mono: true, fill: VC.dim });
  const cells = [];
  for (let i = 0; i < A.length; i++) {
    cells.push([]);
    for (let j = 0; j < B.length; j++) {
      const r = S("rect", { x: x0 + j * cs, y: y0 + i * cs, width: cs - 4, height: cs - 4, rx: 6, fill: VC.card, stroke: VC.line, "stroke-width": 1.1 }, svg);
      anim(r);
      const t = T(svg, x0 + j * cs + (cs - 4) / 2, y0 + i * cs + (cs - 4) / 2 + 4.5, "", { size: 13, mono: true });
      cells[i].push({ r, t });
    }
  }
  const sol = [
    [0, 1, 2, 3],
    [1, 1, 2, 3],
    [2, 2, 1, 2],
    [3, 3, 2, 2],
    [4, 3, 3, 2],
    [5, 4, 3, 3]
  ];
  function fill(i, j, hi) {
    cells[i][j].t.textContent = String(sol[i][j]);
    cells[i][j].r.setAttribute("stroke", hi ? VC.amber : VC.line);
    cells[i][j].r.setAttribute("stroke-width", hi ? 2.4 : 1.1);
  }
  const note = T(svg, 430, 90, "", { size: 12, fill: VC.accent, anchor: "start", width: 110 });
  const lines = [
    "if (a[i-1] == b[j-1]) dp[i][j] = dp[i-1][j-1];",
    "else dp[i][j] = 1 + min(replace, delete, insert);"
  ];
  const steps = [
    { line: 0, cap: "Row 0 and column 0 are the base cases: aligning with an empty string costs its length.", run: function() { for (let i = 0; i < 6; i++) fill(i, 0, false); for (let j = 0; j < 4; j++) fill(0, j, false); } },
    { line: 0, cap: "'h' vs 'r': no match — 1 + min(replace, delete, insert) = 1.", run: function() { fill(1, 1, true); } },
    { line: 0, cap: "'o' meets 'o': free match, take the diagonal. Cell (2,2) = 1.", run: function() { fill(1, 2, false); fill(1, 3, false); fill(2, 1, false); fill(2, 2, true); } },
    { line: 0, cap: "'r' meets 'r': another free diagonal.", run: function() { fill(2, 3, false); fill(3, 1, false); fill(3, 2, false); fill(3, 3, true); } },
    { line: 1, cap: "The grid fills from smaller prefixes to bigger ones — every cell only reads cells already done.", run: function() { fill(4, 1, false); fill(4, 2, false); fill(4, 3, false); fill(5, 1, false); fill(5, 2, false); } },
    { line: 1, cap: "Last cell: <b>3</b>. Delete 'h', delete 'o'... wait — the grid says: sub 'h'->'r', delete 'r'... the path reads back 3 edits. That is the answer.", run: function() { fill(5, 3, true); note.textContent = "answer: 3"; } }
  ];
  return { lines, intro: "dp[i][j] = cost of aligning the first i of A with the first j of B.", steps };
};

// ---------- Dijkstra: relax from the cheapest pending node ----------
VIZ.dijkstra = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  T(svg, 60, 32, "find shortest 0 -> 4. edges labeled with cost", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const P = { 0: { x: 90, y: 170 }, 1: { x: 220, y: 80 }, 2: { x: 220, y: 250 }, 3: { x: 360, y: 120 }, 4: { x: 470, y: 200 } };
  const E = [[0, 1, 2], [0, 2, 6], [1, 3, 3], [2, 3, 1], [3, 4, 2], [2, 4, 9]];
  const edgeEls = E.map(function(e) {
    const l = S("line", { x1: P[e[0]].x, y1: P[e[0]].y, x2: P[e[1]].x, y2: P[e[1]].y, stroke: VC.line, "stroke-width": 1.6 }, svg);
    anim(l);
    T(svg, (P[e[0]].x + P[e[1]].x) / 2, (P[e[0]].y + P[e[1]].y) / 2 - 8, String(e[2]), { size: 12, mono: true, fill: VC.faint });
    return l;
  });
  const dist = { 0: 0, 1: Infinity, 2: Infinity, 3: Infinity, 4: Infinity };
  const distT = {}, circs = {};
  Object.keys(P).forEach(function(k) {
    circs[k] = S("circle", { cx: P[k].x, cy: P[k].y, r: 20, fill: VC.card, stroke: VC.line, "stroke-width": 1.5 }, svg);
    anim(circs[k]);
    T(svg, P[k].x, P[k].y + 4.5, k, { size: 13, mono: true, bold: true });
    distT[k] = T(svg, P[k].x, P[k].y - 30, k === "0" ? "0" : "inf", { size: 12, mono: true, fill: VC.accent });
  });
  function setD(k, v) { distT[k].textContent = v === Infinity ? "inf" : String(v); }
  function fin(k) { circs[k].setAttribute("stroke", VC.accent); circs[k].setAttribute("stroke-width", 2.6); }
  function pend(k) { circs[k].setAttribute("stroke", VC.amber); circs[k].setAttribute("stroke-width", 2.4); }
  const lines = [
    "pop cheapest pending node — its dist is final",
    "if (dist[u] + w < dist[v]) relax"
  ];
  const steps = [
    { line: 0, cap: "Pop 0 (dist 0, final). Relax: 1 becomes 2, 2 becomes 6.", run: function() { fin("0"); setD("1", 2); setD("2", 6); pend("1"); } },
    { line: 0, cap: "Cheapest pending is 1 (2). <b>Final.</b> Relax through it: 3 becomes 2 + 3 = 5.", run: function() { fin("1"); setD("3", 5); pend("3"); } },
    { line: 1, cap: "Cheapest pending is 3 (5)? No — 2 sits at 6, 3 at 5: pop 3. Relax: 4 = 5 + 2 = 7.", run: function() { fin("3"); setD("4", 7); pend("4"); } },
    { line: 1, cap: "Pop 4 (7) — final. Note node 2 at 6 got popped later even though it was relaxed first: <b>the heap always picks cheapest-so-far, never insertion order.</b>", run: function() { fin("4"); } },
    { line: 1, cap: "Path: 0 -> 1 -> 3 -> 4, cost 7. The direct-ish route through 2 (6 + 9) never stood a chance.", run: function() { setD("2", 6); edgeEls[0].setAttribute("stroke", VC.accent); edgeEls[2].setAttribute("stroke", VC.accent); edgeEls[4].setAttribute("stroke", VC.accent); } }
  ];
  return { lines, intro: "A weighted graph. The wave extends from the cheapest frontier, always.", steps };
};

// ---------- Topological sort: Kahn's peeling ----------
VIZ.topoSort = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  T(svg, 60, 32, "courses: 0,1 -> 2 ; 1 -> 3 ; 2,3 -> 4", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const P = { 0: { x: 90, y: 90 }, 1: { x: 90, y: 230 }, 2: { x: 260, y: 90 }, 3: { x: 260, y: 230 }, 4: { x: 430, y: 160 } };
  const E = [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4]];
  const edgeEls = E.map(function(e) {
    const l = S("line", { x1: P[e[0]].x + 20, y1: P[e[0]].y, x2: P[e[1]].x - 20, y2: P[e[1]].y, stroke: VC.faint, "stroke-width": 1.6 }, svg);
    anim(l);
    return l;
  });
  const indeg = { 0: 0, 1: 0, 2: 2, 3: 1, 4: 2 };
  const circs = {}, inT = {};
  Object.keys(P).forEach(function(k) {
    circs[k] = S("circle", { cx: P[k].x, cy: P[k].y, r: 20, fill: VC.card, stroke: VC.line, "stroke-width": 1.5 }, svg);
    anim(circs[k]);
    T(svg, P[k].x, P[k].y + 4.5, k, { size: 13, mono: true, bold: true });
    inT[k] = T(svg, P[k].x + 28, P[k].y - 14, "in:" + indeg[k], { size: 10, mono: true, fill: VC.faint, anchor: "start" });
  });
  const orderT = T(svg, 60, 296, "order: ", { size: 14, mono: true, fill: VC.accent, anchor: "start" });
  let order = [];
  function setIn(k, v) { inT[k].textContent = "in:" + v; }
  function take(k) { circs[k].setAttribute("stroke", VC.accent); circs[k].setAttribute("stroke-width", 2.6); order.push(k); orderT.textContent = "order: " + order.join(" -> "); }
  const lines = [
    "push every in-degree-0 node",
    "pop u, decrement neighbors, enqueue new zeros",
    "output n nodes? done : cycle"
  ];
  const steps = [
    { line: 0, cap: "0 and 1 need nothing. Both go in the queue.", run: function() { circs["0"].setAttribute("stroke", VC.amber); circs["1"].setAttribute("stroke", VC.amber); } },
    { line: 1, cap: "Take 0. Its only dependent is 2: in-degree 2 -> 1.", run: function() { take("0"); setIn("2", 1); } },
    { line: 1, cap: "Take 1. 2 drops to 0 (unblocked!), 3 drops to 0 too.", run: function() { take("1"); setIn("2", 0); setIn("3", 0); circs["2"].setAttribute("stroke", VC.amber); circs["3"].setAttribute("stroke", VC.amber); } },
    { line: 1, cap: "Take 2, then 3. Each peels 4's in-degree down: 2 -> 1 -> 0.", run: function() { take("2"); setIn("4", 1); take("3"); setIn("4", 0); circs["4"].setAttribute("stroke", VC.amber); } },
    { line: 2, cap: "Take 4. All 5 nodes out — <b>no cycle</b>. If the order came up short, a cycle would be holding the rest hostage.", run: function() { take("4"); } }
  ];
  return { lines, intro: "Always grab the course with nothing left blocking it.", steps };
};
