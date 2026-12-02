// RWKIT Consulting v5 — footer year and the mobile menu
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Mobile menu: the toggle opens a panel under the header; it closes on a link tap, Escape, or a wider viewport.
  var header = document.querySelector(".top");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("top-nav");
  if (header && toggle && nav) {
    function setOpen(open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () { setOpen(!header.classList.contains("nav-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 640) setOpen(false); });
  }
})();
