// sorted. — app: router, pages, progress
(function() {
  const app = document.getElementById("app");
  const LS_KEY = "sorted-progress-v1";

  const done = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
  function save() { localStorage.setItem(LS_KEY, JSON.stringify(done)); }
  function totalProblems() { return PATTERNS.concat(FOUNDATIONS).reduce(function(n, p) { return n + p.problems.length; }, 0); }
  function doneCount() { return Object.keys(done).filter(function(k) { return done[k]; }).length; }
  function patternDone(p) { return p.problems.filter(function(pr) { return done[pr.slug]; }).length; }

  function updateNav() {
    const t = totalProblems(), d = doneCount();
    document.getElementById("navProgressFill").style.width = (t ? (d / t) * 100 : 0) + "%";
    document.getElementById("navProgressText").textContent = d + "/" + t;
  }

  const KW = /\b(int|long|while|for|if|else|return|auto|bool|void|vector|unordered_map|unordered_set|stack|queue|priority_queue|greater|sort|push_back|pop_back|push|pop|top|front|back|empty|size|count|swap|ListNode|TreeNode|nullptr|new|struct|class|public)\b/g;
  function renderCodeLines(lines, hl) {
    return lines.map(function(raw, i) {
      let h = esc(raw);
      let comment = "";
      const ci = h.indexOf("//");
      if (ci >= 0) { comment = h.slice(ci); h = h.slice(0, ci); }
      h = h.replace(KW, "<span class='kw'>$1</span>");
      if (comment) h += "<span class='cm'>" + comment + "</span>";
      const cls = (hl && hl.indexOf(i) >= 0) ? "hl" : "";
      return "<span class='" + cls + "' style='display:block'>" + h + "</span>";
    }).join("");
  }

  function reveal(root) {
    const els = root.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) return;
    els.forEach(function(e) { e.classList.add("pre"); });
    const io = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: .08 });
    els.forEach(function(e) { io.observe(e); });
    setTimeout(function() { els.forEach(function(e) { e.classList.add("in"); }); }, 1400);
  }

  function creditsHTML() {
    return '<div class="credits reveal"><h3>Curriculum sources</h3>' +
      "<p>The pattern list and problem selection follow the canon everyone hires against. Every explanation, visualization and line of code here is written fresh for this site.</p><ul>" +
      '<li><a href="https://neetcode.io/roadmap" target="_blank" rel="noopener">NeetCode roadmap &amp; 150</a> — the pattern order and core problem set</li>' +
      '<li><a href="https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/" target="_blank" rel="noopener">Striver&rsquo;s sheet (takeUforward)</a> — problem picks and grind order</li>' +
      '<li><a href="https://visualgo.net/en" target="_blank" rel="noopener">VisuAlgo</a> — the idea of watching algorithms move</li>' +
      '<li><a href="https://leetcode.com/problemset/" target="_blank" rel="noopener">LeetCode</a> — where the practice sets live</li>' +
      "</ul></div>";
  }

  // ---------- home ----------
  function renderHome() {
    const t = totalProblems();
    let html =
      '<section class="hero">' +
      '<span class="hero-kicker">The complete DSA course, in C++</span>' +
      "<h1>DSA that feels <em>illegally easy.</em></h1>" +
      "<p>First the " + FOUNDATIONS.length + " foundations every answer is built from. Then the " + PATTERNS.length + " patterns that 90% of interview questions are wearing as a disguise. Watch each one move, steal the template, then grind the set.</p>" +
      '<div class="hero-meta"><div><b>' + FOUNDATIONS.length + '</b>foundations</div><div><b>' + PATTERNS.length + '</b>patterns</div><div><b>' + t + '</b>hand-picked problems</div><div><b>' + (FOUNDATIONS.length + PATTERNS.length) + '</b>step-through visualizations</div></div>' +
      "</section>" +
      '<div class="howto">' +
      '<div class="howto-card reveal"><span class="n">01</span><h3>Learn the idea</h3><p>Every topic from scratch, with an analogy that sticks. No museum tours.</p></div>' +
      '<div class="howto-card reveal"><span class="n">02</span><h3>Watch it move</h3><p>Every algorithm animated step by step, synced with the C++ it runs.</p></div>' +
      '<div class="howto-card reveal"><span class="n">03</span><h3>Grind the set</h3><p>Five to seven LeetCode problems per pattern, ordered so each one teaches a trick.</p></div>' +
      "</div>" +
      '<div class="section-head"><h2>The path</h2><span>foundations first, then patterns, in interview-payoff order</span></div>';

    html += '<div class="path-group-label">Foundations — the pieces every pattern is built from</div>';
    F_GROUPS.forEach(function(g) {
      html += '<div class="path-group-label path-sub">' + g.label + "</div><div class='pattern-list'>";
      FOUNDATIONS.filter(function(p) { return p.group === g.id; }).forEach(function(p) {
        const idx = FOUNDATIONS.indexOf(p) + 1;
        const pd = patternDone(p);
        const all = pd === p.problems.length;
        html += '<a class="pattern-card reveal' + (all ? " done" : "") + '" href="#/f/' + p.slug + '">' +
          '<span class="pattern-num">' + (all ? "✓" : "F" + idx) + '</span>' +
          '<span class="pattern-body"><h3>' + p.title + "</h3><p>" + p.hook + "</p></span>" +
          '<span class="pattern-meta"><span class="mini-progress"><span style="display:block;height:100%;background:var(--accent);width:' + Math.round((pd / p.problems.length) * 100) + '%"></span></span>' +
          "<span>" + pd + "/" + p.problems.length + "</span>" +
          '<span class="pattern-go">&rarr;</span></span></a>';
      });
      html += "</div>";
    });
    html += '<div class="path-group-label">The patterns — what interview questions are really asking</div>';

    GROUPS.forEach(function(g) {
      html += '<div class="path-group-label">' + g.label + "</div><div class='pattern-list'>";
      PATTERNS.filter(function(p) { return p.group === g.id; }).forEach(function(p) {
        const idx = PATTERNS.indexOf(p) + 1;
        const pd = patternDone(p);
        const all = pd === p.problems.length;
        html += '<a class="pattern-card reveal' + (all ? " done" : "") + '" href="#/p/' + p.slug + '">' +
          '<span class="pattern-num">' + (all ? "✓" : String(idx).padStart(2, "0")) + '</span>' +
          '<span class="pattern-body"><h3>' + p.title + "</h3><p>" + p.hook + "</p></span>" +
          '<span class="pattern-meta"><span class="mini-progress"><span style="display:block;height:100%;background:var(--accent);width:' + Math.round((pd / p.problems.length) * 100) + '%"></span></span>' +
          "<span>" + pd + "/" + p.problems.length + "</span>" +
          '<span class="pattern-go">&rarr;</span></span></a>';
      });
      html += "</div>";
    });
    html += creditsHTML();
    app.innerHTML = html;
    reveal(app);
  }

  // ---------- topic page (patterns and foundations share one renderer) ----------
  function problemRow(pr) {
    const isDone = !!done[pr.slug];
    let row = '<div class="problem' + (isDone ? " done" : "") + '" data-slug="' + pr.slug + '">' +
      '<button class="p-check' + (isDone ? " on" : "") + '" aria-label="mark solved"><svg viewBox="0 0 24 24"><path d="M4 12l5 5 11-11"/></svg></button>' +
      '<span class="p-main"><span class="p-name">' + pr.name + '</span><span class="p-why" style="display:block">' + pr.why + "</span></span>" +
      '<span class="p-diff ' + pr.diff + '">' + pr.diff + "</span>" +
      '<a class="p-link" href="https://leetcode.com/problems/' + pr.slug + '/" target="_blank" rel="noopener">Solve &nearr;</a></div>';
    if (typeof HINTS !== "undefined" && HINTS[pr.slug]) {
      row += '<div class="hints" data-slug="' + pr.slug + '">' +
        '<button class="hint-btn" type="button">Stuck? 3-step hint</button><div class="hint-body"></div></div>';
    }
    return row;
  }

  function topicSections(p, cfg) {
    const secs = [];
    secs.push({ t: "The idea", k: "idea", h: '<div class="prose">' + p.idea.join("") + "</div>" });
    secs.push({ t: cfg.trigTitle, k: "triggers", lede: cfg.trigLede, h: '<div class="trigger-table">' +
      p.triggers.map(function(tr) {
        return '<div class="trigger-row"><div class="see"><span class="lbl">' + cfg.trigSee + '</span>' + esc(tr[0]) + '</div><div class="think"><span class="lbl">' + cfg.trigThink + '</span>' + esc(tr[1]) + "</div></div>";
      }).join("") + "</div>" });
    secs.push({ t: "Watch it work", k: "viz", lede: cfg.vizLede, h: '<div id="vizMount"></div>' });
    if (p.examples && p.examples.length) {
      secs.push({ t: "Worked examples, traced by hand", k: "examples", lede: "Do not skim these. Follow each line with your finger and predict the next row before you read it. This is where the idea becomes a reflex.", h:
        p.examples.map(function(ex, i) {
          return '<div class="example"><div class="ex-title"><span class="ex-n">example ' + (i + 1) + "</span>" + ex.title + "</div><div class='prose'>" + ex.html + "</div></div>";
        }).join("") });
    }
    secs.push({ t: cfg.codeTitle, k: "code", lede: cfg.codeLede, h:
      '<div class="codeblock"><div class="cb-head">' + esc(p.template.title) + '<span class="cb-lang">C++</span></div><pre>' +
      renderCodeLines(p.template.lines, p.template.hl) + "</pre></div>" +
      '<ul class="code-notes">' + p.template.notes.map(function(n) { return "<li>" + n + "</li>"; }).join("") + "</ul>" });
    if (p.complexityNote) {
      secs.push({ t: "What it costs, and why", k: "complexity", h: '<div class="prose">' + p.complexityNote + "</div>" });
    }
    secs.push({ t: "Mistakes that kill you", k: "mistakes", h: '<div class="mistake-list">' +
      p.mistakes.map(function(m) { return '<div class="mistake"><span class="x">✗</span><span>' + m + "</span></div>"; }).join("") + "</div>" });
    if (p.variations && p.variations.length) {
      secs.push({ t: "Variations you will meet", k: "variations", h: '<div class="var-list">' +
        p.variations.map(function(v) { return '<div class="var-item">' + v + "</div>"; }).join("") + "</div>" });
    }
    if (p.edgeCases && p.edgeCases.length) {
      secs.push({ t: "Edge cases to say out loud", k: "edge", lede: "Interviewers listen for these. Name them before you code and half the follow-up questions disappear.", h: '<div class="edge-list">' +
        p.edgeCases.map(function(e) { return '<div class="edge-item"><span class="e-mark">&rarr;</span><span>' + e + "</span></div>"; }).join("") + "</div>" });
    }
    if (p.interview && p.interview.length) {
      secs.push({ t: "How interviews ask it", k: "interview", h:
        p.interview.map(function(qa) {
          return '<div class="iq"><div class="iq-q">' + qa.q + '</div><div class="iq-a">' + qa.a + "</div></div>";
        }).join("") });
    }
    if (p.links && p.links.length) {
      secs.push({ t: "Further reading", k: "links", h: '<div class="fr-list">' +
        p.links.map(function(l) {
          return '<a class="fr-item" href="' + l.url + '" target="_blank" rel="noopener"><span class="fr-label">' + l.label + '</span><span class="fr-note">' + l.note + '</span><span class="fr-go">&nearr;</span></a>';
        }).join("") + "</div>" });
    }
    secs.push({ t: "Your set", k: "set", lede: cfg.setLede, h: '<div class="practice-list">' +
      p.problems.map(problemRow).join("") + "</div>" + cfg.setNote });
    return secs;
  }

  function wireProblemRows() {
    app.querySelectorAll(".p-check").forEach(function(btn) {
      btn.addEventListener("click", function() {
        const slug = btn.closest(".problem").getAttribute("data-slug");
        done[slug] = !done[slug];
        if (!done[slug]) delete done[slug];
        save(); updateNav();
        btn.classList.toggle("on");
        btn.closest(".problem").classList.toggle("done");
      });
    });
    app.querySelectorAll(".hints").forEach(function(box) {
      const slug = box.getAttribute("data-slug");
      const btn = box.querySelector(".hint-btn");
      const body = box.querySelector(".hint-body");
      let stage = 0;
      btn.addEventListener("click", function() {
        const h = HINTS[slug];
        if (!h) return;
        if (stage === 0) {
          body.innerHTML = '<div class="hint-stage"><span class="hint-lbl">Nudge</span>' + esc(h.n) + "</div>";
          btn.textContent = "Show the approach";
        } else if (stage === 1) {
          body.innerHTML += '<div class="hint-stage"><span class="hint-lbl">Approach</span>' + esc(h.a) + "</div>";
          btn.textContent = "Show the full C++ solution";
        } else {
          body.innerHTML += '<div class="hint-stage hint-sol"><span class="hint-lbl">Full solution, C++</span><pre class="hint-code">' + esc(h.s) + "</pre>" +
            "<p class='hint-note'>Read it, close it, then type it yourself from memory. Pasted code teaches nothing.</p></div>";
          btn.remove();
        }
        stage++;
      });
    });
  }

  function renderTopic(p, cfg) {
    let html =
      '<div class="phead"><a class="back-link" href="#/">&larr; the path</a>' +
      "<h1>" + p.title + "</h1><p class='hook'>" + p.hook + "</p>" +
      '<div class="phead-tags"><span class="tag accent">' + cfg.kindTag + "</span>" +
      '<span class="tag">' + p.time + '</span><span class="tag">' + p.problems.length + " problems</span></div></div>";

    const secs = topicSections(p, cfg);
    secs.forEach(function(s, i) {
      const recap = p.recaps && s.k && p.recaps[s.k];
      html += '<section class="psection reveal"><h2><span class="sec-n">' + String(i + 1).padStart(2, "0") + "</span>" + s.t + "</h2>" +
        (s.lede ? '<p class="lede">' + s.lede + "</p>" : "") + s.h +
        (recap ? '<div class="remember"><span class="r-tag">Remember this</span>' + recap + "</div>" : "") + "</section>";
    });
    if (p.summary && p.summary.length) {
      html += '<section class="psection reveal"><h2><span class="sec-n">&Sigma;</span>The whole topic on one screen</h2>' +
        '<div class="summary-card">' + p.summary.map(function(l) { return '<div class="sum-line">' + l + "</div>"; }).join("") + "</div></section>";
    }
    html += cfg.nextHtml;

    app.innerHTML = html;
    mountViz(document.getElementById("vizMount"), p.viz);
    reveal(app);
    wireProblemRows();
  }

  function renderPattern(slug) {
    const p = PATTERNS.find(function(x) { return x.slug === slug; });
    if (!p) { location.hash = "#/"; return; }
    const idx = PATTERNS.indexOf(p);
    const next = PATTERNS[idx + 1];
    let nextHtml;
    if (next) {
      nextHtml = '<div class="next-pattern reveal"><a href="#/p/' + next.slug + '"><span><span class="np-label">Next pattern</span>' +
        '<span class="np-title" style="display:block">' + next.title + " — " + next.hook + '</span></span><span class="np-arrow">&rarr;</span></a></div>';
    } else {
      nextHtml = '<div class="next-pattern reveal"><a href="#/cheatsheet"><span><span class="np-label">End of the path</span>' +
        '<span class="np-title" style="display:block">Print the cheat sheet into your brain</span></span><span class="np-arrow">&rarr;</span></a></div>';
    }
    renderTopic(p, {
      kindTag: "pattern " + (idx + 1) + " of " + PATTERNS.length,
      trigTitle: "Spot it in the wild",
      trigLede: "Interview questions never name the pattern. These are the tells.",
      trigSee: "When the problem says",
      trigThink: "Think",
      vizLede: "Step through with Next, or hit Play and watch the pattern earn its O(n).",
      codeTitle: "Steal the template",
      setLede: "In order — each one adds a trick to the pattern. Check them off as you solve.",
      setNote: '<p class="practice-note">Solve them on LeetCode, in C++, without looking at the template first. Stuck 20 minutes? Open the 3-step hint under the problem: nudge first, approach second, full solution last.</p>',
      nextHtml: nextHtml
    });
  }

  function renderFoundation(slug) {
    const p = FOUNDATIONS.find(function(x) { return x.slug === slug; });
    if (!p) { location.hash = "#/"; return; }
    const idx = FOUNDATIONS.indexOf(p);
    const next = FOUNDATIONS[idx + 1];
    let nextHtml;
    if (next) {
      nextHtml = '<div class="next-pattern reveal"><a href="#/f/' + next.slug + '"><span><span class="np-label">Next foundation</span>' +
        '<span class="np-title" style="display:block">' + next.title + " — " + next.hook + '</span></span><span class="np-arrow">&rarr;</span></a></div>';
    } else {
      nextHtml = '<div class="next-pattern reveal"><a href="#/p/' + PATTERNS[0].slug + '"><span><span class="np-label">Foundations done — on to the patterns</span>' +
        '<span class="np-title" style="display:block">' + PATTERNS[0].title + " — " + PATTERNS[0].hook + '</span></span><span class="np-arrow">&rarr;</span></a></div>';
    }
    renderTopic(p, {
      kindTag: "foundation " + (idx + 1) + " of " + FOUNDATIONS.length,
      trigTitle: "Where this shows up",
      trigLede: "You will use this constantly. These are the moments it quietly appears.",
      trigSee: "When you need",
      trigThink: "Reach for",
      vizLede: "Step through with Next, or hit Play and watch the mechanics.",
      codeTitle: "The moves, every line explained",
      setLede: "Solve in order. Check them off as you go.",
      setNote: '<p class="practice-note">Solve them on LeetCode, in C++. These are warm-ups — the pattern sets are the real grind. Stuck? The 3-step hint under each problem starts with a nudge, not the answer.</p>',
      nextHtml: nextHtml
    });
  }

  // ---------- cheat sheet ----------
  const CHEAT_EXTRA = [
    ["\"minimum operations\" and a local best choice stays best", "Greedy", null],
    ["odd one out / find the single number, no extra space", "XOR everything", null],
    ["count set bits, powers of two, masks", "Bit manipulation", null],
    ["sorted matrix search", "Binary search the 2D corner", null],
    ["\"topological\" order, courses, build order", "Topo sort (BFS on indegrees)", "graphs"],
    ["stream of numbers, running median", "Two heaps leaning together", "heaps"],
    ["all pairs shortest / dense grid DP feel", "Try 2D DP after the 1D set", "dp"]
  ];
  function renderCheat() {
    let html = '<div class="phead"><a class="back-link" href="#/">&larr; the path</a><h1>The cheat sheet</h1>' +
      "<p class='hook'>The question tells you the pattern. You just have to listen. Read this before every mock.</p></div>" +
      '<div class="cheat-head"><div>When the problem says</div><div>Think</div><div>Pattern</div></div><div class="cheat-grid">';
    PATTERNS.forEach(function(p) {
      p.triggers.slice(0, 3).forEach(function(tr) {
        html += '<div class="cheat-row"><div class="c-see">' + esc(tr[0]) + '</div><div class="c-think">' + esc(tr[1]) + '</div><div class="c-go"><a href="#/p/' + p.slug + '">' + p.title + " &rarr;</a></div></div>";
      });
    });
    CHEAT_EXTRA.forEach(function(tr) {
      html += '<div class="cheat-row"><div class="c-see">' + esc(tr[0]) + '</div><div class="c-think">' + esc(tr[1]) + '</div><div class="c-go">' +
        (tr[2] ? '<a href="#/p/' + tr[2] + '">open &rarr;</a>' : "<span style='color:var(--text-faint);font-size:12.5px'>soon</span>") + "</div></div>";
    });
    html += "</div>" + creditsHTML();
    app.innerHTML = html;
    reveal(app);
  }

  // ---------- dashboard ----------
  function dashRow(p, base) {
    const d = patternDone(p), t = p.problems.length;
    const pct = t ? Math.round((d / t) * 100) : 0;
    return '<a class="dash-row reveal" href="#/' + base + '/' + p.slug + '"><span class="dash-name">' + esc(p.title) + '</span>' +
      '<span class="dash-bar"><span class="dash-fill" style="width:' + pct + '%"></span></span>' +
      '<span class="dash-count">' + d + '/' + t + '</span></a>';
  }
  function renderDashboard() {
    const t = totalProblems(), d = doneCount();
    const pct = t ? Math.round((d / t) * 100) : 0;
    const diffs = { easy: [0, 0], med: [0, 0], hard: [0, 0] };
    PATTERNS.concat(FOUNDATIONS).forEach(function(p) {
      p.problems.forEach(function(pr) {
        const k = diffs[pr.diff] ? pr.diff : "med";
        diffs[k][1]++;
        if (done[pr.slug]) diffs[k][0]++;
      });
    });
    let html = '<div class="phead"><a class="back-link" href="#/">&larr; the path</a><h1>Your progress</h1>' +
      "<p class='hook'>Every box you tick is a problem you never have to fear again. Progress saves on this device.</p></div>";
    html += '<div class="dash-hero reveal"><div class="dash-big">' + pct + '%</div><div class="dash-hero-sub">' + d + " of " + t + ' problems</div>' +
      '<div class="dash-diff">' +
      '<span><b style="color:var(--easy)">' + diffs.easy[0] + '/' + diffs.easy[1] + "</b> easy</span>" +
      '<span><b style="color:var(--med)">' + diffs.med[0] + '/' + diffs.med[1] + "</b> medium</span>" +
      '<span><b style="color:var(--hard)">' + diffs.hard[0] + '/' + diffs.hard[1] + "</b> hard</span></div></div>";
    html += '<div class="dash-section reveal"><h2>Foundations</h2>';
    FOUNDATIONS.forEach(function(f) { html += dashRow(f, "f"); });
    html += "</div>";
    GROUPS.forEach(function(g) {
      const items = PATTERNS.filter(function(p) { return p.group === g.id; });
      if (!items.length) return;
      html += '<div class="dash-section reveal"><h2>' + esc(g.label) + "</h2>";
      items.forEach(function(p) { html += dashRow(p, "p"); });
      html += "</div>";
    });
    html += '<div class="dash-reset reveal"><button id="resetProgress" class="btn-ghost" type="button">Reset all progress</button>' +
      "<span class='dash-note'>Practice sets cover the full NeetCode 150, plus the foundations warm-up.</span></div>";
    app.innerHTML = html;
    document.getElementById("resetProgress").addEventListener("click", function() {
      if (!confirm("Wipe every ticked problem? There is no undo.")) return;
      Object.keys(done).forEach(function(k) { delete done[k]; });
      save(); route();
    });
    reveal(app);
  }

  // ---------- router ----------
  function route() {
    const h = location.hash || "#/";
    document.querySelectorAll("[data-nav]").forEach(function(a) { a.classList.remove("active"); });
    if (h.indexOf("#/p/") === 0) {
      renderPattern(h.slice(4).split("?")[0]);
    } else if (h.indexOf("#/f/") === 0) {
      renderFoundation(h.slice(4).split("?")[0]);
    } else if (h === "#/cheatsheet") {
      renderCheat();
      const nav = document.querySelector('[data-nav="cheatsheet"]'); if (nav) nav.classList.add("active");
    } else if (h === "#/dashboard") {
      renderDashboard();
      const nav = document.querySelector('[data-nav="dashboard"]'); if (nav) nav.classList.add("active");
    } else {
      renderHome();
      const nav = document.querySelector('[data-nav="home"]'); if (nav) nav.classList.add("active");
    }
    updateNav();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
