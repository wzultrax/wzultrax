/* ============================================================
   Natal Encantado - catálogo e categorias
   ============================================================ */
"use strict";

const CATEGORIES = [
  { name: "Árvores",       slug: "arvores",     art: "tree",     blurb: "Do clássico ao minimalista" },
  { name: "Enfeites",      slug: "enfeites",    art: "ornament", blurb: "Detalhes que brilham" },
  { name: "Pisca-Pisca",    slug: "pisca-pisca", art: "lights",   blurb: "Luz para toda a casa" },
  { name: "Jogos de Cama",  slug: "cama",        art: "bedding",  blurb: "Aconchego de inverno" },
  { name: "Mesa Posta",     slug: "mesa-posta",  art: "mug",      blurb: "Ceia com estilo" },
  { name: "Velas",         slug: "velas",       art: "candle",   blurb: "Aromas e luz quente" },
  { name: "Papai Noel",    slug: "papai-noel",  art: "santa",    blurb: "Colecionáveis" },
  { name: "Presentes",     slug: "presentes",   art: "gift",     blurb: "Para quem você ama" },
];

const CAT_BY_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.name, c]));
const catSlug = (name) => CAT_BY_NAME[name]?.slug || "loja";
const catFromSlug = (slug) => CATEGORIES.find((c) => c.slug === slug) || null;

const PRODUCTS = [
  { id: "arv-premium", name: "Árvore de Natal Premium 2,10m", cat: "Árvores", art: "tree", price: 389.9, old: 499, tag: "Mais vendido", tagStyle: "gold", rating: 4.9, reviews: 312, desc: "Pinheiro artificial de galhos densos, base reforçada e 600 pontas realistas." },
  { id: "arv-mini", name: "Árvore Mini de Mesa 60cm", cat: "Árvores", art: "treeMini", price: 89.9, old: 129, tag: "-30%", rating: 4.7, reviews: 128, desc: "Perfeita para mesas de centro e escritórios. Inclui enfeites dourados." },
  { id: "arv-slim", name: "Árvore Slim Space Saver 1,80m", cat: "Árvores", art: "tree", price: 279.9, old: 349, tag: "Novo", tagStyle: "pine", rating: 4.8, reviews: 74, desc: "Perfil estreito ideal para apartamentos. Ocupa pouco espaço, enche o ambiente." },
  { id: "arv-luxo", name: "Árvore Luxo com Neve 2,40m", cat: "Árvores", art: "treeMini", price: 699.9, old: 899, tag: "Premium", tagStyle: "gold", rating: 5.0, reviews: 41, desc: "Galhos com efeito nevado e pinhas decorativas. A peça central do Natal." },

  { id: "cama-queen", name: "Jogo de Cama Natalino Queen", cat: "Jogos de Cama", art: "bedding", price: 219.9, old: 279, tag: "Conforto", tagStyle: "gold", rating: 4.8, reviews: 205, desc: "4 peças em algodão 200 fios, estampa bordada com renas e pinheiros." },
  { id: "cama-veludo", name: "Jogo de Cama Veludo Vermelho", cat: "Jogos de Cama", art: "beddingRed", price: 259.9, old: 319, rating: 4.9, reviews: 98, desc: "Toque aveludado, acabamento dourado. Aconchego para noites frias." },
  { id: "cama-king", name: "Jogo de Cama King 6 Peças", cat: "Jogos de Cama", art: "bedding", price: 329.9, old: 419, tag: "King", tagStyle: "pine", rating: 4.7, reviews: 63, desc: "Capa, fronha, lençol e protetor em percal 300 fios. Cabe em camas king." },
  { id: "almofada", name: "Almofada Bordada Pinheiro", cat: "Jogos de Cama", art: "pillow", price: 79.9, old: 109, rating: 4.6, reviews: 87, desc: "Capa de linho removível com bordado artesanal. Enchimento incluso." },

  { id: "luz-led100", name: "Pisca-Pisca LED 100 Lâmpadas", cat: "Pisca-Pisca", art: "lights", price: 69.9, old: 99.9, tag: "LED", tagStyle: "gold", rating: 4.9, reviews: 431, desc: "8 modos de iluminação, 10m de fio resistente e controle remoto incluso." },
  { id: "luz-cascata", name: "Cascata de Luzes 120 LEDs", cat: "Pisca-Pisca", art: "curtain", price: 79.9, old: 129.9, tag: "-40%", rating: 4.8, reviews: 189, desc: "Efeito queda d'água para janelas e varandas. Luz quente, 8m de altura." },
  { id: "luz-micro", name: "Micro LED 300 Lâmpadas", cat: "Pisca-Pisca", art: "lights", price: 59.9, old: 84.9, rating: 4.7, reviews: 142, desc: "Fio fino e flexível para moldar em árvores, escadas e arranjos." },
  { id: "luz-solar", name: "Pisca-Pisca Solar Externo", cat: "Pisca-Pisca", art: "curtain", price: 99.9, old: 139.9, tag: "Externo", tagStyle: "pine", rating: 4.8, reviews: 77, desc: "Carrega de dia com sol, acende à noite. Resistente à chuva (IP65)." },

  { id: "kit-decor", name: "Kit Decorativo de Natal", cat: "Enfeites", art: "kit", price: 449.9, old: 589, tag: "Combo", tagStyle: "gold", rating: 4.9, reviews: 156, desc: "Árvore 1,50m + pisca-pisca + 24 enfeites. Tudo para começar do zero." },
  { id: "guirlanda", name: "Guirlanda de Porta Artesanal", cat: "Enfeites", art: "wreath", price: 139.9, old: 179.9, rating: 4.8, reviews: 91, desc: "Base natural de pinheiro com laço de cetim vermelho e frutas secas." },
  { id: "enfeites-24", name: "Enfeites de Árvore 24 peças", cat: "Enfeites", art: "ornament", price: 89.9, old: 119.9, tag: "24 peças", tagStyle: "pine", rating: 4.7, reviews: 203, desc: "Bolhas em vidro fosco, estrelas e pinhas douradas em tons clássicos." },
  { id: "estrela", name: "Estrela de Topo Iluminada", cat: "Enfeites", art: "star", price: 49.9, old: 69.9, rating: 4.6, reviews: 118, desc: "Estrela dourada com LED interno. Completa a árvore com brilho suave." },
  { id: "guirlanda-mesa", name: "Guirlanda de Mesa 1,8m", cat: "Enfeites", art: "garland", price: 119.9, old: 149.9, rating: 4.7, reviews: 52, desc: "Pinheiro artificial com bolas vermelhas e douradas para aparadores." },

  { id: "meias", name: "Meias de Natal Bordadas", cat: "Presentes", art: "socks", price: 59.9, old: 89.9, rating: 4.8, reviews: 167, desc: "Kit com 4 meias em feltro para presentear. Laço dourado incluso." },
  { id: "vela", name: "Vela Aromática Pinheiro & Baunilha", cat: "Presentes", art: "candle", price: 69.9, old: 89.9, tag: "Aroma", tagStyle: "gold", rating: 4.9, reviews: 88, desc: "Cera de soja, pavio de algodão e 40h de queima. Perfume de casa quente." },
  { id: "sueter", name: "Suéter Natalino Unissex", cat: "Presentes", art: "sweater", price: 149.9, old: 199.9, rating: 4.6, reviews: 94, desc: "Tricô macio com renas geométricas. Tamanhos P ao GG disponíveis." },
  { id: "rena", name: "Rena de Pelúcia Decorativa", cat: "Presentes", art: "reindeer", price: 89.9, old: 119.9, rating: 4.7, reviews: 61, desc: "Rena sentada de 30cm em pelúcia macia. Enfeite ou presente." },
  { id: "globo", name: "Globo de Neve Musical", cat: "Presentes", art: "snowglobe", price: 119.9, old: 159.9, tag: "Musical", tagStyle: "pine", rating: 4.9, reviews: 73, desc: "Base de madeira, neve flutuante e melodia \"Jingle Bells\" ao dar corda." },
  { id: "presente", name: "Caixa Presente Surpresa", cat: "Presentes", art: "gift", price: 129.9, old: 169.9, rating: 4.5, reviews: 37, desc: "Mistério de Natal: seleção de itens da casa em embalagem premium." },

  { id: "arv-cone", name: "Árvore Cone Rústica 33cm", cat: "Árvores", art: "treeMini", price: 86.5, old: 109.9, rating: 4.7, reviews: 38, desc: "Cone de fibra natural com acabamento rústico. Perfeita para aparadores." },
  { id: "arv-neve", name: "Mini Árvore com Neve LED 60cm", cat: "Árvores", art: "treeMini", price: 175.9, old: 219.9, tag: "LED", tagStyle: "gold", rating: 4.8, reviews: 52, desc: "Galhos nevados com luzinhas embutidas. Bateria inclusa." },
  { id: "arv-dourada", name: "Árvore de Mesa Dourada 45cm", cat: "Árvores", art: "treeMini", price: 119.9, old: 149.9, rating: 4.6, reviews: 24, desc: "Acabamento dourado fosco com mini bolas de vidro." },

  { id: "luz-janela", name: "Luzes de Janela 8 Modos", cat: "Pisca-Pisca", art: "curtain", price: 74.9, old: 99.9, rating: 4.6, reviews: 65, desc: "Cortina de LEDs com 8 efeitos e controle remoto. 3m x 2m." },

  { id: "enfeite-estrela", name: "Estrela Iluminada para Topo", cat: "Enfeites", art: "star", price: 54.9, old: 74.9, rating: 4.7, reviews: 96, desc: "Estrela dourada com LED interno. Brilho suave e quente." },
  { id: "enfeite-bolhas", name: "Bolhas de Vidro 12 peças", cat: "Enfeites", art: "ornament", price: 109.9, old: 139.9, tag: "12 peças", tagStyle: "pine", rating: 4.8, reviews: 74, desc: "Bolhas em vidro fosco, vermelho e dourado, com laço de cetim." },
  { id: "guirlanda-eucalipto", name: "Guirlanda de Eucalipto", cat: "Enfeites", art: "wreath", price: 129.9, old: 159.9, rating: 4.7, reviews: 33, desc: "Eucalipto preservado com fita de linho e pinhas. Aroma natural." },

  { id: "cama-almofada", name: "Almofada Xale Decorativa", cat: "Jogos de Cama", art: "pillow", price: 89.9, old: 119.9, rating: 4.6, reviews: 41, desc: "Xale em tricô com franjas, toque macio. Combina com a sala." },

  { id: "mesa-xicara", name: "Xícara Quebra-Nozes 250ml", cat: "Mesa Posta", art: "mug", price: 91.75, old: 109.9, tag: "Mesa posta", tagStyle: "gold", rating: 4.8, reviews: 29, desc: "Xícara de porcelana com estampa quebra-nozes e caixa para presente." },
  { id: "mesa-caneca", name: "Caneca Floco de Neve", cat: "Mesa Posta", art: "mug", price: 54.9, old: 69.9, rating: 4.7, reviews: 56, desc: "Cerâmica esmaltada à mão, 350ml. Pode ir ao micro-ondas." },
  { id: "mesa-prato", name: "Prato de Sobremesa Natalino", cat: "Mesa Posta", art: "plate", price: 39.9, old: 49.9, rating: 4.6, reviews: 48, desc: "Porcelana com borda vermelha e motivo dourado. 20cm." },
  { id: "mesa-aparelho", name: "Jogo de Pratos 4 Peças", cat: "Mesa Posta", art: "plate", price: 149.9, old: 189.9, tag: "4 peças", tagStyle: "pine", rating: 4.8, reviews: 21, desc: "Quatro pratos rasos em porcelana reforçada para a ceia." },

  { id: "vela-canela", name: "Vela Aromática Canela & Laranja", cat: "Velas", art: "candle", price: 64.9, old: 84.9, tag: "Aroma", tagStyle: "gold", rating: 4.9, reviews: 67, desc: "Cera de soja, pavio de algodão e 35h de queima. Perfume de Natal." },
  { id: "vela-led", name: "Vela LED Pinha Marrom", cat: "Velas", art: "candle", price: 172.9, old: 199.9, rating: 4.7, reviews: 18, desc: "Par de velas em formato de pinha com luz LED. Sem fumaça." },
  { id: "castical-dourado", name: "Castiçal Dourado Flor 40cm", cat: "Velas", art: "candlestick", price: 197.84, old: 229.9, rating: 4.8, reviews: 12, desc: "Metal dourado com detalhe de flor. Para velas de até 25cm." },
  { id: "castical-laco", name: "Par de Castiçais Metal com Laço", cat: "Velas", art: "candlestick", price: 389, old: 459, tag: "Par", tagStyle: "gold", rating: 4.9, reviews: 9, desc: "Dois castiçais em metal escovado com laço de cetim removível." },

  { id: "noel-colecionavel", name: "Papai Noel Colecionável 30cm", cat: "Papai Noel", art: "santa", price: 145.1, old: 179.9, tag: "Colecionável", tagStyle: "gold", rating: 4.9, reviews: 31, desc: "Figura em resina pintada à mão, base dourada numerada." },
  { id: "noel-sentado", name: "Papai Noel Sentado Premium 45cm", cat: "Papai Noel", art: "santa", price: 189.9, old: 239.9, rating: 4.8, reviews: 17, desc: "Peça grande para lareiras e entradas. Acabamento em tecido." },
];

/* ---- merchandising / flags ---- */
const FEATURED_IDS = [
  "arv-premium", "cama-queen", "luz-led100", "kit-decor",
  "guirlanda", "noel-colecionavel", "castical-dourado", "mesa-xicara",
];
const NEW_IDS = [
  "arv-slim", "enfeite-bolhas", "vela-canela", "mesa-aparelho",
  "noel-sentado", "luz-solar", "cama-almofada",
];
const BEST_IDS = [
  "arv-premium", "luz-led100", "cama-queen", "meias",
  "enfeites-24", "guirlanda", "vela", "globo",
];

function hashId(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

PRODUCTS.forEach((p) => {
  p.category = CAT_BY_NAME[p.cat] || null;
  p.featured = FEATURED_IDS.includes(p.id);
  p.isNew = NEW_IDS.includes(p.id);
  p.best = BEST_IDS.includes(p.id);
  p.stock = 4 + (hashId(p.id) % 16);
  p.off = Math.round((1 - p.price / p.old) * 100);
});
