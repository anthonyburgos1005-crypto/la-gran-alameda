/* ------------------------------------------------------------------
   CARTA — tomada de la carta en PDF de La Gran Alameda.
   precio:  número en soles (25 = S/ 25.00). Escribe null si se consulta.
   foto:    opcional; si el plato no tiene, se usa la de su categoría.
   real:    true si la foto es del restaurante; si no, se marca "Imagen referencial".
   elige:   para platos en los que el cliente escoge (carnes, marcas…).
   ------------------------------------------------------------------ */
window.CARTA = {
  inicio: "parrillas",
  categorias: [
    { id: "entradas", nombre: "Entradas y sopas", foto: "img/mesa-palta.webp", real: true },
    { id: "parrillas", nombre: "Parrillas", foto: "img/mesa-parrilla.webp", real: true },
    { id: "brochetas", nombre: "Brochetas", foto: "img/brochetas-800.webp", foco: "50% 45%" },
    { id: "braceados", nombre: "Braceados", foto: "img/pchancho-800.webp" },
    { id: "criollos", nombre: "Criollos", foto: "img/lomo-800.webp" },
    { id: "pollos", nombre: "Pollos", foto: "img/ppollo-800.webp" },
    { id: "salchipapas", nombre: "Salchipapas", foto: "img/salchipapa-800.webp" },
    { id: "domingos", nombre: "Domingos y feriados", foto: "img/criolla-800.webp", foco: "60% 50%", nota: "Solo domingos y feriados. Consulta el precio por WhatsApp." },
    { id: "bebidas", nombre: "Bebidas", foto: "img/mesa-jugo.webp", real: true, nota: "Consulta los precios de las bebidas por WhatsApp." }
  ],
  platos: [
    { cat: "entradas", nombre: "Papa a la huancaína", precio: 18, texto: "Papa sancochada con salsa de queso y ají amarillo, huevo y aceituna." },
    { cat: "entradas", nombre: "Ensalada de palta", precio: 18, texto: "Palta fresca con lechuga, tomate y limón, ligera y saludable.", foto: "img/mesa-palta.webp", real: true },
    { cat: "entradas", nombre: "Canchita con chicharrón", precio: 15, texto: "Crujiente chicharrón de cerdo acompañado de canchita serrana tostada." },
    { cat: "entradas", nombre: "Caldo de gallina", precio: 22, texto: "" },

    { cat: "parrillas", nombre: "Parrilla de pollo", precio: 25, texto: "Jugoso pollo a la parrilla, papa, choclo, chorizo y ensalada.", foto: "img/mesa-pollo.webp", real: true },
    { cat: "parrillas", nombre: "Parrilla de cerdo", precio: 25, texto: "Jugosos cortes de cerdo a la parrilla, papa, choclo, chorizo y ensalada.", foto: "img/mesa-parrilla.webp", real: true },
    { cat: "parrillas", nombre: "Parrilla de res", precio: 32, texto: "Jugoso corte de res a la parrilla, papa, choclo, chorizo y ensalada.", foto: "img/pres-800.webp" },
    { cat: "parrillas", nombre: "Parrilla de cordero", precio: 32, texto: "Tiernos cortes de cordero a la parrilla, papa, choclo, chorizo y ensalada.", foto: "img/cordero-800.webp" },
    { cat: "parrillas", nombre: "Parrilla doble", precio: 50, texto: "Dos carnes a elección. Acompaña papa, choclo y ensalada.", elige: { cuantas: 2, de: ["Res", "Cerdo", "Pollo", "Cordero"], rotulo: "Elige 2 carnes" } },
    { cat: "parrillas", nombre: "Parrilla triple", precio: 75, texto: "Tres carnes a elección. Acompaña papa, choclo y ensalada.", elige: { cuantas: 3, de: ["Res", "Cerdo", "Pollo", "Cordero"], rotulo: "Elige 3 carnes" } },

    { cat: "brochetas", nombre: "Brocheta de pollo", precio: 25, texto: "Tiernos trozos de pollo y verduras a la parrilla en brocheta." },
    { cat: "brochetas", nombre: "Brocheta de cerdo", precio: 25, texto: "Jugosos trozos de cerdo y verduras a la parrilla en brocheta." },

    { cat: "braceados", nombre: "Costillar de alpaca", precio: 32, texto: "Tierno costillar de alpaca a la parrilla, jugoso y sabroso." },
    { cat: "braceados", nombre: "Costillar de cerdo", precio: 32, texto: "Jugoso costillar de cerdo a la parrilla, con sabor ahumado." },

    { cat: "criollos", nombre: "Lomo fino", precio: 45, texto: "Tierno corte de res a la plancha, jugoso y sabroso." },
    { cat: "criollos", nombre: "Lomo a lo pobre", precio: 45, texto: "Lomo de res con huevo, plátano frito y papas." },
    { cat: "criollos", nombre: "Lomo saltado", precio: 40, texto: "Lomo salteado con cebolla, tomate y papas fritas." },
    { cat: "criollos", nombre: "Bistec montado", precio: 40, texto: "Bistec de res acompañado de arroz y huevo frito." },
    { cat: "criollos", nombre: "Bistec a lo pobre", precio: 40, texto: "Bistec de res con huevo, plátano frito y papas." },
    { cat: "criollos", nombre: "Bistec a la chorrillana", precio: 40, texto: "Bistec de res con cebolla, tomate y papas fritas." },

    { cat: "pollos", nombre: "Chicharrón de pollo", precio: 25, texto: "Crujiente pollo frito acompañado de papas fritas, arroz y ensalada." },
    { cat: "pollos", nombre: "Milanesa de pollo", precio: 25, texto: "Filete empanizado acompañado de papas fritas, arroz y ensalada." },
    { cat: "pollos", nombre: "Pollo a la plancha", precio: 25, texto: "Jugoso pollo a la plancha acompañado de papas fritas, arroz y ensalada." },

    { cat: "salchipapas", nombre: "Salchipapa tradicional", precio: 15, texto: "Salchicha y papas fritas crocantes, acompañadas de salsas." },
    { cat: "salchipapas", nombre: "Salchipapa especial", precio: 20, texto: "Papas fritas con salchicha ahumada, salchicha clásica, chorizo, huevo frito y salsas." },
    { cat: "salchipapas", nombre: "Choripapa", precio: 15, texto: "Chorizo a la parrilla con papas fritas crocantes y salsas." },

    { cat: "domingos", nombre: "Arroz con pato", precio: null, texto: "Arroz sazonado con pato tierno y sabores tradicionales." },
    { cat: "domingos", nombre: "Chicharrón de chancho", precio: null, texto: "Crujiente cerdo frito acompañado de mote y salsa criolla." },
    { cat: "domingos", nombre: "Rocoto relleno con pastel de papa", precio: null, texto: "Rocoto relleno de carne acompañado de pastel de papa." },

    { cat: "bebidas", nombre: "Jarra de piña", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Jarra de limonada", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Jarra de maracuyá", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Jarra de chicha morada", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Gaseosa 1 L", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Gaseosa 2 ½ L", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Agua mineral", precio: null, texto: "" },
    { cat: "bebidas", nombre: "Cerveza", precio: null, texto: "Pilsen, negra o de trigo.", elige: { cuantas: 1, de: ["Pilsen", "Negra", "Trigo"], rotulo: "Elige una" } },
    { cat: "bebidas", nombre: "Infusiones", precio: null, texto: "" }
  ]
};
