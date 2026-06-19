/* VOULIAGMENI LUXURY CRUISES — interactions */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;

  /* ---- Header scroll state ---- */
  var header = doc.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav ---- */
  var toggle = doc.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () { root.classList.toggle("nav-open"); });
    doc.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () { root.classList.remove("nav-open"); });
    });
  }

  /* ---- Scroll reveal ---- */
  var reveals = doc.querySelectorAll("[data-reveal], .reveal-img");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
  /* QA helper: ?qa reveals everything immediately (for full-page screenshots) */
  if (/[?&]qa\b/.test(location.search)) reveals.forEach(function (el) { el.classList.add("in"); });

  /* ---- Subtle hero parallax ---- */
  var heroImgs = doc.querySelectorAll(".hero-media img, .cta-band .hero-media img");
  if (heroImgs.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      heroImgs.forEach(function (img) {
        var r = img.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          img.style.transform = "translate3d(0," + (y * 0.12) + "px,0) scale(1.06)";
        }
      });
    }, { passive: true });
  }

  /* ---- Lightbox ---- */
  var items = Array.prototype.slice.call(doc.querySelectorAll("[data-lightbox]"));
  if (items.length) {
    var lb = doc.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML =
      '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-nav lb-prev" aria-label="Previous">&#8249;</button>' +
      '<img alt="">' +
      '<button class="lb-nav lb-next" aria-label="Next">&#8250;</button>';
    doc.body.appendChild(lb);
    var lbImg = lb.querySelector("img"), idx = 0;
    function srcOf(el) { return el.getAttribute("data-lightbox") || (el.querySelector("img") && el.querySelector("img").src); }
    function show(i) { idx = (i + items.length) % items.length; lbImg.src = srcOf(items[idx]); }
    items.forEach(function (el, i) { el.addEventListener("click", function () { show(i); lb.classList.add("open"); }); });
    lb.querySelector(".lb-close").addEventListener("click", function () { lb.classList.remove("open"); });
    lb.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("open"); });
    doc.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---- Enquiry form (front-end demo) ---- */
  var form = doc.querySelector("form[data-enquiry]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = form.querySelector(".form-success");
      form.querySelectorAll(".form-grid, .btn[type=submit], .form-note").forEach(function (n) { n.style.display = "none"; });
      if (ok) { ok.classList.add("show"); ok.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
  }

  /* ---- Footer year ---- */
  doc.querySelectorAll("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---- Active nav link ---- */
  var path = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
  doc.querySelectorAll(".nav a[href], .mobile-nav a[href]").forEach(function (a) {
    var href = a.getAttribute("href").replace(/index\.html$/, "").replace(/\/$/, "");
    if (href === path || (href && href !== "/" && path.indexOf(href) === 0)) a.classList.add("active");
  });
})();
