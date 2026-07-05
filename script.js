/* Trio Pizza — interactions. Transform/opacity only, reduced-motion safe. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Sticky header condense ---- */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("condensed", y > 24);
    var bar = document.querySelector(".mobile-order");
    if (bar) bar.classList.toggle("show", y > 520);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Scroll reveal ---- */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---- Gentle hero parallax (transform only, no hover conflict) ---- */
  var heroImg = document.querySelector(".hero-media img");
  if (!reduce && heroImg) {
    var ticking = false;
    var parallax = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (y < window.innerHeight) {
        heroImg.style.transform = "translateY(" + (y * 0.14).toFixed(1) + "px) scale(1.06)";
      }
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
    // let the CSS entrance zoom finish before JS takes over the transform
    setTimeout(parallax, 1200);
  }
})();
