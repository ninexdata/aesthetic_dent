(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? btn.dataset.closeLabel : btn.dataset.openLabel);
      menu.hidden = !open;
      if (backdrop) backdrop.hidden = !open;
    };
    var backdrop = document.querySelector('.menu-backdrop');
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (ev) {
      if (ev.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function (ev) {
      if (btn.getAttribute('aria-expanded') === 'true' && !menu.contains(ev.target) && !btn.contains(ev.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') setOpen(false);
    });
  }

  // Traka Pozovite / Mapa se prikazuje kada posetilac prođe traku ispod usluga
  var sticky = document.getElementById('sticky-bar');
  var inline = document.querySelector('.action-bar.inline');
  if (sticky && inline && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var entry = entries[0];
      var passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      sticky.classList.toggle('show', passed);
      sticky.setAttribute('aria-hidden', passed ? 'false' : 'true');
      sticky.querySelectorAll('a').forEach(function (a) { a.tabIndex = passed ? 0 : -1; });
    }).observe(inline);
    sticky.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
  }

  // Tačkice ispod recenzija
  var track = document.querySelector('.reviews');
  var dots = document.querySelectorAll('.dots button');
  if (track && dots.length) {
    var cards = track.querySelectorAll('.review');
    var update = function () {
      var x = track.scrollLeft;
      var idx = 0;
      cards.forEach(function (c, i) { if (c.offsetLeft - track.offsetLeft <= x + 10) idx = i; });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) idx = cards.length - 1;
      dots.forEach(function (d, i) { d.classList.toggle('on', i === idx); });
    };
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () {
        track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      });
    });
    document.querySelectorAll('.rev-arrow').forEach(function (a) {
      a.addEventListener('click', function () {
        var step = cards[0].getBoundingClientRect().width + 12;
        track.scrollBy({ left: step * Number(a.dataset.dir), behavior: 'smooth' });
      });
    });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
