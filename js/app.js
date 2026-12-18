/* DanielKey Ediciones · funcionamiento de la página */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var poco = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = localStorage.getItem("dk_lang") ||
    ((navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en");

  function t(k) { return (TEXTOS[lang] && TEXTOS[lang][k]) || TEXTOS.es[k] || ""; }

  /* ---------- idioma ---------- */
  function aplicarIdioma() {
    document.documentElement.lang = lang;
    $$("[data-t]").forEach(function (el) {
      var v = t(el.getAttribute("data-t"));
      el.textContent = v;
      if (el.hasAttribute("data-text")) el.setAttribute("data-text", v);
    });
    $$("#idioma [data-lang]").forEach(function (s) { s.classList.toggle("activo", s.getAttribute("data-lang") === lang); });
    $("#hamburguesa").setAttribute("aria-label", t("abrir_menu"));
    $("#rv-cerrar").setAttribute("aria-label", t("cerrar"));
    $("#cc-cerrar").setAttribute("aria-label", t("cerrar"));
    $("#rv-ant").setAttribute("aria-label", t("anterior"));
    $("#rv-sig").setAttribute("aria-label", t("siguiente"));
    pintarCinta();
    pintarVideos();
    pintarPrecios();
  }
  $("#idioma").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("dk_lang", lang);
    aplicarIdioma();
  });

  /* ---------- enlaces ---------- */
  $$('[data-link="cuestionario"]').forEach(function (a) { a.href = ENLACES.cuestionario; });
  /* correo: en vez de depender de mailto (no hace nada si no hay app de correo), se abre una cajita con opciones */
  var caja = $("#correo-caja"), focoCaja = null;
  function enlacesCorreo() {
    var asunto = encodeURIComponent(t("cc_asunto"));
    $("#cc-gmail").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + ENLACES.correo + "&su=" + asunto;
    $("#cc-outlook").href = "https://outlook.live.com/mail/0/deeplink/compose?to=" + ENLACES.correo + "&subject=" + asunto;
    $("#cc-app").href = "mailto:" + ENLACES.correo + "?subject=" + asunto;
    $("#cc-correo").textContent = ENLACES.correo;
  }
  function abrirCaja(e) {
    e.preventDefault();
    focoCaja = document.activeElement;
    enlacesCorreo();
    caja.hidden = false;
    $("#cc-gmail").focus();
  }
  function cerrarCaja() { caja.hidden = true; if (focoCaja) focoCaja.focus(); }
  $$('[data-link="correo"]').forEach(function (a) { a.href = "mailto:" + ENLACES.correo; a.addEventListener("click", abrirCaja); });
  $("#cc-cerrar").addEventListener("click", cerrarCaja);
  caja.addEventListener("click", function (e) { if (e.target === caja) cerrarCaja(); });
  document.addEventListener("keydown", function (e) { if (!caja.hidden && e.key === "Escape") cerrarCaja(); });
  $$("#cc-gmail, #cc-outlook, #cc-app").forEach(function (a) { a.addEventListener("click", function () { setTimeout(cerrarCaja, 300); }); });
  $("#cc-copiar").addEventListener("click", function () {
    var b = this;
    function listo() { b.textContent = t("cc_copiado"); setTimeout(function () { b.textContent = t("cc_copiar"); }, 1600); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ENLACES.correo).then(listo, copiarViejo);
    else copiarViejo();
    function copiarViejo() {
      var ta = document.createElement("textarea");
      ta.value = ENLACES.correo; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); listo(); } catch (err) {}
      document.body.removeChild(ta);
    }
  });
  $$('[data-link="instagram"]').forEach(function (a) {
    if (ENLACES.instagram) a.href = ENLACES.instagram; else a.hidden = true;
  });
  $("#correo-texto").innerHTML = '<a href="mailto:' + ENLACES.correo + '">' + ENLACES.correo + "</a>";
  $("#correo-texto a").addEventListener("click", abrirCaja);
  $$('[data-link="whatsapp"]').forEach(function (a) {
    if (ENLACES.whatsapp) a.href = "https://wa.me/" + ENLACES.whatsapp; else a.hidden = true;
  });
  if (ENLACES.telefono) $("#telefono-texto").innerHTML = 'WhatsApp · <a href="https://wa.me/' + ENLACES.whatsapp + '" target="_blank" rel="noopener">' + ENLACES.telefono + "</a>";
  $("#anio").textContent = new Date().getFullYear();

  /* ---------- cinta ---------- */
  function pintarCinta() {
    var palabras = CINTA[lang], html = "";
    for (var r = 0; r < 4; r++) palabras.forEach(function (p, i) { html += "<span>" + (i % 2 ? "<b>" + p + "</b>" : p) + "</span><span>✕</span>"; });
    $("#cinta").innerHTML = html;
  }

  /* ---------- videos ---------- */
  function pintarVideos() {
    var g = $("#grilla");
    g.innerHTML = "";
    VIDEOS.forEach(function (v, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tarjeta aparece";
      b.setAttribute("aria-label", v.nombre + " · " + v.rubro[lang]);
      b.innerHTML =
        '<img src="img/' + v.id + '.jpg" alt="" loading="lazy" width="540" height="960">' +
        '<video muted loop playsinline preload="none" src="videos/' + v.id + '.mp4"></video>' +
        '<span class="cinta-adhesiva">' + t(v.tipo) + "</span>" +
        '<span class="tarjeta-play" aria-hidden="true"></span>' +
        '<span class="tarjeta-info"><span class="tarjeta-tc">' + String(i + 1).padStart(2, "0") + " · " + v.dur + "</span>" +
        '<span class="tarjeta-nombre">' + v.nombre + '</span><span class="tarjeta-rubro">' + v.rubro[lang] + "</span></span>";
      b.addEventListener("click", function () { abrir(i); });
      if (!poco && window.matchMedia("(hover: hover)").matches) {
        var vid = $("video", b);
        b.addEventListener("mouseenter", function () { vid.play().then(function () { b.classList.add("reproduciendo"); }).catch(function () {}); });
        b.addEventListener("mouseleave", function () { b.classList.remove("reproduciendo"); vid.pause(); });
      }
      g.appendChild(b);
    });
    // última tarjeta: invitación (completa la grilla y lleva al contacto)
    var tu = document.createElement("a");
    tu.href = "#contacto";
    var resto = VIDEOS.length % 4;
    tu.className = "tarjeta tarjeta-tu aparece" + (resto === 0 ? " tarjeta-tu-ancha" : (resto <= 2 ? " tarjeta-tu-resto" : ""));
    if (resto && resto <= 2) tu.style.setProperty("--resto", String(4 - resto));
    tu.innerHTML = '<span class="tu-mas" aria-hidden="true">+</span><span class="tu-txt">' + t("tu_video") + '</span><span class="tu-sub">' + t("tu_video_sub") + "</span>";
    g.appendChild(tu);
    observar();
  }

  /* ---------- precios ---------- */
  function crc(n) { return "₡" + n.toLocaleString("en-US").replace(/,/g, lang === "es" ? "." : ","); }
  function pintarPrecios() {
    $("#lista-reels").innerHTML = PRECIOS_REELS.map(function (p) {
      var cant = p[0] === 1 ? t("reel_1") : t("reel_n").replace("{n}", p[0]);
      var cu = p[0] > 1 ? t("por_video").replace("{p}", (p[1] / p[0]).toFixed(p[1] % p[0] ? 2 : 0)) : "";
      return '<li><span class="cant">' + cant + '</span><span class="puntos"></span><span class="por">' + cu + '</span><span class="precio">$' + p[1].toLocaleString("en-US") + '<span class="crc">' + crc(p[2]) + "</span></span></li>";
    }).join("");
    $("#lista-ads").innerHTML = PRECIOS_ADS.map(function (p) {
      return '<li><span class="cant">' + t("reel_n").replace("{n}", p[0]) + ' + Meta Ads</span><span class="puntos"></span><span class="precio">$' + p[1].toLocaleString("en-US") + '<span class="crc">' + crc(p[2]) + "</span></span></li>";
    }).join("");
  }

  /* ---------- reproductor ---------- */
  var rep = $("#reproductor"), rv = $("#rv-video"), actual = 0, foco = null;
  function cargar(i) {
    actual = (i + VIDEOS.length) % VIDEOS.length;
    var v = VIDEOS[actual];
    rv.src = "videos/" + v.id + ".mp4";
    rv.poster = "img/" + v.id + ".jpg";
    $("#rv-pie").textContent = v.nombre + " · " + v.rubro[lang] + " · " + t(v.tipo);
    rv.play().catch(function () {});
  }
  function abrir(i) {
    foco = document.activeElement;
    rep.hidden = false;
    document.body.style.overflow = "hidden";
    cargar(i);
    $("#rv-cerrar").focus();
  }
  function cerrar() {
    rv.pause(); rv.removeAttribute("src"); rv.load();
    rep.hidden = true;
    document.body.style.overflow = "";
    if (foco) foco.focus();
  }
  $("#rv-cerrar").addEventListener("click", cerrar);
  $("#rv-ant").addEventListener("click", function () { cargar(actual - 1); });
  $("#rv-sig").addEventListener("click", function () { cargar(actual + 1); });
  rep.addEventListener("click", function (e) { if (e.target === rep) cerrar(); });
  document.addEventListener("keydown", function (e) {
    if (rep.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") cargar(actual - 1);
    if (e.key === "ArrowRight") cargar(actual + 1);
  });
  var x0 = null;
  rep.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  rep.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60) cargar(actual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  /* ---------- video de fondo: vertical en celular, horizontal en computadora ---------- */
  var fondo = $("#fondo");
  function elegirFondo() {
    var src = window.innerWidth / window.innerHeight < 0.9 ? fondo.dataset.vertical : fondo.dataset.horizontal;
    if (fondo.getAttribute("src") !== src) { fondo.src = src; if (!poco) fondo.play().catch(function () {}); }
  }
  elegirFondo();
  if (poco) fondo.removeAttribute("autoplay");
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(elegirFondo, 250); });

  /* ---------- contador de tiempo del visor ---------- */
  var tc = $("#tc"), t0 = performance.now();
  function dos(n) { return String(n).padStart(2, "0"); }
  (function tic() {
    var s = (performance.now() - t0) / 1000;
    tc.textContent = dos(Math.floor(s / 3600)) + ":" + dos(Math.floor(s / 60) % 60) + ":" + dos(Math.floor(s) % 60) + ":" + dos(Math.floor((s % 1) * 24));
    if (!poco) requestAnimationFrame(tic);
  })();

  /* ---------- barra y menú ---------- */
  var barra = $("#barra");
  function revisarBarra() { barra.classList.toggle("solida", window.scrollY > 40); }
  window.addEventListener("scroll", revisarBarra, { passive: true });
  revisarBarra();
  var ham = $("#hamburguesa"), menu = $("#menu");
  ham.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    ham.setAttribute("aria-expanded", abierto);
    document.body.style.overflow = abierto ? "hidden" : "";
  });
  $$("a", menu).forEach(function (a) {
    a.addEventListener("click", function () {
      menu.classList.remove("abierto"); ham.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
    });
  });

  /* ---------- aparecer al bajar ---------- */
  var obs = "IntersectionObserver" in window && !poco ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function observar() {
    $$(".aparece:not(.visto)").forEach(function (el, i) {
      if (obs) { el.style.transitionDelay = (i % 3) * 0.08 + "s"; obs.observe(el); } else el.classList.add("visto");
    });
  }
  $$(".sec-cabeza, .serv, .tabla, .paso, .claqueta, .sobre-texto p, .creditos > div, .contacto-titulo").forEach(function (el) { el.classList.add("aparece"); });

  aplicarIdioma();
})();
