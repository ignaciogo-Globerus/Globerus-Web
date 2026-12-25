/* Estadísticas de la web sin cookies (Cloudflare Web Analytics) y contadores anónimos:
   clics en «Google Play», «¿Tienes iPhone?», hasta dónde se baja en la portada, qué marcha se busca y qué pregunta de Ayuda se abre.
   No se guarda nada en el navegador ni ningún dato personal. */
(function () {
  try {
    if (window.__gbStats) return; window.__gbStats = 1;
    var W = 'https://globerus-strava.globerus.workers.dev';
    if (!document.querySelector('script[data-cf-beacon]')) {
      var s = document.createElement('script'); s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', '{"token": "7acad9d222264e9686cfaf366dea4d7f"}'); document.head.appendChild(s);
    }
    var sent = {}, n = 0;
    function ev(e) { if (!e || sent[e] || n >= 6) return; sent[e] = 1; n++; try { navigator.sendBeacon(W + '/ev', JSON.stringify({ e: e, p: location.pathname })); } catch (_) {} }
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      if (t.closest('a[href*="play.google.com"], .btn-google-play')) { try { navigator.sendBeacon(W + '/click', JSON.stringify({ p: location.pathname })); } catch (_) {} }
      if (t.closest('a[href*="#ios"], .ios-note a')) ev('ios');
      var mc = t.closest('a.mc-link'); if (mc) { var m = /marchas\/([^./]+)/.exec(mc.getAttribute('href') || ''); if (m) ev('card:' + m[1]); }
      if (t.closest('a[href="#marchas-top"]')) ev('ir:marchas');
    }, true);
    function ready(f) { if (document.readyState !== 'loading') f(); else document.addEventListener('DOMContentLoaded', f); }
    ready(function () {
      // Hasta dónde baja en la portada: se envía una sola vez, al salir, la última parte vista
      var home = /^\/(index\.html)?$/.test(location.pathname), last = '';
      if (home && 'IntersectionObserver' in window) {
        var secs = document.querySelectorAll('section.hero, section[id], #marchas-top');
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { var id = x.target.id || 'hero'; var all = [].slice.call(secs); if (!last || all.indexOf(x.target) > all.indexOf(document.getElementById(last) || all[0])) last = id; } }); }, { threshold: 0.35 });
        [].forEach.call(secs, function (x) { io.observe(x); });
      }
      // Qué marcha se busca (marchas.html): el último texto escrito, y si no dio resultados
      var q = document.getElementById('mq'), term = '';
      if (q) q.addEventListener('input', function () { term = q.value.trim().toLowerCase().slice(0, 30); });
      // Qué pregunta de Ayuda se abre
      [].forEach.call(document.querySelectorAll('details.faq-item[id]'), function (d) { d.addEventListener('toggle', function () { if (d.open) ev('faq:' + d.id); }); });
      var done = false;
      function bye() { if (done) return; done = true;
        if (home && last) ev('scroll:' + last);
        if (term.length >= 3) { var none = document.getElementById('mnone'); ev('q:' + term); if (none && none.offsetParent !== null) ev('q0:' + term); } }
      addEventListener('pagehide', bye); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') bye(); });
    });
  } catch (_) {}
})();
