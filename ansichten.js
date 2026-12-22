// Kurze Startseite: jede Rubrik öffnet sich als eigene Ansicht. Adresse und Zurück-Taste funktionieren weiter.
(function () {
  var start = [document.getElementById('hero'), document.querySelector('.streifen'), document.getElementById('rubriken')];
  var ids = ['galerie', 'foto-video', 'bearbeitung', 'apps', 'holz', 'kontakt'];
  var seiten = ids.map(function (id) { return document.getElementById(id); });
  seiten.forEach(function (s) {
    var a = document.createElement('a');
    a.href = '#top'; a.className = 'zur-start'; a.textContent = '← Zur Startseite';
    // In zweispaltigen Ansichten steht der Link davor, sonst belegt er eine Spalte und alles verrutscht
    var innen = s.firstElementChild;
    if (innen.matches('.split, .contact')) { var zeile = document.createElement('div'); zeile.className = 'wrap'; zeile.append(a); s.prepend(zeile); }
    else innen.prepend(a);
  });
  function zeige() {
    var id = location.hash.slice(1), einzeln = ids.indexOf(id) >= 0;
    document.body.classList.toggle('einzeln', einzeln);
    start.forEach(function (el) { el.classList.toggle('weg', einzeln); });
    seiten.forEach(function (s) { s.classList.toggle('weg', s.id !== id); });
    document.querySelectorAll('nav a, .anfragen').forEach(function (a) { a.classList.toggle('aktiv', a.getAttribute('href') === '#' + id); });
    var ton = document.getElementById('ton');
    if (einzeln && ton.getAttribute('aria-pressed') === 'true') ton.click();
    scrollTo({ top: 0, behavior: 'instant' });
    dispatchEvent(new Event('resize'));   // Galerie rechnet ihre Reihen, sobald sie sichtbar ist
  }
  addEventListener('hashchange', zeige);
  zeige();
})();
