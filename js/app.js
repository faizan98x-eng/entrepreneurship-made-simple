/* Page router: home, one page per chapter, search, theme and "I understand" ticks. */
(function () {
  var app = document.getElementById("app"), search = document.getElementById("search"), themeBtn = document.getElementById("theme");
  var L = window.LESSONS, S = window.STAGES, P = window.PROGRESS, V = window.Visuals;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  var learned = load("course-learned", []);

  function dark() { var t = document.documentElement.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function themeLabel() { themeBtn.textContent = dark() ? "Light" : "Dark"; themeBtn.setAttribute("aria-label", "Switch to " + (dark() ? "light" : "dark") + " mode"); }
  var saved = load("course-theme", null); if (saved) document.documentElement.setAttribute("data-theme", saved);
  themeBtn.addEventListener("click", function () { var next = dark() ? "light" : "dark"; document.documentElement.setAttribute("data-theme", next); save("course-theme", next); themeLabel(); });
  themeLabel();

  function countdown(d) {
    if (!d.due) return ["?", "waiting for date"];
    var ms = new Date(d.due) - new Date();
    if (ms <= 0) return ["0", "deadline passed"];
    var days = Math.floor(ms / 86400000);
    return days >= 1 ? [days, days === 1 ? "day left" : "days left"] : [Math.ceil(ms / 3600000), "hours left"];
  }

  function home() {
    var page = el("div", "home");
    page.appendChild(el("header", "hero", "<h1>Entrepreneurship, explained with everyday things</h1><p>14 chapters turned into pictures, stories and small games. Start anywhere.</p><a class='cta' href='#ch1'>Start with Chapter 1</a>"));

    var dl = el("section", "block", "<h2 id='deadlines'>Deadlines</h2>"), cards = el("div", "deadlines");
    P.deadlines.forEach(function (d, i) {
      var c = countdown(d);
      cards.appendChild(el("article", "deadline s" + (i + 1), "<div class='count'><strong>" + c[0] + "</strong><span>" + c[1] + "</span></div><h3>" + d.name + " <small>" + d.weight + "%</small></h3><p><b>" + d.label + "</b></p><p>" + d.note + "</p>"));
    });
    dl.appendChild(cards); dl.appendChild(el("p", "hint", "Times are Malaysia time. Both assignments give no marks for AI-generated or copied work.")); page.appendChild(dl);

    var road = el("section", "block", "<h2 id='lessons'>The learning road</h2><p class='hint'>" + learned.length + " of " + L.length + " chapters ticked as understood on this device.</p>");
    S.forEach(function (s) {
      var stage = el("div", "stage s" + s.n, "<h3>Stage " + s.n + ". " + s.name + " <small>" + s.range + "</small></h3>"), stops = el("ol", "stops");
      L.filter(function (c) { return c.stage === s.n; }).forEach(function (c) {
        var done = learned.indexOf(c.n) > -1;
        stops.appendChild(el("li", done ? "done" : "", "<a href='#ch" + c.n + "'><span class='dot'>" + V.icon(done ? "check" : c.icon) + "</span><span><small>Chapter " + c.n + (c.soon ? " (coming soon)" : "") + "</small><b>" + c.title + "</b><em>" + c.analogy.title + "</em></span></a>"));
      });
      stage.appendChild(stops); road.appendChild(stage);
    });
    page.appendChild(road);

    var names = { done: "Done", doing: "In progress", todo: "To do" };
    var pr = el("section", "block", "<h2 id='progress'>Work so far</h2><p class='hint'>Updated " + P.updated + ".</p>"), board = el("div", "board");
    ["done", "doing", "todo"].forEach(function (k) {
      var items = P.work.filter(function (w) { return w.status === k; });
      board.appendChild(el("div", "col " + k, "<h3>" + names[k] + " <small>" + items.length + "</small></h3>" + items.map(function (w) { return "<div class='job'><b>" + w.name + "</b><span>" + w.note + "</span></div>"; }).join("")));
    });
    pr.appendChild(board); page.appendChild(pr);
    return page;
  }

  function quiz(c) {
    var box = el("section", "visual quiz", "<h3>Quick quiz</h3>");
    c.quiz.forEach(function (item, qi) {
      var q = el("div", "q", "<p><b>" + (qi + 1) + ". " + item.q + "</b></p>"), row = el("div", "choices"), out = el("p", "why");
      out.setAttribute("aria-live", "polite");
      item.a.map(function (text, i) { return { text: text, i: i }; })
        .sort(function (x, y) { return ((x.i + qi + c.n) % item.a.length) - ((y.i + qi + c.n) % item.a.length); })
        .forEach(function (opt) {
          var b = el("button", "", opt.text); b.type = "button";
          b.addEventListener("click", function () {
            [].forEach.call(row.children, function (x) { x.className = ""; });
            var right = opt.i === item.c; b.className = right ? "right" : "wrong";
            out.textContent = right ? "Correct. " + item.why : "Try again.";
          });
          row.appendChild(b);
        });
      q.appendChild(row); q.appendChild(out); box.appendChild(q);
    });
    return box;
  }

  function chapter(c) {
    var s = S[c.stage - 1], page = el("article", "lesson s" + c.stage);
    page.appendChild(el("header", "lhead", "<a class='back' href='#lessons'>All chapters</a><p class='kicker'>Chapter " + c.n + " &middot; Stage " + s.n + " " + s.name + "</p><h1>" + c.title + "</h1><p class='one'>" + c.one + "</p>"));
    page.appendChild(el("section", "analogy", "<div class='story'>" + V.icon(c.icon) + "<div><p class='kicker'>Think of it like this</p><h2>" + c.analogy.title + "</h2><p>" + c.analogy.text + "</p></div></div><div class='pairs'><div class='pairhead'><span>In daily life</span><span></span><span>In business</span></div>" +
      c.analogy.pairs.map(function (p) { return "<div class='pair'><span>" + p[0] + "</span><i aria-hidden='true'>&rarr;</i><b>" + p[1] + "</b></div>"; }).join("") + "</div>"));
    c.visuals.forEach(function (v) { page.appendChild(V.render(v)); });
    var words = el("section", "block", "<h2>Key words with examples</h2>"), grid = el("div", "words");
    c.words.forEach(function (w) { grid.appendChild(el("div", "word", V.icon(w.icon) + "<h3>" + w.term + "</h3><p>" + w.simple + "</p><p class='eg'><small>Example</small>" + w.eg + "</p>")); });
    words.appendChild(grid); page.appendChild(words);
    page.appendChild(el("section", "remember", "<h3>Remember in 10 seconds</h3><ul>" + c.remember.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>"));
    page.appendChild(quiz(c));

    var foot = el("nav", "foot"), tick = el("button", "tick"); tick.type = "button";
    function tickLabel() { var on = learned.indexOf(c.n) > -1; tick.textContent = on ? "Understood (tap to undo)" : "I understand this chapter"; tick.setAttribute("aria-pressed", on); }
    tick.addEventListener("click", function () { var i = learned.indexOf(c.n); if (i > -1) learned.splice(i, 1); else learned.push(c.n); save("course-learned", learned); tickLabel(); });
    tickLabel();
    if (c.n > 1) foot.appendChild(el("a", "", "Previous: Chapter " + (c.n - 1))).href = "#ch" + (c.n - 1);
    foot.appendChild(tick);
    if (c.n < L.length) foot.appendChild(el("a", "", "Next: Chapter " + (c.n + 1))).href = "#ch" + (c.n + 1);
    page.appendChild(foot);
    return page;
  }

  function results(term) {
    var page = el("div", "block"), found = [];
    L.forEach(function (c) {
      c.words.forEach(function (w) { if ((w.term + " " + w.simple + " " + w.eg).toLowerCase().indexOf(term) > -1) found.push({ c: c, title: w.term, text: w.simple }); });
      var rest = JSON.stringify([c.title, c.one, c.analogy, c.visuals, c.remember]).toLowerCase();
      if (rest.indexOf(term) > -1) found.push({ c: c, title: c.title, text: c.one });
    });
    page.appendChild(el("h2", "", found.length ? found.length + " results" : "No results. Try a shorter word."));
    var grid = el("div", "words");
    found.forEach(function (f) {
      var a = el("a", "word s" + f.c.stage); a.href = "#ch" + f.c.n; a.innerHTML = "<small>Chapter " + f.c.n + "</small><h3></h3><p></p>";
      a.querySelector("h3").textContent = f.title; a.querySelector("p").textContent = f.text;
      a.addEventListener("click", function () { search.value = ""; if (location.hash === a.getAttribute("href")) route(); });
      grid.appendChild(a);
    });
    page.appendChild(grid); return page;
  }

  function route() {
    var term = search.value.trim().toLowerCase(), hash = location.hash.slice(1), m = /^ch(\d+)$/.exec(hash);
    var c = m && L.filter(function (x) { return x.n === Number(m[1]); })[0];
    app.innerHTML = "";
    app.appendChild(term.length > 1 ? results(term) : c ? chapter(c) : home());
    document.title = c && term.length < 2 ? "Chapter " + c.n + ": " + c.title : "Entrepreneurship Made Simple";
    var anchor = !c && term.length < 2 && hash && document.getElementById(hash);
    if (anchor) anchor.scrollIntoView(); else window.scrollTo(0, 0);
  }

  search.addEventListener("input", route);
  window.addEventListener("hashchange", function () { search.value = ""; route(); });
  route();
})();
