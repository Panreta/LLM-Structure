// tips.js: the "Tips for Math" page (tips.html). Reads the hidden <article>s
// Jekyll built from _tips/ and routes on the URL hash:
//   #        every tip, grouped by topic, with topic filter chips
//   #<tip>   one tip: its note, then the original picture, PDF or typed notes
(function () {
  "use strict";

  function $(s) { return document.querySelector(s); }
  function all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function text(node, sel) { var n = node.querySelector(sel); return n ? n.textContent.trim() : ""; }
  // Encode each part of a path, so spaces, Chinese names and quotes work in URLs.
  function href(path) { return path.split("/").map(encodeURIComponent).join("/"); }

  var tips = all("#tips article").map(function (a) {
    return {
      id: a.dataset.id,
      topic: a.dataset.topic || "Other",
      file: a.dataset.file || "",
      type: a.dataset.type || "",
      pages: parseInt(a.dataset.pages, 10) || 0,
      source: a.dataset.source || "",
      title: text(a, ".t-title"),
      note: text(a, ".t-note"),
      body: a.querySelector(".t-body")
    };
  });

  var topics = [];
  tips.forEach(function (t) { if (topics.indexOf(t.topic) < 0) topics.push(t.topic); });

  var TYPE = { image: "Picture", pdf: "PDF", notes: "Typed notes", code: "Code" };
  var baseTitle = document.title;
  var filter = "";

  function typeset(node) {
    var M = window.MathJax;
    if (M && M.typesetPromise) {
      if (M.typesetClear) M.typesetClear([node]);
      M.typesetPromise([node]).catch(function () {});
    }
  }
  window.addEventListener("mj-ready", function () { typeset($("#view").hidden ? $("#groups") : $("#tip-body")); });

  // ---------- list ----------
  function renderFilters() {
    var f = $("#filters");
    f.innerHTML = "";
    [""].concat(topics).forEach(function (l) {
      var c = el("button", "chip", l || "All");
      c.type = "button";
      c.setAttribute("aria-pressed", String(l === filter));
      c.addEventListener("click", function () {
        filter = l;
        renderFilters();
        renderGroups();
        var again = $('#filters .chip[aria-pressed="true"]');
        if (again) again.focus();
      });
      f.appendChild(c);
    });
  }

  function renderGroups() {
    var g = $("#groups");
    g.innerHTML = "";
    topics.filter(function (tp) { return !filter || tp === filter; }).forEach(function (tp) {
      var sec = el("section", "tip-group");
      var list = tips.filter(function (t) { return t.topic === tp; });
      sec.appendChild(el("h2", "tip-group-title", tp + " · " + list.length));
      var cards = el("div", "cards");
      list.forEach(function (t) {
        var a = el("a", "card");
        a.href = "#" + t.id;
        var tags = el("div", "tags");
        tags.appendChild(el("span", "tag", TYPE[t.type] || t.type));
        a.appendChild(tags);
        a.appendChild(el("h3", "card-title", t.title));
        a.appendChild(el("p", "card-desc", t.note));
        cards.appendChild(a);
      });
      sec.appendChild(cards);
      g.appendChild(sec);
    });
  }

  // ---------- one tip ----------
  function renderTip(t) {
    var i = tips.indexOf(t);
    var labels = $("#view-labels");
    labels.innerHTML = "";
    labels.appendChild(el("span", "tag", t.topic));
    labels.appendChild(el("span", "tag", TYPE[t.type] || t.type));
    $("#view-title").textContent = t.title;
    $("#view-desc").textContent = t.note;
    document.title = t.title + " · " + baseTitle;

    var body = $("#tip-body");
    body.innerHTML = "";
    var src = t.file ? href(t.file) : "";

    if (t.type === "image") {
      var fig = el("figure", "tip-figure");
      var img = el("img");
      img.src = src;
      img.alt = t.title;
      img.loading = "lazy";
      fig.appendChild(img);
      body.appendChild(fig);
    } else if (t.type === "pdf") {
      var frame = el("iframe", "tip-pdf");
      frame.src = src;
      frame.title = t.title;
      body.appendChild(frame);
    }

    // Typed notes, or extra words for a picture or PDF.
    if (t.body && t.body.textContent.trim()) {
      var notes = el("div", "notes tip-notes");
      notes.innerHTML = t.body.innerHTML;
      body.appendChild(notes);
    }

    if (t.source) body.appendChild(el("p", "fig-hint", "Source: " + t.source));

    if (t.file) {
      var open = el("a", "edit-link", t.type === "pdf"
        ? "Open the PDF" + (t.pages ? " (" + t.pages + (t.pages === 1 ? " page)" : " pages)") : "")
        : "Open the original file");
      open.href = src;
      open.target = "_blank";
      open.rel = "noopener";
      body.appendChild(open);
    }

    var nav = $("#tip-nav");
    nav.innerHTML = "";
    if (i > 0) {
      var prev = el("a", "story-step", "← " + tips[i - 1].title);
      prev.href = "#" + tips[i - 1].id;
      nav.appendChild(prev);
    }
    if (i < tips.length - 1) {
      var next = el("a", "story-step next", tips[i + 1].title + " →");
      next.href = "#" + tips[i + 1].id;
      nav.appendChild(next);
    }
    typeset(body);
  }

  function route(initial) {
    var id = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var t = tips.filter(function (x) { return x.id === id; })[0] || null;
    $("#home").hidden = !!t;
    $("#view").hidden = !t;
    if (t) {
      renderTip(t);
      window.scrollTo(0, 0);
      if (!initial) $("#view-title").focus();
    } else {
      document.title = baseTitle;
      renderFilters();
      renderGroups();
      typeset($("#groups"));
    }
  }

  window.addEventListener("hashchange", function () { route(false); });
  route(true);
})();
