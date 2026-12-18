// Indie-Apps: Code-Regen und wandernde Namen. Die Namen kommen aus den Karten, die Liste steht also nur in index.html.
(function () {
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var namen = [].map.call(document.querySelectorAll('.apps h3'), function (h) { return h.textContent; });
  var ziel = document.querySelector('.namen');
  for (var r = 0; r < 3; r++) {
    var zeile = document.createElement('div');
    var reihe = namen.filter(function (_, i) { return i % 3 === r; });
    // doppelt für die nahtlose Schleife
    reihe.concat(reihe, ruhig ? [] : reihe.concat(reihe)).slice(0, ruhig ? reihe.length : undefined).forEach(function (n) {
      var b = document.createElement('b'); b.textContent = n; zeile.append(b);
    });
    ziel.append(zeile);
  }

  var zeichen = (namen.join('') + '01<>{}/=;').replace(/[\s-]/g, '');
  [].forEach.call(document.querySelectorAll('canvas.regen'), function (c) {
    var g = c.getContext('2d'), tropfen = [], takt;
    function bild() {
      if (c.width !== c.clientWidth || c.height !== c.clientHeight) {
        c.width = c.clientWidth; c.height = c.clientHeight;
        tropfen = [];
        for (var i = 0; i < c.width / 16; i++) tropfen.push(Math.random() * c.height / 16);
      }
      g.fillStyle = 'rgba(16,20,15,.14)'; g.fillRect(0, 0, c.width, c.height);
      g.font = '13px ui-monospace, Menlo, monospace';
      tropfen.forEach(function (y, i) {
        g.fillStyle = Math.random() > .96 ? '#f1ece1' : (i % 3 ? '#7d9a70' : '#d9a441');
        g.fillText(zeichen[Math.random() * zeichen.length | 0], i * 16, y * 16);
        tropfen[i] = y * 16 > c.height && Math.random() > .95 ? 0 : y + 1;
      });
    }
    // läuft nur, solange sichtbar
    new IntersectionObserver(function (es) {
      clearInterval(takt);
      if (!es[0].isIntersecting) return;
      if (ruhig) for (var i = 0; i < 30; i++) bild(); else takt = setInterval(bild, 75);
    }).observe(c.parentNode);
  });
})();
