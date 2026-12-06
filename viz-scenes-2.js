// sorted. — viz scenes: binary search, linked list reversal, monotonic stack, intervals

VIZ.binarySearch = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  const a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target = 23;
  T(svg, 50, 30, "sorted, 10 elements, target = 23", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 50, 66, a, { size: 40, gap: 6 });
  indexRow(svg, row, 124);
  const lo = ptr(svg, "lo", VC.accent, row.cells[0].cx, 140);
  const mid = ptr(svg, "mid", VC.amber, row.cells[0].cx, 140);
  const hi = ptr(svg, "hi", VC.blue, row.cells[9].cx, 140);
  const midT = T(svg, 430, 60, "", { size: 14, mono: true });
  function kill(a0, a1) {
    for (let i = a0; i <= a1; i++) { row.cells[i].rect.style.fill = VC.dead; row.cells[i].label.style.opacity = .25; }
  }
  function hotMid(i) { row.cells[i].rect.style.stroke = VC.amber; row.cells[i].rect.setAttribute("stroke-width", 2.2); }
  function calm(i) { row.cells[i].rect.style.stroke = VC.line; row.cells[i].rect.setAttribute("stroke-width", 1.2); }
  const lines = [
    "int lo = 0, hi = n - 1;",
    "while (lo <= hi) {",
    "    int mid = lo + (hi - lo) / 2;",
    "    if (a[mid] == target) return mid;",
    "    else if (a[mid] < target) lo = mid + 1;",
    "    else hi = mid - 1;",
    "}",
    "return -1;   // or lo, for insert position"
  ];
  const steps = [
    { line: 0, cap: "lo = 0, hi = 9. The whole world is in play.", run() { lo.moveTo(row.cells[0].cx); hi.moveTo(row.cells[9].cx); mid.hide(); } },
    { line: 2, cap: "mid = (0 + 9) / 2 = <b>4</b>. a[4] = 16.", run() { mid.show(); mid.moveTo(row.cells[4].cx); hotMid(4); midT.textContent = "a[4] = 16"; } },
    { line: 4, cap: "16 &lt; 23, so everything &le; mid is dead. Half the array, gone. <b>lo = 5.</b>", run() { kill(0, 4); calm(4); lo.moveTo(row.cells[5].cx); } },
    { line: 2, cap: "mid = (5 + 9) / 2 = <b>7</b>. a[7] = 56.", run() { mid.moveTo(row.cells[7].cx); hotMid(7); midT.textContent = "a[7] = 56"; } },
    { line: 5, cap: "56 &gt; 23, so everything &ge; mid is dead. <b>hi = 6.</b>", run() { kill(7, 9); calm(7); hi.moveTo(row.cells[6].cx); } },
    { line: 2, cap: "mid = (5 + 6) / 2 = <b>5</b>. a[5] = 23.", run() { mid.moveTo(row.cells[5].cx); hotMid(5); midT.textContent = "a[5] = 23"; } },
    { line: 3, cap: "<b>23 == 23.</b> Three looks in ten million would take ~24. That is O(log n).", run() {
      row.cells[5].rect.style.fill = VC.accentSoft; row.cells[5].rect.style.stroke = VC.accent; midT.setAttribute("fill", VC.accent);
    } }
  ];
  return { lines, intro: "Every comparison kills half of what is left. Watch the gray spread.", steps };
};

VIZ.reverseList = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  const vals = [1, 2, 3, 4], y = 120, w = 56, gap = 76, x0 = 70;
  T(svg, 60, 40, "reverse 1 → 2 → 3 → 4 in place", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const nodes = vals.map(function(v, i) {
    const x = x0 + i * (w + gap);
    const g = S("g", {}, svg);
    S("rect", { x, y, width: w, height: 38, rx: 9, fill: VC.card, stroke: VC.line, "stroke-width": 1.4 }, g);
    T(g, x + w / 2, y + 25, String(v), { size: 16, mono: true, bold: true });
    T(g, x + w / 2, y + 56, "node " + i, { size: 9.5, fill: VC.faint });
    return { x, g };
  });
  T(svg, x0 + 4 * (w + gap) + 12, y + 25, "null", { size: 12, fill: VC.faint, mono: true, anchor: "start" });
  const edgeG = S("g", {}, svg);
  function arrow(x1, y1, x2, y2, color) {
    const l = S("line", { x1, y1, x2, y2, stroke: color || VC.dim, "stroke-width": 2 }, edgeG);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const ax = x2, ay = y2;
    S("path", { d: "M " + ax + " " + ay + " L " + (ax - 8 * Math.cos(ang - .45)) + " " + (ay - 8 * Math.sin(ang - .45)) + " L " + (ax - 8 * Math.cos(ang + .45)) + " " + (ay - 8 * Math.sin(ang + .45)) + " Z", fill: color || VC.dim }, edgeG);
    return l;
  }
  let edges = [[0, 1], [1, 2], [2, 3]];
  function drawEdges() {
    edgeG.innerHTML = "";
    edges.forEach(function(e) {
      const i = e[0], j = e[1];
      const from = nodes[i];
      if (j === null) {
        arrow(from.x + w / 2, y + 38, from.x + w / 2, y + 66, VC.faint);
        T(edgeG, from.x + w / 2 + 8, y + 80, "null", { size: 10, fill: VC.faint, mono: true, anchor: "start" });
      } else {
        const to = nodes[j];
        const x1 = j > i ? from.x + w : from.x;
        const x2 = j > i ? to.x : to.x + w;
        arrow(x1, y + 19, x2, y + 19, VC.dim);
      }
    });
  }
  drawEdges();
  const tags = {};
  function tag(name, color) {
    const g = S("g", {}, svg); anim(g);
    S("rect", { x: -22, y: -12, width: 44, height: 20, rx: 6, fill: "none", stroke: color, "stroke-width": 1.4 }, g);
    T(g, 0, 3, name, { size: 11, bold: true, fill: color, mono: true });
    tags[name] = g;
    return g;
  }
  tag("prev", VC.faint); tag("curr", VC.accent); tag("next", VC.blue);
  function placeTag(name, nodeIdx) {
    const g = tags[name];
    if (nodeIdx === null) { g.style.opacity = 0; return; }
    g.style.opacity = 1;
    g.setAttribute("transform", "translate(" + (nodes[nodeIdx].x + w / 2) + "," + (y - 24) + ")");
  }
  placeTag("prev", null); placeTag("curr", 0); placeTag("next", null);
  function setEdge(i, j) {
    edges = edges.filter(function(e) { return e[0] !== i; });
    edges.push([i, j]);
    drawEdges();
  }
  function hotNode(i, color) {
    const r = nodes[i].g.querySelector("rect");
    r.style.stroke = color; r.setAttribute("stroke-width", 2.4);
  }
  function calmAll() { nodes.forEach(function(n) { const r = n.g.querySelector("rect"); r.style.stroke = VC.line; r.setAttribute("stroke-width", 1.4); }); }
  const lines = [
    "ListNode* prev = nullptr;",
    "ListNode* curr = head;",
    "while (curr) {",
    "    ListNode* next = curr->next;   // save before you break",
    "    curr->next = prev;             // the flip",
    "    prev = curr;",
    "    curr = next;",
    "}",
    "return prev;   // old tail is the new head"
  ];
  const steps = [
    { line: 1, cap: "prev = null, curr = node 0. Three pointers do everything.", run() {} }
  ];
  const flips = [[0, null], [1, 0], [2, 1], [3, 2]];
  flips.forEach(function(f, it) {
    const i = f[0], to = f[1], nxt = i + 1 < 4 ? i + 1 : null;
    steps.push({ line: 3, cap: "<b>Save next</b> = " + (nxt === null ? "null" : "node " + nxt) + ". After the flip, this is the only way forward.", run() {
      calmAll(); placeTag("curr", i); placeTag("next", nxt); hotNode(i, VC.accent); if (nxt !== null) hotNode(nxt, VC.blue);
    } });
    steps.push({ line: 4, cap: "<b>The flip:</b> node " + i + " now points to " + (to === null ? "null" : "node " + to) + ".", run() { setEdge(i, to); } });
    steps.push({ line: 6, cap: "Everyone advances: prev = node " + i + ", curr = " + (nxt === null ? "<b>null</b> (loop ends)" : "node " + nxt) + ".", run() {
      placeTag("prev", i); placeTag("next", null); calmAll(); if (nxt !== null) placeTag("curr", nxt); else placeTag("curr", null);
    } });
  });
  steps.push({ line: 8, cap: "Return prev. The list reads <b>4 → 3 → 2 → 1</b>. Five lines, O(1) space.", run() {
    calmAll(); nodes.forEach(function(n, i) { const r = n.g.querySelector("rect"); r.style.stroke = i === 3 ? VC.accent : VC.line; });
  } });
  return { lines, intro: "Save next, flip the arrow, advance everyone. Watch each arrow turn around.", steps };
};

VIZ.dailyTemp = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 340", width: "100%" }, canvas);
  const t = [73, 74, 75, 71, 69, 72, 76];
  const base = 290, bw = 38, gap = 14, x0 = 56;
  T(svg, 50, 28, "temps = [73, 74, 75, 71, 69, 72, 76] — days until warmer", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const bars = t.map(function(v, i) {
    const h = (v - 62) * 8;
    const x = x0 + i * (bw + gap);
    const r = S("rect", { x, y: base - h, width: bw, height: h, rx: 5, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(r);
    T(svg, x + bw / 2, base - h - 8, String(v), { size: 11, mono: true, fill: VC.dim });
    T(svg, x + bw / 2, base + 16, String(i), { size: 10, mono: true, fill: VC.faint });
    return { r, x, h, ansT: null };
  });
  const stackLbl = T(svg, 430, 60, "stack", { size: 12, fill: VC.faint });
  const stackG = S("g", {}, svg);
  let stack = [];
  function drawStack() {
    stackG.innerHTML = "";
    stack.forEach(function(idx, k) {
      const yy = 270 - k * 30;
      const g = S("g", {}, stackG);
      S("rect", { x: 424, y: yy - 18, width: 64, height: 24, rx: 6, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1 }, g);
      T(g, 456, yy - 2, "i=" + idx + " (" + t[idx] + ")", { size: 11, mono: true });
    });
    if (!stack.length) T(stackG, 456, 280, "empty", { size: 11, fill: VC.faint });
  }
  drawStack();
  function setAns(j, v) {
    const b = bars[j];
    if (b.ansT) b.ansT.textContent = "";
    b.ansT = T(svg, b.x + bw / 2, base - b.h - 24, "+" + v, { size: 13, bold: true, fill: VC.accent, mono: true });
    b.r.style.stroke = VC.accent; b.r.setAttribute("stroke-width", 2);
  }
  const lines = [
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
  ];
  const trace = [
    { i: 0, pops: [] },
    { i: 1, pops: [0] },
    { i: 2, pops: [1] },
    { i: 3, pops: [] },
    { i: 4, pops: [] },
    { i: 5, pops: [4, 3] },
    { i: 6, pops: [5, 2] }
  ];
  const steps = [];
  trace.forEach(function(e) {
    steps.push({ line: 2, cap: "Day " + e.i + ": <b>" + t[e.i] + "</b>.", run() {
      bars[e.i].r.style.fill = VC.accentSoft;
    } });
    e.pops.forEach(function(j) {
      steps.push({ line: 5, cap: t[e.i] + " &gt; " + t[j] + " — day " + j + " waited " + (e.i - j) + " day(s) for this. <b>ans[" + j + "] = " + (e.i - j) + "</b>, pop.", run() {
        setAns(j, e.i - j); stack = stack.filter(function(x) { return x !== j; }); drawStack();
      } });
    });
    steps.push({ line: 7, cap: "Day " + e.i + " joins the stack and waits its turn.", run() {
      stack.push(e.i); drawStack();
    } });
  });
  steps.push({ line: 9, cap: "Day 6 never finds warmer — stays on the stack, answer 0. <b>ans = [1,1,4,2,1,1,0].</b> Every index pushed once, popped once: O(n).", run() {} });
  return { lines, intro: "The stack holds everyone still waiting for a warmer day, coldest hopes at the top.", steps };
};

VIZ.intervals = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  T(svg, 50, 28, "merge overlapping intervals", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  function X(v) { return 60 + v * 23; }
  S("line", { x1: X(0) - 10, y1: 178, x2: X(19) + 10, y2: 178, stroke: VC.line, "stroke-width": 1.4 }, svg);
  for (let v = 0; v <= 19; v += 3) T(svg, X(v), 194, String(v), { size: 9.5, fill: VC.faint, mono: true });
  const raw = [[1, 3], [8, 10], [2, 6], [15, 18]];
  const lanes = [58, 84, 110, 136];
  const bars = raw.map(function(iv, i) {
    const g = S("g", {}, svg); anim(g, 450);
    const r = S("rect", { x: X(iv[0]), y: lanes[i], width: X(iv[1]) - X(iv[0]), height: 20, rx: 9, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1.2 }, g);
    const tx = T(g, (X(iv[0]) + X(iv[1])) / 2, lanes[i] + 14, "[" + iv[0] + "," + iv[1] + "]", { size: 10.5, mono: true });
    return { g, r, tx, iv };
  });
  const outLbl = T(svg, 50, 236, "merged output", { size: 12, fill: VC.faint, anchor: "start" });
  const outG = S("g", {}, svg);
  const outs = [];
  function pushOut(a, b) {
    const g = S("g", { opacity: 0 }, outG); anim(g);
    const yy = 252 + outs.length * 0;
    const r = S("rect", { x: X(a), y: yy, width: X(b) - X(a), height: 22, rx: 10, fill: "rgba(52,211,153,.35)", stroke: VC.accent, "stroke-width": 1.6 }, g);
    T(g, (X(a) + X(b)) / 2, yy + 15, "[" + a + "," + b + "]", { size: 11, mono: true, bold: true, fill: VC.accent });
    requestAnimationFrame(function() { g.style.opacity = 1; });
    outs.push({ a, b, g, r });
  }
  function extendOut(b) {
    const o = outs[outs.length - 1];
    o.b = b;
    o.r.setAttribute("width", X(b) - X(o.a));
    o.g.querySelector("text").textContent = "[" + o.a + "," + b + "]";
    o.g.querySelector("text").setAttribute("x", (X(o.a) + X(b)) / 2);
  }
  const lines = [
    "sort(v.begin(), v.end());        // by start time",
    "vector<vector<int>> out;",
    "for (auto& iv : v) {",
    "    if (out.empty() || iv[0] > out.back()[1])",
    "        out.push_back(iv);       // a real gap",
    "    else",
    "        out.back()[1] = max(out.back()[1], iv[1]); // extend",
    "}",
    "return out;"
  ];
  const steps = [
    { line: 0, cap: "Input arrives scrambled. <b>Sort by start</b> — the pattern's only setup cost.", run() {} },
    { line: 0, cap: "Sorted: [1,3] [2,6] [8,10] [15,18]. Now one sweep tells the whole story.", run() {
      const order = [0, 2, 1, 3];
      order.forEach(function(bi, pos) { bars[bi].g.setAttribute("transform", "translate(0," + (lanes[pos] - lanes[bi]) + ")"); });
    } },
    { line: 4, cap: "[1,3]: output is empty — <b>push it</b>.", run() { pushOut(1, 3); } },
    { line: 3, cap: "[2,6]: starts at 2, before the current end 3 — <b>overlap</b>.", run() { bars[2].r.style.stroke = VC.amber; bars[2].tx.setAttribute("fill", VC.amber); } },
    { line: 6, cap: "Extend the merged bar to max(3, 6) = 6. <b>[1,6]</b> — always the max, never just the new end.", run() { extendOut(6); bars[2].g.style.opacity = .25; } },
    { line: 4, cap: "[8,10]: starts at 8, after 6 — a real gap. <b>New bar.</b>", run() { pushOut(8, 10); bars[1].g.style.opacity = .25; } },
    { line: 4, cap: "[15,18]: gap again. <b>New bar.</b>", run() { pushOut(15, 18); bars[3].g.style.opacity = .25; } },
    { line: 8, cap: "Done: <b>[1,6] [8,10] [15,18]</b>. One sort + one pass = O(n log n), and interviews love it.", run() {} }
  ];
  return { lines, intro: "Four meetings, scrambled. Sort them, sweep once, merge as you go.", steps };
};
