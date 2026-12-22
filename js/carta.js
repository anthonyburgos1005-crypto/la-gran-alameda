/* ------------------------------------------------------------------
   CARTA — tomada de la carta física de La Gran Alameda (diciembre de 2026).
   precio:  número en soles (25 = S/ 25.00). Escribe null si se consulta.
   foto:    opcional; si el plato no tiene, se usa la de su categoría.
   real:    true si la foto es del restaurante; si no, se marca "Imagen referencial".
   elige:   para platos en los que el cliente escoge (carnes, marcas…).
   ------------------------------------------------------------------ */
window.CARTA = {
  inicio: "parrillas",
  categorias: [
    { id: "entradas", nombre: "Entradas y caldos", foto: "img/mesa-palta.webp", real: true },
    { id: "parrillas", nombre: "Parrilladas", foto: "img/parrillada-800.webp" },
    { id: "cortes", nombre: "Cortes", foto: "img/pres-800.webp" },
    { id: "brochetas", nombre: "Brochetas", foto: "img/brocheta2-800.webp" },
    { id: "carnes", nombre: "Carnes", foto: "img/pobre-800.webp" },
    { id: "pollos", nombre: "Pollos y chicharrones", foto: "img/broaster-800.webp" },
    { id: "pastas", nombre: "Pastas", foto: "img/lomo-800.webp" },
    { id: "salchipapas", nombre: "Salchipapas y alitas", foto: "img/salchipapa-800.webp" },
    { id: "guarniciones", nombre: "Guarniciones", foto: "img/mesa-pollo.webp", real: true },
    { id: "bebidas", nombre: "Bebidas", foto: "img/mesa-jugo.webp", real: true },
    { id: "cervezas", nombre: "Cervezas y vinos", foto: "img/vino-800.webp", foco: "50% 35%", nota: "No se permite el ingreso de bebidas. De darse el caso, el descorche es de S/ 15." }
  ],
  platos: [
    { cat: "entradas", nombre: "Papa a la huancaína", precio: 18, texto: "Papa sancochada con su crema de ají amarillo, leche, queso y galleta." },
    { cat: "entradas", nombre: "Canchita con chicharrón de chancho", precio: 15, texto: "Canchita tostada con trocitos de chicharrón de chancho y su zarza." },
    { cat: "entradas", nombre: "Ensalada de palta", precio: 18, texto: "Palta moqueguana con cebolla, tomate y su pancito de Torata.", foto: "img/mesa-palta.webp", real: true },
    { cat: "entradas", nombre: "Caldo de gallina", precio: 22, texto: "Acompañado de su canchita, cebolla china y rocoto.", foto: "img/criolla-800.webp", foco: "30% 50%" },
    { cat: "entradas", nombre: "Dieta de pollo", precio: 22, texto: "Trozos de pechuga de pollo y fideos cabello de ángel.", foto: "img/criolla-800.webp", foco: "30% 50%" },

    { cat: "parrillas", nombre: "Parrillada de cerdo", precio: 25, texto: "Con papas doradas o fritas, chorizo y ensalada.", foto: "img/mesa-parrilla.webp", real: true },
    { cat: "parrillas", nombre: "Parrillada de pollo", precio: 25, texto: "Con papas doradas o fritas, chorizo y ensalada.", foto: "img/mesa-pollo.webp", real: true },
    { cat: "parrillas", nombre: "Parrillada de res", precio: 32, texto: "Con papas doradas o fritas, chorizo y ensalada.", foto: "img/pres-800.webp" },
    { cat: "parrillas", nombre: "Parrillada de cordero", precio: 33, texto: "Con papas doradas o fritas, chorizo y ensalada.", foto: "img/cordero-800.webp" },
    { cat: "parrillas", nombre: "Parrillada doble de cerdo y pollo", precio: 45, texto: "Con papas doradas, chorizo y ensalada." },
    { cat: "parrillas", nombre: "Parrillada doble de res y cordero", precio: 60, texto: "Con papas doradas, chorizo y ensalada." },
    { cat: "parrillas", nombre: "Parrillada triple", precio: 85, texto: "Tres carnes a elección, con papas doradas o fritas, chorizo y ensalada.", elige: { cuantas: 3, de: ["Pollo", "Cerdo", "Res", "Cordero"], rotulo: "Elige 3 carnes" } },

    { cat: "cortes", nombre: "Lomo fino", precio: 48, texto: "", foto: "img/lomo-800.webp" },
    { cat: "cortes", nombre: "Picaña", precio: 50, texto: "" },

    { cat: "brochetas", nombre: "Brochetas de cerdo", precio: 25, texto: "Con papas fritas o doradas y su ensalada." },
    { cat: "brochetas", nombre: "Brochetas de pollo", precio: 25, texto: "Con papas fritas o doradas y su ensalada." },
    { cat: "brochetas", nombre: "Brochetas mixtas", precio: 26, texto: "Con papas fritas o doradas y su ensalada." },

    { cat: "carnes", nombre: "Lomo a lo pobre", precio: 45, texto: "250 g de lomo fino, papas fritas, plátano frito, salchicha, huevo frito y arroz." },
    { cat: "carnes", nombre: "Lomo saltado", precio: 40, texto: "Trozos de lomo de res con cebolla, tomate, papas fritas y arroz.", foto: "img/lomo-800.webp" },
    { cat: "carnes", nombre: "Bistec a lo pobre", precio: 40, texto: "250 g de filete de carne, papas fritas, plátano frito, salchicha, huevo frito y arroz." },
    { cat: "carnes", nombre: "Bistec encebollado", precio: 40, texto: "250 g de filete de carne, papas fritas, cebolla, tomate y arroz." },
    { cat: "carnes", nombre: "Bistec montado", precio: 40, texto: "250 g de filete de carne, papas fritas, huevo frito y arroz." },

    { cat: "pollos", nombre: "Pollo broaster", precio: 25, texto: "1/4 de pollo con papas fritas y ensalada fresca." },
    { cat: "pollos", nombre: "Pollo a la plancha", precio: 27, texto: "Con papas fritas y ensalada fresca." },
    { cat: "pollos", nombre: "Milanesa de pollo", precio: 28, texto: "Con papas fritas y ensalada fresca." },
    { cat: "pollos", nombre: "Pollo crispy", precio: 28, texto: "Con papas fritas y ensalada fresca." },
    { cat: "pollos", nombre: "Saltado de pollo", precio: 30, texto: "Trozos de pollo, cebolla, tomate, papas fritas y arroz." },
    { cat: "pollos", nombre: "Chicharrón de pollo", precio: 27, texto: "Trozos de pollo crocante con papas fritas, maíz tostado y ensalada." },
    { cat: "pollos", nombre: "Chicharrón mixto", precio: 60, texto: "600 g de pollo y 400 g de chancho en trozos, con papas doradas en bastones y zarza criolla." },

    { cat: "pastas", nombre: "Tallarín saltado", precio: 25, texto: "Trozos de res o pollo salteados en spaghetti con cebolla y tomate.", elige: { cuantas: 1, de: ["Pollo", "Res"], rotulo: "Elige uno" } },
    { cat: "pastas", nombre: "Tallarín a lo Alfredo con pechuga a la plancha", precio: 32, texto: "Spaghetti en salsa bechamel con jamón, con su filete de pechuga de pollo." },
    { cat: "pastas", nombre: "Tallarín a la huancaína con bistec", precio: 35, texto: "Spaghetti en salsa huancaína con su filete de bistec." },
    { cat: "pastas", nombre: "Tallarín a la huancaína con lomo saltado", precio: 35, texto: "Spaghetti en salsa huancaína acompañado de lomo saltado." },
    { cat: "pastas", nombre: "Tallarín al pesto con bistec a la plancha", precio: 35, texto: "Spaghetti en salsa al pesto con su filete de bistec a la plancha.", foto: "img/tallarin-pesto-800.webp" },

    { cat: "salchipapas", nombre: "Salchipapa tradicional", precio: 15, texto: "Papas fritas y salchicha." },
    { cat: "salchipapas", nombre: "Salchipapa especial", precio: 20, texto: "Papas fritas, salchicha, salchicha ahumada y huevo frito." },
    { cat: "salchipapas", nombre: "Salchinuggets", precio: 22, texto: "Papas fritas, salchicha y trozos de pollo." },
    { cat: "salchipapas", nombre: "Salchibroaster", precio: 28, texto: "Papas fritas, salchicha y pollo broaster." },
    { cat: "salchipapas", nombre: "Choripapa", precio: 15, texto: "Papas fritas y chorizo." },
    { cat: "salchipapas", nombre: "Alitas BBQ", precio: 28, texto: "Bañadas en nuestra salsa especial.", foto: "img/ppollo-800.webp", elige: { cuantas: 1, de: ["Clásicas", "Picantes"], rotulo: "Elige el sabor" } },
    { cat: "salchipapas", nombre: "Alitas acevichadas", precio: 28, texto: "Bañadas en salsa acevichada.", foto: "img/alitas-acevichadas-800.webp" },

    { cat: "guarniciones", nombre: "Porción de chorizo", precio: 10, texto: "" },
    { cat: "guarniciones", nombre: "Porción de papas doradas", precio: 6, texto: "" },
    { cat: "guarniciones", nombre: "Porción de choclo", precio: 6, texto: "" },
    { cat: "guarniciones", nombre: "Porción de ensalada", precio: 6, texto: "" },
    { cat: "guarniciones", nombre: "Porción de papas fritas", precio: 10, texto: "" },
    { cat: "guarniciones", nombre: "Media porción de papas fritas", precio: 6, texto: "" },
    { cat: "guarniciones", nombre: "Porción de arroz", precio: 5, texto: "" },
    { cat: "guarniciones", nombre: "Agregados", precio: 3, texto: "" },
    { cat: "guarniciones", nombre: "Táper", precio: 2.5, texto: "Para llevar o delivery." },

    { cat: "bebidas", nombre: "Piña 1 L", precio: 15, texto: "" },
    { cat: "bebidas", nombre: "Piña frozen 1 L", precio: 18, texto: "" },
    { cat: "bebidas", nombre: "Maracuyá 1 L", precio: 15, texto: "" },
    { cat: "bebidas", nombre: "Maracuyá frozen 1 L", precio: 18, texto: "" },
    { cat: "bebidas", nombre: "Limonada 1 L", precio: 15, texto: "" },
    { cat: "bebidas", nombre: "Limonada frozen 1 L", precio: 18, texto: "" },
    { cat: "bebidas", nombre: "Chicha morada 1 L", precio: 18, texto: "" },
    { cat: "bebidas", nombre: "Agua mineral", precio: 3, texto: "" },
    { cat: "bebidas", nombre: "Gaseosa 1 L", precio: 10, texto: "", elige: { cuantas: 1, de: ["Coca-Cola", "Inca Kola"], rotulo: "Elige la marca" } },
    { cat: "bebidas", nombre: "Gaseosa 2 ½ L", precio: 15, texto: "", elige: { cuantas: 1, de: ["Coca-Cola", "Inca Kola"], rotulo: "Elige la marca" } },
    { cat: "bebidas", nombre: "Gaseosa 3 L", precio: 18, texto: "", elige: { cuantas: 1, de: ["Coca-Cola", "Inca Kola"], rotulo: "Elige la marca" } },
    { cat: "bebidas", nombre: "Manzanilla", precio: 5, texto: "", foto: "img/cafe-800.webp" },
    { cat: "bebidas", nombre: "Anís", precio: 5, texto: "", foto: "img/cafe-800.webp" },
    { cat: "bebidas", nombre: "Té, canela y clavo", precio: 5, texto: "", foto: "img/cafe-800.webp" },
    { cat: "bebidas", nombre: "Café", precio: 5, texto: "", foto: "img/cafe-800.webp" },
    { cat: "bebidas", nombre: "Café pasado", precio: 8, texto: "", foto: "img/cafe-800.webp" },

    { cat: "cervezas", nombre: "Cerveza Pilsen", precio: 10, texto: "" },
    { cat: "cervezas", nombre: "Cerveza Cusqueña", precio: 13, texto: "", elige: { cuantas: 1, de: ["Trigo", "Malta"], rotulo: "Elige una" } },
    { cat: "cervezas", nombre: "Copa de vino", precio: 12, texto: "" },
    { cat: "cervezas", nombre: "Jarra de vino ½ L", precio: 18, texto: "" },
    { cat: "cervezas", nombre: "Jarra de vino 1 L", precio: 35, texto: "" }
  ]
};
