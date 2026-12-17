// Gerador estático bilíngue (PT na raiz, EN em /en) — Family Worship Church
// Uso:  node build/build.mjs   (gera HTML, sitemap, robots, bundles em /site)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { content as K } from "./content.mjs";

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
const smsHref = C.contact.phone ? "sms:+1" + C.contact.phone.replace(/\D/g, "") : null;
const contactBtns = (c) => [
  telHref ? btn(telHref, c.t("Ligar", "Call"), "green", "bi-telephone-fill") : "",
  smsHref ? btn(smsHref, c.t("Enviar Mensagem de Texto", "Send a Text Message"), "cream", "bi-chat-dots-fill") : "",
  C.contact.email ? btn("mailto:" + esc(C.contact.email), c.t("Enviar E-mail", "Send Email"), "cream", "bi-envelope-fill") : "",
].join("");
const telHref = C.contact.phone ? "tel:+1" + C.contact.phone.replace(/\D/g, "") : null;

/* ---------- contexto por idioma ---------- */
function makeCtx(lang, depth = 0) {
  const up = "../".repeat(depth + (lang === "en" ? 1 : 0));
  const pre = lang === "en" ? up + "en/" : up;
  return {
    lang, depth, b: up, up,
    h: (f) => pre + f,
    t: (pt, en) => (lang === "en" ? en : pt),
    P: (arr) => arr.map((p) => `<p>${esc(p)}</p>`).join(""),
  };
}

const NAV = (c) => [
  ["index.html", "Home", "home"], ["quem-somos.html", c.t("Quem Somos", "About Us"), "quem"],
  ["nossa-visao.html", c.t("Nossa Visão", "Our Vision"), "visao"], ["ministerios.html", c.t("Ministérios", "Ministries"), "min"],
  ["cultos-e-eventos.html", c.t("Cultos e Eventos", "Services & Events"), "cultos"],
  ["pedidos-de-oracao.html", c.t("Pedidos de Oração", "Prayer Requests"), "oracao"],
  ["ofertas.html", c.t("Ofertas", "Giving"), "ofertas"], ["contato.html", c.t("Contato", "Contact"), "contato"],
];
const svcName = (c) => c.t(C.service.name, "Celebration Service");
const svcLabel = (c) => c.t(C.service.label, "Sunday • 6:30 PM");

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

/* bandeiras em SVG (emojis de bandeira não aparecem no Windows) */
const flagBR = `<svg class="flag" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="2" fill="#009b3a"/><path d="M14 2.2 25.2 10 14 17.8 2.8 10Z" fill="#fedf00"/><circle cx="14" cy="10" r="4.1" fill="#002776"/><path d="M10 9.2c3-.9 6.2-.3 8.2 1.3" stroke="#fff" stroke-width=".8" fill="none"/></svg>`;
const flagUS = `<svg class="flag" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="2" fill="#fff"/>${[0, 2, 4, 6, 8, 10, 12].map((i) => `<rect y="${(i * 20 / 13).toFixed(2)}" width="28" height="${(20 / 13).toFixed(2)}" fill="#b22234"/>`).join("")}<rect width="12.5" height="10.8" fill="#3c3b6e"/>${[[2, 2], [5, 2], [8, 2], [11, 2], [3.5, 4], [6.5, 4], [9.5, 4], [2, 6], [5, 6], [8, 6], [11, 6], [3.5, 8.2], [6.5, 8.2], [9.5, 8.2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".55" fill="#fff"/>`).join("")}</svg>`;
const langSwitch = (c, file) => {
  const ptH = c.up + file, enH = c.up + "en/" + file;
  return `<div class="lang-switch" role="group" aria-label="Idioma / Language">
<a href="${ptH}" lang="pt-BR" hreflang="pt-BR" data-lang="pt"${c.lang === "pt" ? ' aria-current="true"' : ""}>${flagBR}<span>Português</span></a>
<a href="${enH}" lang="en" hreflang="en" data-lang="en"${c.lang === "en" ? ' aria-current="true"' : ""}>${flagUS}<span>English</span></a></div>`;
};

/* ---------- componentes ---------- */
const social = (c) => {
  const items = [["youtube", "bi-youtube", "YouTube"], ["instagram", "bi-instagram", "Instagram"], ["facebook", "bi-facebook", "Facebook"]];
  return items.map(([k, ic, n]) => C.social[k]
    ? `<a href="${esc(C.social[k])}" target="_blank" rel="noopener noreferrer" aria-label="${n}"><i class="bi ${ic}"></i></a>`
    : `<span role="img" aria-label="${n} (${c.t("link em breve", "link coming soon")})"><i class="bi ${ic}"></i></span>`).join("");
};

const langMini = (c, file) => `<div class="nb-lang" role="group" aria-label="Idioma / Language">
<a href="${c.up + file}" lang="pt-BR" hreflang="pt-BR" data-lang="pt" title="Português"${c.lang === "pt" ? ' aria-current="true"' : ""}>${flagBR}<span class="visually-hidden">Português</span></a>
<a href="${c.up + "en/" + file}" lang="en" hreflang="en" data-lang="en" title="English"${c.lang === "en" ? ' aria-current="true"' : ""}>${flagUS}<span class="visually-hidden">English</span></a></div>`;

const header = (c, key, file) => `
<a class="skip-link" href="#conteudo">${c.t("Pular para o conteúdo", "Skip to content")}</a>
<header class="fw-header">
  <div class="fw-header__inner">
    <a class="fw-header__logo" href="${c.h("index.html")}" aria-label="Family Worship Church — ${c.t("página inicial", "home page")}">
      <img src="${c.b}assets/images/branding/logo-family-worship.webp" width="560" height="374" alt="${c.t("Logotipo", "Logo")} Family Worship Church" fetchpriority="high">
    </a>
    <nav class="fw-nav" aria-label="${c.t("Navegação principal", "Main navigation")}"><ul>
${NAV(c).map(([h, l, k]) => `<li><a href="${c.h(h)}"${k === key ? ' aria-current="page"' : ""}>${l}</a></li>`).join("\n")}
    </ul></nav>
    <div class="fw-header__right">
      ${langMini(c, file)}
      <a class="btn-watch" href="${c.h("assista-online.html")}">${c.t("Assista Online", "Watch Online")} <i class="bi bi-play-fill" aria-hidden="true"></i></a>
      <button class="fw-menu-toggle" type="button" data-bs-toggle="offcanvas" data-bs-target="#fwMenu" aria-controls="fwMenu" aria-label="${c.t("Abrir menu", "Open menu")}"><i class="bi bi-list"></i></button>
    </div>
  </div>
</header>
<div class="offcanvas offcanvas-end fw-offcanvas" tabindex="-1" id="fwMenu" aria-labelledby="fwMenuLabel">
  <div class="offcanvas-header"><h2 class="offcanvas-title" id="fwMenuLabel">FAMILY WORSHIP CHURCH</h2><button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="${c.t("Fechar menu", "Close menu")}"></button></div>
  <div class="offcanvas-body"><ul>${NAV(c).map(([h, l, k]) => `<li><a href="${c.h(h)}"${k === key ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
  <li><a href="${c.h("assista-online.html")}"><i class="bi bi-play-circle-fill me-2 text-gold"></i>${c.t("Assista Online", "Watch Online")}</a></li></ul>
  <div class="px-3 py-3">${langSwitch(c, file)}</div></div>
</div>`;

const infoBar = (c) => `
<section class="info-bar" aria-label="${c.t("Informações da igreja", "Church information")}"><div class="info-bar__inner page-shell">
  <a class="info-item" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" aria-label="${c.t("Abrir endereço no Google Maps", "Open address in Google Maps")}"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i><address class="info-addr">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address></a>
  <a class="info-item" href="${c.h("cultos-e-eventos.html")}"><i class="bi bi-calendar-event-fill" aria-hidden="true"></i><p class="info-serv">${esc(svcName(c))}<br>${esc(svcLabel(c))}</p></a>
  <a class="info-item info-join" href="${c.h("contato.html")}"><i class="bi bi-people-fill" aria-hidden="true"></i><p><strong>${c.t("Participe", "Join us")}</strong><span>${c.t("Você e sua família são<br>muito bem-vindos!", "You and your family are<br>very welcome!")}</span></p></a>
</div></section>`;

const footer = (c, file) => `
${footWave}
<footer class="fw-footer">
  <div class="fw-footer__grid">
    <div><a class="fw-footer__logo d-inline-block" href="${c.h("index.html")}"><img src="${c.b}assets/images/branding/logo-family-worship.webp" width="560" height="374" alt="Family Worship Church" loading="lazy"></a>
      <p class="mb-1"><strong>${esc(C.name)}</strong></p><p style="font-family:var(--font-editorial);font-style:italic">${c.t(esc(C.slogan), "A place to worship, grow in faith and live as a family.")}</p></div>
    <div><h3>${c.t("Igreja", "Church")}</h3><ul>${[["index.html", "Home"], ["quem-somos.html", c.t("Quem Somos", "About Us")], ["nossa-visao.html", c.t("Nossa Visão", "Our Vision")], ["ministerios.html", c.t("Ministérios", "Ministries")], ["galeria.html", c.t("Galeria", "Gallery")]].map(([h, l]) => `<li><a href="${c.h(h)}">${l}</a></li>`).join("")}</ul></div>
    <div><h3>${c.t("Participe", "Get involved")}</h3><ul>${[["cultos-e-eventos.html", c.t("Cultos e Eventos", "Services & Events")], ["pedidos-de-oracao.html", c.t("Pedidos de Oração", "Prayer Requests")], ["assista-online.html", c.t("Assista Online", "Watch Online")], ["ofertas.html", c.t("Dízimos e Ofertas", "Tithes & Offerings")], ["contato.html", c.t("Contato", "Contact")]].map(([h, l]) => `<li><a href="${c.h(h)}">${l}</a></li>`).join("")}</ul></div>
    <div><h3>${c.t("Informações", "Information")}</h3>
      <address class="mb-2">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address>
      <p class="mb-2">${esc(svcName(c))}<br>${esc(svcLabel(c))}</p>
      ${C.contact.phone ? `<p class="mb-1"><a href="${telHref}"><i class="bi bi-telephone me-1"></i>${esc(C.contact.phone)}</a></p>` : ""}
      ${C.contact.email ? `<p class="mb-2"><a href="mailto:${esc(C.contact.email)}"><i class="bi bi-envelope me-1"></i>${esc(C.contact.email)}</a></p>` : ""}
      <p class="mb-0"><a href="${dirUrl}" target="_blank" rel="noopener noreferrer"><i class="bi bi-geo-alt-fill me-1"></i>${c.t("Como chegar", "Get directions")}</a></p>
      <div class="social-row">${social(c)}</div></div>
  </div>
  <div class="fw-footer__bottom">${langSwitch(c, file)}
    <p>© <span data-year>2026</span> ${esc(C.name)} — ${c.t("Todos os direitos reservados.", "All rights reserved.")} · <a href="${c.h("politica-de-privacidade.html")}">${c.t("Política de Privacidade", "Privacy Policy")}</a></p>
    <p>${c.t("Produzida com", "Made with")} 💚 ${c.t("por", "by")} <a href="${esc(C.agency.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(C.agency.name)}</strong></a></p></div>
</footer>
<button class="back-top" type="button" aria-label="${c.t("Voltar ao topo", "Back to top")}"><i class="bi bi-arrow-up"></i></button>`;

const btn = (href, label, kind = "green", icon = "") => `<a class="btn-fw btn-fw--${kind}" href="${href}">${icon ? `<i class="bi ${icon}" aria-hidden="true"></i>` : ""}${label}</a>`;
const btnExt = (href, label, kind = "green", icon = "") => `<a class="btn-fw btn-fw--${kind}" href="${href}" target="_blank" rel="noopener noreferrer">${icon ? `<i class="bi ${icon}" aria-hidden="true"></i>` : ""}${label}</a>`;
const heading = (eyebrow, title, lead = "", cls = "") => `<div class="sec-head ${cls}">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ""}<h2 class="sec-title">${title}</h2>${rule}${lead ? `<p class="sec-lead">${lead}</p>` : ""}</div>`;
const slot = (icon, text) => `<div class="photo-slot" role="img" aria-label="${esc(text)}"><i class="bi ${icon}" aria-hidden="true"></i><span>${text}</span></div>`;
const crossPhoto = (c, alt = "") => `<img src="${c.b}assets/images/hero/cruz-nascer-do-sol.webp" width="618" height="526" alt="${alt}" loading="lazy" decoding="async">`;

const pageHero = (c, title, sub, crumbs, green = false) => `
<section class="page-hero${green ? " page-hero--green" : ""}">
  ${ornTL.replace("hero-orn hero-orn--tl", "orn-tl")}
  <div class="page-hero__photo" aria-hidden="true">${crossPhoto(c)}</div>
  <div class="page-hero__inner"><div class="page-hero__text">
    <nav aria-label="Breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="${c.h("index.html")}">Home</a></li>${crumbs.map((cr, i) => i === crumbs.length - 1 ? `<li class="breadcrumb-item active" aria-current="page">${cr[0]}</li>` : `<li class="breadcrumb-item"><a href="${c.h(cr[1])}">${cr[0]}</a></li>`).join("")}</ol></nav>
    <h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}
  </div></div>
</section>`;

const visitCta = (c) => `
<section class="sec sec--cream center"><div class="wrap reveal">
  ${heading(c.t("Venha nos visitar", "Come visit us"), c.t("Você e sua família são muito bem-vindos!", "You and your family are very welcome!"), `${esc(svcName(c))} · ${esc(svcLabel(c))}<br>${esc(A.street)}, ${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}`)}
  <div class="btn-row">${btnExt(dirUrl, c.t("Como Chegar", "Get Directions"), "green", "bi-geo-alt-fill")}${btn(c.h("contato.html"), c.t("Entre em Contato", "Contact Us"), "cream", "bi-envelope")}</div>
</div></section>`;

const pending = (t) => `<p class="pending-note"><i class="bi bi-info-circle" aria-hidden="true"></i><span>${t}</span></p>`;

/* ---------- layout ---------- */
function layout(c, { file, key, title, desc, body, jsonld = "" }) {
  const rel = (file === "index.html" ? "" : file.replace(/\.html$/, ""));
  const url = (l) => (SITE ? `${SITE}/${l === "en" ? "en/" : ""}${rel}` : null);
  const cur = url(c.lang), ogImg = SITE ? `${SITE}/assets/images/hero/cruz-nascer-do-sol.webp` : null;
  return `<!DOCTYPE html>
<html lang="${c.lang === "en" ? "en" : "pt-BR"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#002512">
${cur ? `<link rel="canonical" href="${cur}">` : ""}
<link rel="alternate" hreflang="pt-BR" href="${SITE ? url("pt") : c.up + file}"><link rel="alternate" hreflang="en" href="${SITE ? url("en") : c.up + "en/" + file}">
<meta property="og:type" content="website"><meta property="og:locale" content="${c.lang === "en" ? "en_US" : "pt_BR"}"><meta property="og:site_name" content="${esc(C.name)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${cur ? `<meta property="og:url" content="${cur}">` : ""}${ogImg ? `<meta property="og:image" content="${ogImg}">` : ""}
<link rel="icon" href="${c.b}assets/images/branding/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${c.b}assets/fonts/cinzel-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${c.b}assets/fonts/playfair-display-normal.woff2" as="font" type="font/woff2" crossorigin>
${key === "home" ? `<link rel="preload" as="image" href="${c.b}assets/images/hero/cruz-nascer-do-sol.webp" fetchpriority="high">` : ""}
<link rel="stylesheet" href="${c.b}assets/vendor/bootstrap/bootstrap.min.css">
<link rel="stylesheet" href="${c.b}assets/vendor/bootstrap-icons/bootstrap-icons.min.css">
<link rel="stylesheet" href="${c.b}assets/css/site.min.css">
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ""}
</head>
<body>
${svgDefs}
${header(c, key, file)}
<main id="conteudo">
${body}
</main>
${footer(c, file)}
<script src="${c.b}assets/vendor/bootstrap/bootstrap.bundle.min.js" defer></script>
<script src="${c.b}assets/js/site.min.js" defer></script>
</body>
</html>`;
}

const out = [];
const write = (rel, content) => { const p = path.join(site, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); out.push(rel); };

const churchLd = (c) => JSON.stringify({
  "@context": "https://schema.org", "@type": "Church", name: C.name, slogan: c.t(C.slogan, "A place to worship, grow in faith and live as a family."),
  address: { "@type": "PostalAddress", streetAddress: A.street, addressLocality: A.city, addressRegion: "KS", postalCode: A.zipCode, addressCountry: "US" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: C.service.time, closes: "20:00" }],
  ...(SITE ? { url: SITE } : {}), sameAs: Object.values(C.social).filter(Boolean),
  ...(C.contact.email ? { email: C.contact.email } : {}), ...(C.contact.phone ? { telephone: "+1" + C.contact.phone.replace(/\D/g, "") } : {}),
});

/* ---------- blocos reutilizáveis ---------- */
function minCard(c, m) {
  return `<article class="fw-card">${m.photo ? `<img src="${c.b}${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : slot("bi-camera", c.t("Fotografia do ministério", "Ministry photo"))}
  <div class="fw-card__body"><h3>${esc(m.name)}</h3><p>${esc(m.summary || "")}</p><div class="mt-auto">${btn(c.h(`ministerios/${esc(m.slug)}.html`), c.t("Saiba mais", "Learn more"), "cream", "bi-arrow-right")}</div></div></article>`;
}
const galleryBlock = (c, n = 6) => C.gallery.length
  ? `<div class="gallery-grid">${C.gallery.slice(0, n).map((g) => `<a href="${c.b}${esc(g.src)}" data-lightbox data-cat="${esc(g.category || "")}" data-alt="${esc(g.alt)}"><img src="${c.b}${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"></a>`).join("")}</div>`
  : `<div class="gallery-grid">${Array.from({ length: n }, () => slot("bi-camera", c.t("Fotografia autorizada em breve", "Authorized photo coming soon"))).join("")}</div>`;
const pillars = (c, withText = false) => `<div class="pillars">${[["bi-music-note-beamed", c.t("Adorar", "Worship"), c.t("Adoração e comunhão em nossos cultos.", "Worship and fellowship in our services.")], ["bi-book", c.t("Crescer na fé", "Grow in faith"), c.t("Crescimento espiritual ao longo da jornada.", "Spiritual growth along the journey.")], ["bi-heart", c.t("Viver em família", "Live as a family"), c.t("Relacionamentos fortalecidos em comunidade.", "Relationships strengthened in community.")]].map(([i, t, d]) => `<div class="pillar"><i class="bi ${i}" aria-hidden="true"></i><h3>${t}</h3>${withText ? `<p>${d}</p>` : ""}</div>`).join("")}</div>`;
const churchPhoto = (c) => `<img class="church-photo" src="${c.b}assets/images/church/igreja-interior-800.webp" srcset="${c.b}assets/images/church/igreja-interior-800.webp 800w, ${c.b}assets/images/church/igreja-interior.webp 1272w" sizes="(max-width: 991px) 92vw, 560px" width="1272" height="540" alt="${c.t("Interior da Family Worship Church: salão de culto com a cruz iluminada ao centro", "Inside Family Worship Church: the sanctuary with the illuminated cross at the center")}" loading="lazy" decoding="async">`;
const pastorFrame = (c) => `<div class="frame-gold"><div class="pastor-frame"><img src="${c.b}assets/images/pastors/pastores-foto-560.webp" srcset="${c.b}assets/images/pastors/pastores-foto-560.webp 560w, ${c.b}assets/images/pastors/pastores-foto.webp 900w" sizes="(max-width: 991px) 90vw, 480px" width="900" height="900" alt="${esc(C.pastors.first)} ${c.t("e", "and")} ${esc(C.pastors.second)}" loading="lazy" decoding="async"></div></div>`;
const consent = (c, t) => `<div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="consentimento" name="consentimento" required><label class="form-check-label fw-normal" for="consentimento">${t} <span class="req">*</span></label></div>`;
const creedList = (c) => `<div class="creed">${K.creed.map((it, i) => { const [t, d, r] = it[c.lang]; return `<details class="creed-item"><summary><span class="num">${String(i + 1).padStart(2, "0")}</span><span>${esc(t)}</span></summary><div class="creed-body"><p>${esc(d)}</p><p class="ref"><i class="bi bi-book"></i> ${esc(r)}</p></div></details>`; }).join("")}</div>`;

/* ================= HOME ================= */
function homeBody(c) {
  const w = K.welcome[c.lang];
  return `
<div class="hero-carousel" data-hero-carousel role="region" aria-roledescription="carousel" aria-label="${c.t("Destaques", "Highlights")}">
<section class="fw-hero hero-slide is-active" aria-label="${c.t("Boas-vindas", "Welcome")}">
  <div class="fw-hero__inner page-shell">
    ${ornTL}
    <div class="hero-content">
      <p class="hero-welcome">WELCOME TO</p>
      <h1 class="hero-title" aria-label="Family Worship Church"><span class="hero-title-family">FAMILY</span><span class="hero-title-worship">WORSHIP</span><span class="hero-church">CHURCH</span></h1>
      ${leaf()}
      <p class="hero-tagline">${c.t("Um lugar para adorar, crescer na fé<br>e viver em família.", "A place to worship, grow in faith<br>and live as a family.")}</p>
      <div class="hero-actions">
        <a class="btn-fw btn-fw--green" href="${c.h("assista-online.html")}"><i class="bi bi-play-circle-fill" aria-hidden="true"></i>${c.t("Assistir ao Culto Online", "Watch Service Online")}</a>
        <a class="btn-fw btn-fw--cream" href="${c.h("cultos-e-eventos.html")}"><i class="bi bi-calendar3" aria-hidden="true"></i>${c.t("Ver Programação", "View Schedule")}</a>
      </div>
    </div>
    <div class="hero-photo"><img src="${c.b}assets/images/hero/cruz-nascer-do-sol.webp" width="618" height="526" alt="${c.t("Cruz de madeira sobre as rochas ao nascer do sol, com montanhas ao fundo", "Wooden cross on the rocks at sunrise, with mountains in the background")}" fetchpriority="high" decoding="async"></div>
    ${ornBL}${ornB}
  </div>
</section>
<section class="hero-banner hero-slide" aria-label="${c.t("Feliz Natal", "Merry Christmas")}" aria-hidden="true">
  <img src="${c.b}assets/images/hero/feliz-natal.webp" width="1672" height="941" alt="${c.t("Feliz Natal da Family Worship Church — “Hoje, na cidade de Davi, vos nasceu o Salvador, que é Cristo, o Senhor.” Lucas 2:11", "Merry Christmas from Family Worship Church — Luke 2:11")}" decoding="async">
</section>
</div>
${infoBar(c)}

<section class="sec sec--cream" id="bem-vindo"><div class="wrap"><div class="split">
  <div class="reveal"><div class="frame-gold">${churchPhoto(c)}</div></div>
  <div class="reveal">
    <span class="eyebrow">${c.t("Uma igreja para toda a família", "A church for the whole family")}</span>
    <h2 class="sec-title">${c.t("Seja bem-vindo à Family Worship Church.", "Welcome to Family Worship Church.")}</h2>${rule}
    <p>${esc(w[0])}</p><p>${esc(w[1])}</p>
    <div class="btn-row">${btn(c.h("quem-somos.html"), c.t("Conheça Nossa Igreja", "Get to Know Our Church"), "green", "bi-arrow-right")}</div>
  </div></div></div></section>

<section class="sec sec--green" id="pastores"><div class="wrap"><div class="split split--rev">
  <div class="reveal">${pastorFrame(c)}</div>
  <div class="reveal">
    <span class="eyebrow">${c.t("Pastores", "Pastors")}</span>
    <h2 class="sec-title">${c.t("Conheça nossos pastores.", "Meet our pastors.")}</h2>${rule}
    <p style="font-family:var(--font-editorial);font-size:1.6rem;line-height:1.4;margin:0 0 1rem">${esc(C.pastors.first)}<br>${esc(C.pastors.second)}</p>
    <p>${esc(K.pastorsBio[c.lang])}</p><p>${esc(K.luceliaBio[c.lang])}</p>
    <div class="btn-row">${btn(c.h("quem-somos.html") + "#pastores", c.t("Conheça Nossa Liderança", "Meet Our Leadership"), "cream", "bi-arrow-right")}</div>
  </div></div></div></section>

<section class="sec sec--white" id="visao"><div class="wrap center reveal">
  ${heading(c.t("Nossa visão", "Our vision"), c.t("Adorar, crescer na fé e viver em família.", "Worship, grow in faith and live as a family."))}
  ${pillars(c)}
  <div class="btn-row">${btn(c.h("nossa-visao.html"), c.t("Conheça Nossa Visão", "Discover Our Vision"), "green", "bi-arrow-right")}</div>
</div></section>

<section class="sec sec--cream2" id="ministerios"><div class="wrap center reveal">
  ${heading(c.t("Ministérios", "Ministries"), c.t("Encontre seu lugar em nossa comunidade.", "Find your place in our community."))}
  ${C.ministries.length ? `<div class="cards">${C.ministries.slice(0, 6).map((m) => minCard(c, m)).join("")}</div>` : `<div class="empty-state"><i class="bi bi-people" aria-hidden="true"></i>${c.t("Os ministérios oficiais da igreja serão apresentados aqui em breve.", "The church's official ministries will be presented here soon.")}</div>`}
  <div class="btn-row">${btn(c.h("ministerios.html"), c.t("Conheça Nossos Ministérios", "Explore Our Ministries"), "green", "bi-arrow-right")}</div>
</div></section>

<section class="sec sec--cream" id="cultos"><div class="wrap"><div class="split">
  <div class="reveal service-card">
    <div class="cal-visual" aria-hidden="true"><b>${c.t("DOM", "SUN")}</b><span>6:30</span><small>PM</small></div>
    <h3>${esc(svcName(c))}</h3><div class="time">${esc(svcLabel(c))}</div>
    <address>${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}</address>
    <p class="small mb-0" style="opacity:.85">${c.t("Próximo culto", "Next service")}: <span data-next-service>${c.t("domingo, 6:30 PM", "Sunday, 6:30 PM")}</span></p>
  </div>
  <div class="reveal">
    <span class="eyebrow">${c.t("Cultos e eventos", "Services & events")}</span>
    <h2 class="sec-title">${c.t("Participe dos nossos cultos.", "Join our services.")}</h2>${rule}
    <p>${c.t("Todos os domingos nos reunimos para adorar juntos. Quando houver novos eventos, eles serão divulgados nesta página.", "Every Sunday we gather to worship together. When new events are scheduled, they will be announced on this page.")}</p>
    <div class="btn-row">${btn(c.h("cultos-e-eventos.html"), c.t("Ver Programação", "View Schedule"), "green", "bi-calendar3")}${btnExt(dirUrl, c.t("Como Chegar", "Get Directions"), "cream", "bi-geo-alt-fill")}</div>
  </div></div></div></section>

<section class="sec sec--green" id="online"><div class="wrap center reveal">
  ${heading(c.t("Assista online", "Watch online"), c.t("Adore conosco de onde estiver.", "Worship with us wherever you are."))}
  ${C.youtube.featuredVideoId ? `<div class="video-box" data-yt="${esc(C.youtube.featuredVideoId)}"><button class="btn-fw btn-fw--green" type="button"><i class="bi bi-play-circle-fill"></i>${c.t("Reproduzir", "Play")}</button></div>`
    : `<div class="video-box"><div class="placeholder"><i class="bi bi-play-circle" aria-hidden="true"></i><strong style="font-family:var(--font-editorial);font-size:1.3rem">${c.t("Nossas transmissões oficiais aparecerão aqui", "Our official broadcasts will appear here")}</strong><span>${c.t("Próximo culto", "Next service")}: ${esc(svcLabel(c))}</span></div></div>`}
  <div class="btn-row">${btn(c.h("assista-online.html"), c.t("Assistir ao Culto Online", "Watch Service Online"), "green", "bi-play-circle-fill")}</div>
</div></section>

<section class="sec sec--cream" id="oracao"><div class="wrap"><div class="split split--rev">
  <div class="reveal"><div class="frame-gold">${crossPhoto(c, c.t("Cruz ao nascer do sol", "Cross at sunrise"))}</div></div>
  <div class="reveal">
    <span class="eyebrow">${c.t("Pedidos de oração", "Prayer requests")}</span>
    <h2 class="sec-title">${c.t("Como podemos orar por você?", "How can we pray for you?")}</h2>${rule}
    <p>${c.t("Compartilhe seu pedido de oração com nossa equipe. Queremos caminhar juntos em fé, esperança e comunhão.", "Share your prayer request with our team. We want to walk together in faith, hope and fellowship.")}</p>
    <div class="btn-row">${btn(c.h("pedidos-de-oracao.html"), c.t("Enviar Pedido de Oração", "Send a Prayer Request"), "green", "bi-heart")}</div>
  </div></div></div></section>

<section class="sec sec--white" id="ofertas"><div class="wrap center reveal">
  ${heading(c.t("Dízimos e ofertas", "Tithes and offerings"), c.t("Generosidade que fortalece nossa missão.", "Generosity that strengthens our mission."), `${esc(K.tithes.verse[c.lang])} <strong>${esc(K.tithes.verse.ref[c.lang])}</strong>`)}
  <div class="btn-row">${btn(c.h("ofertas.html"), c.t("Conheça as Formas de Contribuir", "See How to Give"), "green", "bi-arrow-right")}</div>
</div></section>

<section class="sec sec--cream2" id="galeria"><div class="wrap center reveal">
  ${heading(c.t("Galeria", "Gallery"), c.t("Momentos que compartilhamos em família.", "Moments we share as a family."))}
  ${galleryBlock(c)}
  <div class="btn-row">${btn(c.h("galeria.html"), c.t("Ver Galeria Completa", "View Full Gallery"), "green", "bi-images")}</div>
</div></section>

<section class="sec sec--cream center" id="visite"><div class="wrap reveal">
  ${heading(c.t("Venha nos visitar", "Come visit us"), c.t("Você e sua família são muito bem-vindos!", "You and your family are very welcome!"))}
  <div class="split text-start">
    <div><ul class="contact-list">
      <li><i class="bi bi-geo-alt-fill"></i><address class="m-0">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address></li>
      <li><i class="bi bi-clock"></i><span>${esc(svcName(c))}<br>${esc(svcLabel(c))}</span></li>
      ${C.contact.phone ? `<li><i class="bi bi-telephone"></i><a href="${telHref}">${esc(C.contact.phone)}</a></li>` : ""}
      ${C.contact.email ? `<li><i class="bi bi-envelope"></i><a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a></li>` : ""}</ul>
      <div class="btn-row">${btnExt(dirUrl, c.t("Como Chegar", "Get Directions"), "green", "bi-geo-alt-fill")}${btn(c.h("contato.html"), c.t("Entre em Contato", "Contact Us"), "cream", "bi-envelope")}</div></div>
    <iframe class="map-embed" title="${c.t("Mapa", "Map")} — ${esc(C.name)}" src="${mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div></div></section>`;
}

/* ================= PÁGINAS ================= */
const defs = [];
const def = (d) => defs.push(d);

def({ file: "index.html", key: "home", jsonld: true, body: homeBody,
  title: ["Family Worship Church | Igreja em Olathe, Kansas", "Family Worship Church | Church in Olathe, Kansas"],
  desc: ["Conheça a Family Worship Church em Olathe, Kansas. Um lugar para adorar, crescer na fé e viver em família. Culto de Celebração aos domingos, às 6:30 PM.", "Discover Family Worship Church in Olathe, Kansas. A place to worship, grow in faith and live as a family. Celebration Service on Sundays at 6:30 PM."] });

def({ file: "quem-somos.html", key: "quem",
  title: ["Quem Somos | Family Worship Church", "About Us | Family Worship Church"],
  desc: ["Conheça a história, a missão, os valores, o credo e os pastores da Family Worship Church, em Olathe, Kansas.", "Learn about the history, mission, values, creed and pastors of Family Worship Church in Olathe, Kansas."],
  body: (c) => `${pageHero(c, c.t("Conheça a Family Worship Church.", "Get to know Family Worship Church."), c.t(esc(C.slogan), "A place to worship, grow in faith and live as a family."), [[c.t("Quem Somos", "About Us")]])}
<section class="sec sec--cream"><div class="wrap"><div class="split">
  <div class="reveal"><span class="eyebrow">${c.t("Apresentação", "Welcome")}</span><h2 class="sec-title">${c.t("Seja bem-vindo à Family Worship Church", "Welcome to Family Worship Church")}</h2>${rule}${c.P(K.welcome[c.lang])}</div>
  <div class="reveal"><div class="frame-gold">${churchPhoto(c)}</div></div></div></div></section>
<section class="sec sec--white" id="historia"><div class="wrap"><div class="reveal"><span class="eyebrow">${c.t("Nossa história", "Our story")}</span><h2 class="sec-title">${c.t("Nossa História", "Our History")}</h2>${rule}<div class="prose">${c.P(K.history[c.lang])}</div></div></div></section>
<section class="sec sec--cream2"><div class="wrap center reveal">${heading(c.t("Identidade", "Identity"), c.t("Missão e valores", "Mission and values"))}
  <div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))"><article class="fw-card text-start"><div class="fw-card__body"><h3>${c.t("Nossa Missão", "Our Mission")}</h3><p>${esc(K.mission[c.lang])}</p></div></article>
  <article class="fw-card text-start"><div class="fw-card__body"><h3>${c.t("Nossa Visão", "Our Vision")}</h3><p>${esc(K.vision[c.lang])}</p></div></article>
  <article class="fw-card text-start"><div class="fw-card__body"><h3>${c.t("Nossos Valores", "Our Values")}</h3><p>${K.values[c.lang].map(esc).join(" · ")}</p></div></article></div>
  <div class="mt-4">${pillars(c)}</div></div></section>
<section class="sec sec--green" id="pastores"><div class="wrap"><div class="split split--rev">
  <div class="reveal">${pastorFrame(c)}</div>
  <div class="reveal"><span class="eyebrow">${c.t("Nossa liderança", "Our leadership")}</span><h2 class="sec-title">${c.t("Conheça nossos pastores.", "Meet our pastors.")}</h2>${rule}
    <p style="font-family:var(--font-editorial);font-size:1.6rem;line-height:1.4">${esc(C.pastors.first)}<br>${esc(C.pastors.second)}</p>
    <p>${esc(K.pastorsBio[c.lang])}</p><p>${esc(K.luceliaBio[c.lang])}</p></div></div></div></section>
<section class="sec sec--cream" id="credo"><div class="wrap"><div class="center reveal">${heading(c.t("No que cremos", "What we believe"), c.t("Nosso Credo", "Our Creed"), esc(K.creedIntro[c.lang]))}</div>
  <div class="reveal">${creedList(c)}</div></div></section>
<section class="sec sec--cream2"><div class="wrap center reveal">${heading(c.t("Acolhimento", "Welcome"), c.t("Você e sua família são muito bem-vindos!", "You and your family are very welcome!"), c.t("Venha como você está. Teremos alegria em receber você em nossos cultos.", "Come as you are. We would be glad to welcome you at our services."))}</div></section>
<section class="sec sec--white"><div class="wrap center reveal">${heading(c.t("Galeria", "Gallery"), c.t("Momentos que compartilhamos em família.", "Moments we share as a family."))}${galleryBlock(c, 3)}</div></section>
${visitCta(c)}` });

def({ file: "nossa-visao.html", key: "visao",
  title: ["Nossa Visão | Family Worship Church", "Our Vision | Family Worship Church"],
  desc: ["Uma família, uma fé, um propósito. Conheça a visão, a missão e os valores da Family Worship Church.", "One family, one faith, one purpose. Discover the vision, mission and values of Family Worship Church."],
  body: (c) => `${pageHero(c, c.t("Uma família, uma fé, um propósito.", "One family, one faith, one purpose."), c.t("Adorar, crescer na fé e viver em família.", "Worship, grow in faith and live as a family."), [[c.t("Nossa Visão", "Our Vision")]], true)}
<section class="sec sec--cream"><div class="wrap"><div class="reveal"><span class="eyebrow">${c.t("Visão institucional", "Institutional vision")}</span><h2 class="sec-title">${c.t("Visão Institucional", "Institutional Vision")}</h2>${rule}<div class="prose">${c.P(K.institutional[c.lang])}</div></div></div></section>
<section class="sec sec--white"><div class="wrap"><div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
  <article class="fw-card reveal"><div class="fw-card__body"><h3>${c.t("Nossa Missão", "Our Mission")}</h3><p>${esc(K.mission[c.lang])}</p></div></article>
  <article class="fw-card reveal"><div class="fw-card__body"><h3>${c.t("Nossa Visão", "Our Vision")}</h3><p>${esc(K.vision[c.lang])}</p></div></article>
  <article class="fw-card reveal"><div class="fw-card__body"><h3>${c.t("Nossos Valores", "Our Values")}</h3><ul class="values-list">${K.values[c.lang].map((v) => `<li>${esc(v)}</li>`).join("")}</ul></div></article>
  <article class="fw-card reveal"><div class="fw-card__body"><h3>${c.t("Serviço ao Próximo", "Serving Our Neighbor")}</h3><p>${esc(K.serviceToNeighbor[c.lang])}</p></div></article></div></div></section>
<section class="sec sec--green"><div class="wrap center reveal">${heading(c.t("Texto bíblico", "Scripture"), K.verse.ref[c.lang])}
  <blockquote class="verse-big">${esc(K.verse.text[c.lang])}</blockquote><p class="verse-tag">${esc(K.verse.tagline[c.lang])}</p></div></section>
<section class="sec sec--cream"><div class="wrap center reveal">${heading(c.t("Nossos pilares", "Our pillars"), c.t("Adorar, crescer na fé e viver em família.", "Worship, grow in faith and live as a family."))}${pillars(c, true)}</div></section>
${visitCta(c)}` });

def({ file: "ministerios.html", key: "min",
  title: ["Ministérios | Family Worship Church", "Ministries | Family Worship Church"],
  desc: ["Encontre seu lugar na comunidade da Family Worship Church, em Olathe, Kansas.", "Find your place in the Family Worship Church community in Olathe, Kansas."],
  body: (c) => `${pageHero(c, c.t("Encontre seu lugar em nossa comunidade.", "Find your place in our community."), c.t("Há um lugar para você e sua família.", "There is a place for you and your family."), [[c.t("Ministérios", "Ministries")]])}
<section class="sec sec--cream"><div class="wrap center reveal">${C.ministries.length ? `<div class="cards">${C.ministries.map((m) => minCard(c, m)).join("")}</div>` : `<div class="empty-state"><i class="bi bi-people" aria-hidden="true"></i>${c.t("Os ministérios oficiais serão apresentados aqui em breve.", "Our official ministries will be presented here soon.")}<br><small style="font-family:var(--font-functional);font-size:.9rem">${c.t("Cada ministério confirmado terá nome, descrição, objetivo, público, responsáveis, horários, atividades e contato.", "Each confirmed ministry will include its name, description, purpose, audience, leaders, schedule, activities and contact.")}</small></div>`}</div></section>${visitCta(c)}` });

for (const m of C.ministries) {
  def({ file: `ministerios/${m.slug}.html`, depth: 1, key: "min", title: [`${m.name} | Ministérios | Family Worship Church`, `${m.name} | Ministries | Family Worship Church`], desc: [m.summary || m.name, m.summary || m.name],
    body: (c) => `${pageHero(c, esc(m.name), esc(m.summary || ""), [[c.t("Ministérios", "Ministries"), "ministerios.html"], [esc(m.name)]])}
<section class="sec sec--cream"><div class="wrap"><div class="split"><div class="prose reveal">
  ${[[c.t("Objetivo", "Purpose"), m.goal], [c.t("Público atendido", "Audience"), m.audience], [c.t("Responsáveis", "Leaders"), m.leaders], [c.t("Horários", "Schedule"), m.schedule], [c.t("Atividades", "Activities"), m.activities], [c.t("Como participar", "How to join"), m.how]].filter(([, v]) => v).map(([t, v]) => `<h2>${t}</h2><p>${esc(v)}</p>`).join("")}
  <div class="btn-row">${btn(c.h("contato.html"), c.t("Fale conosco", "Contact us"), "green", "bi-envelope")}</div></div>
  <div class="reveal">${m.photo ? `<div class="frame-gold"><img src="${c.b}${esc(m.photo)}" alt="${esc(m.name)}"></div>` : slot("bi-camera", c.t("Fotografia do ministério", "Ministry photo"))}</div></div></div></section>` });
}

const evT = (c, e) => (c.lang === "en" && e.titleEn) || e.title;
const evD = (c, e) => (c.lang === "en" && e.descriptionEn) || e.description || "";
const evWhen = (e) => (e.date || e.time) ? `<p><i class="bi bi-calendar-event me-1"></i>${esc(e.date)}${e.date && e.time ? " · " : ""}${esc(e.time || "")}</p>` : "";
const evCard = (c, e) => `<article class="fw-card">${e.photo ? `<img class="fw-card__img" src="${c.b}${esc(e.photo)}" width="1000" height="563" alt="${esc(evT(c, e))}" loading="lazy" decoding="async">` : ""}<div class="fw-card__body"><h3>${esc(evT(c, e))}</h3>${evWhen(e)}<p>${esc(evD(c, e))}</p><div class="mt-auto">${btn(c.h(`cultos-e-eventos/${esc(e.slug)}.html`), c.t("Detalhes", "Details"), "cream", "bi-arrow-right")}</div></div></article>`;
def({ file: "cultos-e-eventos.html", key: "cultos",
  title: ["Cultos e Eventos | Family Worship Church", "Services & Events | Family Worship Church"],
  desc: ["Culto de Celebração aos domingos, às 6:30 PM, em Olathe, Kansas. Veja a programação da Family Worship Church.", "Celebration Service on Sundays at 6:30 PM in Olathe, Kansas. See the Family Worship Church schedule."],
  body: (c) => `${pageHero(c, c.t("Participe dos nossos cultos e eventos.", "Join our services and events."), `${esc(svcName(c))} · ${esc(svcLabel(c))}`, [[c.t("Cultos e Eventos", "Services & Events")]])}
<section class="sec sec--cream"><div class="wrap"><div class="split">
  <div class="service-card reveal"><div class="cal-visual" aria-hidden="true"><b>${c.t("DOM", "SUN")}</b><span>6:30</span><small>PM</small></div><h3>${esc(svcName(c))}</h3><div class="time">${esc(svcLabel(c))}</div>
    <address>${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address><p class="small" style="opacity:.85">${c.t("Próximo culto", "Next service")}: <span data-next-service>${c.t("domingo, 6:30 PM", "Sunday, 6:30 PM")}</span><br>${c.t("Horário de Kansas (America/Chicago)", "Kansas time (America/Chicago)")}</p></div>
  <div class="reveal"><span class="eyebrow">${c.t("Programação semanal", "Weekly schedule")}</span><h2 class="sec-title">${c.t("Todos os domingos.", "Every Sunday.")}</h2>${rule}
    <p>${c.t("Venha adorar conosco. Se você mora em outro fuso horário, lembre-se de que o horário é de Olathe, Kansas (Central Time).", "Come worship with us. If you live in another time zone, remember that the time is for Olathe, Kansas (Central Time).")}</p>
    <div class="btn-row"><button class="btn-fw btn-fw--green" type="button" data-add-calendar><i class="bi bi-calendar-plus"></i>${c.t("Adicionar ao Calendário", "Add to Calendar")}</button>${btnExt(dirUrl, c.t("Como Chegar", "Get Directions"), "cream", "bi-geo-alt-fill")}</div></div></div></div></section>
<section class="sec sec--white"><div class="wrap center reveal">${heading(c.t("Eventos futuros", "Upcoming events"), c.t("Calendário de eventos", "Events calendar"))}
  ${C.events.length ? `<div class="cards">${C.events.map((e) => evCard(c, e)).join("")}</div>` : `<div class="empty-state"><i class="bi bi-calendar3"></i>${c.t("Em breve, novas programações serão disponibilizadas.", "Soon, new schedules will be announced.")}</div>`}</div></section>${visitCta(c)}` });

for (const e of C.events) {
  def({ file: `cultos-e-eventos/${e.slug}.html`, depth: 1, key: "cultos", title: [`${e.title} | Cultos e Eventos | Family Worship Church`, `${e.titleEn || e.title} | Services & Events | Family Worship Church`], desc: [e.description || e.title, e.descriptionEn || e.description || e.title],
    body: (c) => `${pageHero(c, esc(evT(c, e)), [e.date, e.time].filter(Boolean).map(esc).join(" · "), [[c.t("Cultos e Eventos", "Services & Events"), "cultos-e-eventos.html"], [esc(evT(c, e))]])}
<section class="sec sec--cream"><div class="wrap prose reveal">${e.photoFull ? `<img class="ev-full" src="${c.b}${esc(e.photoFull)}" width="1672" height="941" alt="${esc(evT(c, e))}" decoding="async">` : ""}<p>${esc(evD(c, e))}</p>${e.verse ? `<p><em>${esc((c.lang === "en" && e.verseEn) || e.verse)}</em></p>` : ""}<p><i class="bi bi-geo-alt-fill text-gold"></i> ${esc(e.location || addrLine)}</p>
<div class="btn-row">${btnExt(dirUrl, c.t("Como Chegar", "Get Directions"), "green", "bi-geo-alt-fill")}${btn(c.h("cultos-e-eventos.html"), c.t("Voltar à programação", "Back to schedule"), "cream", "bi-arrow-left")}</div></div></section>` });
}

def({ file: "pedidos-de-oracao.html", key: "oracao",
  title: ["Pedidos de Oração | Family Worship Church", "Prayer Requests | Family Worship Church"],
  desc: ["Compartilhe seu pedido de oração com a equipe da Family Worship Church. Seu pedido é tratado com cuidado e respeito.", "Share your prayer request with the Family Worship Church team. Your request is handled with care and respect."],
  body: (c) => `${pageHero(c, c.t("Estamos aqui para orar com você.", "We are here to pray with you."), c.t("Como podemos orar por você?", "How can we pray for you?"), [[c.t("Pedidos de Oração", "Prayer Requests")]])}
<section class="sec sec--cream"><div class="wrap"><div class="split" style="align-items:start">
  <div class="reveal"><span class="eyebrow">${c.t("Caminhando juntos", "Walking together")}</span><h2 class="sec-title">${c.t("Compartilhe seu pedido.", "Share your request.")}</h2>${rule}
    <p>${c.t("Compartilhe seu pedido de oração com nossa equipe. Queremos caminhar juntos em fé, esperança e comunhão.", "Share your prayer request with our team. We want to walk together in faith, hope and fellowship.")}</p>
    <p>${c.t("Seu pedido não é publicado e só é acessado pelos responsáveis. Nome, e-mail e telefone são opcionais.", "Your request is not published and is only accessed by those responsible. Name, email and phone are optional.")}</p></div>
  <form class="fw-form reveal" data-fw-form="prayer" novalidate>
    <div class="hp-field" aria-hidden="true"><label>Site<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="row g-3"><div class="col-12"><label for="nome">${c.t("Nome (opcional)", "Name (optional)")}</label><input class="form-control" id="nome" name="nome" autocomplete="name" maxlength="120"></div>
    <div class="col-md-6"><label for="email">${c.t("E-mail (opcional)", "Email (optional)")}</label><input class="form-control" type="email" id="email" name="email" autocomplete="email" maxlength="160"></div>
    <div class="col-md-6"><label for="telefone">${c.t("Telefone (opcional)", "Phone (optional)")}</label><input class="form-control" type="tel" id="telefone" name="telefone" autocomplete="tel" maxlength="30"></div>
    <div class="col-12"><label for="pedido">${c.t("Pedido de oração", "Prayer request")} <span class="req">*</span></label><textarea class="form-control" id="pedido" name="pedido" rows="5" maxlength="3000" required></textarea></div>
    <div class="col-12"><label for="contato">${c.t("Preferência de contato", "Contact preference")}</label><select class="form-select" id="contato" name="contato"><option value="nenhum">${c.t("Não desejo ser contatado", "I do not wish to be contacted")}</option><option value="email">${c.t("Por e-mail", "By email")}</option><option value="telefone">${c.t("Por telefone", "By phone")}</option></select></div>
    <div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" id="confidencial" name="confidencial" value="sim"><label class="form-check-label fw-normal" for="confidencial">${c.t("Solicito tratamento confidencial do meu pedido.", "I request that my request be kept confidential.")}</label></div></div>
    <div class="col-12">${consent(c, c.t(`Concordo com o uso das informações para fins de oração e contato, conforme a <a href="${c.h("politica-de-privacidade.html")}">Política de Privacidade</a>.`, `I agree to the use of this information for prayer and contact, according to the <a href="${c.h("politica-de-privacidade.html")}">Privacy Policy</a>.`))}</div></div>
    <button class="btn-fw btn-fw--green" type="submit"><i class="bi bi-heart"></i>${c.t("Enviar Meu Pedido de Oração", "Send My Prayer Request")}</button>
    <div class="form-feedback" role="status" aria-live="polite" tabindex="-1"></div>
  </form></div></div></section>` });

const payCard = (cls, brand, label, value, c) => `<div class="pay-card ${cls}"><div class="pay-brand" aria-hidden="true">${brand}</div><div class="pay-info"><span>${label}</span><strong>${esc(value).replace("@", "<wbr>@")}</strong>
  <button class="btn-copy" type="button" data-copy="${esc(value)}" data-copied="${c.t("Copiado!", "Copied!")}"><i class="bi bi-clipboard"></i> <span>${c.t("Copiar", "Copy")}</span></button></div></div>`;
def({ file: "ofertas.html", key: "ofertas",
  title: ["Dízimos e Ofertas | Family Worship Church", "Tithes & Offerings | Family Worship Church"],
  desc: ["Dízimos e ofertas: contribua com a Family Worship Church por Zelle ou Venmo.", "Tithes and offerings: give to Family Worship Church via Zelle or Venmo."],
  body: (c) => `${pageHero(c, c.t("Dízimos e Ofertas", "Tithes and Offerings"), c.t("Generosidade que fortalece nossa missão.", "Generosity that strengthens our mission."), [[c.t("Ofertas", "Giving")]], true)}
<section class="sec sec--cream"><div class="wrap center reveal">
  <blockquote class="verse-quote">${esc(K.tithes.verse[c.lang])} <span class="verse-ref">${esc(K.tithes.verse.ref[c.lang])}</span></blockquote>
  ${C.donations.enabled ? `<div class="pay-grid">${C.donations.zelle ? payCard("pay-zelle", "<b>Zelle</b>", "Zelle", C.donations.zelle, c) : ""}${C.donations.venmo ? payCard("pay-venmo", "<b>venmo</b>", "Venmo", C.donations.venmo, c) : ""}</div>` : `<div class="empty-state">${c.t("As formas de contribuição serão divulgadas em breve.", "Ways to give will be announced soon.")}</div>`}
  <div class="gold-rule" aria-hidden="true"><i class="bi bi-heart" style="color:var(--gold-metallic);font-size:1.8rem"></i></div>
  <p class="thanks">${esc(K.tithes.thanks[c.lang])}</p>
  <p class="small" style="max-width:36rem;margin:1rem auto 0">${c.t("A contribuição é voluntária. Dúvidas? Fale com nossa equipe.", "Giving is voluntary. Questions? Talk to our team.")}</p>
  <div class="btn-row">${btn(c.h("contato.html"), c.t("Entre em Contato", "Contact Us"), "cream", "bi-envelope")}</div>
</div></section>${visitCta(c)}` });

def({ file: "contato.html", key: "contato",
  title: ["Contato | Family Worship Church", "Contact | Family Worship Church"],
  desc: ["Entre em contato com a Family Worship Church, em 15550 S Black Bob Rd, Olathe, Kansas. Culto de Celebração aos domingos, 6:30 PM.", "Contact Family Worship Church at 15550 S Black Bob Rd, Olathe, Kansas. Celebration Service on Sundays at 6:30 PM."],
  body: (c) => {
    const ch = [];
    if (C.contact.phone) ch.push(`<li><i class="bi bi-telephone"></i><a href="${telHref}">${esc(C.contact.phone)}</a></li>`);
    if (C.contact.whatsapp) ch.push(`<li><i class="bi bi-whatsapp"></i><a href="https://wa.me/${esc(C.contact.whatsapp.replace(/\D/g, ""))}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>`);
    if (C.contact.email) ch.push(`<li><i class="bi bi-envelope"></i><a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a></li>`);
    [["instagram", "bi-instagram", "Instagram"], ["facebook", "bi-facebook", "Facebook"], ["youtube", "bi-youtube", "YouTube"]].forEach(([k, i, n]) => C.social[k] && ch.push(`<li><i class="bi ${i}"></i><a href="${esc(C.social[k])}" target="_blank" rel="noopener noreferrer">${n}</a></li>`));
    return `${pageHero(c, c.t("Será uma alegria receber você.", "It will be a joy to welcome you."), "", [[c.t("Contato", "Contact")]])}
<section class="sec sec--cream"><div class="wrap"><div class="split" style="align-items:start">
  <div class="reveal"><h2 class="sec-title">${esc(C.name)}</h2>${rule}
    <ul class="contact-list"><li><i class="bi bi-geo-alt-fill"></i><address class="m-0">${esc(A.street)}<br>${esc(A.city)}, ${esc(A.state)} ${esc(A.zipCode)}<br>${esc(A.country)}</address></li>
    <li><i class="bi bi-clock"></i><span>${esc(svcName(c))}<br>${esc(svcLabel(c))}</span></li>${ch.join("")}</ul>
    <div class="btn-row">${btnExt(dirUrl, c.t("Traçar Minha Rota", "Get Directions"), "green", "bi-geo-alt-fill")}${contactBtns(c)}</div>
    <iframe class="map-embed mt-4" title="${c.t("Mapa", "Map")} — ${esc(C.name)}" src="${mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  <form class="fw-form reveal" data-fw-form="contact" novalidate><h2 class="h4 mb-3">${c.t("Envie uma mensagem", "Send a message")}</h2>
    <div class="hp-field" aria-hidden="true"><label>Site<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="row g-3"><div class="col-12"><label for="nome">${c.t("Nome", "Name")} <span class="req">*</span></label><input class="form-control" id="nome" name="nome" autocomplete="name" maxlength="120" required></div>
    <div class="col-md-6"><label for="email">${c.t("E-mail", "Email")} <span class="req">*</span></label><input class="form-control" type="email" id="email" name="email" autocomplete="email" maxlength="160" required></div>
    <div class="col-md-6"><label for="telefone">${c.t("Telefone (opcional)", "Phone (optional)")}</label><input class="form-control" type="tel" id="telefone" name="telefone" autocomplete="tel" maxlength="30"></div>
    <div class="col-12"><label for="assunto">${c.t("Assunto", "Subject")} <span class="req">*</span></label><input class="form-control" id="assunto" name="assunto" maxlength="140" required></div>
    <div class="col-12"><label for="mensagem">${c.t("Mensagem", "Message")} <span class="req">*</span></label><textarea class="form-control" id="mensagem" name="mensagem" rows="5" maxlength="3000" required></textarea></div>
    <div class="col-12">${consent(c, c.t(`Concordo com o uso das informações para responder ao meu contato, conforme a <a href="${c.h("politica-de-privacidade.html")}">Política de Privacidade</a>.`, `I agree to the use of this information to reply to my message, according to the <a href="${c.h("politica-de-privacidade.html")}">Privacy Policy</a>.`))}</div></div>
    <button class="btn-fw btn-fw--green" type="submit"><i class="bi bi-send"></i>${c.t("Enviar Mensagem", "Send Message")}</button>
    <div class="form-feedback" role="status" aria-live="polite" tabindex="-1"></div></form></div></div></section>`;
  } });

def({ file: "assista-online.html", key: "",
  title: ["Assista Online | Family Worship Church", "Watch Online | Family Worship Church"],
  desc: ["Adore conosco, onde você estiver. Transmissões e mensagens da Family Worship Church.", "Worship with us wherever you are. Broadcasts and messages from Family Worship Church."],
  body: (c) => `${pageHero(c, c.t("Adore conosco, onde você estiver.", "Worship with us, wherever you are."), "", [[c.t("Assista Online", "Watch Online")]], true)}
<section class="sec sec--cream"><div class="wrap reveal">
  ${C.youtube.isLive && C.youtube.featuredVideoId ? `<p><span class="badge" style="background:#b3261e">${c.t("AO VIVO", "LIVE")}</span></p>` : ""}
  ${C.youtube.featuredVideoId ? `<div class="video-box" data-yt="${esc(C.youtube.featuredVideoId)}"><button class="btn-fw btn-fw--green" type="button"><i class="bi bi-play-circle-fill"></i>${c.t("Reproduzir vídeo", "Play video")}</button></div>`
    : `<div class="video-box"><div class="placeholder"><i class="bi bi-play-circle"></i><strong style="font-family:var(--font-editorial);font-size:1.4rem">${c.t("Não há transmissão disponível no momento", "No broadcast is available right now")}</strong><span>${c.t("Próximo culto", "Next service")}: ${esc(svcLabel(c))}</span><span data-next-service></span></div></div>`}
  <div class="btn-row">${C.youtube.channelUrl ? btnExt(esc(C.youtube.channelUrl), c.t("Acessar o YouTube", "Open YouTube"), "green", "bi-youtube") : ""}<button class="btn-fw btn-fw--cream" type="button" data-share data-copied="${c.t("Link copiado!", "Link copied!")}"><i class="bi bi-share"></i>${c.t("Compartilhar", "Share")}</button></div>
</div></section>
<section class="sec sec--white"><div class="wrap center reveal">${heading(c.t("Cultos anteriores", "Past services"), c.t("Mensagens e cultos", "Messages and services"))}
  ${C.youtube.videos.length ? `<div class="cards">${C.youtube.videos.map((v) => `<article class="fw-card"><div class="video-box" data-yt="${esc(v.id)}" style="border:0"><button class="btn-fw btn-fw--green" type="button"><i class="bi bi-play-fill"></i>${c.t("Assistir", "Watch")}</button></div><div class="fw-card__body"><h3>${esc(v.title)}</h3></div></article>`).join("")}</div>`
    : `<div class="empty-state"><i class="bi bi-camera-video"></i>${c.t("Os cultos e mensagens anteriores serão disponibilizados aqui em breve.", "Past services and messages will be available here soon.")}</div>`}</div></section>${visitCta(c)}` });

const cats = [...new Set(C.gallery.map((g) => g.category).filter(Boolean))];
def({ file: "galeria.html", key: "",
  title: ["Galeria | Family Worship Church", "Gallery | Family Worship Church"],
  desc: ["Memórias da nossa família: fotos dos cultos, eventos e da comunidade da Family Worship Church.", "Memories of our family: photos of services, events and the Family Worship Church community."],
  body: (c) => `${pageHero(c, c.t("Memórias da nossa família.", "Memories of our family."), c.t("Momentos que compartilhamos em família.", "Moments we share as a family."), [[c.t("Galeria", "Gallery")]])}
<section class="sec sec--cream"><div class="wrap">
  ${cats.length > 1 ? `<div class="filters"><button type="button" data-filter="all" aria-pressed="true">${c.t("Todas", "All")}</button>${cats.map((x) => `<button type="button" data-filter="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join("")}</div>` : ""}
  ${C.gallery.length ? galleryBlock(c, C.gallery.length) : `${galleryBlock(c, 6)}<p class="center mt-4">${c.t("As fotografias autorizadas dos cultos, eventos e ministérios serão publicadas aqui.", "Authorized photos of services, events and ministries will be published here.")}</p>`}</div></section>${visitCta(c)}` });

def({ file: "politica-de-privacidade.html", key: "",
  title: ["Política de Privacidade | Family Worship Church", "Privacy Policy | Family Worship Church"],
  desc: ["Como a Family Worship Church trata as informações enviadas pelos formulários do site.", "How Family Worship Church handles the information submitted through the website forms."],
  body: (c) => `${pageHero(c, c.t("Política de Privacidade", "Privacy Policy"), "", [[c.t("Política de Privacidade", "Privacy Policy")]])}
<section class="sec sec--cream"><div class="wrap prose">
${pending(c.t("Texto-base para revisão da igreja e de assessoria jurídica antes da publicação definitiva.", "Draft text to be reviewed by the church and legal counsel before final publication."))}
${c.lang === "pt" ? `<h2>Quais informações coletamos</h2><p>Somente as informações que você escolhe enviar pelos formulários de Pedidos de Oração e de Contato (por exemplo: nome, e-mail, telefone e mensagem).</p>
<h2>Como usamos</h2><p>Usamos as informações apenas para orar por você, responder ao seu contato e, quando você solicitar, entrar em contato. Pedidos de oração não são publicados.</p>
<h2>Confidencialidade</h2><p>Os pedidos e mensagens são acessados somente pelos responsáveis designados pela igreja. Você pode solicitar tratamento confidencial no formulário.</p>
<h2>Compartilhamento</h2><p>Não vendemos nem compartilhamos suas informações com terceiros para fins comerciais.</p>
<h2>Serviços de terceiros</h2><p>Este site pode incorporar o Google Maps e vídeos do YouTube, que possuem suas próprias políticas de privacidade.</p>
<h2>Seus direitos</h2><p>Você pode solicitar a correção ou a exclusão das informações enviadas pelo e-mail ${esc(C.contact.email || "")} ou pela página de Contato.</p>`
: `<h2>What information we collect</h2><p>Only the information you choose to send through the Prayer Request and Contact forms (for example: name, email, phone and message).</p>
<h2>How we use it</h2><p>We use the information only to pray for you, to reply to your message and, when you ask, to get in touch. Prayer requests are never published.</p>
<h2>Confidentiality</h2><p>Requests and messages are accessed only by people designated by the church. You may ask for confidential treatment on the form.</p>
<h2>Sharing</h2><p>We do not sell or share your information with third parties for commercial purposes.</p>
<h2>Third-party services</h2><p>This site may embed Google Maps and YouTube videos, which have their own privacy policies.</p>
<h2>Your rights</h2><p>You may request correction or deletion of the information you sent by emailing ${esc(C.contact.email || "")} or through the Contact page.</p>`}
</div></section>` });

/* ---------- emitir páginas ---------- */
for (const lang of ["pt", "en"]) {
  for (const d of defs) {
    const c = makeCtx(lang, d.depth || 0);
    const i = lang === "en" ? 1 : 0;
    write((lang === "en" ? "en/" : "") + d.file, layout(c, { file: d.file, key: d.key, title: d.title[i], desc: d.desc[i], body: d.body(c), jsonld: d.jsonld ? churchLd(c) : "" }));
  }
}
{
  const c = makeCtx("pt", 0); c.h = (f) => "/" + f; c.b = "/"; c.up = "/";
  write("404.html", layout(c, { file: "404.html", key: "", title: "Página não encontrada | Family Worship Church", desc: "Página não encontrada.",
    body: `<section class="sec sec--cream center" style="min-height:50vh"><div class="wrap"><h1 class="sec-title">Página não encontrada / Page not found</h1>${rule}<div class="btn-row">${btn("/index.html", "Voltar para a Home", "green", "bi-house")}${btn("/en/index.html", "Back to Home (English)", "cream", "bi-house")}</div></div></section>` }));
}

/* ---------- sitemap, robots, favicon ---------- */
const origin = SITE || "https://DOMINIO-PENDENTE";
const rels = (f) => (f === "index.html" ? "" : f.replace(/\.html$/, ""));
const urlEntry = (loc, f) => `  <url><loc>${loc}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="${origin}/${rels(f)}"/><xhtml:link rel="alternate" hreflang="en" href="${origin}/en/${rels(f)}"/></url>`;
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${defs.flatMap((d) => [urlEntry(`${origin}/${rels(d.file)}`, d.file), urlEntry(`${origin}/en/${rels(d.file)}`, d.file)]).join("\n")}\n</urlset>\n`);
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
const jsOrder = ["config", "main", "navigation", "forms", "events", "gallery", "hero", "language"];
write("assets/js/site.min.js", jsOrder.map((f) => fs.readFileSync(path.join(site, "assets/js", f + ".js"), "utf8")).join("\n;\n") + "\n;document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});\n");
console.log(`OK — ${out.length} arquivos gerados em /site`);
