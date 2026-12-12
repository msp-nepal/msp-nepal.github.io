/* MSP Nepal · one menu for every page (owner decision, 12 Dec 2026).
   Loaded as the FIRST line of <body> (not deferred), so the menu is there before the page paints: no jump.
   To add a page or a training, add ONE line to MENU. ext: opens in a new tab (tools with their own layout). */
(function () {
  "use strict";
  var MENU = [
    { title: "MSP Nepal", items: [
      { t: "Overview", href: "/" },
      { t: "Links & QR codes", href: "/links.html" }
    ]},
    { title: "Treasure hunt", items: [
      { t: "Live scores", href: "/treasure-hunt/scoreboard.html" },
      { t: "Play (participants)", href: "/treasure-hunt/", ext: true }
    ]},
    { title: "ToT 1 · 9–11 Dec 2026", items: [
      { t: "Registration desk", href: "/tot/tot1/desk/", tag: "sign-in" },
      { t: "Treasure hunt results", href: "/treasure-hunt/tot1/scoreboard.html" },
      { t: "Participant forms", href: "/links.html#tot1" },
      { t: "Session guide", href: "/tot/tot1/fg-927dca010a/", ext: true }
    ]},
    { title: "Translation", items: [
      { t: "Nepali review space", href: "/nepali-review/", ext: true }
    ]}
  ];
  window.MSP_MENU = MENU;
  var O = "https://msp-nepal.github.io";
  function norm(p) { return (p || "/").replace(/index\.html$/, ""); }
  function here(href) { return !/#/.test(href) && norm(href.split("?")[0]) === norm(location.pathname); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function build() {
    if (!document.body || document.getElementById("msp-shell")) return;
    document.body.classList.add("msp");
    var nav = el("nav", "msp-shell"); nav.id = "msp-shell"; nav.setAttribute("aria-label", "MSP Nepal");
    var b = el("a", "msp-brand"); b.href = O + "/";
    b.innerHTML = '<span class="msp-ring" aria-hidden="true"></span><span><b>MSP Nepal</b><small>Working space</small></span>';
    nav.appendChild(b);
    var gs = el("div", "msp-groups");
    MENU.forEach(function (g) {
      var box = el("div", "msp-group"); box.appendChild(el("div", "msp-gt", g.title));
      g.items.forEach(function (it) {
        var on = here(it.href), a = el("a", "msp-item" + (on ? " on" : ""), it.t);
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
    document.body.insertBefore(nav, document.body.firstChild);
    var cur = nav.querySelector(".msp-item.on");
    if (cur && window.innerWidth < 1024) { var f = function () { nav.scrollLeft = Math.max(0, cur.offsetLeft - 60); }; f(); setTimeout(f, 60); }
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
