/* MSP Nepal · one menu for every page (owner decision, 12 Dec 2026).
   Every page of msp-nepal.github.io loads this file with one line:
     <script src="https://msp-nepal.github.io/shell/menu.js" defer></script>
   To add a page or a new training, add ONE line to MENU below; no page needs to change.
   Wide screens: menu on the left. Phones and tablets: one scrollable row at the top. */
(function () {
  "use strict";
  var MENU = [
    { title: "MSP Nepal", items: [
      { t: "Overview", href: "/" },
      { t: "Links & QR codes", href: "/links.html" }
    ]},
    { title: "Treasure hunt", items: [
      { t: "Play", href: "/treasure-hunt/" },
      { t: "Live scores", href: "/treasure-hunt/scoreboard.html" }
    ]},
    { title: "ToT 1 · 9–11 Dec 2026", items: [
      { t: "Session guide", href: "/tot/tot1/fg-927dca010a/" },
      { t: "Participant forms", href: "/links.html#tot1" },
      { t: "Registration desk", href: "/tot/tot1/desk/", lock: true },
      { t: "Treasure hunt results", href: "/treasure-hunt/tot1/scoreboard.html" }
    ]},
    { title: "Translation", items: [
      { t: "Nepali review space", href: "/nepali-review/" }
    ]}
  ];
  window.MSP_MENU = MENU;
  var ORIGIN = "https://msp-nepal.github.io";
  function norm(p) { return (p || "/").replace(/index\.html$/, "").replace(/#.*$/, ""); }
  function current() { return norm(location.pathname); }
  function isHere(href) { return norm(href.split("#")[0].split("?")[0]) === current(); }
  function css() {
    if (document.getElementById("msp-shell-css")) return;
    var l = document.createElement("link"); l.id = "msp-shell-css"; l.rel = "stylesheet";
    l.href = ORIGIN + "/shell/shell.css"; document.head.appendChild(l);
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function build() {
    if (document.getElementById("msp-shell")) return;
    css();
    var nav = el("nav", "msp-shell"); nav.id = "msp-shell"; nav.setAttribute("aria-label", "MSP Nepal");
    var brand = el("a", "msp-brand"); brand.href = ORIGIN + "/";
    brand.innerHTML = '<span class="msp-dot"></span><span><b>MSP Nepal</b><small>Working space</small></span>';
    nav.appendChild(brand);
    var list = el("div", "msp-groups");
    MENU.forEach(function (g) {
      var box = el("div", "msp-group"); box.appendChild(el("div", "msp-gt", g.title));
      g.items.forEach(function (it) {
        var a = el("a", "msp-item" + (isHere(it.href) ? " on" : ""), it.t);
        a.href = ORIGIN + it.href; if (isHere(it.href)) a.setAttribute("aria-current", "page");
        if (it.lock) { var s = el("span", "msp-lock", "sign-in"); a.appendChild(s); }
        box.appendChild(a);
      });
      list.appendChild(box);
    });
    nav.appendChild(list);
    nav.appendChild(el("div", "msp-foot", "Roll-out of the IASC MHPSS Minimum Service Package in Nepal. Not an official IASC site."));
    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add("msp-has-shell");
    var on = nav.querySelector(".msp-item.on");
    /* phones: bring the current item into view in the top row */
    if (on && window.innerWidth < 1024) { setTimeout(function () { nav.scrollLeft = Math.max(0, on.offsetLeft - 60); }, 50); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
