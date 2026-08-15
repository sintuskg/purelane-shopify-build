(function () {
  var el = document.getElementById('purelane-ambient');
  if (!el) return;
  if (!('IntersectionObserver' in window)) { el.classList.add('drift'); return; }
  new IntersectionObserver(function (es) {
    es.forEach(function (e) { el.classList.toggle('drift', e.isIntersecting); });
  }, { threshold: 0 }).observe(el);
})();
