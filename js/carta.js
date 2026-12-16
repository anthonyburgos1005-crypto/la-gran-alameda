/* ------------------------------------------------------------------
   CARTA VIRTUAL — cada plato es una línea de esta lista.
   precio:  déjalo vacío ("") y no se muestra; escribe "S/ 00.00" para activarlo.
   foto:    archivo dentro de /img. Hoy son imágenes referenciales:
            cuando tengas las fotos reales, reemplázalas aquí.
   ------------------------------------------------------------------ */
window.CARTA = {
  categorias: [
    { id: "todos", nombre: "Toda la carta" },
    { id: "parrillas", nombre: "Parrillas" },
    { id: "brasa", nombre: "Brasa y carnes" },
    { id: "compartir", nombre: "Para compartir" },
    { id: "tradicional", nombre: "Cocina tradicional" }
  ],
  platos: [
    { nombre: "Pollo a la brasa", categoria: "brasa", foto: "img/pollo-800.webp", foco: "50% 50%", precio: "",
      texto: "Una propuesta irresistible, con ese sabor característico que invita a compartir." },
    { nombre: "Parrilla de cordero", categoria: "parrillas", foto: "img/cordero-800.webp", foco: "50% 50%", precio: "",
      texto: "Una experiencia de sabor, tradición y preparación cuidadosamente elaborada." },
    { nombre: "Parrilla de res", categoria: "parrillas", foto: "img/pres-800.webp", foco: "45% 50%", precio: "",
      texto: "Carne de res llevada al fuego, para quienes disfrutan la parrilla clásica." },
    { nombre: "Parrilla de chancho", categoria: "parrillas", foto: "img/pchancho-800.webp", foco: "55% 50%", precio: "",
      texto: "Chancho a la parrilla, dorado por fuera y pensado para la mesa completa." },
    { nombre: "Parrilla de pollo", categoria: "parrillas", foto: "img/ppollo-800.webp", foco: "50% 50%", precio: "",
      texto: "Pollo a la parrilla, sencillo y bien hecho." },
    { nombre: "Brochetas a la parrilla", categoria: "parrillas", foto: "img/brochetas-800.webp", foco: "50% 40%", precio: "",
      texto: "Brochetas recién salidas del fuego, listas para compartir." },
    { nombre: "Lomo fino", categoria: "brasa", foto: "img/lomo-800.webp", foco: "50% 50%", precio: "",
      texto: "El corte más delicado de la casa, servido en su punto." },
    { nombre: "Salchipapa", categoria: "compartir", foto: "img/salchipapa-800.webp", foco: "45% 50%", precio: "",
      texto: "La salchipapa que sí llena el antojo." },
    { nombre: "Cocina tradicional", categoria: "tradicional", foto: "img/criolla-800.webp", foco: "60% 50%", precio: "",
      texto: "Platos que celebran nuestra gastronomía. Pregúntanos por la propuesta del día." }
  ]
};
