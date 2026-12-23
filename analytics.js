/* Estadísticas de la web sin cookies (Cloudflare Web Analytics) y clics en «Google Play» (contador anónimo) */
(function () {
  try {
    if (window.__gbStats) return; window.__gbStats = 1;
    if (!document.querySelector('script[data-cf-beacon]')) {
      var s = document.createElement('script'); s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', '{"token": "7acad9d222264e9686cfaf366dea4d7f"}'); document.head.appendChild(s);
    }
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href*="play.google.com"], .btn-google-play');
      if (!a) return;
      try { navigator.sendBeacon('https://globerus-strava.globerus.workers.dev/click', JSON.stringify({ p: location.pathname })); } catch (_) {}
    }, true);
  } catch (_) {}
})();
