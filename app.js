/* ============================================================
   Natal Encantado — app
   ============================================================ */
"use strict";

/* ---------------- images ---------------- */
const IMG = {
  tree: "assets/tree.webp",
  treeMini: "assets/treeMini.webp",
  bedding: "assets/bedding.webp",
  beddingRed: "assets/bedding.webp",
  lights: "assets/lights.webp",
  curtain: "assets/curtain.webp",
  kit: "assets/kit.webp",
  socks: "assets/socks.webp",
  wreath: "assets/wreath.webp",
  ornament: "assets/ornament.webp",
  candle: "assets/candle.webp",
  sweater: "assets/sweater.webp",
  reindeer: "assets/reindeer.webp",
  star: "assets/star.webp",
  gift: "assets/gift.webp",
  snowglobe: "assets/snowglobe.webp",
  garland: "assets/garland.webp",
  pillow: "assets/pillow.webp",
  santa: "assets/santa.webp",
  mug: "assets/mug.webp",
  plate: "assets/plate.webp",
  candlestick: "assets/candlestick.webp",
};

/* produtos com foto própria (sem repetir imagem entre produtos) */
const PRODUCT_IMG = {
  "arv-slim": "assets/p-arv-slim.webp",
  "arv-mini": "assets/p-arv-mini.webp",
  "arv-luxo": "assets/p-arv-luxo.webp",
  "arv-cone": "assets/p-arv-cone.webp",
  "arv-neve": "assets/p-arv-neve.webp",
  "arv-dourada": "assets/p-arv-dourada.webp",
  "cama-king": "assets/p-cama-king.webp",
  "cama-veludo": "assets/p-cama-veludo.webp",
  "almofada": "assets/p-almofada.webp",
  "cama-almofada": "assets/p-cama-almofada.webp",
  "luz-micro": "assets/p-luz-micro.webp",
  "luz-cascata": "assets/p-luz-cascata.webp",
  "luz-solar": "assets/p-luz-solar.webp",
  "guirlanda-eucalipto": "assets/p-guirlanda-eucalipto.webp",
  "enfeite-bolhas": "assets/p-enfeite-bolhas.webp",
  "enfeite-estrela": "assets/p-enfeite-estrela.webp",
  "vela-canela": "assets/p-vela-canela.webp",
  "vela-led": "assets/p-vela-led.webp",
  "mesa-caneca": "assets/p-mesa-caneca.webp",
  "mesa-aparelho": "assets/p-mesa-aparelho.webp",
  "castical-laco": "assets/p-castical-laco.webp",
  "noel-sentado": "assets/p-noel-sentado.webp",
};

const FALLBACK = "assets/fallback.svg";
const FALLBACK_ATTR = `onerror="this.onerror=null;this.removeAttribute('srcset');this.src='${FALLBACK}'"`;

const ART = Object.fromEntries(
  Object.entries(IMG).map(([k, src]) => [
    k,
    `<img src="${src}" alt="" loading="lazy" decoding="async" ${FALLBACK_ATTR}>`,
  ])
);
const ART_EAGER = Object.fromEntries(
  Object.entries(ART).map(([k, html]) => [k, html.replace('loading="lazy"', 'loading="eager"')])
);

function productImgPath(p) {
  return PRODUCT_IMG[p.id] || IMG[p.art] || FALLBACK;
}

function imgTag(p, { alt = p.name, sizes = "(max-width: 560px) 50vw, 300px", eager = false, cls = "" } = {}) {
  const src = productImgPath(p);
  const sm = src.replace(/\.webp$/, "-sm.webp");
  const set = sm !== src ? `srcset="${sm} 480w, ${src} 900w" sizes="${sizes}"` : "";
  return `<img class="${cls}" src="${src}" ${set} alt="${esc(alt)}" width="900" height="900"
    loading="${eager ? "eager" : "lazy"}" decoding="async" ${FALLBACK_ATTR}>`;
}

/* ---------------- helpers ---------------- */
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const money = (n) => brl.format(n);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------------- store config ---------------- */
const CFG = typeof CONFIG !== "undefined" ? CONFIG : {};
const digits = (s) => String(s || "").replace(/\D/g, "");
const whatsappPhone = () => digits(CFG.whatsapp);
const whatsappUrl = (text = "") => {
  const phone = whatsappPhone();
  if (!phone) return "";
  return `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};
const pixConfigured = () => String(CFG.pixKey || "").trim().length > 0;
// Cobrança no cartão exige um gateway com backend (chave secreta nunca vai ao site).
// Até essa integração existir, o cartão fica indisponível e o pedido vai pelo WhatsApp.
const gatewayConfigured = () => false;

function starsMarkup(rating, reviews) {
  const full = Math.round(rating);
  return `<span class="s">${"★".repeat(full)}${"☆".repeat(5 - full)}</span>
          <span class="rating-num">${rating.toFixed(1)}</span>
          <span class="reviews">(${reviews})</span>`;
}

function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  $("#toast-msg").textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------------- persistence ---------------- */
const store = {
  get cart() {
    try { return JSON.parse(localStorage.getItem("natal-cart") || "{}"); } catch { return {}; }
  },
  set cart(v) { localStorage.setItem("natal-cart", JSON.stringify(v)); },
  get wish() {
    try { return JSON.parse(localStorage.getItem("natal-wish") || "[]"); } catch { return []; }
  },
  set wish(v) { localStorage.setItem("natal-wish", JSON.stringify(v)); },
  get viewed() {
    try { return JSON.parse(localStorage.getItem("natal-viewed") || "[]"); } catch { return []; }
  },
  set viewed(v) { localStorage.setItem("natal-viewed", JSON.stringify(v)); },
};

function rememberViewed(id) {
  const list = store.viewed.filter((x) => x !== id);
  list.unshift(id);
  store.viewed = list.slice(0, 8);
}

/* ---------------- ui state ---------------- */
const ui = {
  search: "",
  cats: new Set(),
  maxPrice: null,
  promo: false,
  favOnly: false,
  sort: "relevance",
  shown: 12,
  filtersOpen: false,
  qty: 1,
  gallery: 0,
};
const PRICE_CEIL = 800;
let countdownTimer = null;

/* ---------------- cart math ---------------- */
const FREE_SHIP = 199;
const SHIP = 24.9;

function cartEntries() {
  return Object.entries(store.cart)
    .map(([id, qty]) => ({ product: byId(id), qty }))
    .filter((e) => e.product && e.qty > 0);
}
const cartCount = () => cartEntries().reduce((n, e) => n + e.qty, 0);
const cartSubtotal = () => cartEntries().reduce((n, e) => n + e.product.price * e.qty, 0);
const shippingFor = (sub) => (sub === 0 || sub >= FREE_SHIP ? 0 : SHIP);
const pixDiscount = (sub) => Math.round(sub * 0.05 * 100) / 100;

function addToCart(id, qty = 1) {
  const cart = store.cart;
  cart[id] = (cart[id] || 0) + qty;
  store.cart = cart;
  renderCart();
  updateCounters();
  const badge = $("#cart-count");
  if (badge) {
    badge.classList.remove("pop");
    void badge.offsetWidth;
    badge.classList.add("pop");
  }
  toast(`${byId(id)?.name || "Produto"} na sacola`);
}
function setQty(id, qty) {
  const cart = store.cart;
  if (qty <= 0) delete cart[id]; else cart[id] = qty;
  store.cart = cart;
  renderCart();
  updateCounters();
}
function removeItem(id) {
  const cart = store.cart;
  delete cart[id];
  store.cart = cart;
  renderCart();
  updateCounters();
}

function updateCounters() {
  const cc = $("#cart-count");
  const wc = $("#wish-count");
  if (cc) cc.textContent = cartCount();
  if (wc) wc.textContent = store.wish.length;
}

/* ============================================================
   ROUTER
   ============================================================ */
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, qs] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  return { parts, params: new URLSearchParams(qs || "") };
}

function go(hash) {
  if (location.hash === hash) renderRoute();
  else location.hash = hash;
}

function renderRoute() {
  const { parts, params } = parseHash();
  closeDrawer();
  closeCheckout();
  hideSuggest();

  if (parts[0] === "produto") {
    renderProduct(parts[1]);
  } else if (parts[0] === "catalogo") {
    ui.search = params.get("q") || "";
    ui.promo = params.get("promo") === "1";
    ui.favOnly = params.get("favoritos") === "1";
    ui.maxPrice = params.get("max") ? Number(params.get("max")) : null;
    ui.cats = new Set();
    const cat = catFromSlug(parts[1] || "");
    if (cat) ui.cats.add(cat.name);
    ui.shown = 12;
    ui.sort = "relevance";
    const si = $("#search-input");
    if (si) si.value = ui.search;
    renderCatalog();
  } else {
    renderHome();
  }
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  initReveal();
  updateCounters();
}

/* ============================================================
   COMPONENTS
   ============================================================ */
function card(p, i = 0) {
  const wished = store.wish.includes(p.id);
  const badge = p.tag
    ? `<span class="badge ${p.tagStyle || ""}">${esc(p.tag)}</span>`
    : p.off >= 25
      ? `<span class="badge">−${p.off}%</span>`
      : p.isNew
        ? `<span class="badge pine">Novidade</span>`
        : "";
  return `
  <article class="card reveal" data-id="${p.id}" style="--i:${i}">
    <div class="card-visual" data-open="${p.id}" role="button" tabindex="0" aria-label="Ver ${esc(p.name)}">
      ${badge}
      <button class="wish ${wished ? "on" : ""}" data-wish="${p.id}" aria-label="Favoritar">
        <svg viewBox="0 0 24 24" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      ${imgTag(p, { sizes: "(max-width: 560px) 50vw, 280px" })}
      <div class="quick-actions">
        <button class="quick-add" data-add="${p.id}" data-qty="1">Adicionar à sacola</button>
      </div>
    </div>
    <div class="card-body">
      <div class="card-cat">${esc(p.cat)}</div>
      <h3 class="card-name" data-open="${p.id}">${esc(p.name)}</h3>
      <div class="stars">${starsMarkup(p.rating, p.reviews)}</div>
      <p class="card-desc">${esc(p.desc)}</p>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        ${p.old > p.price ? `<span class="old">${money(p.old)}</span>` : ""}
      </div>
      <div class="installment">10x ${money(p.price / 10)} sem juros</div>
      <span class="pix-tag">PIX ${money(p.price * 0.95)} · 5% off</span>
      ${p.price >= FREE_SHIP ? `<div class="card-ship">✦ Frete grátis</div>` : ""}
      <div class="card-cta">
        <button class="btn-view" data-open="${p.id}">Ver produto</button>
        <button class="btn-add-card" data-add="${p.id}" data-qty="1" aria-label="Adicionar ${esc(p.name)} à sacola">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
      </div>
    </div>
  </article>`;
}

function grid(list) {
  if (!list.length) return `<div class="empty-state"><div class="empty-ic">✦</div><h3>Nada por aqui ainda</h3><p>Ajuste os filtros ou limpe a busca para ver mais produtos.</p></div>`;
  return `<div class="grid">${list.map((p, i) => card(p, i)).join("")}</div>`;
}

function sectionHead(kicker, title, link, linkLabel = "Ver tudo") {
  return `
  <div class="section-head">
    <div>
      ${kicker ? `<div class="kicker">${kicker}</div>` : ""}
      <h2>${title}</h2>
    </div>
    ${link ? `<a class="see-all" href="${link}">${linkLabel} <span>→</span></a>` : ""}
  </div>`;
}

/* ============================================================
   HOME
   ============================================================ */
function renderHome() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const news = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const offers = [...PRODUCTS].filter((p) => p.off >= 25).sort((a, b) => b.off - a.off).slice(0, 8);
  const best = PRODUCTS.filter((p) => p.best).slice(0, 8);

  $("#view").innerHTML = `
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-copy">
        <div class="eyebrow">Coleção de Natal 2026</div>
        <h1>Um Natal que <em>encanta</em> em cada detalhe</h1>
        <p>Árvores, enfeites, mesa posta e presentes escolhidos a dedo para transformar sua casa em um conto de inverno.</p>
        <div class="hero-cta">
          <a href="#/catalogo" class="btn btn-gold">Comprar agora ✦</a>
          <a href="#/catalogo?promo=1" class="btn btn-ghost">Ofertas da semana</a>
        </div>
      </div>
      <div class="hero-media" aria-hidden="true">
        <div class="hero-img hero-img-a">${ART_EAGER.tree}</div>
        <div class="hero-img hero-img-b">${ART_EAGER.ornament}</div>
        <div class="hero-img hero-img-c">${ART_EAGER.gift}</div>
        <div class="hero-badge">Frete grátis<br><b>acima de R$ 199</b></div>
      </div>
    </div>
    <div class="hero-fade"></div>
  </section>

  <div class="wrap">
    <div class="trust">
      <div class="trust-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        <div><b>Frete grátis</b><small>Acima de R$ 199</small></div>
      </div>
      <div class="trust-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
        <div><b>5% OFF no PIX</b><small>Desconto na hora</small></div>
      </div>
      <div class="trust-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg>
        <div><b>Compra segura</b><small>Dados protegidos</small></div>
      </div>
      <div class="trust-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12a9 9 0 1 0 9-9"/><path d="M3 4v5h5"/></svg>
        <div><b>Troca em 30 dias</b><small>Sem complicação</small></div>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="wrap">
      ${sectionHead("Navegue por ambiente", "Categorias", "#/catalogo", "Ver toda a loja")}
      <div class="cat-grid">
        ${CATEGORIES.map((c) => {
          const n = PRODUCTS.filter((p) => p.cat === c.name).length;
          return `<a class="cat-card reveal" href="#/catalogo/${c.slug}">
            <div class="cat-art">${ART[c.art] || ""}</div>
            <div class="cat-info"><b>${c.name}</b><small>${c.blurb} · ${n} itens</small></div>
          </a>`;
        }).join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="editorial reveal">
        <div class="editorial-media" aria-hidden="true">${ART.kit}</div>
        <div class="editorial-copy">
          <div class="kicker">Monte seu Natal</div>
          <h2>Três passos para a casa mais bonita de dezembro</h2>
          <ol class="steps-list">
            <li><b>Escolha a árvore</b><span>Do mini de mesa ao modelo premium de 2,40m.</span><a href="#/catalogo/arvores">Ver árvores →</a></li>
            <li><b>Encha de luz</b><span>Pisca-pisca LED com controle remoto e cascatas.</span><a href="#/catalogo/pisca-pisca">Ver luzes →</a></li>
            <li><b>Finalize com enfeites</b><span>Bolhas, guirlandas e estrelas de topo.</span><a href="#/catalogo/enfeites">Ver enfeites →</a></li>
          </ol>
          <a class="btn btn-pine" href="#/catalogo">Começar agora</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-tight">
    <div class="wrap">
      ${sectionHead("Selecionados a dedo", "Destaques da coleção", "#/catalogo")}
      ${grid(featured)}
    </div>
  </section>

  <section class="section">
    <div class="promo reveal">
      <div class="promo-copy">
        <div class="kicker light">Tempo limitado</div>
        <h2>Ofertas de Natal até <em>25 de dezembro</em></h2>
        <p>Frete grátis acima de R$ 199 · até 12x sem juros · 5% de desconto no PIX</p>
        <div class="countdown" aria-label="Contagem regressiva">
          <div class="unit"><b id="cd-days">--</b><small>Dias</small></div>
          <div class="unit"><b id="cd-hours">--</b><small>Horas</small></div>
          <div class="unit"><b id="cd-mins">--</b><small>Min</small></div>
          <div class="unit"><b id="cd-secs">--</b><small>Seg</small></div>
        </div>
        <a href="#/catalogo?promo=1" class="btn btn-gold">Aproveitar agora ✦</a>
      </div>
      <div class="promo-art" aria-hidden="true">${ART.snowglobe}</div>
    </div>
  </section>

  <section class="section section-tight">
    <div class="wrap">
      ${sectionHead("Chegou agora", "Novidades", "#/catalogo")}
      ${grid(news)}
    </div>
  </section>

  <section class="section section-tight">
    <div class="wrap">
      ${sectionHead("Preços que brilham", "Ofertas especiais", "#/catalogo?promo=1")}
      ${grid(offers)}
    </div>
  </section>

  <section class="section section-tight">
    <div class="wrap">
      ${sectionHead("Quem já decorou", "Mais vendidos", "#/catalogo")}
      ${grid(best)}
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead("Depoimentos", "Um Natal lembrado")}
      <div class="quotes">
        <div class="quote reveal"><div class="s">★★★★★</div><p>“A árvore chegou impecável e montou em minutos. A casa virou outra coisa.”</p><footer><span class="avatar">MC</span><span><b>Marina C.</b>São Paulo · SP</span></footer></div>
        <div class="quote reveal"><div class="s">★★★★★</div><p>“O jogo de cama é ainda mais bonito ao vivo. Virou tradição de dezembro aqui.”</p><footer><span class="avatar">JR</span><span><b>João R.</b>Belo Horizonte · MG</span></footer></div>
        <div class="quote reveal"><div class="s">★★★★★</div><p>“Pisca-pisca lindo, luz quente e o controle remoto salva. Recomendo.”</p><footer><span class="avatar">AL</span><span><b>Ana L.</b>Porto Alegre · RS</span></footer></div>
      </div>
    </div>
  </section>
  `;

  startCountdown();
}

/* ============================================================
   CATALOG
   ============================================================ */
function matchesSearch(p, q) {
  if (!q) return true;
  const hay = `${p.name} ${p.cat} ${p.desc} ${p.tag || ""}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}

function visibleProducts() {
  let list = PRODUCTS.filter((p) => {
    if (!matchesSearch(p, ui.search)) return false;
    if (ui.cats.size && !ui.cats.has(p.cat)) return false;
    if (ui.maxPrice != null && p.price > ui.maxPrice) return false;
    if (ui.promo && p.off < 25) return false;
    if (ui.favOnly && !store.wish.includes(p.id)) return false;
    return true;
  });
  switch (ui.sort) {
    case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
    case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
    case "name": list = [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR")); break;
    case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
    case "new": list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew)); break;
    case "off": list = [...list].sort((a, b) => b.off - a.off); break;
    default: break;
  }
  return list;
}

function renderCatalog() {
  const list = visibleProducts();
  const shown = list.slice(0, ui.shown);
  const activeCat = ui.cats.size === 1 ? [...ui.cats][0] : null;
  const title = ui.search ? `Busca: “${esc(ui.search)}”` : activeCat ? activeCat : ui.favOnly ? "Favoritos" : ui.promo ? "Ofertas" : "Toda a loja";

  $("#view").innerHTML = `
  <div class="catalog-hero">
    <div class="wrap">
      <nav class="breadcrumb"><a href="#/">Início</a><span>/</span><span>${esc(title)}</span></nav>
      <h1>${title}</h1>
      <p>${list.length} ${list.length === 1 ? "produto encontrado" : "produtos encontrados"}${ui.search ? ` para “${esc(ui.search)}”` : ""}</p>
      <div class="cat-chips">
        <a class="chip ${!ui.cats.size && !ui.promo && !ui.favOnly && !ui.search ? "on" : ""}" href="#/catalogo">Todas</a>
        ${CATEGORIES.map((c) => `<a class="chip ${ui.cats.has(c.name) ? "on" : ""}" href="#/catalogo/${c.slug}">${c.name}</a>`).join("")}
        <a class="chip ${ui.promo ? "on" : ""}" href="#/catalogo?promo=1">Ofertas</a>
        ${ui.favOnly ? `<span class="chip on">Favoritos</span>` : ""}
        ${ui.search ? `<span class="chip on">Busca: “${esc(ui.search)}”</span>` : ""}
      </div>
    </div>
  </div>

  <div class="wrap catalog-layout">
    <aside class="filters ${ui.filtersOpen ? "open" : ""}" id="filters">
      <div class="filters-head">
        <h3>Filtrar</h3>
        <button class="link-clear" data-clear>Limpar</button>
      </div>

      <div class="filter-group">
        <h4>Categorias</h4>
        ${CATEGORIES.map((c) => `
          <label class="check">
            <input type="checkbox" data-cat-filter="${c.name}" ${ui.cats.has(c.name) ? "checked" : ""}>
            <span>${c.name}</span>
            <small>${PRODUCTS.filter((p) => p.cat === c.name).length}</small>
          </label>`).join("")}
      </div>

      <div class="filter-group">
        <h4>Preço máximo</h4>
        <input type="range" id="price-range" min="30" max="${PRICE_CEIL}" step="10" value="${ui.maxPrice ?? PRICE_CEIL}">
        <div class="range-labels"><span>R$ 30</span><b id="price-label">${money(ui.maxPrice ?? PRICE_CEIL)}</b></div>
      </div>

      <div class="filter-group">
        <h4>Outros</h4>
        <label class="check"><input type="checkbox" id="filter-promo" ${ui.promo ? "checked" : ""}><span>Só promoções</span></label>
        <label class="check"><input type="checkbox" id="filter-fav" ${ui.favOnly ? "checked" : ""}><span>Meus favoritos</span></label>
      </div>
    </aside>

    <div class="catalog-main">
      <div class="toolbar">
        <button class="btn btn-outline filter-toggle" data-toggle-filters>Filtros</button>
        <span class="result-count">${list.length} itens</span>
        <label class="sort">
          Ordenar por
          <select id="catalog-sort">
            <option value="relevance" ${ui.sort === "relevance" ? "selected" : ""}>Relevância</option>
            <option value="new" ${ui.sort === "new" ? "selected" : ""}>Novidades</option>
            <option value="price-asc" ${ui.sort === "price-asc" ? "selected" : ""}>Menor preço</option>
            <option value="price-desc" ${ui.sort === "price-desc" ? "selected" : ""}>Maior preço</option>
            <option value="rating" ${ui.sort === "rating" ? "selected" : ""}>Melhor avaliados</option>
            <option value="off" ${ui.sort === "off" ? "selected" : ""}>Maior desconto</option>
            <option value="name" ${ui.sort === "name" ? "selected" : ""}>Nome A–Z</option>
          </select>
        </label>
      </div>

      ${grid(shown)}

      ${list.length > ui.shown
        ? `<div class="load-more-wrap"><button class="btn btn-pine" data-loadmore>Carregar mais produtos (${list.length - ui.shown})</button></div>`
        : list.length
          ? `<div class="load-more-wrap end-note">✦ Você viu todos os ${list.length} produtos</div>`
          : ""}
    </div>
  </div>`;
}

/* ============================================================
   PRODUCT
   ============================================================ */
function renderProduct(id) {
  const p = byId(id);
  if (!p) {
    $("#view").innerHTML = `<div class="wrap not-found"><h1>Produto não encontrado</h1><p>Talvez ele já tenha sido embalado para outra casa.</p><a class="btn btn-pine" href="#/catalogo">Ver a loja</a></div>`;
    return;
  }
  ui.qty = 1;
  ui.gallery = 0;
  rememberViewed(p.id);
  const wished = store.wish.includes(p.id);
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const specs = {
    "Árvores": [["Altura", "60 cm a 2,40 m conforme modelo"], ["Material", "PVC e metal"], ["Montagem", "Encaixe rápido, base inclusa"]],
    "Pisca-Pisca": [["Alimentação", "Bivolt, adaptador incluso"], ["Distância entre lâmpadas", "10 cm"], ["Uso", "Interno e externo protegido"]],
    "Enfeites": [["Material", "Vidro, metal e resina"], ["Acabamento", "Pintado à mão"], ["Uso", "Árvore, guirlanda e guirlanda de mesa"]],
    "Velas": [["Material", "Cera vegetal e essência"], ["Queima", "Aproximadamente 35 horas"], ["Pavio", "Algodão"]],
    "Mesa Posta": [["Material", "Porcelana e cerâmica"], ["Lavagem", "Pode ir à máquina"], ["Uso", "Micro-ondas com cuidado"]],
    "Papai Noel": [["Material", "Resina e tecido"], ["Altura", "30 cm a 45 cm"], ["Base", "Dourada numerada"]],
    "Jogos de Cama": [["Tecido", "Algodão 200 fios"], ["Peças", "4 a 6 conforme modelo"], ["Lavagem", "Máquina, ciclo delicado"]],
    "Presentes": [["Embalagem", "Caixa premium inclusa"], ["Garantia", "30 dias contra defeito"], ["Troca", "Em até 30 dias"]],
  }[p.cat] || [["Garantia", "30 dias"], ["Troca", "Em até 30 dias"]];

  const galSrc = productImgPath(p);
  const galSm = galSrc.replace(/\.webp$/, "-sm.webp");

  $("#view").innerHTML = `
  <div class="wrap">
    <nav class="breadcrumb product-breadcrumb">
      <a href="#/">Início</a><span>/</span>
      <a href="#/catalogo">Loja</a><span>/</span>
      <a href="#/catalogo/${p.category ? p.category.slug : ""}">${esc(p.cat)}</a><span>/</span>
      <span>${esc(p.name)}</span>
    </nav>

    <div class="product-layout">
      <div class="gallery">
        <div class="gallery-main">
          ${p.off >= 25 ? `<span class="badge">−${p.off}%</span>` : p.isNew ? `<span class="badge pine">Novidade</span>` : ""}
          <img id="gallery-img" class="gal gal-0" src="${galSrc}" srcset="${galSm} 480w, ${galSrc} 900w" sizes="(max-width: 900px) 100vw, 520px" alt="${esc(p.name)}" width="900" height="900" loading="eager" decoding="async" ${FALLBACK_ATTR}>
          <button class="wish gallery-wish ${wished ? "on" : ""}" data-wish="${p.id}" aria-label="Favoritar">
            <svg viewBox="0 0 24 24" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          </button>
        </div>
        <div class="gallery-thumbs">
          ${[0, 1, 2].map((i) => `<button class="thumb ${i === 0 ? "active" : ""}" data-gal="${i}" aria-label="Vista ${i + 1}"><img class="gal gal-${i}" src="${galSm}" alt="" loading="lazy" decoding="async"></button>`).join("")}
        </div>
      </div>

      <div class="product-info">
        <div class="card-cat">${esc(p.cat)}</div>
        <h1>${esc(p.name)}</h1>
        <div class="stars big">${starsMarkup(p.rating, p.reviews)}</div>

        <div class="product-price">
          ${p.old > p.price ? `<span class="old">${money(p.old)}</span>` : ""}
          <span class="price">${money(p.price)}</span>
          <span class="pix-line">${money(p.price * 0.95)} no PIX (5% off) ou 10x ${money(p.price / 10)} sem juros</span>
        </div>

        <p class="product-desc">${esc(p.desc)}</p>

        <div class="stock ${p.stock <= 8 ? "low" : ""}">
          <span class="dot"></span>
          ${p.stock <= 8 ? `Últimas ${p.stock} unidades` : "Em estoque · pronto para enviar"}
        </div>

        <div class="buy-row">
          <div class="qty" aria-label="Quantidade">
            <button data-qminus aria-label="Diminuir">−</button>
            <span id="qty-val">1</span>
            <button data-qplus aria-label="Aumentar">+</button>
          </div>
          <button class="btn btn-pine btn-add-main" data-add="${p.id}" data-dynamic-qty="1">Adicionar à sacola</button>
          <button class="btn btn-gold btn-buy" data-buy="${p.id}">Comprar agora</button>
        </div>

        <div class="buy-bar-mobile">
          <div class="bbm-price"><small>no PIX</small><b>${money(p.price * 0.95)}</b></div>
          <button class="btn btn-gold" data-buy="${p.id}">Comprar agora</button>
        </div>

        <div class="ship-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          <div><b>Frete grátis acima de R$ 199</b><small>Enviamos para todo o Brasil · troca em 30 dias</small></div>
        </div>

        <div class="accordion">
          <details open>
            <summary>Descrição</summary>
            <p>${esc(p.desc)} Peça da coleção Natal Encantado, pensada para durar muitas temporadas e encher a casa de aconchego.</p>
          </details>
          <details>
            <summary>Detalhes do produto</summary>
            <ul class="spec-list">${specs.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join("")}</ul>
          </details>
          <details>
            <summary>Entrega e troca</summary>
            <p>Enviamos em até 2 dias úteis. Frete grátis em compras acima de R$ 199 para todo o Brasil. Troca ou devolução em até 30 dias.</p>
          </details>
        </div>
      </div>
    </div>

    ${related.length ? `<section class="section related-section">
      ${sectionHead("Combina com", "Você também vai gostar", `#/catalogo/${p.category ? p.category.slug : ""}`)}
      ${grid(related)}
    </section>` : ""}
  </div>`;
}

/* ============================================================
   CART DRAWER
   ============================================================ */
function renderCart() {
  updateCounters();
  const body = $("#cart-body");
  if (!body) return;
  const entries = cartEntries();

  const waLink = $("#wa-cart-link");
  if (!entries.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p>Sua sacola está vazia.</p>
        <small>Adicione um enfeite e comece a montar seu Natal.</small>
        <a href="#/catalogo" class="btn btn-pine" style="margin-top:18px" data-close-cart>Ver a loja</a>
      </div>`;
    $("#cart-footer").style.display = "none";
    if (waLink) waLink.hidden = true;
    return;
  }

  body.innerHTML = entries.map(({ product: p, qty }) => `
    <div class="cart-item">
      <button class="cart-thumb" data-open="${p.id}" aria-label="Ver ${esc(p.name)}">${imgTag(p, { alt: "", sizes: "68px" })}</button>
      <div class="cart-info">
        <h4 data-open="${p.id}">${esc(p.name)}</h4>
        <div class="cp">${money(p.price)}</div>
        <div class="qty small">
          <button data-qty="${p.id}" data-delta="-1" aria-label="Menos">−</button>
          <span>${qty}</span>
          <button data-qty="${p.id}" data-delta="1" aria-label="Mais">+</button>
        </div>
      </div>
      <div class="cart-side">
        <div class="cart-line-total">${money(p.price * qty)}</div>
        <button class="cart-remove" data-remove="${p.id}">remover</button>
      </div>
    </div>`).join("");

  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  $("#cart-subtotal").textContent = money(sub);
  $("#cart-shipping").textContent = ship === 0 ? "Grátis" : money(ship);
  $("#cart-total").textContent = money(sub + ship);

  const note = $("#ship-note");
  note.style.display = "block";
  const pct = Math.min(100, (sub / FREE_SHIP) * 100);
  note.innerHTML = `<span>${sub < FREE_SHIP ? `Faltam ${money(FREE_SHIP - sub)} para o frete grátis` : "Você ganhou frete grátis ✦"}</span>
    <span class="ship-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>`;
  $("#cart-footer").style.display = "block";

  if (waLink) {
    const items = entries.map(({ product: p, qty }) => `• ${qty}x ${p.name} — ${money(p.price * qty)}`).join("\n");
    const url = whatsappUrl(`Olá, Natal Encantado! Tenho interesse nestes itens:\n\n${items}\n\nSubtotal: ${money(sub)}`);
    waLink.href = url || "#";
    waLink.hidden = !url;
  }
}

/* ---------------- drawer / modal ---------------- */
const overlay = () => $("#overlay");
function openDrawer() {
  renderCart();
  $("#cart-drawer").classList.add("open");
  overlay().classList.add("show");
  document.body.classList.add("no-scroll");
}
function closeDrawer() {
  const d = $("#cart-drawer");
  if (!d) return;
  d.classList.remove("open");
  if (!isModalOpen()) {
    overlay().classList.remove("show");
    document.body.classList.remove("no-scroll");
  }
}
function isModalOpen() { return $("#checkout")?.classList.contains("open"); }
function openCheckout() {
  if (!cartEntries().length) { toast("Sua sacola está vazia"); return; }
  closeDrawer();
  pendingPix = null;
  pendingOrderId = orderCode();
  payMethod = pixConfigured() ? "pix" : "whatsapp";
  $("#checkout").classList.add("open");
  overlay().classList.add("show");
  document.body.classList.add("no-scroll");
  goStep(1);
}
function closeCheckout() {
  const m = $("#checkout");
  if (!m) return;
  m.classList.remove("open");
  overlay().classList.remove("show");
  document.body.classList.remove("no-scroll");
}

/* ============================================================
   CHECKOUT
   ============================================================ */
let payMethod = "pix";
let lastOrder = null;
let pendingPix = null;
let pendingOrderId = null;

function goStep(n) {
  $$(".step").forEach((s) => s.classList.toggle("active", +s.dataset.step === n));
  $$("#step-dots .dot").forEach((d, i) => d.classList.toggle("on", i < n));
  if (n === 1) $("#step-summary").innerHTML = summaryMarkup({ withPix: false });
  if (n === 2) renderPayment();
  if (n === 3) buildConfirmation();
  $("#checkout-panel").scrollTop = 0;
}

function summaryMarkup({ withPix = payMethod === "pix" } = {}) {
  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  const disc = withPix && pixConfigured() ? pixDiscount(sub) : 0;
  const total = sub + ship - disc;
  return `
    <div class="summary">
      <div class="srow"><span>Subtotal (${cartCount()} ${cartCount() === 1 ? "item" : "itens"})</span><span>${money(sub)}</span></div>
      <div class="srow"><span>Frete</span><span>${ship === 0 ? "Grátis" : money(ship)}</span></div>
      ${disc > 0 ? `<div class="srow discount"><span>Desconto PIX (5%)</span><span>− ${money(disc)}</span></div>` : ""}
      <div class="srow total"><span>Total</span><span>${money(total)}</span></div>
    </div>`;
}

function payLabel() {
  if (payMethod === "pix") return pixConfigured() ? "PIX (5% de desconto)" : "PIX (não configurado)";
  if (payMethod === "card") return gatewayConfigured() ? "Cartão de crédito" : "Cartão de crédito (indisponível)";
  return "Combinar pelo WhatsApp";
}

function renderPayment() {
  const pixOn = pixConfigured();
  const cardOn = gatewayConfigured();
  if (payMethod === "pix" && !pixOn) payMethod = whatsappPhone() ? "whatsapp" : "card";
  if (payMethod === "card" && !cardOn) payMethod = pixOn ? "pix" : "whatsapp";

  const pixOpt = $("#pay-opt-pix");
  const cardOpt = $("#pay-opt-card");
  const waOpt = $("#pay-opt-whatsapp");
  if (pixOpt) {
    pixOpt.disabled = !pixOn;
    pixOpt.classList.toggle("off", !pixOn);
    const s = pixOpt.querySelector("small");
    if (s) s.textContent = pixOn ? "Aprovação imediata · 5% OFF" : "Configure a chave PIX em config.js";
  }
  if (cardOpt) {
    cardOpt.disabled = !cardOn;
    cardOpt.classList.toggle("off", !cardOn);
    const s = cardOpt.querySelector("small");
    if (s) s.textContent = cardOn ? "Em até 12x sem juros" : "Indisponível · combine pelo WhatsApp";
  }
  if (waOpt) waOpt.disabled = !whatsappPhone();

  $$(".pay-opt").forEach((o) => o.classList.toggle("sel", o.dataset.pay === payMethod));
  $("#pay-summary").innerHTML = summaryMarkup();
  $("#pay-pix").style.display = payMethod === "pix" ? "block" : "none";
  $("#pay-card").style.display = payMethod === "card" ? "block" : "none";
  if (payMethod === "pix") {
    if (!pendingPix) pendingPix = pixPayload();
    buildPix();
  }
  if (payMethod === "card") fillInstallments();
}

function markInvalid(id, bad) {
  const el = $("#" + id);
  if (!el) return !bad;
  el.classList.toggle("invalid", bad);
  const field = el.closest(".field");
  if (field) field.classList.toggle("invalid", bad);
  return !bad;
}
const fieldValue = (id) => ($("#" + id)?.value || "").trim();

function validateAddress() {
  let ok = true;
  const rules = [
    ["nome", (v) => v.split(/\s+/).length >= 2 && v.length >= 5],
    ["email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)],
    ["tel", (v) => v.replace(/\D/g, "").length >= 10],
    ["cep", (v) => v.replace(/\D/g, "").length === 8],
    ["endereco", (v) => v.length >= 5],
    ["numero", (v) => v.length >= 1],
    ["bairro", (v) => v.length >= 2],
    ["cidade", (v) => v.length >= 2],
    ["uf", (v) => /^[A-Z]{2}$/.test(v)],
  ];
  for (const [id, test] of rules) {
    const valid = test(fieldValue(id));
    markInvalid(id, !valid);
    if (!valid) ok = false;
  }
  return ok;
}

function luhnValid(num) {
  let sum = 0;
  let dbl = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let d = Number(num[i]);
    if (dbl) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
    dbl = !dbl;
  }
  return num.length >= 13 && sum % 10 === 0;
}

function validateCard() {
  let ok = true;
  const num = fieldValue("card-num").replace(/\D/g, "");
  ok = markInvalid("card-num", !luhnValid(num)) && ok;
  ok = markInvalid("card-name", fieldValue("card-name").split(/\s+/).length < 2) && ok;
  ok = markInvalid("card-exp", !/^(0[1-9]|1[0-2])\/\d{2}$/.test(fieldValue("card-exp"))) && ok;
  ok = markInvalid("card-cvv", fieldValue("card-cvv").length < 3) && ok;
  return ok;
}

function submitAddress() {
  if (!validateAddress()) {
    toast("Confira os campos destacados");
    $("#checkout-panel").scrollTop = 0;
    return;
  }
  goStep(2);
}

function submitPayment() {
  if (payMethod === "card" && !validateCard()) {
    toast("Confira os dados do cartão");
    return;
  }
  if (payMethod === "pix" && !pixConfigured()) {
    toast("PIX ainda não configurado pela loja");
    return;
  }
  if (payMethod === "whatsapp" && !whatsappPhone()) {
    toast("WhatsApp da loja não configurado");
    return;
  }
  const name = fieldValue("nome");
  const address = `${fieldValue("endereco")}, ${fieldValue("numero")}${fieldValue("complemento") ? " · " + fieldValue("complemento") : ""} — ${fieldValue("bairro")}, ${fieldValue("cidade")}/${fieldValue("uf")} · CEP ${fieldValue("cep")}`;
  const id = pendingOrderId || (pendingOrderId = orderCode());
  lastOrder = { id, name, address, pixCode: payMethod === "pix" ? (pendingPix || pixPayload()) : "" };
  goStep(3);
}

function finishOrder() {
  store.cart = {};
  renderCart();
  updateCounters();
  closeCheckout();
  toast("Tudo pronto. Feliz Natal! ✦");
  lastOrder = null;
  pendingPix = null;
  pendingOrderId = null;
  goStep(1);
  $$("#checkout input").forEach((i) => (i.value = ""));
}

/* ---------------- PIX ---------------- */
function orderCode() {
  return `NE${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1e4).toString().padStart(4, "0")}`;
}

/* BR Code (EMV) com CRC16-CCITT */
function tlv(id, value) {
  const v = String(value);
  return id + String(v.length).padStart(2, "0") + v;
}
function crc16(str) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
function asciiText(s) {
  return String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, "")
    .toUpperCase()
    .trim();
}
function pixPayload() {
  const key = String(CFG.pixKey || "").trim();
  if (!key) return "";
  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  const total = (sub + ship - pixDiscount(sub)).toFixed(2);
  const name = asciiText(CFG.pixName || "NATAL ENCANTADO").slice(0, 25) || "NATAL ENCANTADO";
  const city = asciiText(CFG.pixCity || "SAO PAULO").slice(0, 15) || "SAO PAULO";
  const txid = (pendingOrderId || orderCode()).replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";
  const merchant = tlv("00", "BR.GOV.BCB.PIX") + tlv("01", key);
  const payload =
    tlv("00", "01") +
    tlv("26", merchant) +
    tlv("52", "0000") +
    tlv("53", "986") +
    tlv("54", total) +
    tlv("58", "BR") +
    tlv("59", name) +
    tlv("60", city) +
    tlv("62", tlv("05", txid)) +
    "6304";
  return payload + crc16(payload);
}
function buildPix() {
  const code = lastOrder?.pixCode || pendingPix || pixPayload();
  const input = $("#pix-code");
  if (input) input.value = code;
  const note = $("#pix-note");
  if (note) {
    note.textContent = code
      ? "Pague com o QR Code ou copie o código. A loja confirma o pagamento pelo WhatsApp."
      : "PIX ainda não configurado pela loja. Fale com a gente pelo WhatsApp para combinar o pagamento.";
  }
  drawQr($("#pix-qr"), code);
}
function drawQr(canvas, text) {
  if (!canvas || !text) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const px = 290;
  canvas.width = canvas.height = px;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, px, px);
  if (typeof qrcode !== "function") return;
  let qr;
  try {
    qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
  } catch {
    return;
  }
  const count = qr.getModuleCount();
  const margin = 4;
  const cell = Math.max(2, Math.floor(px / (count + margin * 2)));
  const size = cell * (count + margin * 2);
  const origin = Math.floor((px - size) / 2) + margin * cell;
  ctx.fillStyle = "#07251d";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) ctx.fillRect(origin + c * cell, origin + r * cell, cell, cell);
    }
  }
}

/* ---------------- card installments ---------------- */
function fillInstallments() {
  const sub = cartSubtotal();
  const total = sub + shippingFor(sub);
  const sel = $("#card-inst");
  if (!sel) return;
  sel.innerHTML = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    return `<option value="${n}">${n}x de ${money(total / n)} sem juros</option>`;
  }).join("");
}

/* ---------------- CEP ---------------- */
async function lookupCep() {
  const cep = fieldValue("cep").replace(/\D/g, "");
  if (cep.length !== 8) return;
  const hint = $("#cep-hint");
  if (hint) hint.textContent = "Buscando endereço…";
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await res.json();
    if (data.erro) throw new Error("not found");
    $("#endereco").value = data.logradouro || "";
    $("#bairro").value = data.bairro || "";
    $("#cidade").value = data.localidade || "";
    $("#uf").value = data.uf || "";
    if (hint) hint.textContent = "Endereço preenchido automaticamente.";
    $("#numero").focus();
  } catch {
    if (hint) hint.textContent = "Não foi possível buscar o CEP. Preencha manualmente.";
  }
}

/* ---------------- confirmation ---------------- */
function orderMessage() {
  const items = cartEntries().map(({ product, qty }) => `• ${qty}x ${product.name} — ${money(product.price * qty)}`).join("\n");
  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  const disc = payMethod === "pix" && pixConfigured() ? pixDiscount(sub) : 0;
  const total = sub + ship - disc;
  const lines = [
    `Olá, Natal Encantado! Quero finalizar o pedido ${lastOrder?.id || ""}.`,
    "",
    items,
    "",
    `Subtotal: ${money(sub)}`,
    `Frete: ${ship ? money(ship) : "Grátis"}`,
    ...(disc ? [`Desconto PIX: -${money(disc)}`] : []),
    `Total: ${money(total)}`,
    "",
    `Cliente: ${lastOrder?.name || ""}`,
    `Entrega: ${lastOrder?.address || ""}`,
    `Pagamento: ${payLabel()}`,
  ];
  return lines.join("\n");
}

function buildConfirmation() {
  const sub = cartSubtotal();
  const ship = shippingFor(sub);
  const disc = payMethod === "pix" && pixConfigured() ? pixDiscount(sub) : 0;
  const total = sub + ship - disc;
  $("#order-details").innerHTML = `
    <div class="orow"><span>Pedido</span><b>${lastOrder.id}</b></div>
    <div class="orow"><span>Itens</span><b>${cartCount()} produtos</b></div>
    <div class="orow"><span>Entrega</span><b>${lastOrder.name}<br>${lastOrder.address}</b></div>
    <div class="orow"><span>Pagamento</span><b>${payLabel()}</b></div>
    <div class="orow total"><span>Total</span><b>${money(total)}</b></div>`;

  const showPix = payMethod === "pix" && pixConfigured() && lastOrder.pixCode;
  $("#success-pix").style.display = showPix ? "block" : "none";
  if (showPix) {
    $("#pix-code-final").value = lastOrder.pixCode;
    drawQr($("#pix-qr-final"), lastOrder.pixCode);
  }

  const wa = $("#send-wa");
  if (wa) {
    const url = whatsappUrl(orderMessage());
    wa.href = url;
    wa.hidden = !url;
  }
}

/* ============================================================
   SEARCH SUGGESTIONS
   ============================================================ */
function hideSuggest() {
  const s = $("#search-suggest");
  if (s) { s.hidden = true; s.innerHTML = ""; }
}
function showSuggest(q) {
  const s = $("#search-suggest");
  if (!s) return;
  const list = PRODUCTS.filter((p) => matchesSearch(p, q)).slice(0, 6);
  if (!list.length || q.trim().length < 2) { hideSuggest(); return; }
  s.innerHTML = list.map((p) => `
    <a href="#/produto/${p.id}" class="suggest-item">
      <span class="suggest-thumb">${imgTag(p, { alt: "", sizes: "42px" })}</span>
      <span><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${money(p.price)}</small></span>
    </a>`).join("") + `<a class="suggest-all" href="#/catalogo?q=${encodeURIComponent(q)}">Ver todos os resultados →</a>`;
  s.hidden = false;
}

/* ============================================================
   COUNTDOWN / REVEAL
   ============================================================ */
function startCountdown() {
  if (countdownTimer) clearInterval(countdownTimer);
  const target = new Date("2026-12-25T00:00:00");
  const tick = () => {
    const diff = target - new Date();
    if (diff <= 0) return;
    const el = (id) => document.getElementById(id);
    if (!el("cd-days")) return;
    el("cd-days").textContent = Math.floor(diff / 864e5);
    el("cd-hours").textContent = String(Math.floor((diff % 864e5) / 36e5)).padStart(2, "0");
    el("cd-mins").textContent = String(Math.floor((diff % 36e5) / 6e4)).padStart(2, "0");
    el("cd-secs").textContent = String(Math.floor((diff % 6e4) / 1e3)).padStart(2, "0");
  };
  tick();
  countdownTimer = setInterval(tick, 1000);
}

let revealIO = null;
function initReveal() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("on"));
    return;
  }
  if (revealIO) revealIO.disconnect();
  revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("on"); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  $$(".reveal").forEach((el) => revealIO.observe(el));
}

/* ============================================================
   SNOW
   ============================================================ */
function snow() {
  const canvas = $("#snow");
  if (!canvas) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let flakes;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: Math.min(110, Math.floor(innerWidth / 14)) }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 2.2 + 0.4,
      s: Math.random() * 0.7 + 0.2,
      d: Math.random() * Math.PI * 2,
      o: Math.random() * 0.4 + 0.25,
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "#fff";
    for (const f of flakes) {
      ctx.globalAlpha = f.o;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.s;
      f.d += 0.01;
      f.x += Math.sin(f.d) * 0.4;
      if (f.y > innerHeight) { f.y = -6; f.x = Math.random() * innerWidth; }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };
  addEventListener("resize", resize);
  resize();
  draw();
}

/* ============================================================
   MASKS
   ============================================================ */
const maskCep = (v) => v.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
function maskTel(v) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 10) return d.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "");
  return d.replace(/^(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "");
}
const maskCard = (v) => v.replace(/\D/g, "").slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ");
function maskExp(v) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
}

/* ============================================================
   EVENTS
   ============================================================ */
function bindStatic() {
  $("#cart-open")?.addEventListener("click", openDrawer);
  $("#cart-close")?.addEventListener("click", closeDrawer);
  $("#overlay")?.addEventListener("click", () => { closeDrawer(); closeCheckout(); });
  $("#checkout-start")?.addEventListener("click", openCheckout);
  $("#checkout-close")?.addEventListener("click", closeCheckout);
  $("#checkout-close-2")?.addEventListener("click", closeCheckout);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); closeCheckout(); hideSuggest(); }
  });
  $("#to-payment")?.addEventListener("click", submitAddress);
  $("#back-to-address")?.addEventListener("click", () => goStep(1));
  $("#to-confirm")?.addEventListener("click", submitPayment);
  $("#finish-order")?.addEventListener("click", finishOrder);

  $$(".pay-opt").forEach((opt) => opt.addEventListener("click", () => {
    payMethod = opt.dataset.pay;
    renderPayment();
  }));

  $$("[data-copy-pix]").forEach((btn) => btn.addEventListener("click", async () => {
    const input = $("#" + btn.dataset.copyPix);
    try {
      await navigator.clipboard.writeText(input.value);
      toast("Código PIX copiado");
    } catch {
      input.select();
      document.execCommand("copy");
      toast("Código PIX copiado");
    }
  }));

  $("#cep")?.addEventListener("blur", lookupCep);
  $("#cep")?.addEventListener("input", (e) => (e.target.value = maskCep(e.target.value)));
  $("#tel")?.addEventListener("input", (e) => (e.target.value = maskTel(e.target.value)));
  $("#card-num")?.addEventListener("input", (e) => {
    e.target.value = maskCard(e.target.value);
    $("#pv-num").textContent = e.target.value || "•••• •••• •••• ••••";
  });
  $("#card-name")?.addEventListener("input", (e) => {
    $("#pv-name").textContent = e.target.value.toUpperCase() || "SEU NOME";
  });
  $("#card-exp")?.addEventListener("input", (e) => {
    e.target.value = maskExp(e.target.value);
    $("#pv-exp").textContent = e.target.value || "MM/AA";
  });
  $("#uf")?.addEventListener("input", (e) => (e.target.value = e.target.value.toUpperCase().slice(0, 2)));

  $("#search-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#search-input").value.trim();
    hideSuggest();
    go(q ? `#/catalogo?q=${encodeURIComponent(q)}` : "#/catalogo");
  });
  $("#search-input")?.addEventListener("input", (e) => showSuggest(e.target.value));
  $("#search-input")?.addEventListener("focus", (e) => { if (e.target.value.trim()) showSuggest(e.target.value); });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#search-form")) hideSuggest();
  });
}

function bindDelegated() {
  document.addEventListener("click", (e) => {
    /* wishlist */
    const wish = e.target.closest("[data-wish]");
    if (wish) {
      const id = wish.dataset.wish;
      const list = store.wish;
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else list.push(id);
      store.wish = list;
      $$(`[data-wish="${id}"]`).forEach((b) => {
        b.classList.toggle("on", i < 0);
        const svg = b.querySelector("svg");
        if (svg) svg.setAttribute("fill", i < 0 ? "currentColor" : "none");
      });
      updateCounters();
      toast(i < 0 ? "Adicionado aos favoritos" : "Removido dos favoritos");
      return;
    }

    /* add to cart */
    const add = e.target.closest("[data-add]");
    if (add) {
      const qty = add.dataset.dynamicQty ? ui.qty : Number(add.dataset.qty || 1);
      addToCart(add.dataset.add, qty);
      if (add.classList.contains("quick-add")) {
        add.textContent = "Adicionado ✓";
        setTimeout(() => (add.textContent = "Adicionar à sacola"), 1200);
      }
      return;
    }

    /* buy now */
    const buy = e.target.closest("[data-buy]");
    if (buy) {
      addToCart(buy.dataset.buy, ui.qty);
      openDrawer();
      return;
    }

    /* qty on product page */
    if (e.target.closest("[data-qplus]")) {
      ui.qty = Math.min(20, ui.qty + 1);
      const el = $("#qty-val"); if (el) el.textContent = ui.qty;
      return;
    }
    if (e.target.closest("[data-qminus]")) {
      ui.qty = Math.max(1, ui.qty - 1);
      const el = $("#qty-val"); if (el) el.textContent = ui.qty;
      return;
    }

    /* gallery */
    const g = e.target.closest("[data-gal]");
    if (g) {
      ui.gallery = Number(g.dataset.gal);
      const main = $("#gallery-img");
      if (main) main.className = `gal gal-${ui.gallery}`;
      $$(".gallery-thumbs .thumb").forEach((t) => t.classList.toggle("active", Number(t.dataset.gal) === ui.gallery));
      return;
    }

    /* cart quantity / remove */
    const q = e.target.closest("[data-qty]");
    if (q) { setQty(q.dataset.qty, (store.cart[q.dataset.qty] || 0) + Number(q.dataset.delta)); return; }
    const rm = e.target.closest("[data-remove]");
    if (rm) { removeItem(rm.dataset.remove); return; }

    /* navigate */
    const open = e.target.closest("[data-open]");
    if (open) { go(`#/produto/${open.dataset.open}`); return; }

    /* catalog controls */
    if (e.target.closest("[data-loadmore]")) { ui.shown += 12; renderCatalog(); initReveal(); return; }
    if (e.target.closest("[data-clear]")) {
      ui.cats.clear(); ui.maxPrice = null; ui.promo = false; ui.favOnly = false; ui.search = "";
      const si = $("#search-input"); if (si) si.value = "";
      renderCatalog(); initReveal(); return;
    }
    if (e.target.closest("[data-toggle-filters]")) {
      ui.filtersOpen = !ui.filtersOpen;
      $("#filters")?.classList.toggle("open", ui.filtersOpen);
      return;
    }
    if (e.target.closest("[data-close-cart]")) { closeDrawer(); return; }
  });

  document.addEventListener("change", (e) => {
    const cat = e.target.closest("[data-cat-filter]");
    if (cat) {
      if (cat.checked) ui.cats.add(cat.dataset.catFilter);
      else ui.cats.delete(cat.dataset.catFilter);
      ui.shown = 12;
      renderCatalog(); initReveal();
      return;
    }
    if (e.target.id === "catalog-sort") {
      ui.sort = e.target.value; ui.shown = 12;
      renderCatalog(); initReveal();
      return;
    }
    if (e.target.id === "filter-promo") {
      ui.promo = e.target.checked; ui.shown = 12;
      renderCatalog(); initReveal();
      return;
    }
    if (e.target.id === "filter-fav") {
      ui.favOnly = e.target.checked; ui.shown = 12;
      renderCatalog(); initReveal();
      return;
    }
    if (e.target.id === "price-range") {
      ui.maxPrice = Number(e.target.value) >= PRICE_CEIL ? null : Number(e.target.value);
      ui.shown = 12;
      renderCatalog(); initReveal();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "price-range") {
      const label = $("#price-label");
      if (label) label.textContent = money(Number(e.target.value));
    }
  });
}

/* ============================================================
   BOOT
   ============================================================ */
function applyConfig() {
  const wa = whatsappUrl();
  const waIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.2-4.3-4-4.4-4.2-.1-.2-1-1.4-1-2.6 0-1.3.6-1.9.9-2.2.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.8 2.1 1.2 1.1 2.2 1.4 2.5 1.5.2.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.4.3.1.2.1.8-.1 1.4Z"/></svg>`;

  if (wa) {
    const a = document.createElement("a");
    a.className = "whatsapp-float";
    a.href = wa;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Falar no WhatsApp");
    a.innerHTML = waIcon;
    document.body.appendChild(a);

    const foot = $("#foot-whatsapp");
    if (foot) foot.href = wa;
    const foot2 = $("#foot-whatsapp-2");
    if (foot2) foot2.href = wa;
    const news = $("#newsletter-wa");
    if (news) news.href = whatsappUrl("Quero receber as ofertas do Natal Encantado");
  } else {
    ["#foot-whatsapp", "#foot-whatsapp-2", "#newsletter-wa"].forEach((sel) => {
      const el = $(sel);
      if (el) el.hidden = true;
    });
  }

  if (CFG.instagram) {
    const ig = $("#foot-instagram");
    if (ig) {
      ig.href = `https://instagram.com/${String(CFG.instagram).replace(/^@/, "")}`;
      ig.hidden = false;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("hashchange", renderRoute);
  applyConfig();
  bindStatic();
  bindDelegated();
  snow();
  renderRoute();
  updateCounters();
});
