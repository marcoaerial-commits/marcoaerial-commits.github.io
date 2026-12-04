/* Ambientación de Navidad: nieve suave, luces en el menú y un saludo.
   Se apaga sola desde el 7 de enero de 2027 (hora de Chile). Para quitarla antes, borra la línea
   <script src="assets/navidad.js" defer></script> de index.html y cotizar.html. */
(function () {
  if (new Date() >= new Date("2027-01-07T00:00:00-03:00")) return;

  var css = document.createElement("style");
  css.textContent =
    "#nieve{position:fixed;inset:0;pointer-events:none;z-index:40}" +
    "#nav{box-shadow:0 1px 0 rgba(255,255,255,.04)}" +
    "#nav::after{content:'';position:absolute;left:0;right:0;bottom:-3px;height:3px;pointer-events:none;" +
    "background:repeating-linear-gradient(90deg,#e63946 0 6px,transparent 6px 26px,#f4d35e 26px 32px,transparent 32px 52px,#2a9d8f 52px 58px,transparent 58px 78px);" +
    "opacity:.85;animation:luces 2.4s steps(2) infinite}" +
    "@keyframes luces{50%{opacity:.35}}" +
    ".saludo-nav{display:block;margin:0 auto 1.4rem;font-family:Montserrat,sans-serif;font-size:.7rem;" +
    "letter-spacing:.3em;text-transform:uppercase;color:#f4d35e;text-align:center}";
  document.head.appendChild(css);

  /* saludo sobre el logo de la portada */
  var logo = document.querySelector(".hero-logo");
  if (logo) {
    var s = document.createElement("span");
    s.className = "saludo-nav";
    s.textContent = "✦ Felices fiestas ✦";
    logo.parentNode.insertBefore(s, logo);
  }


  /* gorro de Santa sobre el botón flotante de WhatsApp */
  var wa = document.querySelector("a.wa");
  if (wa) {
    css.textContent += "a.wa{overflow:visible}.gorro{position:absolute;top:-15px;right:-8px;width:46px;height:40px;" +
      "transform:rotate(18deg);pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}";
    wa.insertAdjacentHTML("beforeend",
      '<svg class="gorro" viewBox="0 0 46 40" aria-hidden="true">' +
      '<path d="M6 30 C8 14 20 4 32 6 C38 7 41 13 40 20 C37 16 33 15 30 17 C34 21 36 26 36 30 Z" fill="#d62828"/>' +
      '<path d="M30 17 C33 15 37 16 40 20" fill="none" stroke="#a4161a" stroke-width="1.2"/>' +
      '<rect x="3" y="27" width="36" height="9" rx="4.5" fill="#fff"/>' +
      '<circle cx="40.5" cy="21" r="4.5" fill="#fff"/></svg>');
  }

  /* nieve: pocos copos, liviana y se respeta "reducir movimiento" */
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var c = document.createElement("canvas");
  c.id = "nieve"; c.setAttribute("aria-hidden", "true");
  document.body.appendChild(c);
  var x = c.getContext("2d"), W, H, copos = [];
  function size() {
    var r = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
  }
  size(); addEventListener("resize", size);
  var n = W < 700 ? 35 : 70;
  for (var i = 0; i < n; i++) copos.push({ x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.8 + .6, v: Math.random() * .5 + .3, d: Math.random() * 6.28, o: Math.random() * .5 + .3 });
  function frame() {
    if (!document.hidden) {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < copos.length; i++) {
        var f = copos[i];
        f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .3;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.28);
        x.fillStyle = "rgba(255,255,255," + f.o + ")"; x.fill();
      }
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
