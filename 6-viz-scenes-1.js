// sorted. — viz scenes: hashing, two pointers, sliding window, prefix sum

VIZ.hashing = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  const nums = [2, 7, 11, 15], target = 9;
  T(svg, 60, 34, "target = 9", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 60, 60, nums, { size: 40 });
  indexRow(svg, row, 128);
  const iPtr = ptr(svg, "i", VC.accent, row.cells[0].cx, 142);
  const needT = T(svg, 420, 84, "", { size: 15, mono: true, fill: VC.text });
  const statT = T(svg, 420, 112, "", { size: 13, bold: true });
  T(svg, 60, 190, "seen map  (value → index)", { size: 12, fill: VC.faint, anchor: "start" });
  let entryCount = 0;
  function addEntry(v, i) {
    const x = 60 + entryCount * 96, y = 202;
    const g = S("g", { opacity: 0 }, svg); anim(g);
    S("rect", { x, y, width: 86, height: 30, rx: 7, fill: VC.accentSoft, stroke: VC.accent, "stroke-width": 1 }, g);
    T(g, x + 43, y + 20, v + " → " + i, { size: 13, mono: true, fill: VC.accent });
    requestAnimationFrame(function() { g.style.opacity = 1; });
    entryCount++;
    return g;
  }
  const lines = [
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
  ];
  let entry0 = null;
  function cell(i, on, color) {
    row.cells[i].rect.style.fill = on ? (color === "a" ? VC.accentSoft : VC.dead) : VC.card;
    row.cells[i].rect.style.stroke = on ? (color === "a" ? VC.accent : VC.line) : VC.line;
  }
  const steps = [
    { line: 2, cap: "i = 0. Look at <b>2</b>.", run() { iPtr.moveTo(row.cells[0].cx); cell(0, true, "a"); } },
    { line: 3, cap: "need = 9 − 2 = <b>7</b>", run() { needT.textContent = "need = 9 − 2 = 7"; } },
    { line: 4, cap: "Is 7 in the map? Map is empty. <b>Miss.</b>", run() { statT.textContent = "MISS"; statT.setAttribute("fill", VC.red); } },
    { line: 6, cap: "Store <b>2 → 0</b> and move on. This is the whole trick: leave a note for the future.", run() { addEntry(2, 0); cell(0, false); } },
    { line: 2, cap: "i = 1. Look at <b>7</b>.", run() { iPtr.moveTo(row.cells[1].cx); cell(1, true, "a"); statT.textContent = ""; needT.textContent = ""; } },
    { line: 3, cap: "need = 9 − 7 = <b>2</b>", run() { needT.textContent = "need = 9 − 7 = 2"; } },
    { line: 4, cap: "Is 2 in the map? <b>Hit</b> — it was seen at index 0.", run() { statT.textContent = "HIT"; statT.setAttribute("fill", VC.accent); } },
    { line: 5, cap: "Return <b>{0, 1}</b>. One pass, no nested loops. O(n).", run() { cell(0, true, "a"); cell(1, true, "a"); iPtr.hide(); } }
  ];
  return { lines, intro: "Two Sum on <b>[2, 7, 11, 15]</b>, target 9. Watch the map do the work.", steps };
};

VIZ.twoPointers = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 320", width: "100%" }, canvas);
  const a = [1, 3, 4, 6, 8, 11], target = 10;
  T(svg, 60, 34, "sorted array, target = 10", { size: 14, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 60, 70, a, { size: 42 });
  indexRow(svg, row, 130);
  const L = ptr(svg, "L", VC.accent, row.cells[0].cx, 146);
  const R = ptr(svg, "R", VC.blue, row.cells[5].cx, 146);
  const sumT = T(svg, 430, 94, "", { size: 15, mono: true });
  function dead(i) { row.cells[i].rect.style.fill = VC.dead; row.cells[i].label.style.opacity = .3; }
  function hot(i) { row.cells[i].rect.style.stroke = VC.accent; row.cells[i].rect.setAttribute("stroke-width", 2); }
  function unhot(i) { row.cells[i].rect.style.stroke = VC.line; row.cells[i].rect.setAttribute("stroke-width", 1.2); }
  const lines = [
    "int l = 0, r = n - 1;",
    "while (l < r) {",
    "    int sum = a[l] + a[r];",
    "    if (sum == target) return {l, r};",
    "    else if (sum < target) l++;   // too small: only way up",
    "    else r--;                      // too big: only way down",
    "}"
  ];
  function setSum(l, r) { sumT.textContent = "sum = " + a[l] + " + " + a[r] + " = " + (a[l] + a[r]); }
  const steps = [
    { line: 0, cap: "L at the smallest, R at the largest. Sorted order is the license to kill.", run() { L.moveTo(row.cells[0].cx); R.moveTo(row.cells[5].cx); hot(0); hot(5); } },
    { line: 2, cap: "sum = 1 + 11 = <b>12</b>", run() { setSum(0, 5); } },
    { line: 5, cap: "12 &gt; 10 — too big. The 11 can never pair with anything now. <b>Kill it: r--.</b>", run() { R.moveTo(row.cells[4].cx); dead(5); unhot(5); hot(4); } },
    { line: 2, cap: "sum = 1 + 8 = <b>9</b>", run() { setSum(0, 4); } },
    { line: 4, cap: "9 &lt; 10 — too small. The 1 is hopeless against everyone left. <b>Kill it: l++.</b>", run() { L.moveTo(row.cells[1].cx); dead(0); unhot(0); hot(1); } },
    { line: 2, cap: "sum = 3 + 8 = <b>11</b>", run() { setSum(1, 4); } },
    { line: 5, cap: "11 &gt; 10. <b>r--</b>, the 8 dies.", run() { R.moveTo(row.cells[3].cx); dead(4); unhot(4); hot(3); } },
    { line: 2, cap: "sum = 3 + 6 = <b>9</b>", run() { setSum(1, 3); } },
    { line: 4, cap: "9 &lt; 10. <b>l++</b>, the 3 dies.", run() { L.moveTo(row.cells[2].cx); dead(1); unhot(1); hot(2); } },
    { line: 2, cap: "sum = 4 + 6 = <b>10</b>", run() { setSum(2, 3); } },
    { line: 3, cap: "Bullseye. Return <b>{2, 3}</b>. Six elements touched once each — O(n).", run() { row.cells[2].rect.style.fill = VC.accentSoft; row.cells[3].rect.style.fill = VC.accentSoft; sumT.setAttribute("fill", VC.accent); } }
  ];
  return { lines, intro: "Pair sum on a <b>sorted</b> array. Every step, one element is provably useless — throw it away.", steps };
};

VIZ.slidingWindow = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 330", width: "100%" }, canvas);
  const s = "abcabcbb".split("");
  T(svg, 50, 30, 's = "abcabcbb" — longest run with no repeats', { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 50, 66, s, { size: 36 });
  indexRow(svg, row, 118);
  const win = S("rect", { x: 50, y: 60, width: 36, height: 48, rx: 9, fill: "none", stroke: VC.accent, "stroke-width": 2, "stroke-dasharray": "5 4" }, svg);
  const lP = ptr(svg, "l", VC.accent, row.cells[0].cx, 132);
  const rP = ptr(svg, "r", VC.blue, row.cells[0].cx, 132);
  const bestT = T(svg, 460, 88, "best = 0", { size: 15, mono: true, fill: VC.accent });
  T(svg, 50, 180, "last seen  (char → index)", { size: 12, fill: VC.faint, anchor: "start" });
  let entries = {};
  let ex = 0;
  function putEntry(ch, i) {
    if (entries[ch]) { entries[ch].t.textContent = ch + " → " + i; entries[ch].flash(); return; }
    const x = 50 + ex * 66, y = 194;
    const g = S("g", { opacity: 0 }, svg); anim(g);
    S("rect", { x, y, width: 56, height: 28, rx: 7, fill: VC.card, stroke: VC.line }, g);
    const t = T(g, x + 28, y + 19, ch + " → " + i, { size: 12.5, mono: true });
    entries[ch] = { g, t, flash() { g.setAttribute("opacity"); g.style.opacity = 1; } };
    requestAnimationFrame(function() { g.style.opacity = 1; });
    ex++;
  }
  function setWin(l, r) {
    win.setAttribute("x", row.cells[l].bx - 3);
    win.setAttribute("width", (row.cells[r].bx - row.cells[l].bx) + row.cells[l].s + 6);
  }
  const lines = [
    "unordered_map<char,int> last;   // char -> last index seen",
    "int l = 0, best = 0;",
    "for (int r = 0; r < (int)s.size(); r++) {",
    "    if (last.count(s[r]) && last[s[r]] >= l)",
    "        l = last[s[r]] + 1;      // shrink past the repeat",
    "    last[s[r]] = r;",
    "    best = max(best, r - l + 1);",
    "}",
    "return best;"
  ];
  const trace = [
    { r: 0, ch: "a", seen: -1, nl: 0, best: 1 },
    { r: 1, ch: "b", seen: -1, nl: 0, best: 2 },
    { r: 2, ch: "c", seen: -1, nl: 0, best: 3 },
    { r: 3, ch: "a", seen: 0, nl: 1, best: 3 },
    { r: 4, ch: "b", seen: 1, nl: 2, best: 3 },
    { r: 5, ch: "c", seen: 2, nl: 3, best: 3 },
    { r: 6, ch: "b", seen: 4, nl: 5, best: 3 },
    { r: 7, ch: "b", seen: 6, nl: 7, best: 3 }
  ];
  const steps = [];
  trace.forEach(function(e) {
    steps.push({ line: 2, cap: "r = " + e.r + ". Enter <b>'" + e.ch + "'</b>.", run() {
      rP.moveTo(row.cells[e.r].cx);
      row.cells[e.r].rect.style.fill = VC.accentSoft;
    } });
    if (e.seen >= 0) {
      steps.push({ line: 4, cap: "'" + e.ch + "' was last seen at " + e.seen + ", inside the window. <b>l jumps to " + e.nl + "</b> — no restart, no recount.", run() {
        lP.moveTo(row.cells[e.nl].cx); setWin(e.nl, e.r);
      } });
    } else {
      steps.push({ line: 3, cap: "'" + e.ch + "' not seen inside the window. Window just grows.", run() { setWin(e.nl, e.r); } });
    }
    steps.push({ line: 5, cap: "Remember: '" + e.ch + "' now lives at " + e.r + ".", run() { putEntry(e.ch, e.r); } });
    steps.push({ line: 6, cap: "window = " + (e.r - e.nl + 1) + " wide. best = <b>" + e.best + "</b>", run() {
      bestT.textContent = "best = " + e.best;
    } });
  });
  steps.push({ line: 8, cap: "Every char entered once and left once: <b>2n steps, O(n)</b>. Answer: 3.", run() { lP.hide(); rP.hide(); } });
  return { lines, intro: "The window [l..r] never restarts — it slides. Hit play.", steps };
};

VIZ.prefixSum = function(canvas) {
  const svg = S("svg", { viewBox: "0 0 560 340", width: "100%" }, canvas);
  const nums = [1, 2, 3, -2, 1], k = 3;
  T(svg, 50, 30, "nums = [1, 2, 3, -2, 1], k = 3 — count subarrays summing to k", { size: 13, bold: true, fill: VC.amber, anchor: "start" });
  const row = boxRow(svg, 50, 62, nums, { size: 42 });
  indexRow(svg, row, 122);
  const iP = ptr(svg, "i", VC.blue, row.cells[0].cx, 138);
  const sumT = T(svg, 400, 72, "sum = 0", { size: 15, mono: true });
  const ansT = T(svg, 400, 96, "ans = 0", { size: 15, mono: true, fill: VC.accent, bold: true });
  T(svg, 50, 186, "seen  (running sum → times seen)", { size: 12, fill: VC.faint, anchor: "start" });
  let ex = 0;
  const entries = {};
  function bump(sum) {
    if (entries[sum]) { entries[sum].n++; entries[sum].t.textContent = sum + " ×" + entries[sum].n; return entries[sum].g; }
    const x = 50 + ex * 74, y = 198;
    const g = S("g", { opacity: 0 }, svg); anim(g);
    S("rect", { x, y, width: 64, height: 28, rx: 7, fill: VC.card, stroke: VC.line }, g);
    const t = T(g, x + 32, y + 19, sum + " ×1", { size: 12.5, mono: true });
    entries[sum] = { g, t, n: 1 };
    requestAnimationFrame(function() { g.style.opacity = 1; });
    ex++;
    return g;
  }
  function markRange(a, b) {
    for (let i = 0; i < row.cells.length; i++) {
      const on = i >= a && i <= b;
      row.cells[i].rect.style.stroke = on ? VC.accent : VC.line;
      row.cells[i].rect.setAttribute("stroke-width", on ? 2 : 1.2);
    }
  }
  bump(0);
  const lines = [
    "unordered_map<int,int> seen;",
    "seen[0] = 1;                    // empty prefix counts once",
    "int sum = 0, ans = 0;",
    "for (int x : nums) {",
    "    sum += x;                   // running total",
    "    ans += seen[sum - k];       // an old sum k less => a match",
    "    seen[sum]++;",
    "}",
    "return ans;"
  ];
  const trace = [
    { i: 0, sum: 1, need: -2, hit: 0, ans: 0 },
    { i: 1, sum: 3, need: 0, hit: 1, ans: 1, range: [0, 1], why: "[1,2]" },
    { i: 2, sum: 6, need: 3, hit: 1, ans: 2, range: [2, 2], why: "[3]" },
    { i: 3, sum: 4, need: 1, hit: 1, ans: 3, range: [1, 3], why: "[2,3,-2]" },
    { i: 4, sum: 5, need: 2, hit: 0, ans: 3 }
  ];
  const steps = [
    { line: 1, cap: "Seed <b>seen[0] = 1</b>: an empty prefix sums to 0. Forget this and subarrays starting at index 0 never count.", run() {} }
  ];
  trace.forEach(function(e) {
    steps.push({ line: 4, cap: "x = " + nums[e.i] + ". Running sum = <b>" + e.sum + "</b>.", run() {
      iP.moveTo(row.cells[e.i].cx); sumT.textContent = "sum = " + e.sum; markRange(-1, -1);
      row.cells[e.i].rect.style.fill = VC.accentSoft;
    } });
    steps.push({ line: 5, cap: "need = " + e.sum + " − 3 = <b>" + e.need + "</b>. " + (e.hit ? "Seen it <b>" + e.hit + "</b> time — subarray <b>" + e.why + "</b> sums to 3. ans = " + e.ans + "." : "Never seen. Nothing added."), run() {
      if (e.hit) { markRange(e.range[0], e.range[1]); entries[e.need].g.style.opacity = 1; ansT.textContent = "ans = " + e.ans; }
    } });
    steps.push({ line: 6, cap: "Record sum " + e.sum + " in the map for the future.", run() { bump(e.sum); } });
  });
  steps.push({ line: 8, cap: "Return <b>3</b>. Works with negatives — exactly where sliding window gives up.", run() { iP.hide(); } });
  return { lines, intro: "Running sum + a memory of old sums. If an old sum is exactly k less, the stretch between them sums to k.", steps };
};
