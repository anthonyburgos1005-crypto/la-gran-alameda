/* Navegación, carta virtual, ventanales, galería y visor. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Barra y menú móvil ---------- */
  const barra = $("[data-barra]"), flotante = $("[data-flotante]");
  const acciones = $$("main > :not(.portada) .boton, #carta, .ubicacion__mapa, #reservas, .pie__contacto, .pie__legal");
  let previo = scrollY;
  const alDesplazar = () => {
    const y = scrollY;
    barra.classList.toggle("es-solida", y > innerHeight * 0.6);
    if (Math.abs(y - previo) > 6) {
      barra.classList.toggle("es-oculta", y > previo && y > innerHeight * 0.6);
      previo = y;
    }
    // El botón flotante se retira cuando ya hay otra acción a la vista.
    const aLaVista = acciones.some((e) => {
      const r = e.getBoundingClientRect();
      return r.top < innerHeight && r.bottom > innerHeight * 0.45;
    });
    flotante.classList.toggle("es-oculto", y < innerHeight * 0.8 || aLaVista);
  };
  addEventListener("scroll", alDesplazar, { passive: true });
  alDesplazar();

  const menu = $("[data-menu]"), abrir = $("[data-abrir-menu]"), cerrar = $("[data-cerrar-menu]");
  $$("nav a", menu).forEach((a, i) => a.style.setProperty("--i", i));
  const alternar = (si) => {
    menu.classList.toggle("es-abierto", si);
    menu.inert = !si;
    abrir.setAttribute("aria-expanded", si);
    document.body.style.overflow = si ? "hidden" : "";
    (si ? cerrar : abrir).focus({ preventScroll: true });
  };
  abrir.addEventListener("click", () => alternar(true));
  cerrar.addEventListener("click", () => alternar(false));
  menu.addEventListener("click", (e) => { if (e.target.closest("nav a")) alternar(false); });
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return alternar(false);
    if (e.key !== "Tab") return;
    const f = $$("a, button", menu), ult = f[f.length - 1];
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); ult.focus(); }
    else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); f[0].focus(); }
  });
  matchMedia("(min-width: 68em)").addEventListener("change", (e) => { if (e.matches && !menu.inert) alternar(false); });

  // Sección actual en la barra
  const enlaces = $$(".barra__enlaces a");
  const ojo = new IntersectionObserver((es) => es.forEach((e) => {
    const a = enlaces.find((l) => l.hash === `#${e.target.id}`);
    if (a) e.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  }), { rootMargin: "-50% 0px -50% 0px" });
  enlaces.forEach((l) => { const s = $(l.hash); if (s) ojo.observe(s); });

  /* ---------- Carta virtual ---------- */
  const { categorias, platos } = window.CARTA;
  const lista = $("[data-carta-lista]"), fotos = $("[data-carta-fotos]"), nombre = $("[data-carta-nombre]");
  const resumen = $("[data-carta-resumen]"), enviar = $("[data-carta-enviar]"), filtros = $("[data-carta-filtros]");
  const cuenta = new Map();
  let activo = -1;

  const imagenes = platos.map((p, i) => {
    const img = new Image();
    img.alt = ""; img.decoding = "async"; img.style.objectPosition = p.foco;
    if (i) img.loading = "lazy";
    img.src = p.foto;
    fotos.append(img);
    return img;
  });

  const items = platos.map((p, i) => {
    const li = document.createElement("li");
    li.className = "carta__item";
    const b = document.createElement("button");
    b.type = "button"; b.className = "carta__nombre"; b.textContent = p.nombre;
    if (p.precio) { const s = document.createElement("small"); s.textContent = p.precio; b.append(s); }
    const cant = document.createElement("div"); cant.className = "carta__cantidad";
    const desc = document.createElement("div"); desc.className = "carta__desc";
    const t = document.createElement("p"); t.textContent = p.texto; desc.append(t);
    li.append(b, cant, desc);
    b.addEventListener("click", () => mostrar(i));
    b.addEventListener("focus", () => { if (b.matches(":focus-visible")) mostrar(i); });
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let espera;
      b.addEventListener("mouseenter", () => { espera = setTimeout(() => mostrar(i), 130); });
      b.addEventListener("mouseleave", () => clearTimeout(espera));
    }
    lista.append(li);
    return { li, b, cant };
  });

  function mostrar(i) {
    if (i === activo) return;
    const antes = imagenes[activo], ahora = imagenes[i];
    imagenes.forEach((im) => im.classList.remove("es-base", "es-visible"));
    if (antes) antes.classList.add("es-base");
    void ahora.offsetWidth; // reinicia el telón
    ahora.classList.add(antes ? "es-visible" : "es-base");
    items.forEach(({ li, b }, k) => {
      li.classList.toggle("es-activo", k === i);
      b.setAttribute("aria-pressed", k === i);
    });
    nombre.textContent = platos[i].nombre;
    activo = i;
  }

  const boton = (texto, etiqueta, fn) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = texto; b.setAttribute("aria-label", etiqueta);
    b.addEventListener("click", fn);
    return b;
  };
  function pintarCantidad(i, foco) {
    const { cant } = items[i], n = cuenta.get(i) || 0, p = platos[i].nombre;
    const cambiar = (d) => () => {
      const v = Math.max(0, n + d);
      v ? cuenta.set(i, v) : cuenta.delete(i);
      mostrar(i); pintarCantidad(i, d); pintarCuenta();
    };
    if (!n) cant.replaceChildren(boton("Añadir", `Añadir ${p}`, cambiar(1)));
    else {
      const o = document.createElement("output"); o.textContent = n; o.setAttribute("aria-label", `Cantidad: ${n}`);
      cant.replaceChildren(boton("−", `Quitar uno de ${p}`, cambiar(-1)), o, boton("+", `Añadir otro de ${p}`, cambiar(1)));
    }
    if (foco) (foco > 0 ? cant.lastElementChild : cant.firstElementChild).focus({ preventScroll: true });
  }
  function pintarCuenta() {
    const filas = [...cuenta].sort((a, b) => a[0] - b[0]);
    enviar.parentElement.classList.toggle("con-platos", filas.length > 0);
    if (!filas.length) {
      resumen.textContent = "Aún no has elegido ningún plato.";
      return;
    }
    resumen.textContent = `Tu mesa: ${filas.map(([i, n]) => `${n} × ${platos[i].nombre}`).join(", ")}.`;
  }
  // La consulta detallada incluye los platos elegidos.
  window.ALAMEDA.platosElegidos = () => [...cuenta].sort((a, b) => a[0] - b[0]).map(([i, n]) => `${n} × ${platos[i].nombre}`);
  platos.forEach((_, i) => pintarCantidad(i));
  mostrar(0);

  categorias.forEach((c, k) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = c.nombre; b.setAttribute("aria-pressed", k === 0);
    b.addEventListener("click", () => {
      $$("button", filtros).forEach((x) => x.setAttribute("aria-pressed", x === b));
      let primero = -1;
      platos.forEach((p, i) => {
        const ver = c.id === "todos" || p.categoria === c.id;
        items[i].li.hidden = !ver;
        if (ver && primero < 0) primero = i;
      });
      if (primero >= 0) mostrar(primero);
      window.ScrollTrigger?.refresh();
    });
    filtros.append(b);
  });

  /* ---------- Ventanales de celebraciones ---------- */
  const ventanales = $$("[data-ventanales] > li");
  const ancho = matchMedia("(min-width: 60em)");
  const iluminar = (li) => ventanales.forEach((v) => {
    const si = v === li;
    v.classList.toggle("es-activa", si);
    $("button", v).setAttribute("aria-expanded", si || !ancho.matches);
  });
  ventanales.forEach((li) => {
    const b = $("button", li);
    let espera;
    b.addEventListener("click", () => iluminar(li));
    b.addEventListener("mouseenter", () => { if (ancho.matches) espera = setTimeout(() => iluminar(li), 120); });
    b.addEventListener("mouseleave", () => clearTimeout(espera));
  });
  iluminar(ventanales[0]);

  /* ---------- Galería y visor ---------- */
  const muro = $("[data-galeria]"), piezas = $$("button", muro), gFiltros = $$("[data-galeria-filtros] button");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  gFiltros.forEach((b) => b.addEventListener("click", () => {
    gFiltros.forEach((x) => x.setAttribute("aria-pressed", x === b));
    const aplicar = () => {
      piezas.forEach((p) => { p.hidden = b.dataset.cat !== "todas" && p.dataset.cat !== b.dataset.cat; });
      window.ScrollTrigger?.refresh();
    };
    if (quieto) return aplicar();
    muro.animate({ opacity: [1, 0] }, { duration: 200, fill: "forwards", easing: "ease" }).finished.then((a) => {
      aplicar(); a.cancel();
      piezas.filter((p) => !p.hidden).forEach((p, i) => p.animate(
        { opacity: [0, 1], transform: ["translateY(20px)", "none"] },
        { duration: 700, delay: i * 60, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
    });
  }));

  const visor = $("[data-visor]"), vImg = $("[data-visor-img]"), vTxt = $("[data-visor-texto]");
  let actual = 0;
  const visibles = () => piezas.filter((p) => !p.hidden);
  const ver = (n) => {
    const v = visibles(); actual = (n + v.length) % v.length;
    const p = v[actual], img = $("img", p);
    vImg.src = img.getAttribute("src"); vImg.alt = img.alt;
    vTxt.textContent = img.alt + (p.hasAttribute("data-ref") ? ". Imagen referencial." : ". Nuestro salón.");
    if (!quieto) vImg.animate({ opacity: [0, 1], transform: ["scale(.98)", "none"] }, { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" });
  };
  piezas.forEach((p) => p.addEventListener("click", () => { visor.showModal(); ver(visibles().indexOf(p)); }));
  $("[data-visor-prev]").addEventListener("click", () => ver(actual - 1));
  $("[data-visor-sig]").addEventListener("click", () => ver(actual + 1));
  $("[data-visor-cerrar]").addEventListener("click", () => visor.close());
  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") ver(actual + 1);
    if (e.key === "ArrowLeft") ver(actual - 1);
  });

  /* ---------- Video: solo se descarga y reproduce a la vista ---------- */
  const video = $("[data-video]");
  if (!quieto) new IntersectionObserver(([e]) => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }, { rootMargin: "200px" }).observe(video);
  else video.controls = true;
})();
