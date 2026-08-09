/* Monolit Gradnja - zajednički sloj animacija za podstranice.
   Sam ubacuje stilove i radi nad sadržajem koji React montira kasnije.
   Stanje se drži isključivo u CSS klasama, pa preživljava zamenu čvorova. */
(function () {
  if (window.__mgAnim) return;
  window.__mgAnim = true;

  var T0 = Date.now();
  var NO_HASH = !location.hash;
  if (NO_HASH) {
    try { history.scrollRestoration = "manual"; } catch (err) {}
    // Vraćanje pozicije ume da stigne nekoliko frejmova posle starta.
    // Čim korisnik sam krene da skroluje, prestajemo da diramo poziciju.
    var userScroll = false;
    var release = function () { userScroll = true; };
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) {
      window.addEventListener(ev, release, { passive: true, once: true });
    });
    (function holdTop(t) {
      if (userScroll) return;
      if (window.scrollY > 0) { window.scrollTo(0, 0); return; }  // jedan ispravak je dovoljan
      if (t < 900) setTimeout(function () { holdTop(t + 60); }, 60);
    })(0);
  }
  var LOAD_WINDOW = 5600; // koliko dugo važi ulazna koreografija

  function reduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ─── stilovi ─────────────────────────────────────────────── */
  var css = [
    "@keyframes mgRise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }",
    "@keyframes mgWipe { from { opacity: 0; clip-path: inset(0 0 100% 0); transform: scale(1.05); } to { opacity: 1; clip-path: inset(0 0 0 0); transform: scale(1); } }",
    "@keyframes mgDrift { from { transform: scale(1.02); } to { transform: scale(1.11); } }",
    "@keyframes mgPage { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }",
    ".mg-hidden { opacity: 0; }",
    ".mg-in { animation: mgRise 1500ms cubic-bezier(.22,.61,.18,1) both; }",
    ".mg-d0 { animation-delay: 240ms; } .mg-d1 { animation-delay: 580ms; } .mg-d2 { animation-delay: 920ms; }",
    ".mg-d3 { animation-delay: 1260ms; } .mg-d4 { animation-delay: 1600ms; } .mg-d5 { animation-delay: 1940ms; }",
    ".mg-d6 { animation-delay: 2280ms; } .mg-d7 { animation-delay: 2620ms; } .mg-d8 { animation-delay: 2960ms; }",
    ".mg-s0 { animation-delay: 0ms; } .mg-s1 { animation-delay: 340ms; } .mg-s2 { animation-delay: 680ms; }",
    ".mg-s3 { animation-delay: 1020ms; } .mg-s4 { animation-delay: 1360ms; } .mg-s5 { animation-delay: 1700ms; }",
    ".mg-s6 { animation-delay: 2040ms; } .mg-s7 { animation-delay: 2380ms; }",
    "[data-mg-pagein] { animation: mgPage 1350ms cubic-bezier(.22,.61,.18,1) both; }",
    "[data-mg-wipe] { animation: mgWipe 2300ms cubic-bezier(.22,.61,.18,1) 420ms both; }",
    "[data-mg-wipe] img { animation: mgDrift 42s ease-in-out 3.2s infinite alternate; }",
    "[data-mg-lift] { transition: transform 620ms cubic-bezier(.2,.7,.3,1), box-shadow 620ms cubic-bezier(.2,.7,.3,1); }",
    "[data-mg-lift]:hover { transform: translateY(-6px); }",
    "[data-mg-imgbox] img { transition: transform 1500ms cubic-bezier(.2,.7,.3,1), filter 720ms ease; }",
    "[data-mg-imgbox]:hover img { transform: scale(1.06); filter: saturate(0.9) contrast(1.05) brightness(0.95); }",
    "header { transition: background 520ms ease, box-shadow 520ms ease; -webkit-backface-visibility: hidden; backface-visibility: hidden; }",
    "[data-swipe] { touch-action: pan-y; }",
    "[data-swipe] img { -webkit-user-drag: none; user-drag: none; }",
    "header[data-scrolled=\"true\"] { background: rgba(19,21,33,0.94); box-shadow: 0 12px 34px -22px rgba(0,0,0,0.9); }",
    "@media (prefers-reduced-motion: reduce) {",
    "  .mg-in, [data-mg-pagein], [data-mg-wipe], [data-mg-wipe] img { animation: none !important; }",
    "  .mg-hidden { opacity: 1 !important; }",
    "  [data-mg-lift] { transition: none; } [data-mg-lift]:hover { transform: none; }",
    "}"
  ].join("\n");

  (function injectCss() {
    if (document.getElementById("mg-anim-css")) return;
    var st = document.createElement("style");
    st.id = "mg-anim-css";
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  })();

  /* ─── brojači ─────────────────────────────────────────────── */
  function countUp(el) {
    if (!el || el.dataset.mgCounted || reduced()) return;
    var raw = (el.dataset.mgRaw || el.textContent || "").trim();
    var m = raw.match(/[\d.]*\d/);
    if (!m) return;
    var numStr = m[0];
    var grouped = /\d\.\d{3}/.test(numStr);
    var target = parseInt(numStr.replace(/\./g, ""), 10);
    if (!isFinite(target) || target <= 0) return;
    el.dataset.mgRaw = raw;              // ciljni tekst preživljava ponovna odbrojavanja
    el.dataset.mgCounted = "1";
    var run = String(parseInt(el.dataset.mgRun || "0", 10) + 1);
    el.dataset.mgRun = run;
    var pre = raw.slice(0, m.index);
    var post = raw.slice(m.index + numStr.length);
    var fmt = function (n) { return grouped ? n.toLocaleString("de-DE") : String(n); };
    var from = (target > 1900 && target < 2100 && !grouped) ? target - 60 : 0;   // samo godine kreću blizu cilja
    var t = performance.now();
    var step = function (now) {
      if (el.dataset.mgRun !== run) return;  // novo odbrojavanje je preuzelo element
      var k = Math.min(1, (now - t) / 3600);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + fmt(Math.round(from + (target - from) * e)) + post;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    };
    requestAnimationFrame(step);
  }

  /* Brojači se prate zasebno od ulaznih jedinica: kreću kada broj postane
     vidljiv, a kada sekcija izađe iz kadra ponovo se naoružavaju - pa se
     odbrojavanje odigra i pri vraćanju na vrh i pri dolasku sa druge strane. */
  function counters() {
    if (reduced()) return;
    var vh = window.innerHeight;
    document.querySelectorAll("[data-mg-count]").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (!r.height) return;
      var inView = r.top < vh * 0.94 && r.bottom > 0;
      if (inView) {
        if (el.dataset.mgCounted) return;
        // Ulaz je animiran na jedinici (npr. mreži), ne na samom broju -
        // pa gledamo vidljivost te jedinice, inače odbrojavanje krene u prazno.
        var unit = el.closest("[data-mg-unit], .mg-in, .mg-hidden") || el;
        if (unit.classList.contains("mg-hidden")) return;
        if (parseFloat(getComputedStyle(unit).opacity) < 0.3) return;
        // Ceo red brojeva kreće zajedno - naoružavanje ide po mreži, da nijedan
        // član ne ostane zaključan starim flagom (2x2 mreža na mobilnom).
        var grid = el.closest("[data-statgrid]");
        var group = grid ? grid.querySelectorAll("[data-mg-count]") : [el];
        group.forEach(function (n) { delete n.dataset.mgCounted; });
        group.forEach(function (n) { countUp(n); });
      } else if (el.dataset.mgCounted) {
        var g2 = el.closest("[data-statgrid]");
        var out = g2 ? g2.getBoundingClientRect() : r;
        if (out.top < vh && out.bottom > 0) return;   // mreža je još u kadru
        (g2 ? g2.querySelectorAll("[data-mg-count]") : [el]).forEach(function (n) {
          delete n.dataset.mgCounted;
          if (n.dataset.mgRaw) n.textContent = n.dataset.mgRaw;
        });
      }
    });
  }

  /* ─── hover oznake ────────────────────────────────────────── */
  function tag() {
    document.querySelectorAll("[style*='box-shadow']").forEach(function (el) {
      if (el.dataset.mgTagged) return;
      el.dataset.mgTagged = "1";
      var cs = getComputedStyle(el);
      if (cs.boxShadow && cs.boxShadow.indexOf("rgb(63, 66, 77)") !== -1) el.setAttribute("data-mg-lift", "");
    });
    document.querySelectorAll("img:not([data-mg-seen])").forEach(function (img) {
      img.setAttribute("data-mg-seen", "");
      var box = img.parentElement;
      if (!box || box.hasAttribute("data-mg-imgbox")) return;
      if (box.children.length !== 1) return;
      if (getComputedStyle(box).overflow !== "hidden") return;
      box.setAttribute("data-mg-imgbox", "");
    });
    document.querySelectorAll("[data-statgrid]").forEach(function (el) {
      el.setAttribute("data-mg-unit", "");   // cela mreža ulazi kao jedna jedinica
    });
    document.querySelectorAll("[data-statgrid] > div > div:first-child").forEach(function (el) {
      el.setAttribute("data-mg-count", "");
    });
  }

  /* ─── izbor jedinica animacije ────────────────────────────── */
  function elKids(node) {
    return Array.prototype.filter.call(node.children, function (c) {
      if (c.nodeType !== 1) return false;
      if (["SCRIPT", "STYLE", "LINK", "HEADER", "FOOTER", "NAV"].indexOf(c.tagName) !== -1) return false;
      if (c.hasAttribute("data-mg-skip")) return false;
      return !!c.getBoundingClientRect().height;
    });
  }

  function isCard(el) {
    if (["IMG", "UL", "OL", "FIGURE", "TABLE"].indexOf(el.tagName) !== -1) return true;
    var cs = getComputedStyle(el);
    if (cs.boxShadow && cs.boxShadow !== "none") return true;
    var bg = cs.backgroundColor;
    return !!(bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent");
  }

  function expand(node, depth) {
    if (node.hasAttribute("data-mg-unit")) return [node];
    if (depth > 2 || isCard(node)) return [node];
    var kids = elKids(node);
    if (!kids.length) return [node];
    // Ne silazi u inline omotače (npr. runtime span oko {{ hole }}) - transform ih ne pomera.
    if (kids.some(function (k) { return getComputedStyle(k).display === "inline" || k.classList.contains("sc-interp"); })) return [node];
    if (kids.length >= 3) return kids;
    var out = [];
    kids.forEach(function (k) { out = out.concat(expand(k, depth + 1)); });
    return out.length ? out : [node];
  }

  function blocks() {
    var out = [];
    var main = document.querySelector("main");
    if (main && main.getBoundingClientRect().height && !main.querySelector("section")) out.push(main);
    document.querySelectorAll("section").forEach(function (sec) {
      if (!sec.getBoundingClientRect().height) return;
      if (sec.parentElement && sec.parentElement.closest("section")) return;
      out.push(sec);
    });
    return out;
  }

  var unitCache = null, unitDirty = true;

  function unitList() {
    if (unitCache && !unitDirty) return unitCache;
    var list = [];
    blocks().forEach(function (b) {
      var marked = b.querySelectorAll("[data-mg-order]");
      if (marked.length) {
        // ručno zadat redosled ulaska
        list = list.concat(Array.prototype.slice.call(marked).sort(function (x, y) {
          return parseFloat(x.getAttribute("data-mg-order")) - parseFloat(y.getAttribute("data-mg-order"));
        }));
        return;
      }
      var kids = elKids(b);
      var expanded;
      if (kids.length >= 3) {
        expanded = kids; // blok već ima listu stavki - ne razlaži ih dalje
      } else {
        expanded = [];
        kids.forEach(function (k) { expanded = expanded.concat(expand(k, 0)); });
        if (expanded.length > 18) expanded = kids;
      }
      list = list.concat(expanded);
    });
    unitCache = list;
    unitDirty = false;
    return list;
  }

  /* ─── ulazak jedinica ─────────────────────────────────────── */
  function enter(el, delayClass) {
    el.classList.remove("mg-hidden");
    el.classList.add("mg-in", delayClass);
  }

  var lastRelease = 0;

  var lastH = 0;

  // Blok dobija svoj ulaz tek kada dođe u vidno polje - inače bi se
  // animacija odigrala odmah po učitavanju, dok je sekcija još daleko.
  function pageIns() {
    blocks().forEach(function (b) {
      if (b.hasAttribute("data-mg-pagein")) return;
      var r = b.getBoundingClientRect();
      if (r.top < window.innerHeight + 120 && r.bottom > -120) b.setAttribute("data-mg-pagein", "");
    });
  }

  function pass() {
    if (reduced()) return;
    var loading = Date.now() - T0 < LOAD_WINDOW;
    var h = document.documentElement.scrollHeight;
    var growing = h !== lastH;
    lastH = h;
    var vh = window.innerHeight;
    var shown = 0;
    var batch = 0;
    unitList().forEach(function (el) {
      if (el.classList.contains("mg-in")) { shown++; return; }
      var r = el.getBoundingClientRect();
      var inView = r.top < vh * 0.97 && r.bottom > 0;
      var above = r.bottom <= 0;
      if (above) {
        // Dok se sadržaj još montira (dokument raste), sačekaj - inače bi
        // jedinice iznad vidnog polja bile "prikazane" bez animacije.
        if (loading && growing) { el.classList.add("mg-hidden"); return; }
        el.classList.remove("mg-hidden");
        el.classList.add("mg-in", "mg-s0");
        return;
      }
      if (inView) {
        if (loading) {
          enter(el, "mg-d" + Math.min(shown, 8));
          lastRelease = Date.now() + 240 + Math.min(shown, 8) * 340 + 340;
        } else {
          var now = Date.now();
          var idx = Math.max(0, Math.min(Math.round((lastRelease - now) / 340), 3));
          enter(el, "mg-s" + idx);
          lastRelease = now + idx * 340 + 340;
        }
        shown++; batch++;
        return;
      }
      el.classList.add("mg-hidden");
    });
    var img = document.querySelector("[data-mg-imgbox]");
    if (img && !img.hasAttribute("data-mg-wipe") && loading && img.getBoundingClientRect().top < vh) {
      img.setAttribute("data-mg-wipe", "");
    }
  }


  /* ─── kartice referenci: jedna po jedna, i pri promeni filtera ─ */
  function visibleRefGrid() {
    var track = document.querySelector("[data-reftrack]");
    if (!track) return null;
    var tr = track.getBoundingClientRect();
    if (!tr.height) return null;
    var grids = track.querySelectorAll("[data-refgrid]");
    var mid = tr.left + tr.width / 2;
    for (var i = 0; i < grids.length; i++) {
      var gr = grids[i].getBoundingClientRect();
      if (gr.left <= mid && gr.right >= mid) return grids[i];
    }
    return grids[0] || null;
  }

  function play(g) {
    Array.prototype.forEach.call(g.children, function (c, i) {
      c.style.opacity = "";
      c.getAnimations().forEach(function (an) { an.cancel(); });
      c.animate(
        [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
        { duration: 1000, delay: i * 130, easing: "cubic-bezier(.22,.61,.18,1)", fill: "backwards" }
      );
    });
  }

  /* Nove slike blokiraju prvi frejm, pa bi animacija "preskočila" početak.
     Zato je puštamo tek kada su slike spremne (ili posle 900ms). */
  function stagger(g) {
    Array.prototype.forEach.call(g.children, function (c) { c.style.opacity = "0"; });
    var wait = Array.prototype.filter.call(g.querySelectorAll("img"), function (im) { return !im.complete; });
    var fired = false;
    var go = function () {
      if (fired) return;
      fired = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () { play(g); }); });
    };
    if (!wait.length) { go(); return; }
    var left = wait.length;
    var one = function () { if (--left <= 0) go(); };
    wait.forEach(function (im) {
      im.addEventListener("load", one, { once: true });
      im.addEventListener("error", one, { once: true });
    });
    setTimeout(go, 900);
  }

  var refSeen = false, refReady = false, refHold = false;
  var refT = null, refPlayT = null, refArmed = 0;
  var refKey = null, refSlideT = null;

  /* Slajder ne menja DOM, samo transform trake - zato pratimo pomeraj:
     kartice strane koja ulazi se sakriju i uđu jedna po jedna kad slajd stane. */
  function refSlideWatch() {
    var track = document.querySelector("[data-reftrack]");
    var inner = track && track.firstElementChild;
    if (!inner) return;
    var key = inner.style.transform || "";
    if (refKey === null) { refKey = key; return; }
    if (key === refKey) return;
    var silent = (inner.style.transition || "").indexOf("none") !== -1;
    refKey = key;
    if (silent || reduced()) return;  // nemi skok na duplikat strane - bez ponovnog ulaza
    var grids = inner.querySelectorAll("[data-refgrid]");
    if (!grids.length) return;
    var m = key.match(/([\d.]+)%/);
    var idx = m ? Math.round(parseFloat(m[1]) * grids.length / 100) : 0;
    var g = grids[idx % grids.length];
    if (!g || !g.children.length) return;
    refHold = true;
    Array.prototype.forEach.call(g.children, function (c) {
      c.getAnimations().forEach(function (an) { an.cancel(); });
      c.style.opacity = "0";
    });
    clearTimeout(refSlideT);
    refSlideT = setTimeout(function () {
      refHold = false;
      refArmed = Date.now();
      play(g);
    }, 520);
  }

  function playRef() {
    refArmed = 0;
    refHold = false;
    var g = visibleRefGrid();
    if (!g || !g.children.length) return;
    Array.prototype.forEach.call(g.children, function (c, i) {
      c.style.opacity = "";
      c.getAnimations().forEach(function (an) { an.cancel(); });
      c.animate(
        [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
        { duration: 1000, delay: i * 130, easing: "cubic-bezier(.22,.61,.18,1)", fill: "backwards" }
      );
    });
  }

  /* Sakrij kartice i OBAVEZNO ih pusti u roku od najviše 260ms -
     ako slike ne stignu da se dekodiraju, animacija ipak kreće. */
  function armRef() {
    var g = visibleRefGrid();
    if (!g || !g.children.length) return;
    Array.prototype.forEach.call(g.children, function (c) { c.style.opacity = "0"; });
    refHold = false;
    refArmed = Date.now();
    var fired = false;
    var go = function () {
      if (fired) return;
      fired = true;
      clearTimeout(refPlayT);
      requestAnimationFrame(playRef);
    };
    var track = g.closest("[data-reftrack]") || g;
    var jobs = Array.prototype.map.call(track.querySelectorAll("img"), function (im) {
      return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
    });
    Promise.all(jobs).then(go);
    clearTimeout(refPlayT);
    refPlayT = setTimeout(go, 120);
  }

  function scheduleRef() {
    clearTimeout(refT);
    refT = setTimeout(function () {
      if (reduced()) return;
      var g = visibleRefGrid();
      if (!g || !g.children.length) return;
      var r = g.getBoundingClientRect();
      if (r.top < window.innerHeight + 300 && r.bottom > -200) { refSeen = true; armRef(); }
    }, 30);
  }

  /* Sigurnosna mreža: nijedna kartica ne sme trajno ostati nevidljiva. */
  function refSweep() {
    if (refHold) return;
    if (refArmed && Date.now() - refArmed < 700) return;
    document.querySelectorAll("[data-refgrid] > *").forEach(function (c) {
      if (c.style.opacity !== "0") return;
      if (c.getAnimations().length) return;
      c.style.opacity = "";
    });
  }

  /* Prvi ulazak: kartice kreću tek pošto naslov i filteri sekcije uđu,
     da projekti ne bi iskočili pre ostatka sekcije. */
  function firstRef() {
    var g0 = visibleRefGrid();
    if (g0) {
      refHold = true;  // drži ih sakrivene dok sekcija ne odigra svoj ulaz
      Array.prototype.forEach.call(g0.children, function (c) { c.style.opacity = "0"; });
    }
    var tries = 0;
    var wait = function () {
      var sec = document.getElementById("reference");
      var heads = sec ? sec.querySelectorAll("h2, [data-reffilters]") : [];
      var played = true;
      Array.prototype.forEach.call(heads, function (el) {
        if (parseFloat(getComputedStyle(el).opacity) < 0.9) played = false;
      });
      if (played || ++tries > 45) setTimeout(armRef, played ? 160 : 0);
      else setTimeout(wait, 100);
    };
    wait();
  }

  function setupRef() {
    if (refReady) return;
    var track = document.querySelector("[data-reftrack]");
    if (!track) return;
    var g = visibleRefGrid();
    if (!g || !g.children.length) return;
    refReady = true;
    if (reduced()) return;

    var r = g.getBoundingClientRect();
    if (r.top < window.innerHeight + 300 && r.bottom > -200) { refSeen = true; firstRef(); }
    else {
      refHold = true;
      Array.prototype.forEach.call(g.children, function (c) { c.style.opacity = "0"; });
      if (window.IntersectionObserver) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting) return;
            io.disconnect();
            refSeen = true;
            firstRef();
          });
        }, { threshold: 0, rootMargin: "320px 0px 0px 0px" });
        io.observe(track);
      } else { refHold = false; }
      // ako observer nikada ne javi, otkrij ih pri prvom prolazu u vidnom polju
      setTimeout(function () { refHold = false; }, 6000);
    }

    if (window.MutationObserver) {
      new MutationObserver(function (recs) {
        var attrOnly = recs.every(function (r) { return r.type === "attributes"; });
        if (attrOnly) { refSlideWatch(); return; }
        if (refSeen) scheduleRef();
      }).observe(track, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ["style"]
      });
    }
  }

  /* ─── ponovno puštanje ulaza (npr. klik na link strane na kojoj već jesmo) ─ */
  window.mgReplay = function () {
    if (reduced()) return;
    T0 = Date.now();
    lastRelease = 0;
    refReady = false; refSeen = false; refHold = false; refArmed = 0;
    document.querySelectorAll("[data-mg-count]").forEach(function (el) {
      delete el.dataset.mgCounted;
      if (el.dataset.mgRaw) el.textContent = el.dataset.mgRaw;
    });
    document.querySelectorAll(".mg-in").forEach(function (el) {
      el.className = el.className.replace(/\bmg-(in|d\d|s\d)\b/g, "").trim();
    });
    document.querySelectorAll("[data-mg-pagein]").forEach(function (el) { el.removeAttribute("data-mg-pagein"); });
    unitDirty = true;
    tick();
  };

  /* ─── prevlačenje (slajderi projekata i utisaka) ──────────── */
  function setupSwipe() {
    document.querySelectorAll("[data-swipe]:not([data-mg-swipe])").forEach(function (area) {
      area.setAttribute("data-mg-swipe", "");
      var scope = area.closest("section") || document;
      var sx = 0, sy = 0, live = false, axis = 0;   // axis: 0 nepoznato, 1 vodoravno, -1 uspravno

      var fire = function (dir) {
        var b = scope.querySelector(dir > 0 ? "[data-swipe-next]" : "[data-swipe-prev]");
        if (b) b.click();
      };

      area.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) { live = false; return; }
        live = true; axis = 0;
        sx = e.clientX; sy = e.clientY;
      }, { passive: true });

      area.addEventListener("pointermove", function (e) {
        if (!live || axis) return;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 1 : -1;
        if (axis === -1) live = false;   // uspravni pokret ostavljamo skrolovanju
      }, { passive: true });

      var end = function (e) {
        if (!live) return;
        live = false;
        if (axis !== 1) return;
        var dx = e.clientX - sx;
        if (Math.abs(dx) > 46) fire(dx < 0 ? 1 : -1);
      };
      area.addEventListener("pointerup", end, { passive: true });
      area.addEventListener("pointercancel", function () { live = false; }, { passive: true });
      area.addEventListener("dragstart", function (e) { e.preventDefault(); });
    });
  }

  /* ─── zaglavlje ───────────────────────────────────────────── */
  /* Navbar mora ostati zakačen: pored stanja skrola proveravamo i da ga nešto
     nije izbacilo iz sticky režima (animacijske klase, overflow na pretku). */
  function headerScroll() {
    var scrolled = window.scrollY > 12 ? "true" : "false";
    document.querySelectorAll("header").forEach(function (h) {
      h.setAttribute("data-scrolled", scrolled);
      if (/\bmg-(in|hidden|d\d|s\d)\b/.test(h.className)) {
        h.className = h.className.replace(/\bmg-(in|hidden|d\d|s\d)\b/g, "").trim();
      }
      var cs = getComputedStyle(h);
      if (cs.position !== "sticky" && cs.position !== "fixed") {
        h.style.setProperty("position", "sticky", "important");
        h.style.setProperty("top", "0", "important");
        h.style.setProperty("z-index", "50", "important");
      }
      if (cs.opacity === "0") h.style.setProperty("opacity", "1", "important");
      if (h.dataset.mgStickyOk) return;
      h.dataset.mgStickyOk = "1";
      // Pretci sa skrivenim preklapanjem prekidaju sticky - oslobodi uspravnu osu.
      for (var p = h.parentElement; p && p !== document.body; p = p.parentElement) {
        var pc = getComputedStyle(p);
        if (pc.overflowX !== "visible") continue;   // ne diraj namerno klipovanje po širini
        if (pc.overflowY !== "visible" && pc.overflowY !== "clip") p.style.setProperty("overflow-y", "visible", "important");
      }
    });
  }

  /* ─── pogon ───────────────────────────────────────────────── */
  var queued = false;
  function invalidate() { unitDirty = true; schedule(); }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; tick(); });
  }

  function tick() {
    tag();
    pageIns();
    pass();
    counters();
    setupRef();
    setupSwipe();
    refSlideWatch();
    refSweep();
    headerScroll();
  }

  function start() {
    // Logo i "Početna" sa podstrane brišu zapamćenu stranu (Refresh vraća početnu).
    document.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest("a[href]");
      if (!link) return;
      var href = link.getAttribute("href") || "";
      if (href.indexOf("#") !== -1) return;
      if (/Monolit(?:%20|\s)Gradnja\.dc\.html$/.test(href)) {
        try { sessionStorage.removeItem("mg-page"); } catch (err) {}
      }
    }, true);
    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate, { passive: true });
    window.addEventListener("pageshow", invalidate);
    setInterval(tick, 250);
    if (window.MutationObserver) {
      new MutationObserver(function (recs) {
        var structural = recs.some(function (r) { return r.type === "childList"; });
        if (structural) invalidate(); else schedule();
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
