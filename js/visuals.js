/* Visual and interactive blocks used inside lessons. */
(function () {
  var ICONS = {
    flag: "M5 21V4M5 4h12l-2 4 2 4H5", bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 2h6s0-1 1-2a6 6 0 0 0-4-10z",
    check: "M12 3a9 9 0 1 0 .01 0zM8 12l3 3 5-6", grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    chart: "M4 21V10M10 21V4M16 21v-8M22 21H2", doc: "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7",
    scale: "M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z", money: "M12 3a9 9 0 1 0 .01 0zM15 9c-1-2-6-2-6 .5s6 1.5 6 4.5-5 3-6 1M12 6v12",
    people: "M9 5a3 3 0 1 0 .01 0zM17 8a2.5 2.5 0 1 0 .01 0zM3 20c0-8 12-8 12 0M15 15c3-1 6 1 6 5", wallet: "M3 7h16v13H3zM3 7l12-4 2 4M15 12h6v4h-6z",
    mega: "M3 10v4h4l9 5V5l-9 5zM19 9c2 2 2 4 0 6M8 14l1 6h3", shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
    up: "M3 17l6-6 4 4 8-9M15 6h6v6", down: "M3 7l6 6 4-4 8 9M15 18h6v-6", sprout: "M12 21V9M12 13c-6 0-8-3-8-7 5 0 8 2 8 7zM12 10c0-5 3-7 8-7 0 4-2 7-8 7z",
    shop: "M4 21V9l8-6 8 6v12M9 21v-6h6v6M2 21h20", heart: "M12 20C-3 11 6 0 12 7c6-7 15 4 0 13z",
    star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z", search: "M10 4a6 6 0 1 0 .01 0zM15 15l6 6",
    chat: "M4 4h16v12H10l-5 4v-4H4z", box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10", map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15",
    key: "M8 9a4 4 0 1 0 .01 0zM11 12l9 9M17 18l3-3", clock: "M12 3a9 9 0 1 0 .01 0zM12 7v5l4 3", lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
    gear: "M12 8a4 4 0 1 0 .01 0zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3", globe: "M12 3a9 9 0 1 0 .01 0zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18",
    gift: "M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C7 7 6 2 9 3c2 0 3 4 3 4zM12 7c5 0 6-5 3-4-2 0-3 4-3 4z"
  };

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function icon(name) { return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICONS[name] || ICONS.star) + '"/></svg>'; }
  function choose(buttons, active) { buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === active ? "true" : "false"); }); }
  function money(n) { return "RM" + Math.round(n).toLocaleString("en-MY"); }

  function picker(box, items, cls) {
    var row = el("div", cls), out = el("div", "explain"), buttons = [];
    out.setAttribute("aria-live", "polite");
    items.forEach(function (it, i) {
      var b = el("button", it.cls || "", it.label); b.type = "button";
      b.addEventListener("click", function () { choose(buttons, b); out.innerHTML = it.text; });
      buttons.push(b); row.appendChild(b);
      if (i === 0) { choose(buttons, b); out.innerHTML = it.text; }
    });
    box.appendChild(row); box.appendChild(out);
    return buttons;
  }

  function slider(box, label, min, max, value, step, show, onChange) {
    var wrap = el("label", "slider"), input = el("input"), val = el("output");
    wrap.appendChild(el("span", "", label)); input.type = "range"; input.min = min; input.max = max; input.step = step; input.value = value;
    wrap.appendChild(input); wrap.appendChild(val); box.appendChild(wrap);
    function update() { val.textContent = show(Number(input.value)); }
    input.addEventListener("input", function () { update(); onChange(); }); update();
    return input;
  }

  var R = {
    flow: function (box, v) {
      picker(box, v.steps.map(function (s, i) { return { label: "<i>" + (i + 1) + "</i>" + s[0], text: "<b>Step " + (i + 1) + ": " + s[0] + ".</b> " + s[1] }; }), "flow");
    },
    tiles: function (box, v) {
      var g = el("div", "tiles");
      v.items.forEach(function (t) { g.appendChild(el("div", "tile", icon(t[0]) + "<b>" + t[1] + "</b><span>" + t[2] + "</span>")); });
      box.appendChild(g);
    },
    flip: function (box, v) {
      var g = el("div", "tiles");
      v.cards.forEach(function (c) {
        var b = el("button", "tile flip", "<small>Myth</small><b>" + c[0] + "</b>"); b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () {
          var on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on);
          b.innerHTML = on ? "<small>Truth</small><span>" + c[1] + "</span>" : "<small>Myth</small><b>" + c[0] + "</b>";
        });
        g.appendChild(b);
      });
      box.appendChild(g);
    },
    compare: function (box, v) {
      var g = el("div", "compare");
      [v.left, v.right].forEach(function (side) { g.appendChild(el("div", "", "<b>" + side[0] + "</b><ul>" + side[1].map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>")); });
      box.appendChild(g);
    },
    gates: function (box, v) {
      var g = el("div", "gates"), out = el("div", "explain"), buttons = [];
      function judge() {
        var open = buttons.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; }).length;
        out.innerHTML = open === buttons.length ? "<b>All 4 say yes.</b> Go ahead and write the business plan." : "<b>" + open + " of 4 say yes.</b> Rethink the idea before spending money.";
      }
      v.gates.forEach(function (gate) {
        var b = el("button", "", "<b>" + gate[0] + "</b><span>" + gate[1] + "</span><em></em>"); b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); judge(); });
        buttons.push(b); g.appendChild(b);
      });
      box.appendChild(g); box.appendChild(out); judge();
    },
    bm: function (box) {
      var groups = [
        ["Core strategy", 1, [["Business mission", "Why the firm exists.", "Fresh, cheap drinks for hot school afternoons."], ["Basis of differentiation", "Why pick you.", "Real lemons and no long queue."], ["Target market", "Who you serve.", "Students leaving school."], ["Product/market scope", "What and where now, and later.", "Lemonade at one gate now, iced tea next year."]]],
        ["Resources", 2, [["Core competencies", "What you do best.", "A tasty mix and friendly service."], ["Key assets", "Things you own or control.", "Table, cooler, signboard, savings."]]],
        ["Financials", 3, [["Revenue streams", "How money comes in.", "Cups sold, plus snacks."], ["Cost structure", "Main costs.", "Lemons, sugar, ice, cups."], ["Financing/funding", "Start money and its source.", "RM100 from savings."]]],
        ["Operations", 4, [["Production", "How it is made.", "Mix at home each morning."], ["Channels", "How it reaches buyers.", "Sell directly at the stand."], ["Key partners", "Who helps.", "Fruit seller and the school guard who allows the spot."]]]
      ];
      var grid = el("div", "bm"), out = el("div", "explain"), buttons = [];
      groups.forEach(function (g) {
        var col = el("div", "s" + g[1], "<h4>" + g[0] + "</h4>");
        g[2].forEach(function (c) {
          var b = el("button", "", c[0]); b.type = "button";
          b.addEventListener("click", function () { choose(buttons, b); out.innerHTML = "<b>" + c[0] + ":</b> " + c[1] + "<br><span class='eg'>Lemonade stand: " + c[2] + "</span>"; });
          buttons.push(b); col.appendChild(b);
        });
        grid.appendChild(col);
      });
      box.appendChild(grid); box.appendChild(out); buttons[0].click();
    },
    forces: function (box) {
      picker(box, [
        { cls: "f-riv", label: "Rivalry", text: "<b>Rivalry among existing firms.</b> Fiercer with many similar rivals, slow growth and high fixed costs." },
        { cls: "f-new", label: "New entrants", text: "<b>Threat of new entrants.</b> Profits attract newcomers. Barriers such as licences, scale and brand keep them out." },
        { cls: "f-sup", label: "Supplier power", text: "<b>Supplier power.</b> High when suppliers are few or switching is costly." },
        { cls: "f-buy", label: "Buyer power", text: "<b>Buyer power.</b> High when buyers are few and large, or products are all alike." },
        { cls: "f-sub", label: "Substitutes", text: "<b>Threat of substitutes.</b> Easy switching to another kind of product pushes prices down." }
      ], "forces");
    },
    meter: function (box, v) {
      var list = el("div", "meters");
      v.rows.forEach(function (r) { list.appendChild(el("div", "meter", "<b>" + r[0] + "</b><div class='bar'><i style='width:" + r[1] + "%'></i></div><span>" + r[2] + "</span>")); });
      box.appendChild(list);
      box.appendChild(el("p", "hint", "Longer bar means more personal risk. Bar lengths are a picture, not measured figures."));
    },
    breakeven: function (box) {
      var out = el("div", "explain"), rent, price, cost;
      function calc() {
        var margin = price.value - cost.value;
        if (margin <= 0) { out.innerHTML = "<b>Never.</b> Each cup loses money. Raise the price or cut the cost."; return; }
        var cups = Math.ceil(rent.value / margin);
        out.innerHTML = "<span class='big'>" + cups + " cups a month</span> Each cup leaves " + money(margin) + " to pay the fixed cost of " + money(rent.value) + ".";
      }
      rent = slider(box, "Fixed cost per month", 100, 3000, 600, 50, money, calc);
      price = slider(box, "Price per cup", 1, 15, 5, 1, money, calc);
      cost = slider(box, "Cost to make one cup", 1, 10, 2, 1, money, calc);
      box.appendChild(out); calc();
    },
    ratio: function (box) {
      var out = el("div", "explain"), a, l;
      function calc() {
        var r = a.value / l.value;
        out.innerHTML = "<span class='big'>" + r.toFixed(2) + "</span> For every RM1 due soon, you have RM" + r.toFixed(2) + " available. " + (r < 1 ? "<b>Warning:</b> short-term bills are bigger than short-term assets." : "<b>Bills are covered.</b> Compare with your industry to judge how good it is.");
      }
      a = slider(box, "Current assets (cash, stock, money owed to you)", 1000, 20000, 9000, 500, money, calc);
      l = slider(box, "Current liabilities (bills due soon)", 1000, 20000, 4000, 500, money, calc);
      box.appendChild(out); calc();
    },
    runway: function (box) {
      var out = el("div", "explain"), tank = el("div", "tank", "<i></i>"), cash, spend, sales;
      function calc() {
        var burn = spend.value - sales.value, months = burn > 0 ? cash.value / burn : Infinity;
        tank.firstChild.style.width = Math.min(100, months / 24 * 100) + "%";
        out.innerHTML = burn > 0 ? "<span class='big'>" + months.toFixed(1) + " months</span> Burn rate: " + money(burn) + " a month." : "<b>No burn.</b> Sales cover spending, so the tank stops emptying.";
      }
      cash = slider(box, "Cash in the bank", 1000, 60000, 12000, 1000, money, calc);
      spend = slider(box, "Spending each month", 500, 10000, 4000, 250, money, calc);
      sales = slider(box, "Money from sales each month", 0, 10000, 2000, 250, money, calc);
      box.appendChild(tank); box.appendChild(out); calc();
    },
    window: function (box) {
      var out = el("div", "explain"), scene = el("div", "timeline", "<span>Too early</span><span>Window open</span><span>Too late</span><i></i>"), t;
      function calc() {
        var x = Number(t.value); scene.lastChild.style.left = x + "%";
        out.innerHTML = x < 34 ? "<b>Too early.</b> Few people need it yet." : x <= 66 ? "<b>Window open.</b> A new firm can realistically enter now." : "<b>Too late.</b> The market is crowded or the need has moved on.";
      }
      box.appendChild(scene);
      t = slider(box, "Time", 0, 100, 50, 1, function () { return ""; }, calc); calc();
    },
    life: function (box) {
      var stages = [["Introduction", 60, 178, "Few rules. Get the first product right and note what works."], ["Early growth", 170, 140, "Sales rise. The founder shifts from doing to managing and writes procedures."], ["Continuous growth", 300, 75, "Formal structure and delegation. Can current leaders take it further?"], ["Maturity", 430, 45, "Growth stalls. Focus on efficiency, partners and next products."], ["Decline", 540, 95, "Not certain. Strong leadership and adapting can avoid it."]];
      box.appendChild(el("div", "curve", "<svg viewBox='0 0 600 210' role='img' aria-label='Sales curve across five stages'><line x1='20' y1='195' x2='590' y2='195'/><path d='M30 185C100 182 130 165 170 140S250 90 300 75S390 42 430 45S510 70 570 120'/><circle r='13' cx='60' cy='178'/></svg>"));
      var dot = box.querySelector("circle"), out = el("div", "explain"), t;
      function calc() { var s = stages[t.value - 1]; dot.setAttribute("cx", s[1]); dot.setAttribute("cy", s[2]); out.innerHTML = "<b>" + s[0] + ".</b> " + s[3]; }
      t = slider(box, "Stage", 1, 5, 1, 1, function (n) { return n + " of 5"; }, calc);
      box.appendChild(out); calc();
    },
    match: function (box, v) {
      var at = 0, score = 0, q = el("div", "question"), row = el("div", "choices"), out = el("div", "explain"), done = false;
      function show() { done = false; q.textContent = v.items[at][0]; out.innerHTML = "Item " + (at + 1) + " of " + v.items.length + ". Score " + score + "."; }
      v.choices.forEach(function (c, i) {
        var b = el("button", "", c); b.type = "button";
        b.addEventListener("click", function () {
          if (done) return; done = true;
          var right = v.items[at][1] === i; if (right) score++;
          out.innerHTML = (right ? "<b>Correct.</b> " : "<b>Not quite.</b> It is " + v.choices[v.items[at][1]] + ". ") + "Score " + score + ".";
          var next = el("button", "next", at < v.items.length - 1 ? "Next item" : "Play again"); next.type = "button";
          next.addEventListener("click", function () { if (at < v.items.length - 1) at++; else { at = 0; score = 0; } show(); });
          out.appendChild(next);
        });
        row.appendChild(b);
      });
      box.appendChild(q); box.appendChild(row); box.appendChild(out); show();
    }
  };

  window.Visuals = {
    icon: icon,
    render: function (v) { var box = el("section", "visual"); box.appendChild(el("h3", "", v.title)); R[v.type](box, v); return box; }
  };
})();
