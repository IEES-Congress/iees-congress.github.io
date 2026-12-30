/* IEES 2027: hero photo slider + section effects (desktop and mobile) */
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Two-photo hero slider */
  var hero = document.querySelector('.hero-section');
  var overlay = hero && hero.querySelector('.hero-overlay');
  if (overlay) {
    var photos = ['hero-background.jpg.png', 'iees-2027-hero-background.webp.jpg'];
    var view = document.createElement('div');
    var track = document.createElement('div');
    var dots = document.createElement('div');
    view.style.cssText = 'position:absolute;inset:0;z-index:-1;overflow:hidden';
    track.style.cssText = 'display:flex;width:200%;height:100%;transition:transform ' + (calm ? '0s' : '1.1s ease');
    dots.style.cssText = 'position:absolute;z-index:5;left:0;right:0;bottom:12px;display:flex;justify-content:center';
    var current = 0, buttons = [];

    function show(n) {
      current = n;
      track.style.transform = 'translateX(' + (-50 * n) + '%)';
      buttons.forEach(function (b, i) {
        b.firstChild.style.background = i === n ? '#1CB08F' : 'rgba(255,255,255,.55)';
        b.setAttribute('aria-pressed', i === n);
      });
    }

    photos.forEach(function (src, i) {
      var slide = document.createElement('div');
      slide.style.cssText = 'width:50%;height:100%;background:url("./' + src + '") center/cover no-repeat';
      track.appendChild(slide);

      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show photo ' + (i + 1));
      dot.style.cssText = 'padding:12px 5px;border:0;background:none;cursor:pointer';
      dot.innerHTML = '<span style="display:block;width:34px;height:4px;border-radius:4px"></span>';
      dot.onclick = function () { show(i); };
      dots.appendChild(dot);
      buttons.push(dot);
    });

    view.appendChild(track);
    hero.insertBefore(view, overlay);
    hero.appendChild(dots);
    show(0);
    if (!calm) setInterval(function () { show((current + 1) % photos.length); }, 6000);
  }

  /* 2. Section effects: each element animates when it reaches the screen */
  if (calm || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  var PARTS = 'h2,h3,p,li,img,table,form,article';
  var items = Array.prototype.filter.call(document.querySelectorAll('section ' + PARTS.split(',').join(',section ')), function (el) {
    return !el.closest('.hero-section, .logo-track') && !el.parentElement.closest(PARTS);
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) {
      var el = e.target;
      observer.unobserve(el);
      el.style.opacity = '';
      el.animate(
        [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: Math.min(i * 90, 450), easing: 'ease-out', fill: 'backwards' }
      );
    });
  });

  items.forEach(function (el) {
    el.style.opacity = '0';
    observer.observe(el);
  });
})();
