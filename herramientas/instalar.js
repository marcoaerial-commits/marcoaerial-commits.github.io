/* Botón «Instalar en mi teléfono» de las herramientas.
   Android/Chrome: instalación directa. iPhone: muestra los pasos (Apple no permite instalar desde un botón).
   Dentro de Instagram, TikTok o Facebook: pide abrir primero el navegador del teléfono. */
(function () {
  var caja = document.getElementById('instalar');
  if (!caja) return;
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var dentro = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview/i.test(ua);
  var instalada = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  var aviso = null;
  if (instalada) return;

  var st = document.createElement('style');
  st.textContent =
    '.inst-b{display:block;width:100%;margin:0 0 14px;padding:13px 14px;border:1px solid #555;border-radius:12px;background:#000;color:#fff;font-weight:600;font-size:15px;line-height:1.3;font-family:inherit;cursor:pointer}' +
    '.inst-d{width:min(440px,calc(100vw - 32px));max-height:85vh;overflow:auto;box-sizing:border-box;padding:22px;border:1px solid #333;border-radius:18px;background:#0f0f0f;color:#f2f2f2;font-family:inherit}' +
    '.inst-d::backdrop{background:rgba(0,0,0,.75)}' +
    '.inst-d h2{margin:0 0 12px;font-size:19px;line-height:1.3}.inst-d ol{margin:0;padding-left:22px}.inst-d li{margin:0 0 10px;font-size:16px;line-height:1.45}' +
    '.inst-d p{margin:12px 0 0;font-size:14px;line-height:1.5;color:#b5b5b5}' +
    '.inst-d div{display:flex;gap:8px;margin-top:18px}.inst-d button{flex:1;padding:13px 10px;border:1px solid #444;border-radius:12px;background:#1c1c1c;color:#fff;font-weight:600;font-size:15px;line-height:1.2;font-family:inherit;cursor:pointer}' +
    '.inst-d button.p{background:#fff;color:#000;border-color:#fff}';
  document.head.appendChild(st);

  var b = document.createElement('button');
  b.type = 'button'; b.className = 'inst-b'; b.textContent = 'Instalar en mi teléfono';
  function mostrar() { if (!b.parentNode) caja.appendChild(b); }
  if (ios || android) mostrar();

  var d = document.createElement('dialog');
  d.className = 'inst-d'; d.setAttribute('aria-labelledby', 'inst-t');
  document.body.appendChild(d);
  d.addEventListener('click', function (e) {
    if (e.target === d || e.target.hasAttribute('data-cerrar')) d.close();
    if (e.target.hasAttribute('data-copiar')) {
      var u = location.origin + location.pathname, t = e.target;
      var no = function () { t.textContent = u.replace('https://', ''); };
      try { navigator.clipboard.writeText(u).then(function () { t.textContent = 'Enlace copiado'; }, no); } catch (err) { no(); }
    }
  });
  function pasos(titulo, lista, nota, copiar) {
    d.innerHTML = '<h2 id="inst-t">' + titulo + '</h2><ol>' + lista.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      (nota ? '<p>' + nota + '</p>' : '') +
      '<div>' + (copiar ? '<button type="button" class="p" data-copiar>Copiar enlace</button>' : '') + '<button type="button" data-cerrar>Cerrar</button></div>';
    d.showModal();
  }

  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); aviso = e; mostrar(); });
  addEventListener('appinstalled', function () { b.remove(); if (window.gtag) gtag('event', 'app_instalada', { pagina: location.pathname }); });

  b.addEventListener('click', function () {
    if (window.gtag) gtag('event', 'clic_instalar', { pagina: location.pathname });
    var nav = ios ? 'Safari' : 'Chrome';
    if (dentro) {
      pasos('Ábrela primero en ' + nav, [
        'Toca el menú <b>⋯</b> o <b>⋮</b> de arriba.',
        'Elige <b>Abrir en navegador externo</b> (o en ' + nav + ').',
        'Ahí toca otra vez <b>Instalar en mi teléfono</b>.'
      ], 'Desde esta red social no se puede instalar. También puedes copiar el enlace y pegarlo en ' + nav + '.', true);
    } else if (aviso) {
      var a = aviso; aviso = null; a.prompt();
    } else if (ios) {
      pasos('Instalar en iPhone', [
        'Toca <b>Compartir</b>, el cuadrado con una flecha hacia arriba. Si no lo ves, toca antes el menú <b>⋯</b>.',
        'Baja y elige <b>Agregar a pantalla de inicio</b>.',
        'Toca <b>Agregar</b>.'
      ], 'Instálala antes de configurarla: en iPhone la app guarda sus datos aparte de Safari.');
    } else {
      pasos('Instalar en Android', [
        'Toca el menú <b>⋮</b> del navegador.',
        'Elige <b>Agregar a pantalla principal</b> o <b>Instalar app</b>.',
        'Confirma con <b>Instalar</b>.'
      ], 'Si no aparece la opción, abre esta página en Chrome.');
    }
  });
})();
