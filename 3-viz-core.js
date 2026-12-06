// sorted. — viz core: SVG helpers + step player
const SVGNS = "http://www.w3.org/2000/svg";
const VIZ = {};

const VC = {
  accent: "#34d399", accentSoft: "rgba(52,211,153,.16)",
  text: "#f2f2f4", dim: "#9c9ca6", faint: "#62626c",
  line: "#2a2a31", card: "#16161a", dead: "#232328",
  amber: "#fbbf24", red: "#f87171", blue: "#7dd3fc"
};

function S(tag, attrs, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function T(parent, x, y, str, o) {
  o = o || {};
  const t = S("text", {
    x, y,
    "font-size": o.size || 12,
    "font-family": o.mono ? "ui-monospace, Menlo, Consolas, monospace" : "inherit",
    "text-anchor": o.anchor || "middle",
    fill: o.fill || VC.text,
    "font-weight": o.bold ? 700 : 400
  }, parent);
  t.textContent = str;
  return t;
}
function anim(e, ms) {
  e.style.transition = "transform " + (ms || 350) + "ms ease, opacity " + (ms || 350) + "ms ease, fill " + (ms || 350) + "ms ease, stroke " + (ms || 350) + "ms ease";
  return e;
}
function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function codeHTML(line) {
  let h = esc(line);
  const ci = h.indexOf("//");
  if (ci >= 0) h = h.slice(0, ci) + "<span class='cm'>" + h.slice(ci) + "</span>";
  return h;
}

// A row of value boxes; returns {g, cells:[{rect,label,bx,cx}], box}
function boxRow(svg, x, y, vals, o) {
  o = o || {};
  const s = o.size || 34, gap = o.gap === undefined ? 6 : o.gap;
  const cells = [];
  vals.forEach(function(v, i) {
    const bx = x + i * (s + gap);
    const rect = S("rect", { x: bx, y, width: s, height: s, rx: 7, fill: VC.card, stroke: VC.line, "stroke-width": 1.2 }, svg);
    anim(rect);
    const label = T(svg, bx + s / 2, y + s / 2 + 4.5, String(v), { size: o.font || 14, mono: true });
    anim(label);
    cells.push({ rect, label, bx, cx: bx + s / 2, s });
  });
  return { cells, w: vals.length * (s + gap) - gap, s, gap, x, y };
}

// index labels under a boxRow
function indexRow(svg, row, y) {
  return row.cells.map(function(c, i) {
    return T(svg, c.cx, y, String(i), { size: 10, fill: VC.faint, mono: true });
  });
}

// a named pointer (triangle + label) that can move to a cell; y is the pointer tip row
function ptr(svg, name, color, x, y) {
  const g = S("g", {}, svg);
  anim(g);
  const tri = S("path", { d: "M -6 10 L 6 10 L 0 0 Z", fill: color }, g);
  const t = T(g, 0, 24, name, { size: 11, bold: true, fill: color });
  g.setAttribute("transform", "translate(" + x + "," + y + ")");
  return {
    g,
    moveTo(cx) { g.setAttribute("transform", "translate(" + cx + "," + y + ")"); },
    setName(n) { t.textContent = n; },
    hide() { g.style.opacity = 0; },
    show() { g.style.opacity = 1; }
  };
}

// ---------- player ----------
function mountViz(mount, key) {
  const shell = document.createElement("div");
  shell.className = "viz-shell";
  shell.innerHTML =
    '<div class="viz-stage"><div class="viz-canvas"></div><div class="viz-code"></div></div>' +
    '<div class="viz-caption"></div>' +
    '<div class="viz-controls">' +
    '<button class="vbtn" data-a="reset">Reset</button>' +
    '<button class="vbtn" data-a="prev">&larr; Prev</button>' +
    '<button class="vbtn primary" data-a="play">Play</button>' +
    '<button class="vbtn" data-a="next">Next &rarr;</button>' +
    '<div class="viz-speed">speed <input type="range" min="1" max="3" step="1" value="2"></div>' +
    '<span class="viz-step-label"></span></div>';
  mount.appendChild(shell);

  const canvas = shell.querySelector(".viz-canvas");
  const codeEl = shell.querySelector(".viz-code");
  const capEl = shell.querySelector(".viz-caption");
  const stepLabel = shell.querySelector(".viz-step-label");
  const playBtn = shell.querySelector('[data-a="play"]');
  const speedEl = shell.querySelector(".viz-speed input");

  let built = null, idx = -1, timer = null;

  function build() {
    canvas.innerHTML = "";
    built = VIZ[key](canvas);
    codeEl.innerHTML = built.lines.map(function(l) { return "<span class='cl'>" + codeHTML(l) + "</span>"; }).join("");
  }

  function render() {
    const cls = codeEl.querySelectorAll(".cl");
    cls.forEach(function(c) { c.classList.remove("on"); });
    if (idx >= 0) {
      const st = built.steps[idx];
      if (st.line !== undefined && cls[st.line]) cls[st.line].classList.add("on");
      capEl.innerHTML = "<span>" + st.cap + "</span>";
    } else {
      capEl.innerHTML = "<span>" + built.intro + "</span>";
    }
    stepLabel.textContent = (idx + 1) + " / " + built.steps.length;
  }

  function stop() { if (timer) { clearInterval(timer); timer = null; playBtn.textContent = "Play"; } }

  function go(i, instant) {
    idx = i;
    if (instant) {
      canvas.querySelectorAll("*").forEach(function(e) { e.style.transition = "none"; });
      built.steps[idx].run();
      void canvas.offsetWidth;
      canvas.querySelectorAll("*").forEach(function(e) { e.style.transition = ""; });
    } else {
      built.steps[idx].run();
    }
    render();
    if (idx >= built.steps.length - 1) stop();
  }

  function jump(i) { // re-apply from scratch (for prev/reset)
    stop();
    if (i < -1) i = -1;
    build();
    idx = -1;
    for (let k = 0; k <= i; k++) go(k, true);
    idx = i; render();
  }

  function playDelay() { return [1400, 850, 420][parseInt(speedEl.value, 10) - 1] || 850; }

  shell.addEventListener("click", function(e) {
    const a = e.target.getAttribute("data-a");
    if (!a) return;
    if (a === "reset") jump(-1);
    else if (a === "prev") { if (idx > -1) jump(idx - 1); }
    else if (a === "next") { stop(); if (idx < built.steps.length - 1) go(idx + 1); }
    else if (a === "play") {
      if (timer) { stop(); return; }
      if (idx >= built.steps.length - 1) jump(-1);
      playBtn.textContent = "Pause";
      timer = setInterval(function() {
        if (idx < built.steps.length - 1) go(idx + 1); else stop();
      }, playDelay());
    }
  });
  speedEl.addEventListener("input", function() {
    if (timer) {
      clearInterval(timer);
      timer = setInterval(function() {
        if (idx < built.steps.length - 1) go(idx + 1); else stop();
      }, playDelay());
    }
  });

  build(); render();
  const m = location.hash.match(/[?&]step=(\d+)/);
  if (m) jump(Math.min(parseInt(m[1], 10), built.steps.length - 1));
}
