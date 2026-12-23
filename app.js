/* Post ideas for Blotato partners.
   No server and no tracking. Everything shown comes from data.js, which is built and rule-checked
   by tools/build.py. Nothing is stored and nothing is sent.
   Text is always added with textContent, never as HTML. */
(function () {
  "use strict";

  var D = window.POST_IDEAS;
  var $ = function (id) { return document.getElementById(id); };
  var NO_LINK = "[your link]";

  if (!D || !D.examples || !D.examples.length) {
    var p = document.createElement("p");
    p.className = "notice";
    p.textContent = "The examples didn't load. Refresh the page to try again.";
    $("cards").appendChild(p);
    return;
  }

  var sheet = $("sheet");
  var state = { ex: D.examples[0].id, aud: D.audiences[0].id, plat: D.platforms[0].id };

  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Text with the [blanks] highlighted. */
  function rich(tag, cls, text) {
    var n = el(tag, cls);
    String(text).split(/(\[[^\]]+\])/).forEach(function (part) {
      if (!part) return;
      if (part.charAt(0) === "[" && part.charAt(part.length - 1) === "]") n.appendChild(el("mark", "blank", part));
      else n.appendChild(document.createTextNode(part));
    });
    return n;
  }

  /* ---------- copy buttons ---------- */

  function copyButton(getText, label) {
    var b = el("button", "btn btn-ghost btn-sm", label || "Copy");
    b.type = "button";
    b.addEventListener("click", function () {
      var text = getText();
      var done = function (ok) {
        var old = label || "Copy";
        b.textContent = ok ? "Copied" : "Select and copy";
        setTimeout(function () { b.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else done(false);
    });
    return b;
  }

  function block(title, copyText) {
    var b = el("div", "block");
    var head = el("div", "block-head");
    head.appendChild(el("h4", null, title));
    if (copyText) head.appendChild(copyButton(function () { return copyText; }));
    b.appendChild(head);
    return b;
  }

  function table(heads, rows, classes) {
    var t = el("table"), thead = el("thead"), tr = el("tr"), tbody = el("tbody");
    heads.forEach(function (h) { var th = el("th", null, h); th.scope = "col"; tr.appendChild(th); });
    thead.appendChild(tr); t.appendChild(thead);
    rows.forEach(function (r) {
      var row = el("tr");
      r.forEach(function (cell, i) {
        var td = rich("td", classes[i] || null, cell);
        td.setAttribute("data-label", heads[i]);
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    t.appendChild(tbody);
    return t;
  }

  /* ---------- the library ---------- */

  /* The preview on top of a card. Clicking it opens the original in a new tab. */
  function preview(ex) {
    var a = el("a", "preview");
    a.href = ex.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Watch the original: " + ex.source + ", by " + ex.by + " (opens in a new tab)");
    if (ex.image) {
      var img = el("img");
      img.src = ex.image; img.alt = ""; img.loading = "lazy"; img.width = 720; img.height = 405;
      a.appendChild(img);
    } else {
      var t = el("span", "preview-text");
      t.appendChild(el("b", null, ex.source));
      t.appendChild(el("span", null, "\u201C" + ex.hook + "\u201D"));
      a.appendChild(t);
    }
    var play = el("span", "play"); play.setAttribute("aria-hidden", "true");
    a.appendChild(play);
    a.appendChild(el("span", "preview-tag", "Watch the original"));
    return a;
  }

  function views(n) {
    if (n >= 1e6) return (Math.floor(n / 1e5) / 10) + "M";
    if (n >= 1e3) return Math.floor(n / 1e3) + "K";
    return String(n);
  }

  /* Show only the examples that have a script for the chosen platform. */
  function filterCards() {
    var plat = find(D.platforms, state.plat), hidden = 0, n = 0;
    D.examples.forEach(function (ex) {
      var off = !supports(ex, plat), card = $("card-" + ex.id);
      card.hidden = off;
      if (off) hidden++;
      else { n++; card.querySelector(".card-num").textContent = (n < 10 ? "0" : "") + n; }
    });
    var note = $("filter-note");
    if (!note) return;
    note.hidden = !hidden;
    note.textContent = hidden ? "Showing the " + (D.examples.length - hidden) + " examples with a script for: " + plat.label + ". Pick another platform to see all " + D.examples.length + "." : "";
  }

  function renderCards() {
    var wrap = $("cards");
    wrap.textContent = "";
    D.examples.forEach(function (ex, i) {
      var c = el("article", "card");
      c.id = "card-" + ex.id;
      c.appendChild(preview(ex));
      var body = el("div", "card-body");
      var top = el("div", "card-top");
      top.appendChild(el("span", "card-num", (i < 9 ? "0" : "") + (i + 1)));
      if (ex.views) top.appendChild(el("span", "card-views", views(ex.views) + " views"));
      top.appendChild(el("span", "label", ex.kind));
      body.appendChild(top);
      body.appendChild(el("h3", null, ex.source));
      body.appendChild(el("p", "card-src", ex.by));
      if (ex.image) body.appendChild(el("blockquote", "quote", "\u201C" + ex.hook + "\u201D"));
      body.appendChild(el("p", "label", "Why it works"));
      var ul = el("ul", "why");
      ex.why.forEach(function (w) { ul.appendChild(el("li", null, w)); });
      body.appendChild(ul);
      var act = el("div", "card-actions");
      var go = el("button", "btn btn-primary btn-wide", "Get the script");
      go.type = "button";
      go.addEventListener("click", function () { openSheet(ex.id); });
      act.appendChild(go);
      body.appendChild(act);
      c.appendChild(body);
      wrap.appendChild(c);
    });
  }

  /* ---------- the pickers: one at the top of the page, one inside the script ---------- */

  var GROUPS = [
    { wrap: "aud-pills", name: "aud", key: "aud", list: D.audiences },
    { wrap: "plat-pills", name: "plat", key: "plat", list: D.platforms },
    { wrap: "aud-pills-2", name: "aud2", key: "aud", list: D.audiences },
    { wrap: "plat-pills-2", name: "plat2", key: "plat", list: D.platforms }
  ];

  function buildPills(g) {
    var wrap = $(g.wrap);
    g.list.forEach(function (item) {
      var lab = el("label", "pill");
      var input = el("input");
      input.type = "radio"; input.name = g.name; input.value = item.id;
      input.addEventListener("change", function () { state[g.key] = item.id; update(); });
      lab.appendChild(input);
      lab.appendChild(el("span", null, item.label));
      wrap.appendChild(lab);
    });
  }

  function syncPills() {
    GROUPS.forEach(function (g) {
      var inputs = document.getElementsByName(g.name);
      for (var i = 0; i < inputs.length; i++) inputs[i].checked = inputs[i].value === state[g.key];
    });
    $("aud-who").textContent = find(D.audiences, state.aud).who;
    filterCards();
  }

  /* ---------- the script ---------- */

  function fill(text, ex) {
    return String(text).split("{WORD}").join(ex.word).split("{LINK}").join(NO_LINK);
  }

  function supports(ex, plat) { return ex.formats.indexOf(plat.format) !== -1; }

  function renderScript() {
    var out = $("out");
    out.textContent = "";

    var ex = find(D.examples, state.ex), aud = find(D.audiences, state.aud), plat = find(D.platforms, state.plat);
    var moved = false;
    if (!supports(ex, plat)) {  /* a Reel has no long outline: show its short script */
      for (var i = 0; i < D.platforms.length; i++) if (supports(ex, D.platforms[i])) { plat = D.platforms[i]; break; }
      state.plat = plat.id;
      moved = true;
    }
    /* hide the platforms this example has no script for */
    var inputs = document.getElementsByName("plat2");
    for (var j = 0; j < inputs.length; j++) {
      var off = !supports(ex, find(D.platforms, inputs[j].value));
      inputs[j].disabled = off;
      inputs[j].parentNode.hidden = off;  /* hide it: a crossed-out choice only raises questions */
    }
    syncPills();

    var s = ex.scripts[aud.id];
    var isLong = plat.format === "long";
    var all = [];  /* the whole script as plain text, for one copy */

    $("sheet-title").textContent = ex.source;
    $("sheet-src").textContent = ex.by + " \u00B7 " + ex.kind;

    var head = el("div", "out-head");
    head.appendChild(el("p", null, "The original's own lines, with [blanks] for your real numbers. Change anything that doesn't sound like you."));
    head.appendChild(copyButton(function () { return all.join("\n"); }, "Copy the whole script"));
    out.appendChild(head);
    if (moved) out.appendChild(el("p", "notice", "The original is a Reel, so this example has a short script, not a long YouTube outline."));

    /* the original's own opening, to compare with */
    var ob = el("div", "block");
    var oh = el("div", "block-head");
    oh.appendChild(el("h4", null, "How the original opens"));
    var ow = el("a", "btn btn-ghost btn-sm", "Watch it");
    ow.href = ex.url; ow.target = "_blank"; ow.rel = "noopener noreferrer";
    oh.appendChild(ow);
    ob.appendChild(oh);
    ob.appendChild(el("blockquote", "quote", "\u201C" + ex.opening + "\u201D"));
    out.appendChild(ob);

    /* hooks */
    var hb = block(isLong ? "3 ways to open yours" : "3 hooks to try");
    var ol = el("ol", "hooks");
    all.push(isLong ? "WAYS TO OPEN" : "HOOKS");
    s.hooks.forEach(function (h, i) {
      var li = el("li");
      li.appendChild(rich("span", null, h));
      li.appendChild(copyButton(function () { return h; }));
      ol.appendChild(li);
      all.push((i + 1) + ". " + h);
    });
    hb.appendChild(ol);
    out.appendChild(hb);

    if (!isLong) {
      var rows = s.short.map(function (r) {
        return [r[0], r[1], r[2] === "{HOOK}" ? "Your hook, word for word" : r[2]];
      });
      rows.push(["22 to 30", fill(plat.cta_screen, ex), fill(plat.cta, ex)]);
      var sb = block("30-second script");
      sb.appendChild(table(["Seconds", "On screen", "You say"], rows, [null, "show", "say"]));
      out.appendChild(sb);
      all.push("", "30-SECOND SCRIPT");
      rows.forEach(function (r) { all.push(r[0] + " | On screen: " + r[1] + " | Say: " + r[2]); });

      var cap = ex.caption + " " + fill(plat.caption_end, ex);
      var cb = block("Caption", cap);
      cb.appendChild(rich("p", "plain", cap));
      out.appendChild(cb);
      all.push("", "CAPTION", cap);
    } else {
      var tb = block("Title ideas");
      var tl = el("ul", "titles");
      all.push("", "TITLE IDEAS");
      ex.titles.forEach(function (t) { tl.appendChild(rich("li", null, t)); all.push("- " + t); });
      tb.appendChild(tl);
      out.appendChild(tb);

      var lb = block("The original, minute by minute");
      lb.appendChild(table(["In the original", "What happens"], ex.long, [null, "show"]));
      lb.appendChild(el("p", "tip", "Keep the same order. Use your own screen, your own words and your own real numbers."));
      out.appendChild(lb);
      all.push("", "THE ORIGINAL, MINUTE BY MINUTE");
      ex.long.forEach(function (r) { all.push(r[0] + ": " + r[1]); });
    }

    /* where the link goes */
    var linkText = fill(plat.link_text, ex);
    if (isLong) linkText = linkText + "\n" + ex.caption;
    var kb = block(plat.link_label, linkText);
    kb.appendChild(rich("p", "plain mono", linkText));
    kb.appendChild(el("p", "tip", fill(plat.tip, ex)));
    out.appendChild(kb);
    all.push("", plat.link_label.toUpperCase(), linkText);
  }

  /* ---------- opening and closing the script ---------- */

  var pushed = false;           /* opening the script added a step to the browser's history */
  var closingFromBack = false;  /* the Back button is closing the script: the address is already right */

  function openSheet(id, fromAddress) {
    state.ex = id;
    D.examples.forEach(function (ex) { $("card-" + ex.id).classList.toggle("is-picked", ex.id === id); });
    syncPills();
    renderScript();
    var wasOpen = sheet.open;
    if (!wasOpen) {
      if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
    }
    sheet.scrollTop = 0;
    writeHash(!wasOpen && !fromAddress);
  }

  function closeSheet() {
    if (sheet.close) sheet.close(); else sheet.removeAttribute("open");
  }

  /* ---------- the address bar: #/example/audience/platform ---------- */

  function readHash() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    if (parts.length !== 3) return false;
    if (!find(D.examples, parts[0]) || !find(D.audiences, parts[1]) || !find(D.platforms, parts[2])) return false;
    state.ex = parts[0]; state.aud = parts[1]; state.plat = parts[2];
    return true;
  }

  function writeHash(push) {
    var h = "#/" + state.ex + "/" + state.aud + "/" + state.plat;
    if (location.hash === h) return;
    if (push) { history.pushState({ sheet: 1 }, "", h); pushed = true; }
    else history.replaceState(history.state, "", h);
  }

  /* The address changed: the Back or Forward button, or a link to one script. */
  function route() {
    if (readHash()) openSheet(state.ex, true);
    else if (sheet.open) { closingFromBack = true; pushed = false; closeSheet(); }
  }

  function update() {
    syncPills();
    if (sheet.open) { renderScript(); writeHash(); }
  }

  /* ---------- start ---------- */

  /* Closing comes first, so the panel can always be closed even if something below fails. */
  $("sheet-close").addEventListener("click", closeSheet);
  /* A click outside the panel closes it. Only if the press also started outside:
     dragging to select text and letting go outside must not close the script. */
  var downOutside = false;
  sheet.addEventListener("mousedown", function (e) { downOutside = e.target === sheet; });
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet && downOutside) closeSheet();
    downOutside = false;
  });
  sheet.addEventListener("close", function () {
    if (closingFromBack) { closingFromBack = false; return; }
    if (pushed) { pushed = false; history.back(); }   /* take back the step that opening added */
    else history.replaceState(null, "", location.pathname + location.search);
  });

  var fromHash = readHash();

  renderCards();
  GROUPS.forEach(buildPills);
  syncPills();
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);

  if (fromHash) openSheet(state.ex, true);
})();
