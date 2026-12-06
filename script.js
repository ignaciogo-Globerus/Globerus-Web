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

// 6. Modal informativo de lanzamiento próximo
function openLaunchModal(e) {
  if (e) e.preventDefault();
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
  var ac=window.AbortController?new AbortController():null;var to=setTimeout(function(){if(ac)ac.abort();},8000);
  fetch('https://globerus-strava.globerus.workers.dev/avisame',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em,acepto:true,web:f.web.value,src:location.hostname}),signal:ac?ac.signal:undefined})
    .then(function(r){if(!r.ok)throw 0;msg.className='launch-form-msg ok';msg.textContent='¡Hecho! Te avisaremos en cuanto Globerus esté en Google Play.';f.reset();})
    .catch(function(){   // Cloudflare no responde (p. ej. bloqueos durante el fútbol): se envía por correo a soporte
      var mt='mailto:soporte@globerus.com?subject='+encodeURIComponent('Avisadme del lanzamiento de Globerus')+'&body='+encodeURIComponent('Hola, quiero que me aviséis cuando Globerus esté disponible.\nMi correo: '+em+'\nAcepto que uséis mi correo solo para este aviso.');
      msg.className='launch-form-msg ko';msg.innerHTML='Ahora mismo no podemos guardarlo. <a class="launch-mail-fb" href="'+mt+'">Envíanoslo por correo</a> y te apuntamos a mano.';})
    .then(function(){clearTimeout(to);b.disabled=false;});
  return false;}
