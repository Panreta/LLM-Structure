// latex-expr.js: compile a formula typed in LaTeX, Markdown ($$…$$) or plain
// text into a complex-valued function of the angle θ (also written t or x).
// Used by the Fourier series lab. LatexExpr.compile(src) returns
// { f: θ → [re, im], infinite: bool } or throws an Error with a readable message.
(function () {
  "use strict";

  var NINF = 300; // terms kept from an infinite sum (two-sided: ±150)

  // ---------- complex numbers as [re, im] ----------
  var C = {
    add: function (a, b) { return [a[0] + b[0], a[1] + b[1]]; },
    sub: function (a, b) { return [a[0] - b[0], a[1] - b[1]]; },
    mul: function (a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; },
    div: function (a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    exp: function (z) { var r = Math.exp(z[0]); return [r * Math.cos(z[1]), r * Math.sin(z[1])]; },
    log: function (z) { return [Math.log(Math.hypot(z[0], z[1])), Math.atan2(z[1], z[0])]; },
    sin: function (z) { return [Math.sin(z[0]) * Math.cosh(z[1]), Math.cos(z[0]) * Math.sinh(z[1])]; },
    cos: function (z) { return [Math.cos(z[0]) * Math.cosh(z[1]), -Math.sin(z[0]) * Math.sinh(z[1])]; },
    sinh: function (z) { return [Math.sinh(z[0]) * Math.cos(z[1]), Math.cosh(z[0]) * Math.sin(z[1])]; },
    cosh: function (z) { return [Math.cosh(z[0]) * Math.cos(z[1]), Math.sinh(z[0]) * Math.sin(z[1])]; },
    pow: function (a, b) {
      if (b[1] === 0 && Number.isInteger(b[0]) && Math.abs(b[0]) <= 4096) {
        var n = Math.abs(b[0]), r = [1, 0], x = a;
        while (n) { if (n & 1) r = C.mul(r, x); x = C.mul(x, x); n >>= 1; }
        return b[0] < 0 ? C.div([1, 0], r) : r;
      }
      if (a[0] === 0 && a[1] === 0) return b[0] > 0 ? [0, 0] : [NaN, NaN];
      if (a[1] === 0 && a[0] > 0 && b[1] === 0) return [Math.pow(a[0], b[0]), 0];
      return C.exp(C.mul(b, C.log(a)));
    }
  };
  C.tan = function (z) { return C.div(C.sin(z), C.cos(z)); };
  C.tanh = function (z) { return C.div(C.sinh(z), C.cosh(z)); };
  C.sqrt = function (z) { return z[1] === 0 && z[0] >= 0 ? [Math.sqrt(z[0]), 0] : C.pow(z, [0.5, 0]); };
  C.abs = function (z) { return [Math.hypot(z[0], z[1]), 0]; };
  C.sign = function (z) { return [z[0] > 0 ? 1 : z[0] < 0 ? -1 : 0, 0]; };
  C.Re = function (z) { return [z[0], 0]; };
  C.Im = function (z) { return [z[1], 0]; };
  C.conj = function (z) { return [z[0], -z[1]]; };

  var FUNCS = { sin: 1, cos: 1, tan: 1, sinh: 1, cosh: 1, tanh: 1, exp: 1, log: 1, ln: 1, sqrt: 1, abs: 1, sign: 1, sgn: 1, Re: 1, Im: 1, conj: 1 };
  var ANGLE = { theta: 1, vartheta: 1, t: 1, x: 1 };
  var WORDS = ["theta", "vartheta", "sinh", "cosh", "tanh", "sin", "cos", "tan", "exp", "log", "ln", "sqrt", "sign", "sgn", "abs", "conj", "infty", "pi", "sum", "frac", "odd", "even", "Re", "Im"];
  var SKIP = { left: 1, right: 1, big: 1, Big: 1, bigg: 1, Bigg: 1, bigl: 1, bigr: 1, Bigl: 1, Bigr: 1, biggl: 1, biggr: 1, displaystyle: 1, textstyle: 1, limits: 1, nolimits: 1, quad: 1, qquad: 1, dots: 1, ldots: 1, cdots: 1, mathbb: 0 };
  var TEXTLIKE = { text: 1, textrm: 1, mathrm: 1, operatorname: 1, mathit: 1, textit: 1, mathbb: 1, mbox: 1 };

  function fail(msg) { throw new Error(msg); }

  // ---------- tokens ----------
  function tokenize(src) {
    var s = src.trim(), md = /\$\$([\s\S]+?)\$\$/.exec(s) || /\\\[([\s\S]+?)\\\]/.exec(s) || /\$([^$]+)\$/.exec(s);
    if (md) s = md[1].trim();
    s = s.replace(/^\$\$?|\$\$?$/g, "").replace(/^\\\[|\\\]$/g, "").replace(/^\\\(|\\\)$/g, "");
    s = s.replace(/θ/g, "\\theta ").replace(/π/g, "\\pi ").replace(/∑/g, "\\sum ").replace(/∞/g, "\\infty ")
      .replace(/[·×]/g, "*").replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/³/g, "^3").replace(/≈|≡/g, "=");
    var out = [], i = 0, m;
    while (i < s.length) {
      var ch = s[i];
      if (/\s/.test(ch) || ch === "&") { i++; continue; }
      if (ch === "\\") {
        m = /^\\([A-Za-z]+)/.exec(s.slice(i));
        if (!m) { // \, \; \! \  \{ \} \|
          var nx = s[i + 1];
          if (nx === "{") out.push({ t: "(" }); else if (nx === "}") out.push({ t: ")" }); else if (nx === "|") out.push({ t: "|" });
          i += 2; continue;
        }
        var name = m[1]; i += m[0].length;
        if (name === "left" || name === "right") { if (s[i] === ".") i++; continue; }
        if (SKIP[name]) continue;
        if (TEXTLIKE[name]) {
          var j = i; while (s[j] === " ") j++;
          if (s[j] === "{") {
            var depth = 1, k = j + 1; while (k < s.length && depth) { if (s[k] === "{") depth++; else if (s[k] === "}") depth--; k++; }
            var inner = s.slice(j + 1, k - 1).trim(); i = k;
            if (/^[A-Za-z ]+$/.test(inner)) { out.push(FUNCS[inner] ? { t: "w", v: inner } : { t: "w", v: inner.replace(/\s+/g, " ") }); continue; }
            out.push.apply(out, tokenize(inner)); continue;
          }
          continue;
        }
        if (name === "cdot" || name === "times") { out.push({ t: "*" }); continue; }
        if (name === "div") { out.push({ t: "/" }); continue; }
        if (name === "lvert" || name === "rvert" || name === "vert" || name === "mid") { out.push({ t: "|" }); continue; }
        if (name === "approx" || name === "equiv") { out.push({ t: "=" }); continue; }
        if (name === "ge" || name === "geq") { out.push({ t: ">=" }); continue; }
        if (name === "in") { out.push({ t: "in" }); continue; }
        if (name === "dfrac" || name === "tfrac") name = "frac";
        if (name === "overline" || name === "bar") name = "conj";
        out.push({ t: "w", v: name });
        continue;
      }
      if (/[0-9.]/.test(ch)) {
        m = /^[0-9]*\.?[0-9]+|^[0-9]+/.exec(s.slice(i));
        out.push({ t: "num", v: m[0] }); i += m[0].length; continue;
      }
      if (/[A-Za-z]/.test(ch)) {
        var rest = s.slice(i), hit = null;
        for (var w = 0; w < WORDS.length; w++) if (rest.indexOf(WORDS[w]) === 0) { hit = WORDS[w]; break; }
        if (hit) { out.push({ t: "w", v: hit }); i += hit.length; } else { out.push({ t: "w", v: ch }); i++; }
        continue;
      }
      if (ch === ">" && s[i + 1] === "=") { out.push({ t: ">=" }); i += 2; continue; }
      if ("+-*/^_!=,()[]{}|".indexOf(ch) >= 0) { out.push({ t: ch === "[" ? "(" : ch === "]" ? ")" : ch }); i++; continue; }
      fail("I don't understand the character “" + ch + "”.");
    }
    return out;
  }

  // ---------- parser: tokens → closures over a slot array env (env[0] = θ) ----------
  function compile(src) {
    if (!src || !src.trim()) fail("Type a formula first.");
    var toks = tokenize(src);
    // Keep what follows the last top-level "=" (drops a left side like f(θ) =).
    var depth = 0, cut = 0;
    toks.forEach(function (tk, k) {
      if (tk.t === "(" || tk.t === "{") depth++;
      else if (tk.t === ")" || tk.t === "}") depth--;
      else if (tk.t === "=" && depth === 0 && !(toks[k - 2] && toks[k - 2].t === "_")) cut = k + 1;
    });
    toks = toks.slice(cut);
    if (!toks.length) fail("There is nothing after the “=” sign.");

    var pos = 0, scope = {}, nslots = 1, absDepth = 0, infinite = false;
    function peek() { return toks[pos]; }
    function is(t, v) { var k = toks[pos]; return k && k.t === t && (v == null || k.v === v); }
    function eat(t) { if (!is(t)) fail("Expected “" + (t === ")" ? ")" : t === "}" ? "}" : t) + "”" + where() + "."); return toks[pos++]; }
    function where() { var k = toks[pos]; return k ? " near “" + (k.v || k.t) + "”" : " at the end"; }
    function konst(z) { var f = function () { return z; }; f.k = z; return f; }

    function expr() {
      var sign = 1;
      if (is("+")) pos++; else if (is("-")) { pos++; sign = -1; }
      var acc = term();
      if (sign < 0) acc = neg(acc);
      while (is("+") || is("-")) {
        var op = toks[pos++].t;
        acc = plus(acc, term(), op === "+");
      }
      return acc;
    }
    function plus(a, b, add) { return add ? function (e) { return C.add(a(e), b(e)); } : function (e) { return C.sub(a(e), b(e)); }; }
    function neg(a) { return function (e) { var z = a(e); return [-z[0], -z[1]]; }; }

    function startsFactor() {
      var k = peek();
      if (!k) return false;
      if (k.t === "num" || k.t === "(" || k.t === "{") return true;
      if (k.t === "|") return absDepth === 0;
      if (k.t === "w") return k.v !== "odd" && k.v !== "even";
      return false;
    }
    function term() {
      var acc = factor();
      for (;;) {
        if (is("*")) { pos++; acc = times(acc, factor()); }
        else if (is("/")) { pos++; acc = over(acc, factor()); }
        else if (startsFactor()) acc = times(acc, factor());
        else return acc;
      }
    }
    function times(a, b) { return function (e) { return C.mul(a(e), b(e)); }; }
    function over(a, b) { return function (e) { return C.div(a(e), b(e)); }; }

    function factor() {
      var base = primary();
      for (;;) {
        if (is("^")) { pos++; var ex = arg(); base = power(base, ex); }
        else if (is("!")) { pos++; base = fact(base); }
        else if (is("_")) fail("Subscripted symbols like a_n are not supported: write the coefficients out" + where() + ".");
        else return base;
      }
    }
    function power(b, x) {
      if (b.isE) return function (e) { return C.exp(x(e)); };
      return function (e) { return C.pow(b(e), x(e)); };
    }
    function fact(a) { return function (e) { var n = Math.round(a(e)[0]), r = 1; for (var k = 2; k <= n; k++) r *= k; return [r, 0]; }; }

    // A LaTeX argument: {…}, or a single token (the first digit of a number).
    function arg() {
      if (is("{")) { pos++; var a = expr(); eat("}"); return a; }
      var k = peek();
      if (!k) fail("Something is missing at the end.");
      if (k.t === "num" && k.v.length > 1 && /^[0-9]{2}/.test(k.v)) { var d = k.v.charAt(0); k.v = k.v.slice(1); return konst([+d, 0]); }
      if (k.t === "-") { pos++; return neg(arg()); }
      return primary();
    }
    function primary() {
      var k = peek();
      if (!k) fail("The formula ends too early.");
      if (k.t === "num") { pos++; return konst([parseFloat(k.v), 0]); }
      if (k.t === "(") { pos++; var a = expr(); eat(")"); return a; }
      if (k.t === "{") { pos++; var b = expr(); eat("}"); return b; }
      if (k.t === "|") { pos++; absDepth++; var c = expr(); eat("|"); absDepth--; return function (e) { return C.abs(c(e)); }; }
      if (k.t !== "w") fail("Unexpected “" + k.t + "”" + where() + ".");
      pos++;
      var v = k.v;
      if (scope[v] != null) { var slot = scope[v]; return function (e) { return [e[slot], 0]; }; }
      if (ANGLE[v]) return function (e) { return [e[0], 0]; };
      if (v === "i" || v === "j" && scope.j == null) return konst([0, 1]);
      if (v === "e") { var E = konst([Math.E, 0]); E.isE = true; return E; }
      if (v === "pi") return konst([Math.PI, 0]);
      if (v === "frac") { var n = fracArg(), d = fracArg(); return over(n, d); }
      if (v === "sum") return sum();
      if (FUNCS[v]) return func(v);
      if (v === "infty") fail("∞ can only be a limit of a sum.");
      fail("Unknown symbol “" + v + "”. Use θ (or t, x) for the angle, i for √−1, and numbers for coefficients.");
    }
    function fracArg() { return arg(); }
    function func(v) {
      var p = null;
      if (is("^")) { pos++; p = arg(); }
      var a;
      if (v === "sqrt" || v === "conj") a = arg();
      else {
        // The argument is the implicit product that follows: \sin 2\theta, \sin(2k-1)\theta.
        if (!startsFactor()) fail("“\\" + v + "” needs an argument" + where() + ".");
        a = factor();
        while (startsFactor() && !(is("w") && (FUNCS[peek().v] || peek().v === "sum" || peek().v === "frac"))) a = times(a, factor());
      }
      var F = C[v === "ln" ? "log" : v === "sgn" ? "sign" : v], g = function (e) { return F(a(e)); };
      if (p) { var h = g; g = function (e) { return C.pow(h(e), p(e)); }; }
      return g;
    }

    // \sum_{n=a}^{b} body, \sum_{n \in \mathbb{Z}}, \sum_{n\ \text{odd}}, \sum_{n=1,3,5,\dots}
    function sum() {
      var v = null, lo = null, hi = null, step = 1, parity = null, all = false;
      function sub() {
        var braced = is("{"); if (braced) pos++;
        var k = eat("w"); v = k.v;
        if (is("=")) { pos++; lo = bound(); if (is(",")) { pos++; if (is("num")) { var second = parseFloat(eat("num").v); step = second - lo; } while (is(",") || is("num")) pos++; } }
        else if (is(">=")) { pos++; lo = bound(); }
        else if (is("in")) { pos++; var z = eat("w"); if (z.v !== "Z") fail("Only n ∈ ℤ is supported after ∈."); all = true; }
        if (is(",")) pos++;
        if (is("w", "odd") || is("w", "even")) parity = toks[pos++].v;
        if (braced) eat("}");
      }
      function bound() {
        var s = 1; if (is("-")) { pos++; s = -1; } else if (is("+")) pos++;
        if (is("w", "infty")) { pos++; return s * Infinity; }
        var save = scope; scope = {};
        var b = is("{") ? arg() : primary();
        scope = save;
        var val = b([0])[0];
        if (!isFinite(val)) fail("A sum limit must be a number.");
        return s * val;
      }
      for (var r = 0; r < 2; r++) {
        if (is("_")) { pos++; sub(); }
        else if (is("^")) { pos++; if (is("{")) { pos++; hi = bound(); eat("}"); } else hi = bound(); }
      }
      if (!v) fail("Write the summation index, as in \\sum_{n=1}^{\\infty}.");
      if (all) { lo = -Infinity; hi = Infinity; }
      if (lo == null) lo = parity ? 1 : (hi == null ? -Infinity : 0);
      if (hi == null) hi = Infinity;
      if (!isFinite(lo) || !isFinite(hi)) infinite = true;
      if (!isFinite(lo) && !isFinite(hi)) { lo = -NINF / 2; hi = NINF / 2; }
      else if (!isFinite(hi)) hi = lo + (NINF - 1) * step;
      else if (!isFinite(lo)) lo = hi - (NINF - 1) * step;
      if (step <= 0) fail("The sum must count upward.");
      if (parity) { var want = parity === "odd" ? 1 : 0; if (((lo % 2) + 2) % 2 !== want) lo += 1; step = 2; if (!isFinite(hi) || hi - lo > (NINF - 1) * 2) hi = lo + (NINF - 1) * 2; }
      if ((hi - lo) / step > 5000) fail("That sum has too many terms.");
      var prev = scope[v], slot = nslots++;
      scope[v] = slot;
      var body = term();
      if (prev == null) delete scope[v]; else scope[v] = prev;
      return function (e) {
        var re = 0, im = 0;
        for (var n = lo; n <= hi + 1e-9; n += step) { e[slot] = n; var z = body(e); re += z[0]; im += z[1]; }
        return [re, im];
      };
    }

    var f = expr();
    if (pos < toks.length) fail("I couldn't read the formula" + where() + ".");
    var n = nslots;
    return {
      infinite: infinite,
      f: function (th) { var e = new Array(n); e[0] = th; return f(e); }
    };
  }

  window.LatexExpr = { compile: compile, NINF: NINF };
})();
