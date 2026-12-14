/* Aurelian — interactions (vanilla JS, no dependencies) */
(function () {
  "use strict"; /* forms with data-wizard handle their own submit */
  var D = window.AUR;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var page = document.body.getAttribute("data-page");
  var params = new URLSearchParams(location.search);

  /* ---------- helpers ---------- */
  function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function short(n) {
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : (n % 1e5 === 0 ? 1 : 2)).replace(/\.?0+$/, "") + "M";
    if (n >= 1e3) return "$" + Math.round(n / 1e3) + "k";
    return "$" + n;
  }
  function priceHTML(l) { return l.mode === "rent" ? money(l.price) + " <small>/ month</small>" : money(l.price); }
  function ico(id) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function initials(name) { return name.split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2); }
  function img(name, alt, small, extra) {
    return '<img src="assets/img/' + name + (small ? "-s" : "") + '.webp" alt="' + esc(alt || "") + '" loading="lazy" decoding="async" width="' + (small ? 640 : 1600) + '" height="' + (small ? 427 : 1067) + '"' + (extra || "") + ">";
  }

  /* ---------- favourites ---------- */
  var FKEY = "aurelian-favs", favs = [];
  try { favs = JSON.parse(localStorage.getItem(FKEY) || "[]"); } catch (e) { favs = []; }
  function isFav(id) { return favs.indexOf(id) > -1; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".fav"); if (!b) return;
    e.preventDefault();
    var id = b.getAttribute("data-id"), i = favs.indexOf(id);
    if (i > -1) favs.splice(i, 1); else favs.push(id);
    try { localStorage.setItem(FKEY, JSON.stringify(favs)); } catch (err) { /* private mode */ }
    $$('.fav[data-id="' + id + '"]').forEach(function (x) {
      x.setAttribute("aria-pressed", isFav(id) ? "true" : "false");
      x.setAttribute("aria-label", (isFav(id) ? "Remove " : "Save ") + x.getAttribute("data-title") + (isFav(id) ? " from saved homes" : " to saved homes"));
    });
  });

  function card(l) {
    return '<article class="pcard">' +
      '<div class="im">' + (l.tag ? '<span class="tag">' + esc(l.tag) + "</span>" : "") +
      '<button class="fav" type="button" data-id="' + l.id + '" data-title="' + esc(l.title) + '" aria-pressed="' + isFav(l.id) + '" aria-label="' + (isFav(l.id) ? "Remove " : "Save ") + esc(l.title) + (isFav(l.id) ? " from saved homes" : " to saved homes") + '">' + ico("heart") + "</button>" +
      img(l.imgs[0], l.title, true) + "</div>" +
      '<div class="tx"><span class="area">' + esc(l.area) + " · " + esc(l.type) + "</span>" +
      '<h3><a href="property.html?id=' + l.id + '">' + esc(l.title) + "</a></h3>" +
      '<p class="addr">' + esc(l.address) + "</p>" +
      '<div class="meta"><span>' + ico("bed") + l.beds + " bd</span><span>" + ico("bath") + l.baths + " ba</span><span>" + ico("area") + l.sqft.toLocaleString("en-US") + " sq ft</span></div>" +
      '<div class="ft"><span>' + (l.days <= 1 ? "Listed today" : "Listed " + l.days + " days ago") + '</span><span class="price">' + priceHTML(l) + "</span></div></div></article>";
  }

  /* ---------- header + drawer ---------- */
  var hdr = $(".hdr");
  function onScroll() { if (hdr) hdr.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var burger = $(".burger"), drawer = $(".drawer");
  function setMenu(open) {
    document.documentElement.classList.toggle("menu-open", open);
    document.body.classList.toggle("lock", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) { $$("a", drawer).forEach(function (a) { a.removeAttribute("tabindex"); }); var nv = $("nav", drawer); nv.setAttribute("tabindex", "-1"); nv.focus({ preventScroll: true }); }
    else $$("a, button", drawer).forEach(function (a) { a.setAttribute("tabindex", "-1"); });
  }
  if (burger && drawer) {
    setMenu(false);
    burger.addEventListener("click", function () { setMenu(!document.documentElement.classList.contains("menu-open")); });
    drawer.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.documentElement.classList.contains("menu-open")) { setMenu(false); burger.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth > 1180 && document.documentElement.classList.contains("menu-open")) setMenu(false); });
  }

  /* ---------- reveal ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  function reveal(root) { $$(".rv:not(.in)", root).forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); }); }

  /* ---------- forms ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function validate(form) {
    var ok = true, first = null;
    $$("[required]", form).forEach(function (el) {
      var f = el.closest(".f"), v = (el.value || "").trim(), bad = false;
      if (el.type === "radio") { bad = !$('input[name="' + el.name + '"]:checked', form); }
      else if (el.type === "checkbox") { bad = !el.checked; }
      else if (!v) bad = true;
      else if (el.type === "email" && !EMAIL.test(v)) bad = true;
      else if (el.type === "tel" && v.replace(/\D/g, "").length < 7) bad = true;
      if (f) f.classList.toggle("bad", bad);
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) { ok = false; if (!first) first = el; }
    });
    if (first) first.focus();
    return ok;
  }
  document.addEventListener("input", function (e) {
    var f = e.target.closest(".f.bad"); if (f) { f.classList.remove("bad"); e.target.setAttribute("aria-invalid", "false"); }
  });
  $$("form[data-validate]").forEach(function (form) {
    form.setAttribute("novalidate", "");
    if (form.hasAttribute("data-wizard")) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var box = form.closest("[data-sent]");
      if (box) { box.classList.add("sent"); var m = $(".ok-msg", box); if (m) { m.setAttribute("tabindex", "-1"); m.focus(); } }
    });
  });
  $$(".news").forEach(function (form) {
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = $("input", form), msg = form.nextElementSibling;
      var ok = EMAIL.test(inp.value.trim());
      msg.style.color = ok ? "" : "var(--bad)";
      msg.textContent = ok ? "Thank you. The next market letter arrives on the first Monday of the month." : "Please enter a valid email address.";
      if (ok) inp.value = "";
    });
  });

  /* ---------- tabs (generic) ---------- */
  function tabs(list, onChange) {
    var btns = $$('[role="tab"]', list);
    function sel(b, focus) {
      btns.forEach(function (x) {
        var on = x === b; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute("aria-controls")); if (p) p.hidden = !on;
      });
      if (focus) b.focus();
      if (onChange) onChange(b);
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { sel(b); });
      b.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = btns[(i + 1) % btns.length];
        if (k === "ArrowLeft") n = btns[(i - 1 + btns.length) % btns.length];
        if (n) { e.preventDefault(); sel(n, true); }
      });
    });
    return sel;
  }

  /* ---------- slider (areas) ---------- */
  function slider(root) {
    var track = $(".track", root), prev = $("[data-prev]", root), next = $("[data-next]", root);
    if (!track) return;
    function step() { var c = track.children[0]; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300; }
    function upd() { prev.disabled = track.scrollLeft < 5; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 5; }
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
  }

  function areaCard(a) {
    return '<a class="acard" href="neighborhoods.html?area=' + a.id + '">' + img(a.img, "", true, ' aria-hidden="true"') +
      "<h3>" + esc(a.name) + "</h3><p>" + esc(a.text) + '</p><div class="row"><span>Median ' + short(a.median) + '</span><b>+' + a.change + "% yoy</b></div></a>";
  }
  function agentCard(a) {
    return '<article class="agent"><div class="top"><div class="mono" aria-hidden="true">' + initials(a.name) + '</div><div><h3><a href="agent.html?id=' + a.id + '">' + esc(a.name) + '</a></h3><p class="role">' + esc(a.role) + " · " + esc(a.area) + "</p></div></div>" +
      '<div class="langs">' + a.langs.map(function (l) { return '<span class="chip">' + esc(l) + "</span>"; }).join("") + "</div>" +
      '<div class="kv"><div><b>' + a.sold + "</b><span>Sold</span></div><div><b>" + a.deals + "</b><span>Deals</span></div><div><b>" + a.rating.toFixed(1) + "</b><span>Rating</span></div></div></article>";
  }

  /* =========================================================
     HOME
     ========================================================= */
  if (page === "home") {
    $("#featured").innerHTML = ["astor-penthouse", "lakeview-42", "river-north-sky", "burton-greystone", "fulton-market-loft"]
      .map(function (id) { return byId(D.listings, id); }).map(card).join("");
    $("#areas").innerHTML = D.areas.map(areaCard).join("");
    slider($("#area-slider"));
    $("#home-agents").innerHTML = D.agents.slice(0, 3).map(agentCard).join("");

    /* search */
    var mode = "buy", priceSel = $("#s-price");
    var PR = { buy: [["", "Any price"], ["0-1000000", "Up to $1M"], ["1000000-2000000", "$1M – $2M"], ["2000000-4000000", "$2M – $4M"], ["4000000-99000000", "$4M +"]],
      rent: [["", "Any rent"], ["0-5000", "Up to $5k / mo"], ["5000-10000", "$5k – $10k / mo"], ["10000-99000000", "$10k + / mo"]] };
    function fillPrice() { priceSel.innerHTML = PR[mode].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + "</option>"; }).join(""); }
    fillPrice();
    tabs($(".s-tabs"), function (b) { mode = b.getAttribute("data-mode"); fillPrice(); $("#s-go").textContent = mode === "buy" ? "Search homes" : "Search rentals"; });
    $("#search").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = new URLSearchParams(), a = $("#s-area").value, t = $("#s-type").value, p = priceSel.value, b = $("#s-beds").value;
      if (a) q.set("area", a); if (t) q.set("type", t); if (b) q.set("beds", b);
      if (p) { var r = p.split("-"); q.set("min", r[0]); q.set("max", r[1]); }
      location.href = (mode === "buy" ? "buy.html" : "rent.html") + (q.toString() ? "?" + q : "");
    });

    /* testimonials */
    var qs = $$(".q"), dots = $(".dots"), qi = 0, timer;
    dots.innerHTML = qs.map(function (_, i) { return '<button type="button" aria-label="Show review ' + (i + 1) + '"></button>'; }).join("");
    var db = $$("button", dots);
    function showQ(i) { qi = (i + qs.length) % qs.length; qs.forEach(function (q, j) { q.classList.toggle("on", j === qi); q.setAttribute("aria-hidden", j === qi ? "false" : "true"); }); db.forEach(function (d, j) { d.setAttribute("aria-current", j === qi ? "true" : "false"); }); }
    function auto() { clearInterval(timer); timer = setInterval(function () { showQ(qi + 1); }, 7000); }
    db.forEach(function (d, i) { d.addEventListener("click", function () { showQ(i); auto(); }); });
    $("[data-qprev]").addEventListener("click", function () { showQ(qi - 1); auto(); });
    $("[data-qnext]").addEventListener("click", function () { showQ(qi + 1); auto(); });
    showQ(0); auto();
  }

  /* =========================================================
     LISTINGS (buy / rent)
     ========================================================= */
  if (page === "buy" || page === "rent") {
    var MODE = page, all = D.listings.filter(function (l) { return l.mode === MODE; });
    var MAX = MODE === "buy" ? 7000000 : 25000, STEP = MODE === "buy" ? 50000 : 250;
    var st = {
      area: params.get("area") || "", type: params.get("type") || "", beds: params.get("beds") || "",
      min: Math.max(0, +params.get("min") || 0), max: Math.min(MAX, +params.get("max") || MAX),
      sort: params.get("sort") || "new", view: params.get("view") || "grid"
    };
    var rMin = $("#p-min"), rMax = $("#p-max"), fill = $(".range .fill");
    rMin.max = rMax.max = MAX; rMin.step = rMax.step = STEP; rMin.value = st.min; rMax.value = st.max;

    function setRadio(name, v) { var r = $('input[name="' + name + '"][value="' + v + '"]'); if (r) r.checked = true; }
    setRadio("type", st.type); setRadio("beds", st.beds); $("#f-area").value = st.area; $("#sort").value = st.sort;

    function drawRange() {
      var a = +rMin.value, b = +rMax.value;
      fill.style.left = (a / MAX * 100) + "%"; fill.style.right = (100 - b / MAX * 100) + "%";
      $("#v-min").textContent = short(a) + (MODE === "rent" ? "/mo" : "");
      $("#v-max").textContent = (b >= MAX ? short(MAX) + "+" : short(b)) + (MODE === "rent" ? "/mo" : "");
    }
    function onRange(e) {
      var a = +rMin.value, b = +rMax.value;
      if (a > b - STEP) { if (e && e.target === rMin) rMin.value = b - STEP; else rMax.value = a + STEP; }
      st.min = +rMin.value; st.max = +rMax.value; drawRange(); render();
    }
    rMin.addEventListener("input", onRange); rMax.addEventListener("input", onRange);

    $$('input[name="type"], input[name="beds"]').forEach(function (r) { r.addEventListener("change", function () { st[r.name] = r.value; render(); }); });
    $("#f-area").addEventListener("change", function (e) { st.area = e.target.value; render(); });
    $("#sort").addEventListener("change", function (e) { st.sort = e.target.value; render(); });
    $$(".views button").forEach(function (b) { b.addEventListener("click", function () { st.view = b.getAttribute("data-view"); render(); }); });
    function reset() { st.area = st.type = st.beds = ""; st.min = 0; st.max = MAX; rMin.value = 0; rMax.value = MAX; setRadio("type", ""); setRadio("beds", ""); $("#f-area").value = ""; drawRange(); render(); }
    $(".filters .reset").addEventListener("click", reset);

    function render() {
      var list = all.filter(function (l) {
        return (!st.area || l.area === st.area) && (!st.type || l.type === st.type) && (!st.beds || l.beds >= +st.beds) &&
          l.price >= st.min && (st.max >= MAX || l.price <= st.max);
      });
      var s = st.sort;
      list.sort(function (a, b) { return s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : s === "size" ? b.sqft - a.sqft : a.days - b.days; });
      var res = $(".results");
      res.classList.toggle("list", st.view === "list");
      $$(".views button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-view") === st.view ? "true" : "false"); });
      $("#count").innerHTML = "<b>" + list.length + "</b> " + (list.length === 1 ? "home" : "homes") + (MODE === "rent" ? " for rent" : " for sale");
      $("#apply-n").textContent = list.length;
      $("#grid").innerHTML = list.length ? list.map(card).join("") : "";
      $("#empty").hidden = list.length > 0;
      /* active chips */
      var chips = [];
      if (st.area) chips.push(["area", st.area]); if (st.type) chips.push(["type", st.type]); if (st.beds) chips.push(["beds", st.beds + "+ beds"]);
      if (st.min > 0 || st.max < MAX) chips.push(["price", short(st.min) + " – " + (st.max >= MAX ? short(MAX) + "+" : short(st.max))]);
      $(".active-f").innerHTML = chips.map(function (c) { return '<button type="button" data-k="' + c[0] + '" aria-label="Remove filter ' + esc(c[1]) + '">' + esc(c[1]) + " " + ico("close") + "</button>"; }).join("");
      /* url */
      var q = new URLSearchParams();
      ["area", "type", "beds", "sort", "view"].forEach(function (k) { if (st[k] && !(k === "sort" && st[k] === "new") && !(k === "view" && st[k] === "grid")) q.set(k, st[k]); });
      if (st.min > 0) q.set("min", st.min); if (st.max < MAX) q.set("max", st.max);
      try { history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "")); } catch (e) { /* file:// in some browsers */ }
    }
    $(".active-f").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var k = b.getAttribute("data-k");
      if (k === "price") { st.min = 0; st.max = MAX; rMin.value = 0; rMax.value = MAX; drawRange(); }
      else { st[k] = ""; if (k === "area") $("#f-area").value = ""; else setRadio(k, ""); }
      render();
    });
    $("#empty .btn").addEventListener("click", reset);

    /* mobile drawer */
    var fOpen = $(".f-open");
    function fSet(on) { document.documentElement.classList.toggle("f-on", on); document.body.classList.toggle("lock", on); fOpen.setAttribute("aria-expanded", on ? "true" : "false"); if (on) $(".filters .f-close").focus(); else fOpen.focus(); }
    fOpen.addEventListener("click", function () { fSet(true); });
    $(".f-close").addEventListener("click", function () { fSet(false); });
    $(".f-apply").addEventListener("click", function () { fSet(false); });
    $(".f-shade").addEventListener("click", function () { fSet(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.documentElement.classList.contains("f-on")) fSet(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1180 && document.documentElement.classList.contains("f-on")) fSet(false); });

    drawRange(); render();
  }

  /* =========================================================
     PROPERTY DETAIL
     ========================================================= */
  if (page === "property") {
    var L = byId(D.listings, params.get("id")) || D.listings[0];
    var AG = byId(D.agents, L.agent);
    document.title = L.title + " — " + L.area + " | Aurelian";
    $("#crumb-mode").innerHTML = '<a href="' + (L.mode === "buy" ? "buy.html" : "rent.html") + '">' + (L.mode === "buy" ? "Buy" : "Rent") + "</a>";
    $("#crumb-here").textContent = L.title;
    $("#p-area").textContent = L.area + " · " + L.type;
    $("#p-title").textContent = L.title;
    $("#p-addr").innerHTML = ico("pin") + esc(L.address) + ", Chicago, IL";
    $("#p-price").innerHTML = priceHTML(L);
    $("#p-sub").textContent = L.mode === "buy" ? "Est. " + money(L.price * 0.0021) + " / month in taxes" : "12-month lease · Available now";
    $("#p-fav").setAttribute("data-id", L.id); $("#p-fav").setAttribute("data-title", L.title); $("#p-fav").setAttribute("aria-pressed", isFav(L.id));
    $("#p-fav").setAttribute("aria-label", (isFav(L.id) ? "Remove " : "Save ") + L.title + (isFav(L.id) ? " from saved homes" : " to saved homes"));

    var pics = L.imgs.slice(); while (pics.length < 5) pics.push(["p378", "p1008", "p42", "p546", "p504"][pics.length]);
    $("#gal").innerHTML = pics.slice(0, 5).map(function (p, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Open photo ' + (i + 1) + ' of ' + pics.length + '">' + img(p, i ? "" : L.title, i > 0, i === 0 ? ' loading="eager" fetchpriority="high"' : "").replace(' loading="lazy"', i === 0 ? "" : ' loading="lazy"') +
        (i === 0 ? '<span class="more m1">' + ico("grid") + "All " + pics.length + " photos</span>" : "") +
        (i === 4 ? '<span class="more">' + ico("grid") + "All " + pics.length + " photos</span>" : "") + "</button>";
    }).join("");
    $("#facts").innerHTML = [[L.beds, "Bedrooms"], [L.baths, "Bathrooms"], [L.sqft.toLocaleString("en-US"), "Sq ft"], [L.year, "Built"], [L.mode === "buy" ? money(Math.round(L.price / L.sqft)) : money(Math.round(L.price * 12 / L.sqft)), L.mode === "buy" ? "Per sq ft" : "Per sq ft / yr"]]
      .map(function (f) { return "<div><b>" + f[0] + "</b><span>" + f[1] + "</span></div>"; }).join("");
    $("#p-text").textContent = L.text;
    $("#p-text2").textContent = "Represented exclusively by " + AG.name + " of Aurelian. Private viewings are available seven days a week, in person or by live video, and full disclosure packages are ready on request.";

    /* lightbox */
    var lb = $(".lb"), li = 0, lastFocus = null;
    $(".lb-thumbs").innerHTML = pics.map(function (p, i) { return '<button type="button" data-i="' + i + '" aria-label="Photo ' + (i + 1) + '">' + img(p, "", true) + "</button>"; }).join("");
    function lbShow(i) {
      li = (i + pics.length) % pics.length;
      var im = $(".lb-stage img"); im.src = "assets/img/" + pics[li] + ".webp"; im.alt = L.title + ", photo " + (li + 1);
      $(".lb-count").textContent = (li + 1) + " / " + pics.length;
      $$(".lb-thumbs button").forEach(function (b, j) { b.setAttribute("aria-current", j === li ? "true" : "false"); });
      var cur = $$(".lb-thumbs button")[li]; if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest", inline: "center" });
    }
    function lbOpen(i) { lastFocus = document.activeElement; lb.classList.add("on"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); lbShow(i); $(".lb-close").focus(); }
    function lbClose() { lb.classList.remove("on"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
    $("#gal").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) lbOpen(+b.getAttribute("data-i")); });
    $(".lb-thumbs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) lbShow(+b.getAttribute("data-i")); });
    $(".lb-prev").addEventListener("click", function () { lbShow(li - 1); });
    $(".lb-next").addEventListener("click", function () { lbShow(li + 1); });
    $(".lb-close").addEventListener("click", lbClose);
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") lbClose(); if (e.key === "ArrowLeft") lbShow(li - 1); if (e.key === "ArrowRight") lbShow(li + 1);
      if (e.key === "Tab") { var f = $$("button", lb), first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
    var tx0 = null;
    lb.addEventListener("touchstart", function (e) { tx0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (tx0 === null) return; var dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 45) lbShow(li + (dx < 0 ? 1 : -1)); tx0 = null; });

    tabs($("#p-tabs"));

    /* floor plan (generated per home) */
    var levels = L.beds > 3 ? 2 : 1;
    function plan(level) {
      var r = [], beds = level === 1 ? Math.min(L.beds, levels === 2 ? 1 : L.beds) : L.beds - 1;
      if (level === 1) {
        r.push([20, 20, 300, 200, "Living", Math.round(L.sqft * 0.16)], [320, 20, 200, 200, "Kitchen", Math.round(L.sqft * 0.07)], [520, 20, 160, 200, "Dining", Math.round(L.sqft * 0.06)],
          [20, 220, 120, 140, "Foyer", 0], [140, 220, 120, 140, "Bath", 0]);
        var w = (680 - 260) / Math.max(beds, 1);
        for (var i = 0; i < beds; i++) r.push([260 + i * w, 220, w, 140, i === 0 && levels === 1 ? "Primary" : "Bedroom", Math.round(L.sqft * 0.05)]);
      } else {
        r.push([20, 20, 300, 200, "Primary suite", Math.round(L.sqft * 0.1)], [320, 20, 180, 200, "Dressing", 0], [500, 20, 180, 200, "Bath", 0], [20, 220, 120, 140, "Study", 0]);
        var w2 = (680 - 140) / Math.max(beds - 1, 1);
        for (var j = 0; j < beds - 1; j++) r.push([140 + j * w2, 220, w2, 140, "Bedroom", Math.round(L.sqft * 0.04)]);
      }
      return '<svg viewBox="0 0 700 380" role="img" aria-label="Floor plan, level ' + level + '"><rect x="10" y="10" width="680" height="360" fill="none" stroke="#C9A86A" stroke-width="3"/>' +
        r.map(function (q) {
          return '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" fill="#1C1D21" stroke="#4A4B52" stroke-width="2"/>' +
            '<text x="' + (q[0] + q[2] / 2) + '" y="' + (q[1] + q[3] / 2 - (q[5] ? 4 : -4)) + '" text-anchor="middle" fill="#E9E4DA" font-family="Manrope, sans-serif" font-size="' + (q[2] < 130 ? 12 : 14) + '" font-weight="600">' + q[4] + "</text>" +
            (q[5] ? '<text x="' + (q[0] + q[2] / 2) + '" y="' + (q[1] + q[3] / 2 + 16) + '" text-anchor="middle" fill="#8E8B84" font-family="Manrope, sans-serif" font-size="11">' + q[5] + " sq ft</text>" : "");
        }).join("") +
        '<path d="M60 360 a40 40 0 0 1 40 -40" fill="none" stroke="#C9A86A" stroke-width="1.5" stroke-dasharray="4 4"/></svg>';
    }
    var pt = $("#plan-tabs");
    pt.innerHTML = levels === 2 ? '<label class="opt"><input type="radio" name="lvl" value="1" checked><span>Level 1</span></label><label class="opt"><input type="radio" name="lvl" value="2"><span>Level 2</span></label>' : "";
    $("#plan").innerHTML = plan(1);
    $$('input[name="lvl"]').forEach(function (r) { r.addEventListener("change", function () { $("#plan").innerHTML = plan(+r.value); }); });

    /* calculator (sale) or lease terms (rent) */
    if (L.mode === "buy") {
      var cp = $("#c-price"), cd = $("#c-down"), cr = $("#c-rate"), cy = $("#c-years");
      cp.value = L.price;
      function calc() {
        var P = +cp.value, down = P * (+cd.value / 100), loan = P - down, r = +cr.value / 100 / 12, n = +cy.value * 12;
        var pi = r ? loan * r / (1 - Math.pow(1 + r, -n)) : loan / n, tax = P * 0.0021, ins = P * 0.0003, tot = pi + tax + ins;
        $("#v-price").textContent = money(P); $("#v-down").textContent = cd.value + "% · " + money(down); $("#v-rate").textContent = (+cr.value).toFixed(2) + "%"; $("#v-years").textContent = cy.value + " years";
        $("#c-total").textContent = money(tot);
        var C = 2 * Math.PI * 52, a = pi / tot * C, b = tax / tot * C, c = ins / tot * C;
        $("#d-pi").setAttribute("stroke-dasharray", a + " " + C); $("#d-tax").setAttribute("stroke-dasharray", b + " " + C); $("#d-tax").setAttribute("stroke-dashoffset", -a);
        $("#d-ins").setAttribute("stroke-dasharray", c + " " + C); $("#d-ins").setAttribute("stroke-dashoffset", -(a + b));
        $("#l-pi").textContent = money(pi); $("#l-tax").textContent = money(tax); $("#l-ins").textContent = money(ins);
      }
      [cp, cd, cr, cy].forEach(function (i) { i.addEventListener("input", calc); }); calc();
    } else { $("#calc").hidden = true; $("#lease").hidden = false; $("#lease-rent").textContent = money(L.price); $("#lease-dep").textContent = money(L.price * 1.5); }

    /* agent box */
    $("#a-mono").textContent = initials(AG.name);
    $("#a-name").innerHTML = '<a href="agent.html?id=' + AG.id + '">' + esc(AG.name) + "</a>";
    $("#a-role").textContent = AG.role + " · " + AG.area;
    $("#a-tel").innerHTML = ico("phone") + '<a href="tel:' + AG.phone.replace(/\D/g, "") + '">' + AG.phone + "</a>";
    $("#v-home").value = L.title;

    /* viewing slots: next 4 days */
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], now = new Date();
    $("#slots").innerHTML = [1, 2, 3, 4].map(function (k) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
      return '<label class="opt"><input type="radio" name="day" value="' + d.toDateString() + '" required' + (k === 1 ? "" : "") + '><span>' + days[d.getDay()] + "<b>" + d.getDate() + "</b>" + mon[d.getMonth()] + "</span></label>";
    }).join("");

    /* similar */
    var sim = D.listings.filter(function (x) { return x.id !== L.id && x.mode === L.mode; })
      .sort(function (a, b) { return (b.area === L.area) - (a.area === L.area) || Math.abs(a.price - L.price) - Math.abs(b.price - L.price); }).slice(0, 3);
    $("#similar").innerHTML = sim.map(card).join("");
  }

  /* =========================================================
     DEVELOPMENTS
     ========================================================= */
  if (page === "developments") {
    $("#devs").innerHTML = D.developments.map(function (d, i) {
      return '<article class="dev rv"><div class="dev-im">' + img(d.img, d.name + " rendering", false, i ? "" : ' loading="eager"') + '<span class="tag">' + (d.done > 90 ? "Final release" : "Now selling") + "</span></div>" +
        '<div class="dev-tx"><span class="eyebrow">' + esc(d.area) + "</span><h2 class=\"h2\">" + esc(d.name) + '</h2><p class="muted">' + d.floors + "-storey tower of " + d.units + " residences, with interiors by an award-winning Milan studio, a 25-metre pool and private dining rooms.</p>" +
        '<div class="dev-kv"><div><b>' + d.floors + "</b><span>Floors</span></div><div><b>" + d.units + "</b><span>Residences</span></div><div><b>" + d.completion + "</b><span>Completion</span></div><div><b>" + short(d.from) + "</b><span>From</span></div></div>" +
        '<div class="prog"><span>Construction progress</span><b>' + d.done + '%</b></div><div class="pbar" role="progressbar" aria-label="' + esc(d.name) + ' construction progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + d.done + '"><i data-w="' + d.done + '"></i></div>' +
        '<ol class="steps">' + d.steps.map(function (s, k) { return '<li class="' + (k < d.step ? "done" : k === d.step ? "now" : "") + '">' + s + "</li>"; }).join("") + "</ol>" +
        '<div class="btns"><a class="btn" href="#availability" data-dev="' + d.id + '">View availability</a><a class="btn btn-o" href="contact.html">Request brochure</a></div></div></article>';
    }).join("");

    var tt = $("#tbl-tabs");
    tt.innerHTML = D.developments.map(function (d, i) { return '<button role="tab" type="button" id="t-' + d.id + '" aria-selected="' + (i === 0) + '" data-dev="' + d.id + '">' + esc(d.name) + "</button>"; }).join("");
    function table(id) {
      var rows = D.units[id];
      $("#tbl").innerHTML = '<table><caption class="sr">Available residences at ' + esc(byId(D.developments, id).name) + "</caption><thead><tr><th scope=\"col\">Residence</th><th scope=\"col\">Beds</th><th scope=\"col\">Sq ft</th><th scope=\"col\">Floor</th><th scope=\"col\">Price</th><th scope=\"col\">Status</th><th scope=\"col\"><span class=\"sr\">Action</span></th></tr></thead><tbody>" +
        rows.map(function (r) {
          return '<tr class="' + (r[5] === "Sold" ? "sold" : "") + '"><td class="u">' + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2].toLocaleString("en-US") + "</td><td>" + r[3] + "</td><td>" + money(r[4]) + '</td><td><span class="st ' + r[5] + '">' + r[5] + "</span></td><td>" + (r[5] === "Sold" ? "" : '<a class="link" href="contact.html">Enquire ' + ico("arrow") + "</a>") + "</td></tr>";
        }).join("") + "</tbody></table>";
    }
    var selTab = tabs(tt, function (b) { table(b.getAttribute("data-dev")); });
    table(D.developments[0].id);
    $("#devs").addEventListener("click", function (e) {
      var a = e.target.closest("[data-dev]"); if (!a) return;
      selTab($("#t-" + a.getAttribute("data-dev")));
    });
    reveal($("#devs"));
    if ("IntersectionObserver" in window) {
      var po = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.style.width = e.target.getAttribute("data-w") + "%"; po.unobserve(e.target); } }); }, { threshold: 0.4 });
      $$(".pbar i").forEach(function (b) { po.observe(b); });
    } else $$(".pbar i").forEach(function (b) { b.style.width = b.getAttribute("data-w") + "%"; });
  }

  /* =========================================================
     NEIGHBOURHOODS
     ========================================================= */
  if (page === "neighbourhoods") {
    var zones = $$(".zone"), cur = params.get("area") || "gold-coast";
    function showArea(id, focus) {
      var a = byId(D.areas, id); if (!a) return;
      zones.forEach(function (z) { var on = z.getAttribute("data-area") === id; z.classList.toggle("on", on); z.setAttribute("aria-pressed", on ? "true" : "false"); });
      $$(".nb-map .lbl").forEach(function (t) { t.classList.toggle("on", t.getAttribute("data-area") === id); });
      $("#nb-name").textContent = a.name; $("#nb-text").textContent = a.text + " Aurelian currently represents " + a.homes + " homes here.";
      $("#nb-median").textContent = short(a.median); $("#nb-change").textContent = "+" + a.change + "%"; $("#nb-walk").textContent = a.walk; $("#nb-homes").textContent = a.homes;
      $("#nb-buy").href = "buy.html?area=" + encodeURIComponent(a.name);
      if (focus) $("#nb-name").focus();
    }
    zones.forEach(function (z) {
      z.addEventListener("click", function () { showArea(z.getAttribute("data-area")); });
      z.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showArea(z.getAttribute("data-area")); } });
    });
    $("#all-areas").innerHTML = D.areas.map(areaCard).join("").replace(/href="neighborhoods\.html\?area=([a-z-]+)"/g, 'href="#explore" data-area="$1"');
    $("#all-areas").addEventListener("click", function (e) { var a = e.target.closest("[data-area]"); if (a) showArea(a.getAttribute("data-area")); });
    showArea(byId(D.areas, cur) ? cur : "gold-coast");
  }

  /* =========================================================
     AGENTS
     ========================================================= */
  if (page === "agents") {
    var langs = [];
    D.agents.forEach(function (a) { a.langs.forEach(function (l) { if (langs.indexOf(l) < 0) langs.push(l); }); });
    $("#g-lang").innerHTML = '<option value="">All languages</option>' + langs.sort().map(function (l) { return "<option>" + l + "</option>"; }).join("");
    var areas = ["All"].concat(D.areas.map(function (a) { return a.name; }));
    $("#g-area").innerHTML = areas.map(function (a, i) { return '<label class="opt"><input type="radio" name="garea" value="' + (i ? a : "") + '"' + (i ? "" : " checked") + "><span>" + a + "</span></label>"; }).join("");
    function draw() {
      var ar = ($('input[name="garea"]:checked') || {}).value || "", lg = $("#g-lang").value, q = $("#g-q").value.trim().toLowerCase();
      var list = D.agents.filter(function (a) { return (!ar || a.area === ar) && (!lg || a.langs.indexOf(lg) > -1) && (!q || a.name.toLowerCase().indexOf(q) > -1 || a.role.toLowerCase().indexOf(q) > -1); });
      $("#g-list").innerHTML = list.map(agentCard).join("");
      $("#g-empty").hidden = list.length > 0;
      $("#g-count").textContent = list.length + (list.length === 1 ? " advisor" : " advisors");
    }
    $("#g-area").addEventListener("change", draw); $("#g-lang").addEventListener("change", draw); $("#g-q").addEventListener("input", draw);
    draw();
  }

  /* =========================================================
     AGENT PROFILE
     ========================================================= */
  if (page === "agent") {
    var A = byId(D.agents, params.get("id")) || D.agents[0];
    document.title = A.name + ", " + A.role + " | Aurelian";
    $("#crumb-here").textContent = A.name;
    $("#ag-mono").textContent = initials(A.name);
    $("#ag-name").textContent = A.name; $("#ag-role").textContent = A.role + " · " + A.area;
    $("#ag-meta").innerHTML = '<span>' + ico("phone") + '<a href="tel:' + A.phone.replace(/\D/g, "") + '">' + A.phone + "</a></span><span>" + ico("globe") + A.langs.join(", ") + "</span><span>" + ico("star") + A.rating.toFixed(1) + " client rating</span>";
    $("#ag-kv").innerHTML = [[A.years, "Years"], [A.sold, "Sold"], [A.deals, "Transactions"], [A.rating.toFixed(1), "Rating"]].map(function (k) { return "<div><b>" + k[0] + "</b><span>" + k[1] + "</span></div>"; }).join("");
    $("#ag-bio").textContent = A.bio;
    $("#ag-first").textContent = A.name.split(" ")[0];
    $$(".ag-first").forEach(function (x) { x.textContent = A.name.split(" ")[0]; });
    var mine = D.listings.filter(function (l) { return l.agent === A.id; });
    $("#ag-list").innerHTML = mine.map(card).join("");
    $("#ag-n").textContent = mine.length;
    $("#ag-reviews").innerHTML = D.reviews.map(function (r) {
      return '<article class="rev"><div class="stars" aria-label="' + r.stars + ' out of 5 stars">' + new Array(r.stars + 1).join(ico("star-f")) + "</div><p>“" + esc(r.text.replace(/Eleanor|Hana/, A.name.split(" ")[0])) + "”</p><b>" + esc(r.by) + "</b><span>" + esc(r.where) + "</span></article>";
    }).join("");
  }

  /* =========================================================
     INSIGHTS
     ========================================================= */
  if (page === "insights") {
    var F = D.posts.filter(function (p) { return p.feat; })[0];
    $("#feat").innerHTML = '<div class="im">' + img(F.img, "", false, ' loading="eager"') + '</div><div class="tx"><div class="pmeta"><span class="cat">' + F.cat + "</span><span>" + F.date + "</span><span>" + F.read + ' min read</span></div><h2 class="h2"><a href="#">' + esc(F.title) + '</a></h2><p class="muted">' + esc(F.text) + '</p><span class="link" style="margin-top:2rem;align-self:start">Read the report ' + ico("arrow") + "</span></div>";
    var rest = D.posts.filter(function (p) { return !p.feat; });
    $("#posts").innerHTML = rest.map(function (p) {
      return '<article class="post" data-cat="' + p.cat + '"><div class="im">' + img(p.img, "", true) + '</div><div class="pmeta"><span class="cat">' + p.cat + "</span><span>" + p.date + "</span><span>" + p.read + " min</span></div><h3><a href=\"#\">" + esc(p.title) + "</a></h3><p>" + esc(p.text) + "</p></article>";
    }).join("");
    var cats = ["All"]; D.posts.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    $("#cats").innerHTML = cats.map(function (c, i) { return '<label class="opt"><input type="radio" name="cat" value="' + (i ? c : "") + '"' + (i ? "" : " checked") + "><span>" + c + "</span></label>"; }).join("");
    $("#cats").addEventListener("change", function (e) {
      var c = e.target.value;
      $$(".post").forEach(function (p) { p.hidden = !!c && p.getAttribute("data-cat") !== c; });
    });
    $$('#posts a[href="#"], #feat a[href="#"]').forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });

    /* chart */
    var S = [["Gold Coast", "#C9A86A"], ["Streeterville", "#8FB3C9"], ["West Loop", "#7FB38A"]], on = { "Gold Coast": true, "Streeterville": true, "West Loop": true };
    var W = 900, H = 360, pl = 64, pr = 20, pt2 = 20, pb = 40, lab = D.index.labels, ymin = 500, ymax = 2600;
    function size() {
      var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      W = Math.max(280, Math.round($(".chart").clientWidth / rem)); H = W < 600 ? 300 : 360; pl = W < 600 ? 52 : 64;
    }
    function X(i) { return pl + i * (W - pl - pr) / (lab.length - 1); }
    function Y(v) { return pt2 + (1 - (v - ymin) / (ymax - ymin)) * (H - pt2 - pb); }
    function chart() {
      size();
      var g = "", step = W < 600 ? 2 : 1;
      for (var v = 500; v <= 2500; v += 500) g += '<line class="gl" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text class="ax" x="' + (pl - 12) + '" y="' + (Y(v) + 4) + '" text-anchor="end">$' + (v / 1000).toFixed(1) + "M</text>";
      lab.forEach(function (l, i) { if (i % step === 0 || i === lab.length - 1) g += '<text class="ax" x="' + X(i) + '" y="' + (H - 12) + '" text-anchor="middle">' + l + "</text>"; });
      S.forEach(function (s, k) {
        var d = D.index[s[0]], path = d.map(function (v, i) { return (i ? "L" : "M") + X(i) + " " + Y(v); }).join(" ");
        g += '<defs><linearGradient id="g' + k + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[1] + '" stop-opacity=".22"/><stop offset="1" stop-color="' + s[1] + '" stop-opacity="0"/></linearGradient></defs>';
        g += '<path class="ar" d="' + path + " L" + X(d.length - 1) + " " + Y(ymin) + " L" + X(0) + " " + Y(ymin) + 'Z" fill="url(#g' + k + ')" style="opacity:' + (on[s[0]] ? 1 : 0) + '"/>';
        g += '<path class="ln" d="' + path + '" stroke="' + s[1] + '" style="opacity:' + (on[s[0]] ? 1 : 0) + '"/>';
        d.forEach(function (v, i) { g += '<circle class="pt" cx="' + X(i) + '" cy="' + Y(v) + '" r="4.5" fill="' + s[1] + '" style="opacity:' + (on[s[0]] ? 1 : 0) + '"/>'; });
      });
      g += '<line class="vl" id="vl" x1="0" x2="0" y1="' + pt2 + '" y2="' + (H - pb) + '" style="opacity:0"/>';
      lab.forEach(function (l, i) { var w = (W - pl - pr) / (lab.length - 1); g += '<rect class="hv" data-i="' + i + '" x="' + (X(i) - w / 2) + '" y="' + pt2 + '" width="' + w + '" height="' + (H - pt2 - pb) + '"/>'; });
      $("#chart").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Median sale price by neighborhood, 2019 to 2026">' + g + "</svg>";
    }
    $("#keys").innerHTML = S.map(function (s) { return '<button type="button" aria-pressed="true" data-s="' + s[0] + '"><i style="background:' + s[1] + '"></i>' + s[0] + "</button>"; }).join("");
    $("#keys").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var k = b.getAttribute("data-s"); on[k] = !on[k];
      if (!S.some(function (s) { return on[s[0]]; })) on[k] = true;
      b.setAttribute("aria-pressed", on[k] ? "true" : "false"); chart();
    });
    var tip = $(".tip"), box = $(".chart");
    box.addEventListener("click", function (e) { hover(e); });
    box.addEventListener("mousemove", hover);
    function hover(e) {
      var r = e.target.closest(".hv"); if (!r) { tip.classList.remove("on"); $("#vl").style.opacity = 0; return; }
      var i = +r.getAttribute("data-i"), svg = $("svg", box), sc = svg.getBoundingClientRect().width / W;
      $("#vl").setAttribute("x1", X(i)); $("#vl").setAttribute("x2", X(i)); $("#vl").style.opacity = 1;
      tip.innerHTML = "<b>" + lab[i] + "</b>" + S.filter(function (s) { return on[s[0]]; }).map(function (s) { return '<div><span style="color:' + s[1] + '">' + s[0] + "</span><span>" + short(D.index[s[0]][i] * 1000) + "</span></div>"; }).join("");
      var x = X(i) * sc, bw = box.clientWidth, tw = tip.offsetWidth;
      tip.style.left = Math.min(Math.max(x - tw / 2, 0), bw - tw) + "px"; tip.style.top = "0px"; tip.classList.add("on");
    }
    box.addEventListener("mouseleave", function () { tip.classList.remove("on"); var v = $("#vl"); if (v) v.style.opacity = 0; });
    var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(chart, 150); });
    chart();
  }

  /* =========================================================
     SELL / CONTACT — valuation wizard
     ========================================================= */
  if (page === "contact") {
    var wz = $(".wiz"), steps = $$(".wstep", wz), lis = $$(".wiz-steps li", wz), cur2 = 0;
    function go(i) {
      cur2 = i;
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      lis.forEach(function (l, k) { l.className = k < i ? "done" : k === i ? "now" : ""; if (k === i) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current"); });
      $("#w-back").hidden = i === 0; $("#w-next").hidden = i === 2; $("#w-send").hidden = i !== 2;
      $("#w-step").textContent = "Step " + (i + 1) + " of 3";
      if (i === 2) summary();
      var h = $(".h3", steps[i]); if (h && moved) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      moved = true;
    }
    var moved = false;
    function summary() {
      var t = ($('input[name="ptype"]:checked') || {}).value || "—", a = $("#w-area").value, bd = +$("#w-beds").value || 0, sq = +$("#w-sqft").value || 0, cond = $("#w-cond").value;
      var ar = byId(D.areas, a.toLowerCase().replace(/ /g, "-")), base = ar ? ar.median / 2200 : 650, k = { "Move-in ready": 1.08, "Recently renovated": 1.15, "Needs updating": 0.88 }[cond] || 1;
      var est = sq * base * k * (t === "Penthouse" ? 1.18 : t === "Townhouse" ? 1.05 : 1);
      $("#w-est").textContent = sq ? short(est * 0.95) + " – " + short(est * 1.05) : "—";
      $("#w-sum").innerHTML = [["Property", t], ["Neighborhood", a], ["Bedrooms", bd || "—"], ["Size", sq ? sq.toLocaleString("en-US") + " sq ft" : "—"], ["Condition", cond]]
        .map(function (r) { return "<div><span>" + r[0] + "</span><b>" + esc(r[1]) + "</b></div>"; }).join("");
    }
    $("#w-next").addEventListener("click", function () { if (validate(steps[cur2])) go(cur2 + 1); });
    $("#w-back").addEventListener("click", function () { go(cur2 - 1); });
    var wf = $("form", wz);
    wf.addEventListener("submit", function (e) {
      e.preventDefault();
      if (cur2 < 2) { if (validate(steps[cur2])) go(cur2 + 1); return; }
      if (!validate(steps[2])) return;
      wz.classList.add("sent"); var m = $(".ok-msg", wz); m.setAttribute("tabindex", "-1"); m.focus();
      $$(".wiz-steps li", wz).forEach(function (l) { l.className = "done"; });
    });
    go(0);
  }

  reveal(document);
  /* year */
  $$("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
