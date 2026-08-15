(function () {
  function initHero(root) {
    var stage = root.querySelector('[data-hero-stage]');
    if (!stage || stage.__init) return;
    stage.__init = true;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var slides = [].slice.call(stage.querySelectorAll('.hslide'));
    var dots = [].slice.call(root.querySelectorAll('[data-hero-dot]'));
    if (slides.length < 2) return; // nothing to rotate

    var i = 0, timer = null;

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) { s.classList.toggle('on', idx === i); });
      dots.forEach(function (d, idx) { d.classList.toggle('on', idx === i); });
    }
    function play() { if (!timer && !reduce) timer = setInterval(function () { go(i + 1); }, 3800); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { stop(); go(idx); play(); });
    });
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', play);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? play() : stop(); });
      }, { threshold: 0.2 }).observe(stage);
    } else {
      play();
    }
  }

  document.querySelectorAll('[data-purelane-hero]').forEach(initHero);
  document.addEventListener('shopify:section:load', function (e) {
    var el = e.target.querySelector('[data-purelane-hero]');
    if (el) initHero(el);
  });
})();
