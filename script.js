/* =========================================================
   Portfolio interactions – Aboorva Renganathan
   ========================================================= */
(function () {
  "use strict";

  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  var navbar = $("#navbar");
  var navToggle = $("#navToggle");
  var navMenu = $("#navMenu");
  var backToTop = $("#backToTop");
  var toast = $("#toast");

  /* ---------- Toast helper ---------- */
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Placeholder links ----------
     Any link with class "is-placeholder" shows a hint instead of navigating.
     Replace its href with a real URL and remove the class to activate it. */
  $$("a.is-placeholder").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("Add your " + (a.dataset.placeholder || "link") + " in index.html");
    });
  });

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    navMenu.classList.toggle("open", open);
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }
  navToggle.addEventListener("click", function () {
    setMenu(!navMenu.classList.contains("open"));
  });
  $$(".nav-link").forEach(function (l) {
    l.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setMenu(false); navToggle.focus(); }
  });

  /* ---------- Scroll: navbar style, back-to-top ---------- */
  function onScroll() {
    var y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Active nav highlighting ---------- */
  var sections = $$("main section[id]");
  var links = $$(".nav-link");
  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObserver.observe(s); });

    /* ---------- Scroll reveal ---------- */
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 80 + "ms"; // light stagger
      revealObserver.observe(el);
    });
  } else {
    // Old browsers: just show everything
    $$(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }
})();
