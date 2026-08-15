/**
 * PURELANE — shared reveal-on-scroll.
 * Runs once globally, re-scans on Shopify section load/reorder so the
 * theme editor never leaves newly-added blocks stuck at opacity:0.
 */
(function () {
  if (window.__purelaneRevealInit) return;
  window.__purelaneRevealInit = true;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = null;

  function observe(root) {
    var revs = (root || document).querySelectorAll('.rv:not(.in)');
    if (reduce) {
      revs.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      revs.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    }
    revs.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () { observe(document); });
  // Theme editor: re-observe when a section is added/reordered/reloaded.
  document.addEventListener('shopify:section:load', function (e) { observe(e.target); });
  document.addEventListener('shopify:section:reorder', function () { observe(document); });
})();
