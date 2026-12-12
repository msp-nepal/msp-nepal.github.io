/* MSP Nepal · one menu for every page (owner decisions, 12 Dec 2026).
   Loaded as the FIRST line of <body> (not deferred), so the menu is there before the page paints: no jump.
   To add a page or a training, add ONE line to MENU. ext: opens in a new tab (tools with their own layout).
   Logo: the MHPSS MSP logo as published on mhpssmsp.org (shell/msp-logo.svg), unchanged, on a white disc. */
(function () {
  "use strict";
  var I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 6h3v1a4 4 0 0 1-3 4M7 6H4v1a4 4 0 0 0 3 4"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    desk: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M2 20h20"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5V5.5"/>',
    lang: '<path d="M3 5h9M7.5 3v2M5 10c2-1.2 3.6-3 4.5-5M6 7.5c1.2 1.8 3 3.2 5 4M13 21l4-9 4 9M14.4 18h5.2"/>'
  };
  var MENU = [
    { title: "MSP Nepal", dot: "#41B7B2", items: [
      { t: "Overview", href: "/", i: "home" },
      { t: "Links & QR codes", href: "/links.html", i: "qr" }
    ]},
    { title: "Treasure hunt", dot: "#CF5C4E", items: [
      { t: "Live scores", href: "/treasure-hunt/scoreboard.html", i: "trophy" },
      { t: "Play (participants)", href: "/treasure-hunt/", i: "phone", ext: true }
    ]},
    { title: "ToT 1 · 9–11 Dec 2026", dot: "#66AA6E", items: [
      { t: "Registration desk", href: "/tot/tot1/desk/", i: "desk", tag: "sign-in" },
      { t: "Treasure hunt results", href: "/treasure-hunt/tot1/scoreboard.html", i: "chart" },
      { t: "Participant forms", href: "/links.html#tot1", i: "list" },
      { t: "Session guide", href: "/tot/tot1/fg-927dca010a/", i: "book", ext: true }
    ]},
    { title: "Translation", dot: "#7C3781", items: [
      { t: "Nepali review space", href: "/nepali-review/", i: "lang", ext: true }
    ]}
  ];
  window.MSP_MENU = MENU;
  var O = "https://msp-nepal.github.io";
  function norm(p) { return (p || "/").replace(/index\.html$/, ""); }
  function here(href) { return !/#/.test(href) && norm(href.split("?")[0]) === norm(location.pathname); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function ico(k) { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "msp-ico"); s.setAttribute("aria-hidden", "true"); s.innerHTML = I[k] || ""; return s; }
  function build() {
    if (!document.body || document.getElementById("msp-shell")) return;
    document.body.classList.add("msp");
    if (!document.querySelector('link[rel="icon"]')) { var f = document.createElement("link"); f.rel = "icon"; f.type = "image/svg+xml"; f.href = O + "/shell/msp-logo.svg"; document.head.appendChild(f); }
    var nav = el("nav", "msp-shell"); nav.id = "msp-shell"; nav.setAttribute("aria-label", "MSP Nepal");
    var b = el("a", "msp-brand"); b.href = O + "/";
    b.innerHTML = '<span class="msp-logo"><img src="' + O + '/shell/msp-logo.svg" alt="MHPSS MSP logo" width="38" height="38"></span><span><b>MSP Nepal</b><small>Roll-out working space</small></span>';
    nav.appendChild(b);
    var gs = el("div", "msp-groups");
    MENU.forEach(function (g) {
      var box = el("div", "msp-group"), gt = el("div", "msp-gt"), dot = el("i"); dot.style.setProperty("--d", g.dot); gt.appendChild(dot); gt.appendChild(document.createTextNode(g.title)); box.appendChild(gt);
      g.items.forEach(function (it) {
        var on = here(it.href), a = el("a", "msp-item" + (on ? " on" : ""));
        a.appendChild(ico(it.i)); a.appendChild(el("span", "", it.t));
        a.href = O + it.href;
        if (on) a.setAttribute("aria-current", "page");
        if (it.ext) { a.target = "_blank"; a.rel = "noopener"; a.appendChild(el("span", "msp-ext", "↗")); a.title = it.t + " (opens in a new tab)"; }
        if (it.tag) a.appendChild(el("span", "msp-tag", it.tag));
        box.appendChild(a);
      });
      gs.appendChild(box);
    });
    nav.appendChild(gs);
    nav.appendChild(el("div", "msp-foot", "Roll-out of the IASC MHPSS Minimum Service Package in Nepal. Working space, not an official IASC site."));
    nav.appendChild(el("div", "msp-logo-credit", "MSP logo: mhpssmsp.org"));
    document.body.insertBefore(nav, document.body.firstChild);
    var cur = nav.querySelector(".msp-item.on");
    if (cur && window.innerWidth < 1024) { var sc = function () { nav.scrollLeft = Math.max(0, cur.offsetLeft - 60); }; sc(); setTimeout(sc, 60); }
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
