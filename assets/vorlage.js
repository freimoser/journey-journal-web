// Geteilte Vorlagen (/v/<id>/): Auf Android führt der Knopf direkt in die App, auch aus Browsern,
// die App-Links nicht von selbst öffnen. Fehlt die App oder ist sie zu alt, landet man bei Google Play.
(function () {
  var m = /^\/journey-journal-web\/v\/([a-z0-9][a-z0-9-]{0,47})\/?$/.exec(location.pathname);
  var app = document.getElementById('app'), store = document.getElementById('store');
  if (!m || !app || !store) return;
  // 404.html: Vorlage aus der Online-Bibliothek, für die es (noch) keine eigene Seite gibt.
  var neu = document.getElementById('neue-vorlage');
  if (neu) {
    document.getElementById('unbekannt').hidden = true;
    neu.hidden = false;
    document.title = 'Vorlage in Journey Journal';
  }
  if (!/Android/i.test(navigator.userAgent)) return;
  app.href = 'intent://' + location.host + '/journey-journal-web/v/' + m[1] + '/#Intent;scheme=https;' +
    'package=de.freimoser.journeyjournal;S.browser_fallback_url=' + encodeURIComponent(store.href) + ';end';
  app.hidden = false;
  store.className += ' zweit';
})();
