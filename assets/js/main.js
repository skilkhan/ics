/* ICS Lab — site script.
   No analytics, no cookies, no external requests. Progressive enhancement only:
   the site works fully with JavaScript disabled. */
(function () {
  "use strict";

  /* Mobile navigation toggle (keyboard accessible, aria-expanded kept in sync) */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* Publication filters (Journal / Conference / Patent) */
  var filterBar = document.querySelector(".pub-filters");
  if (filterBar) {
    var buttons = filterBar.querySelectorAll("button[data-filter]");
    var items = document.querySelectorAll("[data-type]");
    var yearHeads = document.querySelectorAll(".pub-year");
    var status = document.getElementById("pub-status");

    function applyFilter(type) {
      var shown = 0;
      items.forEach(function (li) {
        var match = type === "all" || li.getAttribute("data-type") === type;
        li.classList.toggle("hidden", !match);
        if (match) shown++;
      });
      /* hide year headings that have no visible entries */
      yearHeads.forEach(function (h) {
        var list = h.nextElementSibling;
        var visible = list ? list.querySelectorAll("li:not(.hidden)").length : 0;
        h.classList.toggle("hidden", visible === 0);
        if (list) list.classList.toggle("hidden", visible === 0);
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === type ? "true" : "false");
      });
      if (status) status.textContent = "Showing " + shown + " item" + (shown === 1 ? "" : "s") + ".";
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
    });
  }

  /* Footer year */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
