(function () {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var PARTS = 'h1,h2,h3,p,li,img,table,form,.card';

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      entry.target.revealItems.forEach(function (el, i) {
        var from = el.matches('h1,h2,h3') ? 'translateX(-24px)'
                 : el.matches('img') ? 'scale(0.95)'
                 : 'translateY(24px)';
        var anim = el.animate(
          [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
          { duration: 700, delay: Math.min(i * 90, 600),
            easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
        );
        el.style.opacity = '';
        anim.onfinish = function () { anim.cancel(); };
      });
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  function start() {
    document.querySelectorAll('section').forEach(function (section) {
      var items = Array.prototype.filter.call(
        section.querySelectorAll(PARTS),
        function (el) {
          var parent = el.parentElement.closest(PARTS);
          return !parent || !section.contains(parent);
        }
      );
      section.revealItems = items.length ? items : [section];
      section.revealItems.forEach(function (el) { el.style.opacity = '0'; });
      observer.observe(section);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
