/* Configuração centralizada — Family Worship Church.
   Valores null NÃO são exibidos ao visitante e nenhum link fictício é criado.
   Depois de editar este arquivo, rode:  node build/build.mjs  (regenera páginas, sitemap e bundles). */
const churchConfig = {
  name: "Family Worship Church",
  pastors: { first: "Rev. Edimar Cabral", second: "Lucelia Cabral" },
  slogan: "Um lugar para adorar, crescer na fé e viver em família.",
  address: { street: "15550 S Black Bob Rd", city: "Olathe", state: "Kansas", zipCode: "66062", country: "United States" },
  service: { name: "Culto de Celebração", day: "Sunday", time: "18:30", timezone: "America/Chicago", label: "Domingo • 6:30 PM" },
  contact: { phone: "(913) 713-3814", whatsapp: null, email: "familyworshipchurchks@gmail.com" },
  social: { youtube: null, instagram: null, facebook: null },
  /* YouTube: preencha quando o canal oficial existir. isLive só deve ser true durante uma transmissão real. */
  youtube: { channelUrl: null, featuredVideoId: null, isLive: false, videos: [] /* [{id:"...", title:"..."}] */ },
  donations: { enabled: true, zelle: "familyworshipchurchks@gmail.com", venmo: "@Family-Church-1" },
  /* Endpoint de recebimento dos formulários (ex.: serviço de formulários ou backend próprio). null = envio desativado. */
  forms: { endpoint: null },
  /* Domínio definitivo (ex.: "https://www.exemplo.org"). Usado em canonical, Open Graph e sitemap. */
  siteUrl: null,
  /* Textos institucionais bilíngues (história, missão, visão, credo...) ficam em build/content.mjs */
  ministries: [], /* [{slug, name, summary, goal, audience, leaders, schedule, activities, how, photo}] */
  events: [],     /* [{slug, title, date:"2027-01-15", time:"19:00", description, location, photo}] */
  gallery: [],    /* [{src, alt, category}] — somente fotos autorizadas */
  languages: { default: "pt-BR", englishEnabled: true },
  agency: { name: "CAMALY", url: "https://camaly.com.br/" }
};
if (typeof window !== "undefined") window.churchConfig = churchConfig;
if (typeof module !== "undefined") module.exports = churchConfig;
