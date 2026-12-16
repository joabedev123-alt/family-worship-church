// Gerador estático — Family Worship Church
// Uso:  node build/build.mjs   (gera HTML, sitemap, robots, bundles em /site)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");
const require = createRequire(import.meta.url);
const C = require(path.join(site, "assets/js/config.js"));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const A = C.address;
const addrLine = `${A.street}, ${A.city}, ${A.state} ${A.zipCode}, ${A.country}`;
const mapsQ = encodeURIComponent(addrLine);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQ}`;
const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQ}`;
const mapsEmbed = `https://www.google.com/maps?q=${mapsQ}&output=embed`;
const SITE = C.siteUrl ? C.siteUrl.replace(/\/$/, "") : null;

const NAV = [
  ["index.html", "Home", "home"], ["quem-somos.html", "Quem Somos", "quem"], ["nossa-visao.html", "Nossa Visão", "visao"],
  ["ministerios.html", "Ministérios", "min"], ["cultos-e-eventos.html", "Cultos e Eventos", "cultos"],
  ["pedidos-de-oracao.html", "Pedidos de Oração", "oracao"], ["ofertas.html", "Ofertas", "ofertas"], ["contato.html", "Contato", "contato"],
];

/* ---------- SVGs decorativos ---------- */
const svgDefs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a3"/><stop offset=".25" stop-color="#e5b940"/><stop offset=".5" stop-color="#b47b0b"/><stop offset=".75" stop-color="#f4cb58"/><stop offset="1" stop-color="#9a650a"/></linearGradient>
<linearGradient id="gGoldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a650a"/><stop offset=".3" stop-color="#f4cb58"/><stop offset=".5" stop-color="#fff1a3"/><stop offset=".7" stop-color="#e5b940"/><stop offset="1" stop-color="#9a650a"/></linearGradient>
<linearGradient id="gGoldL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d4a52f" stop-opacity="0"/><stop offset=".35" stop-color="#c38b18"/><stop offset=".7" stop-color="#fff1a3"/><stop offset="1" stop-color="#986008"/></linearGradient>
<linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f7a3a"/><stop offset="1" stop-color="#0d3b1d"/></linearGradient>
</defs></svg>`;

const ornTL = `<svg class="hero-orn hero-orn--tl" viewBox="0 0 150 92" aria-hidden="true" focusable="false">
<path d="M0 92C2 52 38 14 150 3V15C74 21 22 52 15 92Z" fill="url(#gGold)"/>
<path d="M0 66C12 38 52 12 150 7V10C62 16 20 42 5 78Z" fill="url(#gGoldH)"/>
<path d="M0 42C14 24 56 6 150 1V4C60 9 22 26 0 52Z" fill="url(#gGold)" opacity=".85"/>
<path d="M2 90C5 56 40 20 150 8" fill="none" stroke="#fff6c8" stroke-width=".8" opacity=".8"/></svg>`;
const ornBL = `<svg class="hero-orn hero-orn--bl" viewBox="0 0 720 52" preserveAspectRatio="xMinYMax meet" aria-hidden="true" focusable="false">
<path d="M0 3C95 8 185 36 310 49L720 51L720 52L310 52C185 52 90 28 0 17Z" fill="url(#gGold)"/>
<path d="M0 9C100 14 190 40 320 50L720 51.5" fill="none" stroke="#fff3b0" stroke-width="1.2" opacity=".9"/>
<path d="M0 19C80 26 170 46 300 51" fill="none" stroke="#7a4d05" stroke-width=".8" opacity=".6"/></svg>`;
const ornB = `<svg class="hero-orn hero-orn--b" viewBox="0 0 1280 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
<path d="M0 22C220 34 460 40 700 40C940 40 1120 30 1280 8V40H0Z" fill="url(#gGoldH)"/>
<path d="M0 26C220 37 460 40 700 40C940 40 1120 32 1280 12" fill="none" stroke="#fff3b0" stroke-width="1.4"/></svg>`;
const leafPath = "M0 0C9-10 28-11 40-3C29 8 10 10 0 0Z";
const leaf = (cls = "hero-leaf") => `<svg class="${cls}" viewBox="0 0 340 40" aria-hidden="true" focusable="false">
<rect x="0" y="19" width="118" height="2.4" rx="1.2" fill="url(#gGoldL)"/><rect x="222" y="19" width="118" height="2.4" rx="1.2" fill="url(#gGoldL)" transform="translate(562 0) scale(-1 1)"/>
<g transform="translate(170 22)">
${["", "scale(-1 1)"].map((t) => `<g transform="${t}"><path d="${leafPath}" transform="translate(3 -2) rotate(-4) scale(1.15)" fill="url(#gLeaf)"/><path d="${leafPath}" transform="translate(3 2) rotate(26) scale(1)" fill="url(#gLeaf)"/><path d="${leafPath}" transform="translate(30 -6) rotate(-30) scale(.7)" fill="url(#gLeaf)"/></g>`).join("")}
<path d="M0 6L0 -4" stroke="#0d3b1d" stroke-width="1.6"/><path d="M0 -1C-4 -7 0 -13 0 -13C5 -9 4 -4 0 -1Z" fill="#2f6a33"/></g></svg>`;
const rule = `<div class="gold-rule" aria-hidden="true">${leaf("x").replace('<svg class="x" viewBox="0 0 340 40"', '<svg viewBox="110 0 120 40"').replace(/<rect[^>]*\/>/g, "")}</div>`;
const footWave = `<svg class="fw-footer__top" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
<path d="M0 0H1440V30C1100 70 760 8 420 40C260 55 120 50 0 28Z" fill="#002512"/>
<path d="M0 28C120 50 260 55 420 40C760 8 1100 70 1440 30" fill="none" stroke="url(#gGoldH)" stroke-width="4"/>
<path d="M0 34C120 56 260 61 420 46C760 14 1100 76 1440 36" fill="none" stroke="#f4cb58" stroke-width="1" opacity=".7"/></svg>`;

/* ---------- componentes ---------- */
const social = (base) => {
  const items = [["youtube", "bi-youtube", "YouTube"], ["instagram", "bi-instagram", "Instagram"], ["facebook", "bi-facebook", "Facebook"]];
  return items.map(([k, ic, n]) => C.social[k]
    ? `<a href="${esc(C.social[k])}" target="_blank" rel="noopener noreferrer" aria-label="${n}"><i class="bi ${ic}"></i></a>`
    : `<span role="img" aria-label="${n} (link em breve)"><i class="bi ${ic}"></i></span>`).join("");
};

const header = (b, key) => `
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<header class="fw-header">
  <div class="fw-header__inner page-shell">
    <div class="fw-header__pastors">
      <img src="${b}assets/images/pastors/pastores-header.webp" width="516" height="394" alt="Rev. Edimar Cabral e Lucelia Cabral, pastores da Family Worship Church" decoding="async">
      <div class="pastors-text"><p class="names">${esc(C.pastors.first)} e<br>${esc(C.pastors.second)}</p><span class="pastores-label">PASTORES</span></div>
    </div>
    <a class="fw-header__logo" href="${b}index.html" aria-label="Family Worship Church — página inicial">
      <img src="${b}assets/images/branding/logo-family-worship.webp" width="560" height="380" alt="Logotipo Family Worship Church" fetchpriority="high">
    </a>
    <div class="fw-header__right">
      <div class="fw-social">${social(b)}</div><span class="vdiv" aria-hidden="true"></span>
      <a class="btn-watch" href="${b}assista-online.html">Assista Online <i class="bi bi-play-fill" aria-hidden="true"></i></a>
      <button class="fw-menu-toggle d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#fwMenu" aria-controls="fwMenu" aria-label="Abrir menu"><i class="bi bi-list"></i></button>
    </div>
  </div>
  <div class="pastor-strip d-lg-none"><img src="${b}assets/images/pastors/pastores-header.webp" width="516" height="394" alt="" decoding="async"><p>${esc(C.pastors.first)} e<br>${esc(C.pastors.second)}<small>PASTORES</small></p></div>
</header>
<nav class="fw-nav" aria-label="Navegação principal"><ul>
${NAV.map(([h, l, k]) => `<li><a href="${b}${h}"${k === key ? ' aria-current="page"' : ""}>${l}</a></li>`).join("\n")}
</ul></nav>
<div class="offcanvas offcanvas-end fw-offcanvas" tabindex="-1" id="fwMenu" aria-labelledby="fwMenuLabel">
  <div class="offcanvas-header"><h2 class="offcanvas-title" id="fwMenuLabel">FAMILY WORSHIP CHURCH</h2><button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Fechar menu"></button></div>
  <div class="offcanvas-body"><ul>${NAV.map(([h, l, k]) => `<li><a href="${b}${h}"${k === key ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
  <li><a href="${b}assista-online.html"><i class="bi bi-play-circle-fill me-2 text-gold"></i>Assista Online</a></li></ul></div>
</div>`;

const infoBar = (b) => `
<section class="info-bar" aria-label="Informações da igreja"><div class="info-bar__inner page-shell">
  <a class="info-item" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" aria-label="Abrir endereço no Google Maps"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i><address class="info-addr">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address></a>
  <a class="info-item" href="${b}cultos-e-eventos.html"><i class="bi bi-calendar-event-fill" aria-hidden="true"></i><p class="info-serv">${esc(C.service.name)}<br>${esc(C.service.label)}</p></a>
  <a class="info-item info-join" href="${b}contato.html"><i class="bi bi-people-fill" aria-hidden="true"></i><p><strong>Participe</strong><span>Você e sua família são<br>muito bem-vindos!</span></p></a>
</div></section>`;

const footer = (b) => `
${footWave}
<footer class="fw-footer">
  <div class="fw-footer__grid">
    <div><a class="fw-footer__logo d-inline-block" href="${b}index.html"><img src="${b}assets/images/branding/logo-family-worship.webp" width="560" height="380" alt="Family Worship Church" loading="lazy"></a>
      <p class="mb-1"><strong>${esc(C.name)}</strong></p><p style="font-family:var(--font-editorial);font-style:italic">${esc(C.slogan)}</p></div>
    <div><h3>Igreja</h3><ul>${[["index.html", "Home"], ["quem-somos.html", "Quem Somos"], ["nossa-visao.html", "Nossa Visão"], ["ministerios.html", "Ministérios"], ["galeria.html", "Galeria"]].map(([h, l]) => `<li><a href="${b}${h}">${l}</a></li>`).join("")}</ul></div>
    <div><h3>Participe</h3><ul>${[["cultos-e-eventos.html", "Cultos e Eventos"], ["pedidos-de-oracao.html", "Pedidos de Oração"], ["assista-online.html", "Assista Online"], ["ofertas.html", "Ofertas"], ["contato.html", "Contato"]].map(([h, l]) => `<li><a href="${b}${h}">${l}</a></li>`).join("")}</ul></div>
    <div><h3>Informações</h3>
      <address class="mb-2">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address>
      <p class="mb-2">${esc(C.service.name)}<br>${esc(C.service.label)}</p>
      <p class="mb-0"><a href="${dirUrl}" target="_blank" rel="noopener noreferrer"><i class="bi bi-geo-alt-fill me-1"></i>Como chegar</a></p>
      <div class="social-row">${social(b)}</div></div>
  </div>
  <div class="fw-footer__bottom"><p>© <span data-year>2026</span> ${esc(C.name)} — Todos os direitos reservados. · <a href="${b}politica-de-privacidade.html">Política de Privacidade</a></p>
    <p>Produzida com 💚 por <a href="${esc(C.agency.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(C.agency.name)}</strong></a></p></div>
</footer>
<button class="back-top" type="button" aria-label="Voltar ao topo"><i class="bi bi-arrow-up"></i></button>`;

const btn = (href, label, kind = "green", icon = "") => `<a class="btn-fw btn-fw--${kind}" href="${href}">${icon ? `<i class="bi ${icon}" aria-hidden="true"></i>` : ""}${label}</a>`;
const btnExt = (href, label, kind = "green", icon = "") => `<a class="btn-fw btn-fw--${kind}" href="${href}" target="_blank" rel="noopener noreferrer">${icon ? `<i class="bi ${icon}" aria-hidden="true"></i>` : ""}${label}</a>`;
const heading = (eyebrow, title, lead = "", cls = "") => `<div class="sec-head ${cls}">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ""}<h2 class="sec-title">${title}</h2>${rule}${lead ? `<p class="sec-lead">${lead}</p>` : ""}</div>`;
const slot = (icon, text) => `<div class="photo-slot" role="img" aria-label="${esc(text)}"><i class="bi ${icon}" aria-hidden="true"></i><span>${text}</span></div>`;
const crossPhoto = (b, alt = "") => `<img src="${b}assets/images/hero/cruz-nascer-do-sol.webp" width="618" height="526" alt="${alt}" loading="lazy" decoding="async">`;

const pageHero = (b, title, sub, crumbs, green = false) => `
<section class="page-hero${green ? " page-hero--green" : ""}">
  ${ornTL.replace("hero-orn hero-orn--tl", "orn-tl").replace('class="orn-tl"', 'class="orn-tl"')}
  <div class="page-hero__photo" aria-hidden="true">${crossPhoto(b)}</div>
  <div class="page-hero__inner"><div class="page-hero__text">
    <nav aria-label="Breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="${b}index.html">Home</a></li>${crumbs.map((c, i) => i === crumbs.length - 1 ? `<li class="breadcrumb-item active" aria-current="page">${c[0]}</li>` : `<li class="breadcrumb-item"><a href="${b}${c[1]}">${c[0]}</a></li>`).join("")}</ol></nav>
    <h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}
  </div></div>
</section>`;

const visitCta = (b) => `
<section class="sec sec--cream center"><div class="wrap reveal">
  ${heading("Venha nos visitar", "Você e sua família são muito bem-vindos!", `${esc(C.service.name)} · ${esc(C.service.label)}<br>${esc(A.street)}, ${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}`)}
  <div class="btn-row">${btnExt(dirUrl, "Como Chegar", "green", "bi-geo-alt-fill")}${btn(b + "contato.html", "Entre em Contato", "cream", "bi-envelope")}</div>
</div></section>`;

/* ---------- layout ---------- */
function layout({ file, base = "", key, title, desc, body, extraHead = "", jsonld = "" }) {
  const url = SITE ? `${SITE}/${file === "index.html" ? "" : file.replace(/\.html$/, "")}` : null;
  const ogImg = SITE ? `${SITE}/assets/images/hero/cruz-nascer-do-sol.webp` : null;
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#002512">
${url ? `<link rel="canonical" href="${url}">` : ""}
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${esc(C.name)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${url ? `<meta property="og:url" content="${url}">` : ""}${ogImg ? `<meta property="og:image" content="${ogImg}">` : ""}
<link rel="icon" href="${base}assets/images/branding/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/cinzel-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/playfair-display-normal.woff2" as="font" type="font/woff2" crossorigin>
${key === "home" ? `<link rel="preload" as="image" href="${base}assets/images/hero/cruz-nascer-do-sol.webp" fetchpriority="high">` : ""}
<link rel="stylesheet" href="${base}assets/vendor/bootstrap/bootstrap.min.css">
<link rel="stylesheet" href="${base}assets/vendor/bootstrap-icons/bootstrap-icons.min.css">
<link rel="stylesheet" href="${base}assets/css/site.min.css">
${extraHead}${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ""}
</head>
<body>
${svgDefs}
${header(base, key)}
<main id="conteudo">
${body}
</main>
${footer(base)}
<script src="${base}assets/vendor/bootstrap/bootstrap.bundle.min.js" defer></script>
<script src="${base}assets/js/site.min.js" defer></script>
</body>
</html>`;
}

const out = [];
const write = (rel, content) => { const p = path.join(site, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); out.push(rel); };

const churchLd = JSON.stringify({
  "@context": "https://schema.org", "@type": "Church", name: C.name, slogan: C.slogan,
  address: { "@type": "PostalAddress", streetAddress: A.street, addressLocality: A.city, addressRegion: "KS", postalCode: A.zipCode, addressCountry: "US" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: C.service.time, closes: "20:00" }],
  ...(SITE ? { url: SITE } : {}),
  sameAs: Object.values(C.social).filter(Boolean),
  ...(C.contact.email ? { email: C.contact.email } : {}), ...(C.contact.phone ? { telephone: C.contact.phone } : {}),
});

/* ================= HOME ================= */
const ministryTeaser = C.ministries.length
  ? `<div class="cards">${C.ministries.slice(0, 6).map((m) => minCard(m, "")).join("")}</div>`
  : `<div class="empty-state"><i class="bi bi-people" aria-hidden="true"></i>Os ministérios oficiais da igreja serão apresentados aqui em breve.</div>`;

function minCard(m, b) {
  return `<article class="fw-card">${m.photo ? `<img src="${b}${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : slot("bi-camera", "Fotografia do ministério")}
  <div class="fw-card__body"><h3>${esc(m.name)}</h3><p>${esc(m.summary || "")}</p><div class="mt-auto">${btn(`${b}ministerios/${esc(m.slug)}.html`, "Saiba mais", "cream", "bi-arrow-right")}</div></div></article>`;
}

const galleryBlock = (b, n = 6) => C.gallery.length
  ? `<div class="gallery-grid">${C.gallery.slice(0, n).map((g) => `<a href="${b}${esc(g.src)}" data-lightbox data-cat="${esc(g.category || "")}" data-alt="${esc(g.alt)}"><img src="${b}${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"></a>`).join("")}</div>`
  : `<div class="gallery-grid">${Array.from({ length: n }, () => slot("bi-camera", "Fotografia autorizada em breve")).join("")}</div>`;

const home = `
<section class="fw-hero" aria-label="Boas-vindas">
  <div class="fw-hero__inner page-shell">
    ${ornTL}
    <div class="hero-content">
      <p class="hero-welcome">WELCOME TO</p>
      <h1 class="hero-title" aria-label="Family Worship Church"><span class="hero-title-family">FAMILY</span><span class="hero-title-worship">WORSHIP</span><span class="hero-church">CHURCH</span></h1>
      ${leaf()}
      <p class="hero-tagline">Um lugar para adorar, crescer na fé<br>e viver em família.</p>
      <div class="hero-actions">
        <a class="btn-fw btn-fw--green" href="assista-online.html"><i class="bi bi-play-circle-fill" aria-hidden="true"></i>Assistir ao Culto Online</a>
        <a class="btn-fw btn-fw--cream" href="cultos-e-eventos.html"><i class="bi bi-calendar3" aria-hidden="true"></i>Ver Programação</a>
      </div>
    </div>
    <div class="hero-photo"><img src="assets/images/hero/cruz-nascer-do-sol.webp" width="618" height="526" alt="Cruz de madeira sobre as rochas ao nascer do sol, com montanhas ao fundo" fetchpriority="high" decoding="async"></div>
    ${ornBL}${ornB}
  </div>
</section>
${infoBar("")}

<section class="sec sec--cream" id="bem-vindo"><div class="wrap"><div class="split">
  <div class="reveal"><div class="frame-gold">${crossPhoto("", "Cruz ao nascer do sol — imagem provisória até a fotografia institucional ser enviada")}</div></div>
  <div class="reveal">
    <span class="eyebrow">Uma igreja para toda a família</span>
    <h2 class="sec-title">Seja bem-vindo à Family Worship Church.</h2>${rule}
    <p>Um lugar para compartilhar a fé, fortalecer relacionamentos e encontrar um ambiente de adoração e comunhão. Nossa igreja está de portas abertas para receber você e sua família.</p>
    <div class="btn-row">${btn("quem-somos.html", "Conheça Nossa Igreja", "green", "bi-arrow-right")}</div>
  </div></div></div></section>

<section class="sec sec--green" id="pastores"><div class="wrap"><div class="split split--rev">
  <div class="reveal"><div class="frame-gold"><div class="pastor-frame"><img src="assets/images/pastors/pastores-header.webp" width="516" height="394" alt="Rev. Edimar Cabral e Lucelia Cabral" loading="lazy"></div></div></div>
  <div class="reveal">
    <span class="eyebrow">Pastores</span>
    <h2 class="sec-title">Conheça nossos pastores.</h2>${rule}
    <p style="font-family:var(--font-editorial);font-size:1.6rem;line-height:1.4;margin:0 0 1rem">${esc(C.pastors.first)}<br>${esc(C.pastors.second)}</p>
    <div class="btn-row">${btn("quem-somos.html#pastores", "Conheça Nossa Liderança", "cream", "bi-arrow-right")}</div>
  </div></div></div></section>

<section class="sec sec--white" id="visao"><div class="wrap center reveal">
  ${heading("Nossa visão", "Adorar, crescer na fé e viver em família.")}
  <div class="pillars"><div class="pillar"><i class="bi bi-music-note-beamed" aria-hidden="true"></i><h3>Adorar</h3></div><div class="pillar"><i class="bi bi-book" aria-hidden="true"></i><h3>Crescer na fé</h3></div><div class="pillar"><i class="bi bi-heart" aria-hidden="true"></i><h3>Viver em família</h3></div></div>
  <div class="btn-row">${btn("nossa-visao.html", "Conheça Nossa Visão", "green", "bi-arrow-right")}</div>
</div></section>

<section class="sec sec--cream2" id="ministerios"><div class="wrap center reveal">
  ${heading("Ministérios", "Encontre seu lugar em nossa comunidade.")}
  ${ministryTeaser}
  <div class="btn-row">${btn("ministerios.html", "Conheça Nossos Ministérios", "green", "bi-arrow-right")}</div>
</div></section>

<section class="sec sec--cream" id="cultos"><div class="wrap"><div class="split">
  <div class="reveal service-card">
    <div class="cal-visual" aria-hidden="true"><b>DOM</b><span>6:30</span><small>PM</small></div>
    <h3>${esc(C.service.name)}</h3><div class="time">${esc(C.service.label)}</div>
    <address>${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}</address>
    <p class="small mb-0" style="opacity:.85">Próximo culto: <span data-next-service>domingo, 6:30 PM</span></p>
  </div>
  <div class="reveal">
    <span class="eyebrow">Cultos e eventos</span>
    <h2 class="sec-title">Participe dos nossos cultos.</h2>${rule}
    <p>Todos os domingos nos reunimos para adorar juntos. Quando houver novos eventos, eles serão divulgados nesta página.</p>
    <div class="btn-row">${btn("cultos-e-eventos.html", "Ver Programação", "green", "bi-calendar3")}${btnExt(dirUrl, "Como Chegar", "cream", "bi-geo-alt-fill")}</div>
  </div></div></div></section>

<section class="sec sec--green" id="online"><div class="wrap center reveal">
  ${heading("Assista online", "Adore conosco de onde estiver.")}
  ${C.youtube.featuredVideoId ? `<div class="video-box" data-yt="${esc(C.youtube.featuredVideoId)}"><button class="btn-fw btn-fw--green" type="button"><i class="bi bi-play-circle-fill"></i>Reproduzir</button></div>`
    : `<div class="video-box"><div class="placeholder"><i class="bi bi-play-circle" aria-hidden="true"></i><strong style="font-family:var(--font-editorial);font-size:1.3rem">Nossas transmissões oficiais aparecerão aqui</strong><span>Próximo culto: ${esc(C.service.label)}</span></div></div>`}
  <div class="btn-row">${btn("assista-online.html", "Assistir ao Culto Online", "green", "bi-play-circle-fill")}</div>
</div></section>

<section class="sec sec--cream" id="oracao"><div class="wrap"><div class="split split--rev">
  <div class="reveal"><div class="frame-gold">${crossPhoto("", "Cruz ao nascer do sol")}</div></div>
  <div class="reveal">
    <span class="eyebrow">Pedidos de oração</span>
    <h2 class="sec-title">Como podemos orar por você?</h2>${rule}
    <p>Compartilhe seu pedido de oração com nossa equipe. Queremos caminhar juntos em fé, esperança e comunhão.</p>
    <div class="btn-row">${btn("pedidos-de-oracao.html", "Enviar Pedido de Oração", "green", "bi-heart")}</div>
  </div></div></div></section>

<section class="sec sec--white" id="ofertas"><div class="wrap center reveal">
  ${heading("Ofertas", "Generosidade que fortalece nossa missão.", "Contribuir é um ato voluntário, feito com alegria e gratidão. Cada gesto de generosidade ajuda a sustentar a obra e o cuidado com as famílias.")}
  <div class="btn-row">${btn("ofertas.html", "Conheça as Formas de Contribuir", "green", "bi-arrow-right")}</div>
</div></section>

<section class="sec sec--cream2" id="galeria"><div class="wrap center reveal">
  ${heading("Galeria", "Momentos que compartilhamos em família.")}
  ${galleryBlock("")}
  <div class="btn-row">${btn("galeria.html", "Ver Galeria Completa", "green", "bi-images")}</div>
</div></section>

<section class="sec sec--cream center" id="visite"><div class="wrap reveal">
  ${heading("Venha nos visitar", "Você e sua família são muito bem-vindos!")}
  <div class="split text-start">
    <div><ul class="contact-list">
      <li><i class="bi bi-geo-alt-fill"></i><address class="m-0">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address></li>
      <li><i class="bi bi-clock"></i><span>${esc(C.service.name)}<br>${esc(C.service.label)}</span></li></ul>
      <div class="btn-row">${btnExt(dirUrl, "Como Chegar", "green", "bi-geo-alt-fill")}${btn("contato.html", "Entre em Contato", "cream", "bi-envelope")}</div></div>
    <iframe class="map-embed" title="Mapa — ${esc(C.name)}" src="${mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div></div></section>`;

write("index.html", layout({
  file: "index.html", key: "home", title: "Family Worship Church | Igreja em Olathe, Kansas",
  desc: "Conheça a Family Worship Church em Olathe, Kansas. Um lugar para adorar, crescer na fé e viver em família. Culto de Celebração aos domingos, às 6:30 PM.",
  body: home, jsonld: churchLd,
}));

/* ================= PÁGINAS INTERNAS ================= */
const pending = (t) => `<p class="pending-note"><i class="bi bi-info-circle" aria-hidden="true"></i><span>${t}</span></p>`;
const pages = [];
const addPage = (p) => pages.push(p);

addPage({ file: "quem-somos.html", key: "quem", title: "Quem Somos | Family Worship Church", desc: "Conheça a Family Worship Church, em Olathe, Kansas: uma comunidade para adorar, crescer na fé e viver em família.",
  body: (b) => `${pageHero(b, "Conheça a Family Worship Church.", esc(C.slogan), [["Quem Somos"]])}
<section class="sec sec--cream"><div class="wrap"><div class="split">
  <div class="reveal"><span class="eyebrow">Apresentação</span><h2 class="sec-title">Uma igreja para toda a família.</h2>${rule}
    <p>A ${esc(C.name)} fica em ${esc(A.city)}, ${esc(A.state)}. Somos uma comunidade que se reúne para compartilhar a fé, fortalecer relacionamentos e viver a adoração em um ambiente de comunhão.</p>
    <p>Nosso culto principal, o ${esc(C.service.name)}, acontece aos domingos, às 6:30 PM. Você e sua família são muito bem-vindos!</p></div>
  <div class="reveal"><div class="frame-gold">${slot("bi-camera", "Fotografia institucional da igreja — em breve")}</div></div></div></div></section>
<section class="sec sec--white"><div class="wrap reveal"><span class="eyebrow">Nossa história</span><h2 class="sec-title">História institucional</h2>${rule}
  ${C.about.history ? `<div class="prose">${esc(C.about.history)}</div>` : pending("A história oficial da Family Worship Church será publicada aqui assim que for fornecida pela liderança.")}</div></section>
<section class="sec sec--cream2"><div class="wrap center reveal">${heading("Identidade da comunidade", "Adorar, crescer na fé e viver em família.")}
  <div class="pillars"><div class="pillar"><i class="bi bi-music-note-beamed"></i><h3>Adorar</h3></div><div class="pillar"><i class="bi bi-book"></i><h3>Crescer na fé</h3></div><div class="pillar"><i class="bi bi-heart"></i><h3>Viver em família</h3></div></div></div></section>
<section class="sec sec--green" id="pastores"><div class="wrap"><div class="split split--rev">
  <div class="reveal"><div class="frame-gold"><div class="pastor-frame"><img src="${b}assets/images/pastors/pastores-header.webp" width="516" height="394" alt="Rev. Edimar Cabral e Lucelia Cabral" loading="lazy"></div></div></div>
  <div class="reveal"><span class="eyebrow">Nossa liderança</span><h2 class="sec-title">Conheça nossos pastores.</h2>${rule}
    <p style="font-family:var(--font-editorial);font-size:1.6rem;line-height:1.4">${esc(C.pastors.first)}<br>${esc(C.pastors.second)}</p>
    ${C.about.pastorsBio ? `<p>${esc(C.about.pastorsBio)}</p>` : pending("A apresentação oficial dos pastores será publicada aqui quando aprovada por eles.")}</div></div></div></section>
<section class="sec sec--cream center"><div class="wrap reveal">${heading("Acolhimento", "Você e sua família são muito bem-vindos!", "Venha como você está. Teremos alegria em receber você em nossos cultos.")}</div></section>
<section class="sec sec--cream2"><div class="wrap center reveal">${heading("Galeria", "Momentos que compartilhamos em família.")}${galleryBlock(b, 3)}</div></section>
${visitCta(b)}` });

addPage({ file: "nossa-visao.html", key: "visao", title: "Nossa Visão | Family Worship Church", desc: "Uma família, uma fé, um propósito. Conheça a visão da Family Worship Church: adorar, crescer na fé e viver em família.",
  body: (b) => `${pageHero(b, "Uma família, uma fé, um propósito.", "Adorar, crescer na fé e viver em família.", [["Nossa Visão"]], true)}
<section class="sec sec--cream"><div class="wrap center reveal">${heading("Nossos pilares", "Adorar, crescer na fé e viver em família.")}
  <div class="pillars"><div class="pillar"><i class="bi bi-music-note-beamed"></i><h3>Adorar</h3><p>Adoração e comunhão em nossos cultos.</p></div><div class="pillar"><i class="bi bi-book"></i><h3>Crescer na fé</h3><p>Crescimento espiritual ao longo da jornada.</p></div><div class="pillar"><i class="bi bi-heart"></i><h3>Viver em família</h3><p>Relacionamentos fortalecidos em comunidade.</p></div></div></div></section>
<section class="sec sec--white"><div class="wrap"><div class="cards">
  ${[["Visão institucional", C.about.vision], ["Missão", C.about.mission], ["Propósito", null]].map(([t, v]) => `<article class="fw-card reveal"><div class="fw-card__body"><h3>${t}</h3>${v ? `<p>${esc(v)}</p>` : pending("Texto institucional a ser validado pela igreja.")}</div></article>`).join("")}
  <article class="fw-card reveal"><div class="fw-card__body"><h3>Valores</h3>${C.about.values.length ? `<ul>${C.about.values.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>` : pending("Valores a serem validados pela igreja.")}</div></article>
  <article class="fw-card reveal"><div class="fw-card__body"><h3>Serviço ao próximo</h3>${pending("Texto institucional a ser validado pela igreja.")}</div></article>
  <article class="fw-card reveal"><div class="fw-card__body"><h3>Texto bíblico</h3><div class="verse-slot">Espaço reservado para o texto bíblico aprovado pela liderança.</div></div></article>
</div></div></section>
${visitCta(b)}` });

const minList = (b) => C.ministries.length
  ? `<div class="cards">${C.ministries.map((m) => minCard(m, b)).join("")}</div>`
  : `<div class="empty-state"><i class="bi bi-people" aria-hidden="true"></i>Os ministérios oficiais serão apresentados aqui em breve.<br><small style="font-family:var(--font-functional);font-size:.9rem">Cada ministério confirmado terá nome, descrição, objetivo, público, responsáveis, horários, atividades e contato.</small></div>`;
addPage({ file: "ministerios.html", key: "min", title: "Ministérios | Family Worship Church", desc: "Encontre seu lugar na comunidade da Family Worship Church, em Olathe, Kansas.",
  body: (b) => `${pageHero(b, "Encontre seu lugar em nossa comunidade.", "Há um lugar para você e sua família.", [["Ministérios"]])}
<section class="sec sec--cream"><div class="wrap center reveal">${minList(b)}</div></section>${visitCta(b)}` });

for (const m of C.ministries) {
  addPage({ file: `ministerios/${m.slug}.html`, base: "../", key: "min", title: `${m.name} | Ministérios | Family Worship Church`, desc: m.summary || `${m.name} — Family Worship Church`,
    body: (b) => `${pageHero(b, esc(m.name), esc(m.summary || ""), [["Ministérios", "ministerios.html"], [esc(m.name)]])}
<section class="sec sec--cream"><div class="wrap"><div class="split"><div class="prose reveal">
  ${[["Objetivo", m.goal], ["Público atendido", m.audience], ["Responsáveis", m.leaders], ["Horários", m.schedule], ["Atividades", m.activities], ["Como participar", m.how]].filter(([, v]) => v).map(([t, v]) => `<h2>${t}</h2><p>${esc(v)}</p>`).join("")}
  <div class="btn-row">${btn(b + "contato.html", "Fale conosco", "green", "bi-envelope")}</div></div>
  <div class="reveal">${m.photo ? `<div class="frame-gold"><img src="${b}${esc(m.photo)}" alt="${esc(m.name)}"></div>` : slot("bi-camera", "Fotografia do ministério")}</div></div></div></section>` });
}

const evCard = (e, b) => `<article class="fw-card"><div class="fw-card__body"><h3>${esc(e.title)}</h3><p><i class="bi bi-calendar-event me-1"></i>${esc(e.date)}${e.time ? ` · ${esc(e.time)}` : ""}</p><p>${esc(e.description || "")}</p><div class="mt-auto">${btn(`${b}cultos-e-eventos/${esc(e.slug)}.html`, "Detalhes", "cream", "bi-arrow-right")}</div></div></article>`;
addPage({ file: "cultos-e-eventos.html", key: "cultos", title: "Cultos e Eventos | Family Worship Church", desc: "Culto de Celebração aos domingos, às 6:30 PM, em Olathe, Kansas. Veja a programação da Family Worship Church.",
  body: (b) => `${pageHero(b, "Participe dos nossos cultos e eventos.", `${esc(C.service.name)} · ${esc(C.service.label)}`, [["Cultos e Eventos"]])}
<section class="sec sec--cream"><div class="wrap"><div class="split">
  <div class="service-card reveal"><div class="cal-visual" aria-hidden="true"><b>DOM</b><span>6:30</span><small>PM</small></div><h3>${esc(C.service.name)}</h3><div class="time">${esc(C.service.label)}</div>
    <address>${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address><p class="small" style="opacity:.85">Próximo culto: <span data-next-service>domingo, 6:30 PM</span><br>Horário de Kansas (America/Chicago)</p></div>
  <div class="reveal"><span class="eyebrow">Programação semanal</span><h2 class="sec-title">Todos os domingos.</h2>${rule}
    <p>Venha adorar conosco. Se você mora em outro fuso horário, lembre-se de que o horário é de Olathe, Kansas (Central Time).</p>
    <div class="btn-row"><button class="btn-fw btn-fw--green" type="button" data-add-calendar><i class="bi bi-calendar-plus"></i>Adicionar ao Calendário</button>${btnExt(dirUrl, "Como Chegar", "cream", "bi-geo-alt-fill")}</div></div></div></div></section>
<section class="sec sec--white"><div class="wrap center reveal">${heading("Eventos futuros", "Calendário de eventos")}
  ${C.events.length ? `<div class="cards">${C.events.map((e) => evCard(e, b)).join("")}</div>` : `<div class="empty-state"><i class="bi bi-calendar3"></i>Em breve, novas programações serão disponibilizadas.</div>`}</div></section>${visitCta(b)}` });

for (const e of C.events) {
  addPage({ file: `cultos-e-eventos/${e.slug}.html`, base: "../", key: "cultos", title: `${e.title} | Cultos e Eventos | Family Worship Church`, desc: e.description || e.title,
    body: (b) => `${pageHero(b, esc(e.title), `${esc(e.date)}${e.time ? " · " + esc(e.time) : ""}`, [["Cultos e Eventos", "cultos-e-eventos.html"], [esc(e.title)]])}
<section class="sec sec--cream"><div class="wrap prose reveal"><p>${esc(e.description || "")}</p><p><i class="bi bi-geo-alt-fill text-gold"></i> ${esc(e.location || addrLine)}</p>
<div class="btn-row">${btnExt(dirUrl, "Como Chegar", "green", "bi-geo-alt-fill")}${btn(b + "cultos-e-eventos.html", "Voltar à programação", "cream", "bi-arrow-left")}</div></div></section>` });
}

const consent = (t) => `<div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="consentimento" name="consentimento" required><label class="form-check-label fw-normal" for="consentimento">${t} <span class="req">*</span></label></div>`;
addPage({ file: "pedidos-de-oracao.html", key: "oracao", title: "Pedidos de Oração | Family Worship Church", desc: "Compartilhe seu pedido de oração com a equipe da Family Worship Church. Seu pedido é tratado com cuidado e respeito.",
  body: (b) => `${pageHero(b, "Estamos aqui para orar com você.", "Como podemos orar por você?", [["Pedidos de Oração"]])}
<section class="sec sec--cream"><div class="wrap"><div class="split" style="align-items:start">
  <div class="reveal"><span class="eyebrow">Caminhando juntos</span><h2 class="sec-title">Compartilhe seu pedido.</h2>${rule}
    <p>Compartilhe seu pedido de oração com nossa equipe. Queremos caminhar juntos em fé, esperança e comunhão.</p>
    <p>Seu pedido não é publicado e só é acessado pelos responsáveis. Nome, e-mail e telefone são opcionais.</p></div>
  <form class="fw-form reveal" data-fw-form="prayer" novalidate>
    <div class="hp-field" aria-hidden="true"><label>Site<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="row g-3"><div class="col-12"><label for="nome">Nome (opcional)</label><input class="form-control" id="nome" name="nome" autocomplete="name" maxlength="120"></div>
    <div class="col-md-6"><label for="email">E-mail (opcional)</label><input class="form-control" type="email" id="email" name="email" autocomplete="email" maxlength="160"></div>
    <div class="col-md-6"><label for="telefone">Telefone (opcional)</label><input class="form-control" type="tel" id="telefone" name="telefone" autocomplete="tel" maxlength="30"></div>
    <div class="col-12"><label for="pedido">Pedido de oração <span class="req">*</span></label><textarea class="form-control" id="pedido" name="pedido" rows="5" maxlength="3000" required></textarea></div>
    <div class="col-12"><label for="contato">Preferência de contato</label><select class="form-select" id="contato" name="contato"><option value="nenhum">Não desejo ser contatado</option><option value="email">Por e-mail</option><option value="telefone">Por telefone</option></select></div>
    <div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" id="confidencial" name="confidencial" value="sim"><label class="form-check-label fw-normal" for="confidencial">Solicito tratamento confidencial do meu pedido.</label></div></div>
    <div class="col-12">${consent(`Concordo com o uso das informações para fins de oração e contato, conforme a <a href="${b}politica-de-privacidade.html">Política de Privacidade</a>.`)}</div></div>
    <button class="btn-fw btn-fw--green" type="submit"><i class="bi bi-heart"></i>Enviar Meu Pedido de Oração</button>
    <div class="form-feedback" role="status" aria-live="polite" tabindex="-1"></div>
  </form></div></div></section>` });

addPage({ file: "ofertas.html", key: "ofertas", title: "Ofertas | Family Worship Church", desc: "Generosidade que fortalece nossa missão. Informações sobre contribuições voluntárias à Family Worship Church.",
  body: (b) => `${pageHero(b, "Generosidade que fortalece nossa missão.", "Contribuições voluntárias, feitas com alegria.", [["Ofertas"]], true)}
<section class="sec sec--cream"><div class="wrap"><div class="split">
  <div class="reveal"><span class="eyebrow">Generosidade</span><h2 class="sec-title">Contribuir é um ato voluntário.</h2>${rule}
    <p>Cada contribuição é um gesto voluntário de gratidão e confiança. Não há qualquer obrigação: participe somente se desejar e conforme o seu coração.</p>
    <p>Dúvidas sobre ofertas? Fale com nossa equipe.</p><div class="btn-row">${btn(b + "contato.html", "Entre em Contato", "cream", "bi-envelope")}</div></div>
  <div class="reveal service-card"><i class="bi bi-gift" style="font-size:2.6rem;color:var(--gold-light)"></i><h3>Formas oficiais de contribuição</h3>
    ${C.donations.enabled && C.donations.url ? `<p>Contribua de forma segura pelo canal oficial da igreja.</p>${btnExt(esc(C.donations.url), "Contribuir", "cream", "bi-arrow-right")}` : `<p>As formas oficiais de contribuição serão divulgadas aqui assim que forem confirmadas pela igreja.</p>`}</div></div></div></section>${visitCta(b)}` });

addPage({ file: "contato.html", key: "contato", title: "Contato | Family Worship Church", desc: "Entre em contato com a Family Worship Church, em 15550 S Black Bob Rd, Olathe, Kansas. Culto de Celebração aos domingos, 6:30 PM.",
  body: (b) => {
    const ch = [];
    if (C.contact.phone) ch.push(`<li><i class="bi bi-telephone"></i><a href="tel:${esc(C.contact.phone)}">${esc(C.contact.phone)}</a></li>`);
    if (C.contact.whatsapp) ch.push(`<li><i class="bi bi-whatsapp"></i><a href="https://wa.me/${esc(C.contact.whatsapp.replace(/\D/g, ""))}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>`);
    if (C.contact.email) ch.push(`<li><i class="bi bi-envelope"></i><a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a></li>`);
    [["instagram", "bi-instagram", "Instagram"], ["facebook", "bi-facebook", "Facebook"], ["youtube", "bi-youtube", "YouTube"]].forEach(([k, i, n]) => C.social[k] && ch.push(`<li><i class="bi ${i}"></i><a href="${esc(C.social[k])}" target="_blank" rel="noopener noreferrer">${n}</a></li>`));
    return `${pageHero(b, "Será uma alegria receber você.", "", [["Contato"]])}
<section class="sec sec--cream"><div class="wrap"><div class="split" style="align-items:start">
  <div class="reveal"><h2 class="sec-title">${esc(C.name)}</h2>${rule}
    <ul class="contact-list"><li><i class="bi bi-geo-alt-fill"></i><address class="m-0">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address></li>
    <li><i class="bi bi-clock"></i><span>${esc(C.service.name)}<br>${esc(C.service.label)}</span></li>${ch.join("")}</ul>
    <div class="btn-row">${btnExt(dirUrl, "Traçar Minha Rota", "green", "bi-geo-alt-fill")}</div>
    <iframe class="map-embed mt-4" title="Mapa — ${esc(C.name)}" src="${mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  <form class="fw-form reveal" data-fw-form="contact" novalidate><h2 class="h4 mb-3">Envie uma mensagem</h2>
    <div class="hp-field" aria-hidden="true"><label>Site<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="row g-3"><div class="col-12"><label for="nome">Nome <span class="req">*</span></label><input class="form-control" id="nome" name="nome" autocomplete="name" maxlength="120" required></div>
    <div class="col-md-6"><label for="email">E-mail <span class="req">*</span></label><input class="form-control" type="email" id="email" name="email" autocomplete="email" maxlength="160" required></div>
    <div class="col-md-6"><label for="telefone">Telefone (opcional)</label><input class="form-control" type="tel" id="telefone" name="telefone" autocomplete="tel" maxlength="30"></div>
    <div class="col-12"><label for="assunto">Assunto <span class="req">*</span></label><input class="form-control" id="assunto" name="assunto" maxlength="140" required></div>
    <div class="col-12"><label for="mensagem">Mensagem <span class="req">*</span></label><textarea class="form-control" id="mensagem" name="mensagem" rows="5" maxlength="3000" required></textarea></div>
    <div class="col-12">${consent(`Concordo com o uso das informações para responder ao meu contato, conforme a <a href="${b}politica-de-privacidade.html">Política de Privacidade</a>.`)}</div></div>
    <button class="btn-fw btn-fw--green" type="submit"><i class="bi bi-send"></i>Enviar Mensagem</button>
    <div class="form-feedback" role="status" aria-live="polite" tabindex="-1"></div></form></div></div></section>`;
  } });

addPage({ file: "assista-online.html", key: "", title: "Assista Online | Family Worship Church", desc: "Adore conosco, onde você estiver. Transmissões e mensagens da Family Worship Church.",
  body: (b) => `${pageHero(b, "Adore conosco, onde você estiver.", "", [["Assista Online"]], true)}
<section class="sec sec--cream"><div class="wrap reveal">
  ${C.youtube.isLive && C.youtube.featuredVideoId ? `<p><span class="badge" style="background:#b3261e">AO VIVO</span></p>` : ""}
  ${C.youtube.featuredVideoId ? `<div class="video-box" data-yt="${esc(C.youtube.featuredVideoId)}"><button class="btn-fw btn-fw--green" type="button"><i class="bi bi-play-circle-fill"></i>Reproduzir vídeo</button></div>`
    : `<div class="video-box"><div class="placeholder"><i class="bi bi-play-circle"></i><strong style="font-family:var(--font-editorial);font-size:1.4rem">Não há transmissão disponível no momento</strong><span>Próximo culto: ${esc(C.service.label)}</span><span data-next-service></span></div></div>`}
  <div class="btn-row">${C.youtube.channelUrl ? btnExt(esc(C.youtube.channelUrl), "Acessar o YouTube", "green", "bi-youtube") : ""}<button class="btn-fw btn-fw--cream" type="button" data-share><i class="bi bi-share"></i>Compartilhar</button></div>
</div></section>
<section class="sec sec--white"><div class="wrap center reveal">${heading("Cultos anteriores", "Mensagens e cultos")}
  ${C.youtube.videos.length ? `<div class="cards">${C.youtube.videos.map((v) => `<article class="fw-card"><div class="video-box" data-yt="${esc(v.id)}" style="border:0"><button class="btn-fw btn-fw--green" type="button"><i class="bi bi-play-fill"></i>Assistir</button></div><div class="fw-card__body"><h3>${esc(v.title)}</h3></div></article>`).join("")}</div>`
    : `<div class="empty-state"><i class="bi bi-camera-video"></i>Os cultos e mensagens anteriores serão disponibilizados aqui em breve.</div>`}</div></section>${visitCta(b)}` });

const cats = [...new Set(C.gallery.map((g) => g.category).filter(Boolean))];
addPage({ file: "galeria.html", key: "", title: "Galeria | Family Worship Church", desc: "Memórias da nossa família: fotos dos cultos, eventos e da comunidade da Family Worship Church.",
  body: (b) => `${pageHero(b, "Memórias da nossa família.", "Momentos que compartilhamos em família.", [["Galeria"]])}
<section class="sec sec--cream"><div class="wrap">
  ${cats.length > 1 ? `<div class="filters"><button type="button" data-filter="all" aria-pressed="true">Todas</button>${cats.map((c) => `<button type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>` : ""}
  ${C.gallery.length ? galleryBlock(b, C.gallery.length) : `${galleryBlock(b, 6)}<p class="center mt-4">As fotografias autorizadas dos cultos, eventos e ministérios serão publicadas aqui.</p>`}</div></section>${visitCta(b)}` });

addPage({ file: "politica-de-privacidade.html", key: "", title: "Política de Privacidade | Family Worship Church", desc: "Como a Family Worship Church trata as informações enviadas pelos formulários do site.",
  body: (b) => `${pageHero(b, "Política de Privacidade", "", [["Política de Privacidade"]])}
<section class="sec sec--cream"><div class="wrap prose">
${pending("Texto-base para revisão da igreja e de assessoria jurídica antes da publicação definitiva.")}
<h2>Quais informações coletamos</h2><p>Somente as informações que você escolhe enviar pelos formulários de Pedidos de Oração e de Contato (por exemplo: nome, e-mail, telefone e mensagem).</p>
<h2>Como usamos</h2><p>Usamos as informações apenas para orar por você, responder ao seu contato e, quando você solicitar, entrar em contato. Pedidos de oração não são publicados.</p>
<h2>Confidencialidade</h2><p>Os pedidos e mensagens são acessados somente pelos responsáveis designados pela igreja. Você pode solicitar tratamento confidencial no formulário.</p>
<h2>Compartilhamento</h2><p>Não vendemos nem compartilhamos suas informações com terceiros para fins comerciais.</p>
<h2>Serviços de terceiros</h2><p>Este site pode incorporar o Google Maps e vídeos do YouTube, que possuem suas próprias políticas de privacidade.</p>
<h2>Seus direitos</h2><p>Você pode solicitar a correção ou a exclusão das informações enviadas entrando em contato com a igreja${C.contact.email ? ` pelo e-mail ${esc(C.contact.email)}` : " por meio da página de Contato"}.</p>
</div></section>` });

for (const p of pages) write(p.file, layout({ ...p, body: p.body(p.base || ""), jsonld: "" }));

write("404.html", layout({ file: "404.html", key: "", title: "Página não encontrada | Family Worship Church", desc: "Página não encontrada.", base: "/",
  body: `<section class="sec sec--cream center" style="min-height:50vh"><div class="wrap"><h1 class="sec-title">Página não encontrada</h1>${rule}<p>O endereço que você procurou não existe ou foi movido.</p><div class="btn-row">${btn("/index.html", "Voltar para a Home", "green", "bi-house")}</div></div></section>` }));

/* ---------- sitemap, robots, favicon ---------- */
const urls = ["index.html", ...pages.map((p) => p.file)];
const origin = SITE || "https://DOMINIO-PENDENTE";
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${origin}/${u === "index.html" ? "" : u.replace(/\.html$/, "")}</loc></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /404.html\nSitemap: ${origin}/sitemap.xml\n`);
write("assets/images/branding/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#04331b"/><path d="M8 30 32 10l24 20" fill="none" stroke="#d4a52f" stroke-width="4"/><path d="M28 20h8v8h8v8h-8v14h-8V36h-8v-8h8z" fill="#f5cf65"/></svg>`);
write(".htaccess", `RewriteEngine On\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteCond %{REQUEST_FILENAME}.html -f\nRewriteRule ^(.*)$ $1.html [L]\nErrorDocument 404 /404.html\n`);
write("vercel.json", JSON.stringify({ cleanUrls: true }, null, 2));

/* ---------- bundles ---------- */
const cssOrder = ["fonts", "variables", "global", "header", "navigation", "hero", "ornaments", "components", "pages", "footer", "responsive"];
let css = "";
for (const f of cssOrder) { const p = path.join(site, "assets/css", f + ".css"); if (fs.existsSync(p)) css += fs.readFileSync(p, "utf8") + "\n"; }
css = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*([{};,>])\s*/g, "$1").replace(/:\s+/g, ":").replace(/\s{2,}/g, " ").replace(/;}/g, "}");
write("assets/css/site.min.css", css);
const jsOrder = ["config", "main", "navigation", "forms", "events", "gallery", "language"];
write("assets/js/site.min.js", jsOrder.map((f) => fs.readFileSync(path.join(site, "assets/js", f + ".js"), "utf8")).join("\n;\n") + "\n;document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});\n");
console.log(`OK — ${out.length} arquivos gerados em /site`);
