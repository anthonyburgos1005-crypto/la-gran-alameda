/* Enlaces de WhatsApp, teléfono, redes y formulario de reserva. */
(() => {
  const A = window.ALAMEDA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const enlace = (texto) => `https://wa.me/${A.whatsapp}?text=${encodeURIComponent(texto)}`;
  A.enlaceWhatsApp = enlace;

  $$("[data-wa]").forEach((a) => {
    a.href = enlace(A.mensajes[a.dataset.wa] || A.mensajes.general); // respaldo; el clic abre la consulta
  });
  $$("[data-tel]").forEach((a) => { a.href = `tel:+${A.whatsapp}`; a.textContent = A.telefonoVisible; });

  const redes = $("[data-redes]");
  if (redes && A.redes.length) {
    A.redes.forEach(({ nombre, url }) => {
      const a = document.createElement("a");
      a.href = url; a.textContent = nombre; a.target = "_blank"; a.rel = "noopener";
      redes.append(a);
    });
    redes.hidden = false;
  }
  const anio = $("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();

  // Formulario: adelanta los datos y abre la consulta detallada (consulta.js). No guarda ningún dato.
  const form = $("[data-reserva]");
  if (!form) return;
  const vista = $("[data-mensaje]", form);
  const hoy = new Date();
  form.fecha.min = new Date(hoy - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

  const mensaje = () => {
    const extras = [];
    if (form.fecha.value) {
      const [a, m, d] = form.fecha.value.split("-");
      extras.push(`Fecha: ${d}/${m}/${a}.`);
    }
    if (form.hora.value) extras.push(`Hora: ${form.hora.value}.`);
    if (+form.personas.value > 0) extras.push(`Personas: ${form.personas.value}.`);
    return [A.mensajes[form.motivo.value], extras.join(" ")].filter(Boolean).join("\n");
  };
  const pintar = () => { vista.textContent = mensaje(); };
  form.addEventListener("input", pintar);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!A.abrirConsulta) return window.open(enlace(mensaje()), "_blank", "noopener");
    A.abrirConsulta({ motivo: form.motivo.value, fecha: form.fecha.value, hora: form.hora.value, personas: Math.floor(+form.personas.value) || 0, saltarFecha: true });
  });
  pintar();
})();
