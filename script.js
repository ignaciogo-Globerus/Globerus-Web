/* Estadísticas de la web sin cookies y clics en «Google Play»: ver /analytics.js */
(function () { try { if (window.__gbStats || document.querySelector('script[src="/analytics.js"]')) return; var s = document.createElement('script'); s.defer = true; s.src = '/analytics.js'; document.head.appendChild(s); } catch (_) {} })();

/**
 * GLOBERUS — Interactivad ligera y rapida (Sin dependencias externas)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu movil hamburguesa
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar menu al hacer clic en un enlace de navegacion
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Selector de pestanas para Modos de Entreno (Sensaciones, Pulso, Vatios)
  const tabButtons = document.querySelectorAll('.modo-tab-btn');
  const tabContents = document.querySelectorAll('.modo-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      // Actualizar estado de los botones
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Actualizar paneles visibles
      tabContents.forEach(content => {
        if (content.id === targetId) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });

  // 3. Clic en los telefonos del Hero para abrirlos en el visor modal
  const heroPhones = document.querySelectorAll('.phone-card');
  heroPhones.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const title = card.getAttribute('data-title') || 'Captura de Globerus';
      if (img) {
        openModal(img.getAttribute('src'), title);
      }
    });
  });

  // 4. Permitir abrir capturas también con teclado
  document.querySelectorAll('.single-phone[role="button"]').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // 5. Cerrar el modal con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeLaunchModal();
    }
  });
});

// 6. Google Play: la app ya está en prueba abierta (acceso anticipado). Los botones que antes abrían
// la ventana «Próximamente» llevan ahora a la ficha de Google Play.
var PLAY_URL = 'https://play.google.com/store/apps/details?id=app.globerus';
function openLaunchModal(e) {
  if (e) e.preventDefault();
  window.open(PLAY_URL, '_blank', 'noopener');
  return;
  const modal = document.getElementById('launchModal');
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeLaunchModal() {
  const modal = document.getElementById('launchModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// 6. Funciones globales de Lightbox / Modal
function openModal(src, caption) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');

  if (modal && modalImg) {
    modalImg.src = src;
    if (modalCaption) {
      modalCaption.textContent = caption || '';
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Evita scroll de fondo
  }
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

/* Carrusel de marchas: pasa solo; se para al pasar el ratón o tocar, se arrastra con el ratón o el dedo y tiene flechas */
(function(){var t=document.querySelector('.mc-track');if(!t)return;var vp=t.parentNode,w=vp.parentNode;
  t.innerHTML+=t.innerHTML;Array.prototype.slice.call(t.children,t.children.length/2).forEach(function(li){li.setAttribute('aria-hidden','true');});
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,pausa=0,encima=false,x=0;
  function mitad(){return t.scrollWidth/2;}
  function bucle(){var m=mitad();if(vp.scrollLeft>=m)vp.scrollLeft-=m;else if(vp.scrollLeft<=0&&m)vp.scrollLeft+=m;}
  function paso(){if(!quieto&&!encima&&Date.now()>pausa){x+=0.4;if(x>=1){vp.scrollLeft+=Math.floor(x);x-=Math.floor(x);}bucle();}requestAnimationFrame(paso);}
  function parar(ms){pausa=Date.now()+(ms||6000);}
  vp.scrollLeft=1;requestAnimationFrame(paso);
  vp.addEventListener('mouseenter',function(){encima=true;});vp.addEventListener('mouseleave',function(){encima=false;});
  vp.addEventListener('scroll',bucle,{passive:true});
  vp.addEventListener('touchstart',function(){parar(8000);},{passive:true});
  vp.addEventListener('wheel',function(){parar(6000);},{passive:true});
  var abajo=false,x0=0,s0=0,movido=false;
  vp.addEventListener('mousedown',function(e){abajo=true;movido=false;x0=e.pageX;s0=vp.scrollLeft;e.preventDefault();});
  window.addEventListener('mousemove',function(e){if(!abajo)return;var d=e.pageX-x0;if(Math.abs(d)>4){movido=true;vp.classList.add('arrastra');}vp.scrollLeft=s0-d;bucle();});
  window.addEventListener('mouseup',function(){if(!abajo)return;abajo=false;vp.classList.remove('arrastra');parar(6000);});
  function mover(dir){parar(8000);var c=t.children[0],dx=(c?c.offsetWidth+16:226)*2*dir;bucle();vp.scrollBy({left:dx,behavior:'smooth'});}
  w.querySelector('.mc-prev').addEventListener('click',function(){mover(-1);});
  w.querySelector('.mc-next').addEventListener('click',function(){mover(1);});
  vp.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){mover(1);e.preventDefault();}if(e.key==='ArrowLeft'){mover(-1);e.preventDefault();}});
})();

/* Formulario «Avisadme»: guarda el correo en el Worker de Cloudflare (sirve igual con la web en Cloudflare o en Netlify) */
function enviarAvisame(e){
  e.preventDefault();var f=e.target,msg=f.querySelector('.launch-form-msg'),b=f.querySelector('button[type=submit]');
  var em=f.email.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){msg.className='launch-form-msg ko';msg.textContent='Revisa el correo.';return false;}
  if(!f.acepto.checked){msg.className='launch-form-msg ko';msg.textContent='Marca la casilla para poder avisarte.';return false;}
  b.disabled=true;msg.className='launch-form-msg';msg.textContent='Enviando…';
  var ios=f.dataset.src==='ios',bd=JSON.stringify({email:em,acepto:true,web:f.web.value,src:ios?'ios':location.hostname}),to=0;
  function av(u){var ac=window.AbortController?new AbortController():null;clearTimeout(to);to=setTimeout(function(){if(ac)ac.abort();},8000);
    return fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:bd,signal:ac?ac.signal:undefined}).then(function(r){if(!r.ok)throw 0;});}
  av('https://globerus-strava.globerus.workers.dev/avisame')
    .catch(function(){return av('https://globerus.netlify.app/avisame');})   // respaldo: Netlify (mismo almacén)
    .then(function(){msg.className='launch-form-msg ok';msg.textContent=ios?'¡Hecho! Te escribiremos solo cuando Globerus llegue a iPhone.':'¡Hecho! Te avisaremos en cuanto Globerus esté en Google Play.';f.reset();})
    .catch(function(){   // ni Cloudflare ni Netlify responden: se envía por correo a soporte
      var mt='mailto:soporte@globerus.com?subject='+encodeURIComponent(ios?'Avisadme cuando Globerus llegue a iPhone':'Avisadme del lanzamiento de Globerus')+'&body='+encodeURIComponent('Hola, quiero que me aviséis cuando Globerus esté disponible'+(ios?' para iPhone':'')+'.\nMi correo: '+em+'\nAcepto que uséis mi correo solo para este aviso.');
      msg.className='launch-form-msg ko';msg.innerHTML='Ahora mismo no podemos guardarlo. <a class="launch-mail-fb" href="'+mt+'">Envíanoslo por correo</a> y te apuntamos a mano.';})
    .then(function(){clearTimeout(to);b.disabled=false;});
  return false;}

/* Carrusel en móvil para grupos de capturas: deslizar con el dedo o con las flechas */
(function(){
  var st=document.createElement('style');st.textContent='.sw-arr,.sw-dots{display:none} @media (max-width:768px){ .sw-wrap{position:relative;width:100%;min-width:0;max-width:100%} .hero-phones-wrapper.sw,.feature-media.two-phones.sw{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;justify-content:flex-start!important;align-items:flex-start;gap:16px;overflow-x:auto!important;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:6px calc((100% - min(260px,74vw))/2) 4px;max-width:100%;perspective:none;position:relative} .sw::-webkit-scrollbar{display:none} .sw>*{flex:0 0 min(260px,74vw)!important;scroll-snap-align:center;scroll-snap-stop:always;margin:0!important;order:0!important} .sw>.hero-phones-glow{display:none} .sw .phone-card .phone-mockup,.sw .single-phone .phone-mockup{margin-left:auto;margin-right:auto} .sw-arr{display:grid;place-items:center;position:absolute;top:42%;z-index:5;width:40px;height:40px;margin-top:-20px;border-radius:50%;border:1px solid var(--border-light);background:rgba(11,15,20,.85);color:var(--lime);font-size:26px;line-height:1;cursor:pointer;backdrop-filter:blur(6px);transition:opacity .2s} .sw-prev{left:4px}.sw-next{right:4px} .sw-arr[disabled]{opacity:0;pointer-events:none} .sw-dots{display:flex;justify-content:center;gap:6px;margin-top:12px} .sw-dots i{width:7px;height:7px;border-radius:4px;background:var(--border-light);transition:width .2s,background .2s} .sw-dots i.on{width:18px;background:var(--lime)} }';document.head.appendChild(st);
  var groups=document.querySelectorAll('.hero-phones-wrapper, .feature-media.two-phones');
  groups.forEach(function(g){
    var items=Array.prototype.filter.call(g.children,function(c){return !c.classList.contains('hero-phones-glow');});
    if(items.length<2)return;
    g.classList.add('sw');
    var wrap=document.createElement('div');wrap.className='sw-wrap';
    g.parentNode.insertBefore(wrap,g);wrap.appendChild(g);
    var prev=document.createElement('button'),next=document.createElement('button');
    prev.type=next.type='button';prev.className='sw-arr sw-prev';next.className='sw-arr sw-next';
    prev.setAttribute('aria-label','Anterior');next.setAttribute('aria-label','Siguiente');
    prev.textContent='‹';next.textContent='›';wrap.appendChild(prev);wrap.appendChild(next);
    var dots=document.createElement('div');dots.className='sw-dots';
    items.forEach(function(){dots.appendChild(document.createElement('i'));});wrap.appendChild(dots);
    function ordered(){return items.slice().sort(function(a,b){return a.offsetLeft-b.offsetLeft;});}
    function cur(){var o=ordered(),c=g.scrollLeft+g.clientWidth/2,best=0,bd=1e9;
      o.forEach(function(it,i){var d=Math.abs(it.offsetLeft+it.offsetWidth/2-c);if(d<bd){bd=d;best=i;}});return best;}
    function go(i){var o=ordered();i=Math.max(0,Math.min(o.length-1,i));var it=o[i];
      g.scrollTo({left:it.offsetLeft+it.offsetWidth/2-g.clientWidth/2,behavior:'smooth'});}
    function upd(){var i=cur(),n=items.length;prev.disabled=i<=0;next.disabled=i>=n-1;
      Array.prototype.forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===i);});}
    prev.addEventListener('click',function(){go(cur()-1);});
    next.addEventListener('click',function(){go(cur()+1);});
    var t;g.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(upd,60);},{passive:true});
    window.addEventListener('resize',upd);
    setTimeout(function(){ if(window.innerWidth<=768){ var o=ordered(); var start=g.classList.contains('hero-phones-wrapper')?Math.floor(o.length/2):0; if(start){var it=o[start];g.scrollLeft=it.offsetLeft+it.offsetWidth/2-g.clientWidth/2;} } upd(); },80);
  });
})();

/* Pregunta «Importar tu plan» en las FAQ de la portada (si el HTML aún no la trae) */
(function(){
  if(document.getElementById('importar'))return;
  var ref=document.getElementById('datos');if(!ref||!ref.classList.contains('faq-item'))return;
  var d=document.createElement('details');d.className='faq-item';d.id='importar';
  d.innerHTML='<summary class="faq-question"><span>¿Puedo importar mi propio plan o el de mi entrenador?</span><span class="faq-icon">+</span></summary>'+
    '<div class="faq-answer"><p>Sí. Prepara el plan en una hoja de cálculo (Excel, Google Sheets…) con la plantilla de Globerus e impórtalo desde <em>Ajustes → Guardar y cargar plan → Importar plan desde hoja de cálculo</em>. Globerus lo convierte en tu plan con sus sesiones, la guía por voz y el seguimiento de siempre.</p>'+
    '<p style="margin-top:0.8rem;">👉 <a href="instrucciones-importacion-plan.html" style="color:var(--lime);font-weight:700;text-decoration:underline;">Ver cómo importar tu plan y descargar la plantilla</a></p></div>';
  ref.parentNode.insertBefore(d,ref);
  if(location.hash==='#importar'){d.open=true;d.scrollIntoView();}
})();

/* Botones de descarga → Google Play */
(function(){
  var links=document.querySelectorAll('a[href="#proximamente"]');
  links.forEach(function(a){
    a.href=PLAY_URL;a.target='_blank';a.rel='noopener';a.removeAttribute('onclick');
    var t=a.querySelector('.btn-text');
    if(t){
      var m=t.textContent.match(/^Prepara (.+?)( gratis)?$/);
      t.textContent=m?('Prepara '+m[1]):'Disponible en Android';
    }else if(/descargar/i.test(a.textContent)){a.textContent='Descargar para Android';}
    var box=a.closest('.hero-actions,.pricing-cta-box');
    if(box&&!box.querySelector('.ea-note')){
      var q=document.createElement('p');q.className='ea-note ios-note';q.innerHTML='¿Tienes iPhone? <a href="/#ios" onclick="return openIosModal(event)">Avísame cuando llegue a iOS</a>';box.appendChild(q);}
  });
  if(links.length){var st=document.createElement('style');st.textContent='.ea-note{flex-basis:100%;width:100%;margin:10px 0 0;font-size:13px;color:var(--text-muted,#8995ab)}.ios-note{margin-top:4px}.ios-note a{color:var(--lime,#c8f23c);font-weight:600;text-decoration:underline;text-underline-offset:2px}';document.head.appendChild(st);}
})();

/* iPhone: la misma ventana de aviso, para pedir la versión de iOS (el Worker guarda el origen «ios»; se ve en /stats) */
function openIosModal(e){
  var modal=document.getElementById('launchModal');
  if(!modal){if(e)return true;location.href='/#ios';return false;}   // en páginas sin la ventana, se abre en la portada
  if(e)e.preventDefault();
  var f=modal.querySelector('form.launch-form');f.dataset.src='ios';
  modal.querySelector('.launch-badge').textContent='📱 iPhone';
  modal.querySelector('.launch-title').textContent='Globerus para iPhone';
  modal.querySelector('.launch-desc').textContent='De momento Globerus solo está en Android. Estamos midiendo cuánta gente lo quiere en iPhone para decidir cuándo sacarlo.';
  modal.querySelector('.launch-support-text').textContent='Déjanos tu correo y te escribimos solo cuando llegue a iOS. Cuantas más peticiones, antes llega.';
  modal.querySelector('.launch-ok-priv span').innerHTML='Acepto que Globerus use mi correo solo para avisarme cuando llegue a iPhone (<a href="politica-de-privacidad.html#avisame" target="_blank" rel="noopener">privacidad</a>).';
  var m=modal.querySelector('.launch-form-msg');m.textContent='';m.className='launch-form-msg';
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  var i=f.querySelector('input[type=email]');if(i)setTimeout(function(){i.focus();},50);
  return false;}
if(location.hash==='#ios')window.addEventListener('load',function(){openIosModal();});

/* Portada: tarjetas de marchas justo después de Filosofía */
(function(){
  var car=document.querySelector('#tu-marcha .mx-marchas-carrusel'),fil=document.querySelector('#filosofia .container');
  if(!car||!fil)return;
  var br=document.createElement('div');br.className='fm-bridge';br.id='marchas-top';
  br.innerHTML='<span class="pill-label">🏁 Tu marcha</span><h3>La constancia necesita una meta. ¿Cuál es la tuya?</h3><p>Elige tu marcha y el plan se organiza hasta ese día: sus puertos, tu tiempo y las semanas que te quedan.</p>';
  fil.appendChild(br);fil.appendChild(car);
  var t=car.querySelector('.mc-tit');
  if(t)t.innerHTML='<b>38 marchas</b> con su perfil, sus puertos y tu tiempo estimado · <a href="marchas.html" class="mc-all">Ver todas →</a>';
  var v=document.createElement('p');v.className='mx-vermarchas';v.innerHTML='<a href="#marchas-top">Ver las 38 marchas ↑</a>';
  document.querySelector('#tu-marcha .container').appendChild(v);
  var pk=document.querySelector('.hero .hero-perks');   // sexto punto de la portada, con enlace a las tarjetas
  if(pk){var f=pk.querySelector('.perk-item'),w=document.createElement('div');w.className='perk-item';
    w.innerHTML=(f&&f.querySelector('svg')?f.querySelector('svg').outerHTML:'')+'<span>38 marchas listas con sus puertos: <a href="#marchas-top" class="hero-marchas">¿cuál es la tuya? ↓</a></span>';pk.appendChild(w);}
  var st=document.createElement('style');
  st.textContent='.fm-bridge{text-align:center;margin:56px auto 8px;max-width:720px;scroll-margin-top:90px}.fm-bridge h3{font-size:clamp(1.4rem,3vw,2rem);margin:12px 0 8px}.fm-bridge p{color:var(--text-muted)}.mc-all{color:var(--lime);font-weight:700;margin-left:4px}.mx-vermarchas{text-align:center;margin-top:28px}.mx-vermarchas a{color:var(--lime);font-weight:700}.hero-marchas{color:var(--lime);font-weight:700;text-decoration:none}.hero-marchas:hover{text-decoration:underline}';
  document.head.appendChild(st);
})();
