/* Carta interactiva: categorías, buscador, elección de carnes, pedido con total.
   Los platos se editan en js/carta.js. El pedido sale por la consulta (consulta.js). */
(() => {
  const A = window.ALAMEDA, { categorias, platos, inicio } = window.CARTA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const raiz = $("#carta");
  if (!raiz) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const lista = $("[data-carta-lista]", raiz), fotos = $("[data-carta-fotos]", raiz);
  const nombre = $("[data-carta-nombre]", raiz), origen = $("[data-carta-origen]", raiz);
  const filtros = $("[data-carta-filtros]", raiz), buscador = $("[data-carta-buscar]", raiz);
  const nota = $("[data-carta-nota]", raiz), cuenta = $("[data-carta-cuenta]", raiz);
  const resumen = $("[data-carta-resumen]", raiz), detalle = $("[data-carta-detalle]", raiz);
  const verPedido = $("[data-carta-ver]", raiz);

  const soles = (n) => `S/ ${n.toFixed(2)}`;
  const llano = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const catDe = (id) => categorias.find((c) => c.id === id);
  const fotoDe = (p) => (p.foto ? { src: p.foto, real: !!p.real, foco: p.foco } : { src: catDe(p.cat).foto, real: !!catDe(p.cat).real, foco: catDe(p.cat).foco });

  /* ---------- Fotos: una por archivo, con telón al cambiar ---------- */
  const imagenes = new Map();
  [...new Set([...categorias.map((c) => c.foto), ...platos.filter((p) => p.foto).map((p) => p.foto)])].forEach((src, i) => {
    const img = new Image();
    img.alt = ""; img.decoding = "async"; if (i) img.loading = "lazy"; img.src = src;
    fotos.append(img); imagenes.set(src, img);
  });
  let fotoActual = "";
  function verFoto(f, titulo) {
    nombre.textContent = titulo;
    origen.textContent = f.real ? "Foto de La Gran Alameda" : "Imagen referencial";
    if (f.src === fotoActual) return;
    const antes = imagenes.get(fotoActual), ahora = imagenes.get(f.src);
    imagenes.forEach((im) => im.classList.remove("es-base", "es-visible"));
    ahora.style.objectPosition = f.foco || "50% 50%";
    if (antes) antes.classList.add("es-base");
    void ahora.offsetWidth;
    ahora.classList.add(antes && !quieto ? "es-visible" : "es-base");
    fotoActual = f.src;
  }

  /* ---------- Pedido ---------- */
  const pedido = new Map(); // clave → { i, n, eleccion }
  const clave = (i, el = []) => `${i}|${el.join("+")}`;
  const linea = ({ i, eleccion }) => platos[i].nombre + (eleccion.length ? ` (${eleccion.join(", ").toLowerCase()})` : "");
  const enPedido = (i) => [...pedido.values()].filter((l) => l.i === i).reduce((s, l) => s + l.n, 0);
  function sumar(i, d, eleccion = []) {
    const k = clave(i, eleccion), l = pedido.get(k) || { i, n: 0, eleccion };
    l.n = Math.max(0, Math.min(99, l.n + d));
    l.n ? pedido.set(k, l) : pedido.delete(k);
    pintarFila(i); pintarCuenta();
  }
  A.pedido = () => {
    const lineas = [...pedido.values()].sort((a, b) => a.i - b.i);
    const total = lineas.reduce((s, l) => s + (platos[l.i].precio || 0) * l.n, 0);
    const sinPrecio = lineas.filter((l) => platos[l.i].precio == null).length;
    return {
      lineas: lineas.map((l) => `${l.n} × ${linea(l)}${platos[l.i].precio != null ? ` — ${soles(platos[l.i].precio * l.n)}` : ""}`),
      total, sinPrecio,
      totalTexto: lineas.length ? (total ? soles(total) : "") + (sinPrecio ? `${total ? " + " : ""}${sinPrecio === 1 ? "1 producto" : sinPrecio + " productos"} por confirmar` : "") : ""
    };
  };
  A.platosElegidos = () => A.pedido().lineas;

  /* ---------- Lista ---------- */
  const filas = platos.map((p, i) => {
    const li = document.createElement("li");
    li.className = "carta__item";
    const b = document.createElement("button");
    b.type = "button"; b.className = "carta__nombre";
    b.innerHTML = `<span></span><span class="carta__precio"></span>`;
    b.firstChild.textContent = p.nombre;
    b.lastChild.textContent = p.precio != null ? soles(p.precio) : "Consultar";
    const t = document.createElement("p"); t.className = "carta__texto"; t.textContent = p.texto;
    const cant = document.createElement("div"); cant.className = "carta__cantidad";
    li.append(b, cant);
    if (p.texto) li.insertBefore(t, cant);
    let elige = null;
    if (p.elige) {
      elige = document.createElement("fieldset"); elige.className = "carta__elige";
      const lg = document.createElement("legend"); lg.textContent = p.elige.rotulo; elige.append(lg);
      const caja = document.createElement("div"); caja.className = "opciones";
      p.elige.de.forEach((o) => {
        const l = document.createElement("label"), inp = document.createElement("input"), s = document.createElement("span");
        inp.type = p.elige.cuantas === 1 ? "radio" : "checkbox"; inp.name = `elige-${i}`; inp.value = o; s.textContent = o;
        l.append(inp, s); caja.append(l);
      });
      const aviso = document.createElement("p"); aviso.className = "carta__aviso"; aviso.setAttribute("aria-live", "polite");
      elige.append(caja, aviso);
      elige.addEventListener("change", (e) => {
        const marcadas = $$("input:checked", elige);
        if (p.elige.cuantas > 1 && marcadas.length > p.elige.cuantas) e.target.checked = false;
        aviso.textContent = "";
      });
      li.insertBefore(elige, cant);
    }
    b.addEventListener("click", () => activar(i));
    b.addEventListener("focus", () => { if (b.matches(":focus-visible")) activar(i); });
    if (fino) { let t2; b.addEventListener("mouseenter", () => { t2 = setTimeout(() => activar(i), 130); }); b.addEventListener("mouseleave", () => clearTimeout(t2)); }
    lista.append(li);
    return { li, b, cant, elige };
  });

  let activo = -1;
  function activar(i) {
    if (i === activo) return;
    filas.forEach(({ li, b }, k) => { li.classList.toggle("es-activo", k === i); b.setAttribute("aria-pressed", k === i); });
    verFoto(fotoDe(platos[i]), platos[i].nombre);
    activo = i;
  }

  const boton = (texto, etiqueta, fn, clase) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = texto; b.setAttribute("aria-label", etiqueta);
    if (clase) b.className = clase;
    b.addEventListener("click", fn);
    return b;
  };
  function pintarFila(i, foco) {
    const { cant, elige } = filas[i], p = platos[i], n = enPedido(i);
    if (p.elige) {
      const anadir = boton("Añadir", `Añadir ${p.nombre}`, () => {
        const el = $$("input:checked", elige).map((x) => x.value);
        const aviso = $(".carta__aviso", elige);
        if (el.length !== p.elige.cuantas) {
          aviso.textContent = p.elige.cuantas === 1 ? "Elige una opción para añadir." : `Elige ${p.elige.cuantas} para añadir.`;
          $("input", elige).focus(); activar(i); return;
        }
        sumar(i, 1, el); activar(i);
        $$("input", elige).forEach((x) => { x.checked = false; });
        aviso.textContent = `Añadido: ${linea({ i, eleccion: el })}.`;
      });
      const hay = document.createElement("span"); hay.className = "carta__hay"; if (n) hay.textContent = `${n} en tu pedido`;
      cant.replaceChildren(hay, anadir);
      return;
    }
    if (!n) cant.replaceChildren(boton("Añadir", `Añadir ${p.nombre}`, () => { sumar(i, 1); activar(i); pintarFila(i, 1); }));
    else {
      const o = document.createElement("output"); o.textContent = n; o.setAttribute("aria-label", `Cantidad de ${p.nombre}: ${n}`);
      cant.replaceChildren(boton("−", `Quitar uno de ${p.nombre}`, () => { sumar(i, -1); pintarFila(i, -1); }), o, boton("+", `Añadir otro de ${p.nombre}`, () => { sumar(i, 1); pintarFila(i, 1); }));
    }
    if (foco) (foco > 0 ? cant.lastElementChild : cant.firstElementChild)?.focus({ preventScroll: true });
  }

  /* ---------- Cuenta ---------- */
  function pintarCuenta() {
    const lineas = [...pedido.entries()].sort((a, b) => a[1].i - b[1].i);
    const unidades = lineas.reduce((s, [, l]) => s + l.n, 0), { totalTexto } = A.pedido();
    cuenta.classList.toggle("con-platos", unidades > 0);
    verPedido.hidden = !unidades;
    if (!unidades) { detalle.hidden = true; verPedido.setAttribute("aria-expanded", "false"); }
    resumen.textContent = unidades ? `Tu pedido: ${unidades === 1 ? "1 producto" : unidades + " productos"}. Total ${totalTexto}.` : "Aún no has elegido ningún plato.";
    const ul = $("ul", detalle);
    ul.replaceChildren(...lineas.map(([k, l]) => {
      const li = document.createElement("li"), t = document.createElement("span"), p = platos[l.i];
      t.textContent = `${linea(l)}${p.precio != null ? " · " + soles(p.precio * l.n) : ""}`;
      const c = document.createElement("div"); c.className = "carta__cantidad";
      const o = document.createElement("output"); o.textContent = l.n;
      c.append(boton("−", `Quitar uno de ${linea(l)}`, () => sumar(l.i, -1, l.eleccion)), o, boton("+", `Añadir otro de ${linea(l)}`, () => sumar(l.i, 1, l.eleccion)));
      li.append(t, c);
      return li;
    }));
  }
  verPedido.addEventListener("click", () => {
    const abrir = detalle.hidden;
    detalle.hidden = !abrir; verPedido.setAttribute("aria-expanded", abrir);
    verPedido.textContent = abrir ? "Ocultar pedido" : "Ver pedido";
  });
  $("[data-carta-vaciar]", raiz).addEventListener("click", () => { pedido.clear(); platos.forEach((_, i) => pintarFila(i)); pintarCuenta(); verPedido.click(); });

  /* ---------- Categorías y buscador ---------- */
  let cat = inicio || categorias[0].id;
  function filtrar(animar = true) {
    const q = llano(buscador.value.trim());
    const ver = (p) => (q ? llano(`${p.nombre} ${p.texto} ${catDe(p.cat).nombre}`).includes(q) : p.cat === cat);
    const aplicar = () => {
      let primero = -1;
      platos.forEach((p, i) => { const v = ver(p); filas[i].li.hidden = !v; if (v && primero < 0) primero = i; });
      $$("button", filtros).forEach((b) => b.setAttribute("aria-pressed", !q && b.dataset.cat === cat));
      const c = catDe(cat);
      nota.textContent = q ? (primero < 0 ? "No encontramos ese plato. Prueba con otra palabra." : `Resultados para «${buscador.value.trim()}».`) : c.nota || "";
      nota.hidden = !nota.textContent;
      activo = -1; filas.forEach(({ li }) => li.classList.remove("es-activo"));
      if (q && primero >= 0) verFoto(fotoDe(platos[primero]), platos[primero].nombre);
      else if (!q) verFoto({ src: c.foto, real: !!c.real, foco: c.foco }, c.nombre);
      window.ScrollTrigger?.refresh();
    };
    if (!animar || quieto) return aplicar();
    lista.animate({ opacity: [1, 0] }, { duration: 160, fill: "forwards" }).finished.then((a) => {
      aplicar(); a.cancel();
      lista.animate({ opacity: [0, 1], transform: ["translateY(14px)", "none"] }, { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" });
    });
  }
  categorias.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = c.nombre; b.dataset.cat = c.id;
    b.addEventListener("click", () => {
      cat = c.id; buscador.value = "";
      filtrar();
      b.scrollIntoView({ inline: "center", block: "nearest", behavior: quieto ? "auto" : "smooth" });
    });
    filtros.append(b);
  });
  let espera;
  buscador.addEventListener("input", () => { clearTimeout(espera); espera = setTimeout(() => filtrar(false), 120); });
  buscador.addEventListener("keydown", (e) => { if (e.key === "Escape" && buscador.value) { buscador.value = ""; filtrar(false); } });

  platos.forEach((_, i) => pintarFila(i));
  pintarCuenta();
  filtrar(false);
})();
