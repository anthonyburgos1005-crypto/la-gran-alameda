/* ------------------------------------------------------------------
   DATOS DEL NEGOCIO — edita solo este archivo para cambiar el contacto.
   ------------------------------------------------------------------ */
window.ALAMEDA = {
  // Número de WhatsApp en formato internacional, sin "+" ni espacios (51 = Perú).
  whatsapp: "51920804087",
  telefonoVisible: "920 804 087",

  // Redes sociales. Ejemplo: { nombre: "Facebook", url: "https://facebook.com/..." }
  // Mientras la lista esté vacía, el apartado no se muestra.
  redes: [],

  direccion: "Calle Lambayeque 420, Moquegua, Perú",

  // Saludo con el que empieza el mensaje de WhatsApp, según el motivo.
  mensajes: {
    mesa: "Hola, quisiera información sobre las reservas en La Gran Alameda.",
    evento: "Hola, quisiera información sobre el salón de eventos de La Gran Alameda. Me gustaría conocer la disponibilidad y las opciones para una celebración.",
    disponibilidad: "Hola, quisiera consultar la disponibilidad en La Gran Alameda.",
    delivery: "Hola, quisiera hacer un pedido por delivery a La Gran Alameda.",
    general: "Hola, quisiera información general sobre La Gran Alameda."
  },

  // Opciones de la consulta detallada que se completa antes de abrir WhatsApp.
  consulta: {
    mesesMaximo: 18, // hasta cuántos meses adelante se puede elegir fecha
    ocasiones: ["Cumpleaños", "Aniversario", "Reunión familiar", "Reunión de trabajo", "Otra ocasión"],
    tiposDeEvento: ["Boda", "Cumpleaños", "Aniversario", "Celebración familiar", "Evento institucional", "Reunión privada", "Otro"],
    temasDeEvento: ["Banquetes", "Bocaditos", "Barra de tragos", "Sonido profesional", "Luces DJ", "Pantallas LED", "Mobiliario y arreglos florales", "Precios", "Visita al salón"],
    pagos: ["Efectivo (soles)", "Yape", "Plin"],
    espacios: ["Mesa en el restaurante", "Salón de eventos"]
  }
};
