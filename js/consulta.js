/* Consulta detallada: todo botón de WhatsApp pasa primero por aquí.
   Los datos solo viven en la página mientras está abierta; no se guardan ni se envían a otro sitio. */
(() => {
  const A = window.ALAMEDA, C = A.consulta;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const caja = $("[data-consulta]");
  if (!caja || !caja.showModal) return;

  const form = $("form", caja), cuerpo = $("[data-cuerpo]", caja), titulo = $("[data-titulo]", caja), guia = $("[data-guia]", caja);
  const atras = $("[data-atras]", caja), seguir = $("[data-seguir]", caja), enviar = $("[data-enviar]", caja);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const S = { motivo: "", paso: "", fecha: "", alterna: "", ranura: "fecha", adultos: 2, ninos: 0 };

  const TEXTOS = {
    motivo: { t: "¿En qué te ayudamos?", g: "Elige una opción y te pediremos solo lo necesario." },
    fecha: {
      mesa: { t: "¿Cuándo nos visitas?", g: "Elige el día y la hora de llegada." },
      evento: { t: "¿Cuándo es tu evento?", g: "Elige el día. Si tienes una segunda opción, márcala también." },
      disponibilidad: { t: "¿Qué fecha te interesa?", g: "Elige el día. Si tienes una segunda opción, márcala también." }
    },
    detalles: {
      mesa: { t: "Cuéntanos de tu mesa.", g: "Así podemos responderte con todo listo." },
      evento: { t: "Cuéntanos de tu evento.", g: "Con esto te respondemos con opciones concretas." },
      disponibilidad: { t: "¿Para qué lo necesitas?", g: "Indícanos el espacio y cuántos serán." },
      general: { t: "¿Qué te gustaría saber?", g: "Escribe tu consulta con tus palabras." },
      delivery: { t: "¿A dónde te lo llevamos?", g: "El costo y el tiempo de entrega te los confirmamos por WhatsApp." }
    },
    envio: { t: "Revisa y envía.", g: "Si algo no está bien, puedes modificarlo antes de enviar." }
  };
  const NOMBRES = { motivo: "Motivo", fecha: "Fecha", detalles: "Detalles", envio: "Envío" };
  const sinFecha = (m) => m === "general" || m === "delivery";
  const pasos = () => (sinFecha(S.motivo) ? ["motivo", "detalles", "envio"] : ["motivo", "fecha", "detalles", "envio"]);

  /* ---------- Fechas ---------- */
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const aFecha = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
  const mayus = (s) => s[0].toUpperCase() + s.slice(1);
  const largo = (s) => mayus(aFecha(s).toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", ""));
  const corto = (s) => mayus(aFecha(s).toLocaleDateString("es-PE", { weekday: "short", day: "numeric", month: "short" }).replace(/[.,]/g, ""));
  const reloj = (h) => { const [a, b] = h.split(":").map(Number); return `${a % 12 || 12}:${String(b).padStart(2, "0")} ${a < 12 ? "a. m." : "p. m."}`; };
  const hoy = () => iso(new Date());
  const tope = () => { const d = new Date(); d.setMonth(d.getMonth() + (C.mesesMaximo || 18)); return iso(d); };

  const rejilla = $("[data-dias]", caja), rotuloMes = $("[data-mes]", caja);
  const mesAntes = $("[data-mes-antes]", caja), mesSigue = $("[data-mes-sigue]", caja);
  let mes = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

  function pintarMes(foco) {
    const a = mes.getFullYear(), m = mes.getMonth(), min = hoy(), max = tope();
    rotuloMes.textContent = mayus(mes.toLocaleDateString("es-PE", { month: "long", year: "numeric" }));
    const hueco = (mes.getDay() + 6) % 7, total = new Date(a, m + 1, 0).getDate();
    const celdas = [];
    for (let i = 0; i < hueco; i++) celdas.push(document.createElement("span"));
    for (let d = 1; d <= total; d++) {
      const f = iso(new Date(a, m, d)), b = document.createElement("button");
      b.type = "button"; b.textContent = d; b.dataset.dia = f; b.tabIndex = -1;
      b.disabled = f < min || f > max;
      const otra = S.ranura === "fecha" ? S.alterna : S.fecha;
      const elegida = f === S[S.ranura];
      b.setAttribute("aria-label", largo(f) + (f === otra ? (S.ranura === "fecha" ? ", segunda opción" : ", fecha principal") : ""));
      b.setAttribute("aria-pressed", elegida);
      if (f === min) b.setAttribute("aria-current", "date");
      if (f === otra) b.classList.add("es-otra");
      celdas.push(b);
    }
    rejilla.replaceChildren(...celdas);
    const libres = $$("button:not(:disabled)", rejilla);
    const meta = (foco && libres.find((b) => b.dataset.dia === foco)) || libres.find((b) => b.getAttribute("aria-pressed") === "true") || libres[0];
    if (meta) { meta.tabIndex = 0; if (foco) meta.focus({ preventScroll: true }); }
    mesAntes.disabled = iso(new Date(a, m, 0)) < min;
    mesSigue.disabled = iso(new Date(a, m + 1, 1)) > max;
  }
  const moverMes = (n) => { mes = new Date(mes.getFullYear(), mes.getMonth() + n, 1); pintarMes(); };
  mesAntes.addEventListener("click", () => moverMes(-1));
  mesSigue.addEventListener("click", () => moverMes(1));
  rejilla.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const f = b.dataset.dia, otra = S.ranura === "fecha" ? "alterna" : "fecha";
    if (S.ranura === "alterna" && S.alterna === f) S.alterna = ""; // tocar de nuevo la quita
    else { S[S.ranura] = f; if (S[otra] === f) S[otra] = ""; }
    error("fecha", "");
    pintarMes(f); pintarRanuras(); pintarAvance();
  });
  rejilla.addEventListener("keydown", (e) => {
    const salto = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const b = e.target.closest("button");
    if (!salto || !b) return;
    e.preventDefault();
    const d = aFecha(b.dataset.dia); d.setDate(d.getDate() + salto);
    const f = iso(d);
    if (f < hoy() || f > tope()) return;
    mes = new Date(d.getFullYear(), d.getMonth(), 1);
    pintarMes(f);
  });

  const ranuras = $$("[data-ranura]", caja);
  function pintarRanuras() {
    ranuras.forEach((b) => {
      const v = S[b.dataset.ranura];
      b.setAttribute("aria-pressed", b.dataset.ranura === S.ranura);
      $("strong", b).textContent = v ? corto(v) : (b.dataset.ranura === "fecha" ? "Elige un día" : "Opcional");
    });
  }
  ranuras.forEach((b) => b.addEventListener("click", () => {
    S.ranura = b.dataset.ranura;
    if (S[S.ranura]) { const d = aFecha(S[S.ranura]); mes = new Date(d.getFullYear(), d.getMonth(), 1); }
    pintarRanuras(); pintarMes();
  }));

  /* ---------- Opciones que vienen de config.js ---------- */
  const opciones = (sel, name, tipo, lista) => $(sel, caja).append(...lista.map((t) => {
    const l = document.createElement("label"), i = document.createElement("input"), s = document.createElement("span");
    i.type = tipo; i.name = name; i.value = t; s.textContent = t; l.append(i, s);
    return l;
  }));
  opciones("[data-ocasiones]", "ocasion", "radio", C.ocasiones);
  opciones("[data-tipos]", "tipo", "radio", C.tiposDeEvento);
  opciones("[data-temas]", "temas", "checkbox", C.temasDeEvento);
  opciones("[data-espacios]", "espacio", "radio", C.espacios);
  opciones("[data-pagos]", "pago", "radio", C.pagos);
  // Campos que aparecen según lo elegido
  const condicionales = () => {
    $("[data-programar]", caja).hidden = valor("cuando") !== "Programar hora";
    $("[data-vuelto]", caja).hidden = !/^Efectivo/.test(valor("pago"));
  };

  $$("[data-contador]", caja).forEach((c) => {
    const k = c.dataset.contador, min = k === "adultos" ? 1 : 0, o = $("output", c), [menos, mas] = $$("button", c);
    const pintar = () => { o.textContent = S[k]; menos.disabled = S[k] <= min; mas.disabled = S[k] >= 300; };
    c.pintar = pintar;
    menos.addEventListener("click", () => { S[k] = Math.max(min, S[k] - 1); pintar(); pintarAvance(); });
    mas.addEventListener("click", () => { S[k] = Math.min(300, S[k] + 1); pintar(); pintarAvance(); });
    pintar();
  });

  /* ---------- Validación ---------- */
  const error = (campo, texto) => {
    const p = $(`[data-error="${campo}"]`, caja);
    p.textContent = texto; p.hidden = !texto;
    $$(`[name="${campo}"]`, form).forEach((i) => (texto ? i.setAttribute("aria-invalid", "true") : i.removeAttribute("aria-invalid")));
    return !texto;
  };
  const valor = (n) => (form.elements[n]?.value || "").trim();
  const reglas = {
    fecha: () => [
      ["fecha", !S.fecha ? "Elige un día en el calendario." : S.fecha < hoy() ? "Esa fecha ya pasó. Elige otra." : ""],
      ["hora", S.motivo !== "disponibilidad" && !valor("hora") ? "Indica la hora." :
        valor("hora") && S.fecha === hoy() && valor("hora") <= new Date().toTimeString().slice(0, 5) ? "Esa hora ya pasó. Elige otra." : ""]
    ],
    detalles: () => ({
      mesa: [],
      evento: [["tipo", valor("tipo") ? "" : "Elige el tipo de evento."], ["invitados", +valor("invitados") > 0 ? "" : "Indica un número aproximado."]],
      disponibilidad: [["espacio", valor("espacio") ? "" : "Elige una opción."], ["invitados", +valor("invitados") > 0 ? "" : "Indica un número aproximado."]],
      general: [["duda", valor("duda").length > 3 ? "" : "Escribe tu consulta."]],
      delivery: [
        ["direccion", valor("direccion").length > 4 ? "" : "Escribe la dirección de entrega."],
        ["horaEntrega", valor("cuando") === "Programar hora" && !valor("horaEntrega") ? "Indica la hora de entrega." : ""],
        ["pago", valor("pago") ? "" : "Elige cómo vas a pagar."]
      ]
    })[S.motivo],
    envio: () => [
      ["pedido", S.motivo === "delivery" && !(A.pedido?.().lineas.length) ? "Tu pedido está vacío. Elige tus platos en la carta." : ""],
      ["nombre", valor("nombre").length > 1 ? "" : "Escribe tu nombre para saber a quién responder."]
    ]
  };
  const valido = (paso) => (reglas[paso]?.() || []).every(([, t]) => !t);
  function revisar(paso) {
    const r = reglas[paso]?.() || [];
    r.forEach(([c, t]) => error(c, t));
    const malo = r.find(([, t]) => t);
    if (!malo) return true;
    const meta = malo[0] === "fecha" ? $("button[tabindex='0']", rejilla) : $(`[name="${malo[0]}"]`, form);
    meta?.focus({ preventScroll: true });
    $(`[data-error="${malo[0]}"]`, caja).scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" });
    return false;
  }

  /* ---------- Resumen y mensaje ---------- */
  const plural = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  function filas() {
    const f = [], pon = (k, v, paso) => { if (v) f.push({ k, v, paso }); };
    const m = S.motivo, conFecha = !sinFecha(m), ped = A.pedido?.() || { lineas: [], totalTexto: "" };
    if (m === "delivery") {
      pon("Pedido", ped.lineas.length ? ped.lineas.join("\n") : "Aún no elegiste platos", "carta");
      pon("Total referencial", ped.totalTexto, "");
      pon("Dirección", valor("direccion"), "detalles");
      pon("Referencia", valor("referencia"), "detalles");
      pon("Entrega", valor("cuando") === "Programar hora" && valor("horaEntrega") ? `A las ${reloj(valor("horaEntrega"))}` : "Lo antes posible", "detalles");
      pon("Pago", valor("pago"), "detalles");
      if (/^Efectivo/.test(valor("pago"))) pon("Pago con", valor("vuelto"), "detalles");
    }
    if (m === "evento") pon("Tipo de evento", valor("tipo"), "detalles");
    if (m === "disponibilidad") pon("Para", valor("espacio"), "detalles");
    if (conFecha) {
      pon("Fecha", S.fecha && largo(S.fecha), "fecha");
      if (m !== "mesa") {
        pon("Segunda opción", S.alterna && largo(S.alterna), "fecha");
        if (form.flexible.checked) pon("Flexibilidad", "Puedo ajustar la fecha", "fecha");
      }
      const h = valor("hora"), t = m === "evento" && valor("termino");
      pon(m === "mesa" ? "Hora de llegada" : "Hora", h && (t ? `De ${reloj(h)} a ${reloj(t)}` : reloj(h)), "fecha");
    }
    if (m === "mesa") {
      pon("Personas", S.ninos ? `${S.adultos + S.ninos} (${plural(S.adultos, "adulto", "adultos")} y ${plural(S.ninos, "niño", "niños")})` : plural(S.adultos, "adulto", "adultos"), "detalles");
      pon("Ocasión", valor("ocasion"), "detalles");
      pon("Platos de interés", ped.lineas.join("\n"), "carta");
      if (ped.lineas.length) pon("Total referencial", ped.totalTexto, "");
    }
    if (m === "evento" || m === "disponibilidad") pon(m === "evento" ? "Invitados" : "Personas", +valor("invitados") > 0 && `${+valor("invitados")} aprox.`, "detalles");
    if (m === "evento") pon("Quiero saber sobre", $$("[name=temas]:checked", form).map((i) => i.value).join(", "), "detalles");
    if (m === "general") pon("Consulta", valor("duda"), "detalles");
    else pon("Comentarios", valor("comentarios"), "detalles");
    return f;
  }
  const mensaje = () => [A.mensajes[S.motivo], "", `*Nombre:* ${valor("nombre")}`, ...filas().map(({ k, v }) => (v.includes("\n") ? `*${k}:*\n${v}` : `*${k}:* ${v}`))].join("\n");

  function pintarResumen() {
    $("[data-resumen]", caja).replaceChildren(...filas().map(({ k, v, paso }) => {
      const d = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"), b = document.createElement("button");
      dt.textContent = k; dd.textContent = v;
      b.type = "button"; b.textContent = "Modificar"; b.setAttribute("aria-label", `Modificar ${k.toLowerCase()}`);
      b.addEventListener("click", () => {
        if (paso !== "carta") return ir(paso);
        cerrar().then(() => $("#carta").scrollIntoView());
      });
      if (paso === "carta") b.textContent = "Cambiar";
      d.append(dt, dd); if (paso) d.append(b);
      return d;
    }));
    enviar.href = A.enlaceWhatsApp(mensaje());
  }
  function pintarAvance() {
    const p = [];
    if (S.motivo === "delivery") { const t = A.pedido?.().totalTexto; if (t) p.push(`Pedido: ${t}`); }
    else if (S.motivo && S.motivo !== "general") {
      if (S.fecha) p.push(corto(S.fecha));
      if (valor("hora")) p.push(reloj(valor("hora")));
      if (S.motivo === "mesa") { if (S.paso !== "fecha") p.push(plural(S.adultos + S.ninos, "persona", "personas")); }
      else if (+valor("invitados") > 0) p.push(`${+valor("invitados")} personas`);
    }
    $("[data-avance]", caja).textContent = S.paso === "envio" || S.paso === "motivo" ? "" : p.join(", ");
  }

  /* ---------- Pasos ---------- */
  // Cada motivo lleva sus propios comentarios: no se mezclan entre consultas.
  const notas = {};
  function elegir(m) {
    if (S.motivo) notas[S.motivo] = form.comentarios.value;
    S.motivo = m;
    form.comentarios.value = notas[m] || "";
  }
  function ir(paso, primera) {
    S.paso = paso;
    caja.classList.remove("es-enviada");
    const t = TEXTOS[paso].t ? TEXTOS[paso] : TEXTOS[paso][S.motivo];
    titulo.textContent = t.t; guia.textContent = t.g;
    $$("[data-paso]", caja).forEach((e) => { e.hidden = e.dataset.paso !== paso; });
    $$("[data-solo]", caja).forEach((e) => { e.hidden = !e.dataset.solo.split(" ").includes(S.motivo); });
    $$("[data-error]", caja).forEach((e) => error(e.dataset.error, ""));
    $("[data-rotulo-hora]", caja).textContent = { mesa: "Hora de llegada", evento: "Hora de inicio", disponibilidad: "Hora (opcional)" }[S.motivo] || "";
    $("[data-rotulo-invitados]", caja).textContent = S.motivo === "evento" ? "Número de invitados (aproximado)" : "Número de personas (aproximado)";
    if (S.motivo === "mesa") S.ranura = "fecha";
    if (paso === "fecha") {
      const d = S[S.ranura] || S.fecha ? aFecha(S[S.ranura] || S.fecha) : new Date();
      mes = new Date(d.getFullYear(), d.getMonth(), 1);
      pintarRanuras(); pintarMes();
    }
    const orden = pasos(), n = orden.indexOf(paso);
    $("[data-pasos]", caja).replaceChildren(...(S.motivo ? orden : ["motivo", "fecha", "detalles", "envio"]).map((p, i) => {
      const li = document.createElement("li"); li.textContent = NOMBRES[p];
      if (i === n) li.setAttribute("aria-current", "step");
      if (i < n) li.className = "es-hecho";
      return li;
    }));
    atras.hidden = n === 0; seguir.hidden = paso === "motivo" || paso === "envio"; enviar.hidden = paso !== "envio";
    seguir.textContent = orden[n + 1] === "envio" ? "Revisar consulta" : "Continuar";
    $("[data-pie]", caja).hidden = paso === "motivo";
    if (paso === "envio") pintarResumen();
    condicionales();
    pintarAvance();
    cuerpo.scrollTop = 0;
    if (!primera) titulo.focus({ preventScroll: true });
    if (!quieto) cuerpo.animate({ opacity: [0, 1], transform: ["translateY(16px)", "none"] }, { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" });
  }
  const avanzar = () => { if (revisar(S.paso)) { const o = pasos(); ir(o[o.indexOf(S.paso) + 1]); } };
  atras.addEventListener("click", () => { const o = pasos(); ir(o[o.indexOf(S.paso) - 1]); });
  form.addEventListener("submit", (e) => { e.preventDefault(); if (S.paso === "envio") enviar.click(); else if (S.paso !== "motivo") avanzar(); });
  $$("[data-motivo]", caja).forEach((b) => b.addEventListener("click", () => { elegir(b.dataset.motivo); ir(pasos()[1]); }));
  form.addEventListener("input", (e) => {
    const p = e.target.name && $(`[data-error="${e.target.name}"]`, caja);
    if (p && !p.hidden) error(e.target.name, "");
    condicionales();
    if (S.paso === "envio") enviar.href = A.enlaceWhatsApp(mensaje());
    pintarAvance();
  });
  enviar.addEventListener("click", (e) => {
    if (!revisar("envio")) return e.preventDefault();
    enviar.href = A.enlaceWhatsApp(mensaje());
    caja.classList.add("es-enviada");
    titulo.textContent = "Solo falta presionar enviar.";
    guia.textContent = "Abrimos WhatsApp con tu consulta escrita. Envíala desde ahí y te responderemos por ese mismo chat.";
    cuerpo.scrollTop = 0;
  });

  /* ---------- Abrir y cerrar ---------- */
  let origen = null, cerrando = null;
  function abrir(d = {}) {
    origen = document.activeElement;
    elegir(d.motivo || "");
    if (d.fecha) S.fecha = d.fecha;
    if (d.hora) form.hora.value = d.hora;
    if (d.personas) {
      if (d.motivo === "mesa") { S.adultos = Math.min(300, d.personas); S.ninos = 0; }
      form.invitados.value = d.personas;
    }
    if (d.tipo) $$("[name=tipo]", form).forEach((i) => { i.checked = i.value.toLowerCase() === d.tipo.toLowerCase(); });
    if (d.motivo === "disponibilidad" && d.espacio) $$("[name=espacio]", form).forEach((i) => { i.checked = i.value === d.espacio; });
    $$("[data-contador]", caja).forEach((c) => c.pintar());
    document.body.style.overflow = "hidden";
    caja.showModal();
    ir(!S.motivo ? "motivo" : sinFecha(S.motivo) || (d.saltarFecha && valido("fecha")) ? "detalles" : "fecha", true);
    titulo.focus({ preventScroll: true });
    if (!quieto) {
      caja.animate({ transform: ["translateX(100%)", "none"] }, { duration: 620, easing: "cubic-bezier(.16,1,.3,1)" });
      caja.animate({ opacity: [0, 1] }, { duration: 320, pseudoElement: "::backdrop" });
    }
  }
  function cerrar() {
    if (cerrando) return cerrando;
    const fin = () => { caja.close(); document.body.style.overflow = ""; origen?.focus?.({ preventScroll: true }); cerrando = null; };
    if (quieto) { fin(); return Promise.resolve(); }
    caja.animate({ opacity: [1, 0] }, { duration: 260, pseudoElement: "::backdrop", fill: "forwards" }).finished.then((a) => a.cancel());
    cerrando = caja.animate({ transform: ["none", "translateX(100%)"] }, { duration: 280, easing: "cubic-bezier(.5,0,.75,0)" }).finished.then(fin);
    return cerrando;
  }
  $("[data-consulta-cerrar]", caja).addEventListener("click", cerrar);
  caja.addEventListener("cancel", (e) => { e.preventDefault(); cerrar(); });
  caja.addEventListener("click", (e) => { if (e.target === caja) cerrar(); });
  A.abrirConsulta = abrir;

  // Todos los enlaces de WhatsApp de la página abren la consulta.
  $$("[data-wa]").forEach((a) => {
    a.setAttribute("aria-haspopup", "dialog");
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const m = a.dataset.wa;
      abrir({ motivo: m === "elegir" ? "" : m, tipo: a.dataset.tipo });
    });
  });
})();
