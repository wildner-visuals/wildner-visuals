// Grafik und Bewegung. Läuft nach dem Seitenskript und baut nur Zusätzliches.
(function () {
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kann = 'IntersectionObserver' in window;
  function sobald(el, tun, rand) {
    if (!kann) return tun();
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); tun(); } }, { rootMargin: rand || '0px 0px -12% 0px' }).observe(el);
  }

  var strich = document.createElement('div');
  strich.className = 'fortschritt'; strich.setAttribute('aria-hidden', 'true');
  document.body.append(strich);
  function stand() {
    var max = document.documentElement.scrollHeight - innerHeight;
    strich.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  }
  addEventListener('scroll', stand, { passive: true }); stand();

  // Filmstreifen aus den Galeriebildern (jedes vierte), doppelt für die nahtlose Schleife
  var bilder = [].slice.call(document.querySelectorAll('.masonry img')).filter(function (_, i) { return i % 4 === 1; });
  var lauf = document.querySelector('.streifen .lauf');
  [0, 1].forEach(function () {
    bilder.forEach(function (b) {
      var i = document.createElement('img');
      i.src = b.getAttribute('src'); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async';
      // Breite steht vorab fest, sonst springt die Schleife beim Nachladen
      i.style.aspectRatio = b.closest('figure').getAttribute('data-ar');
      lauf.append(i);
    });
  });
  if (kann) new IntersectionObserver(function (es) {
    lauf.parentNode.parentNode.classList.toggle('steht', !es[0].isIntersecting);
  }).observe(lauf.parentNode.parentNode);

  // Galeriebilder nacheinander einblenden
  if (kann && !ruhig) {
    var io = new IntersectionObserver(function (es) {
      var n = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var f = e.target; io.unobserve(f);
        setTimeout(function () { f.classList.remove('warte'); }, 70 * n++);
      });
    });
    document.querySelectorAll('.masonry figure').forEach(function (f) { f.classList.add('warte'); io.observe(f); });
  }

  var schnitt = document.querySelector('.schnitt');
  sobald(schnitt, function () { schnitt.classList.add('in'); });

  // Laser: Linien nacheinander "einbrennen", ein Lichtpunkt fährt mit
  var brand = document.querySelector('.brand');
  var wege = [].slice.call(brand.querySelectorAll('.spur-holz'));
  var punkt = brand.querySelector('.punkt');
  if (ruhig || !kann) return;
  var laengen = wege.map(function (w) { var l = w.getTotalLength(); w.style.strokeDasharray = l + ' ' + l; w.style.strokeDashoffset = l; return l; });
  sobald(brand, function () {
    var i = 0, start = null;
    brand.classList.add('brennt');
    requestAnimationFrame(function bild(t) {
      if (start === null) start = t;
      var weit = Math.min((t - start) * 0.42, laengen[i]);
      wege[i].style.strokeDashoffset = laengen[i] - weit;
      var p = wege[i].getPointAtLength(weit);
      punkt.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ')');
      if (weit >= laengen[i]) { i++; start = null; }
      if (i < wege.length) requestAnimationFrame(bild); else brand.classList.remove('brennt');
    });
  }, '0px 0px -30% 0px');
})();
