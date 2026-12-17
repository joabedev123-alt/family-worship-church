# Family Worship Church — site institucional

Site estático multipáginas (HTML5 + CSS + JS + Bootstrap 5 / Bootstrap Icons locais).

- **Publicar:** envie a pasta `site/` para qualquer hospedagem estática (Vercel, Netlify, Apache etc.).
- **Idiomas:** português na raiz e inglês em `/en`. O visitante troca pelas bandeiras do rodapé (e do menu mobile); a escolha fica salva. Textos institucionais bilíngues: `build/content.mjs`.
- **Editar conteúdo:** `site/assets/js/config.js` (valores `null`/vazios não aparecem no site) e depois `node build/build.mjs`.
- **Estrutura:** `build/build.mjs` gera todas as páginas (header, navbar, rodapé compartilhados), `sitemap.xml`, `robots.txt` e os bundles `site.min.css` / `site.min.js`. Os CSS por módulo estão em `site/assets/css/`.
- **Páginas:** Home, Quem Somos, Nossa Visão, Ministérios (+ página por ministério cadastrado), Cultos e Eventos (+ página por evento), Pedidos de Oração, Ofertas, Contato, Assista Online, Galeria, Política de Privacidade, 404.

## Validação visual
Referência: `site/assets/images/reference/reference-home-1280x880.jpg`. Captura do site em 1280×880: `docs/captura-final-1280x880.png`.
Comparada com a referência, a primeira dobra reproduz cabeçalho, navbar, hero, ornamentos e faixa de informações. Diferenças conhecidas (não é idêntico pixel a pixel): tipografia do título é Cinzel (a original parece outra serifada), ornamentos dourados superior/inferior esquerdos são SVG aproximados, e a fita dourada inferior direita faz parte da fotografia recortada.
Testes automatizados (Playwright + Chrome): sem overflow horizontal, sem erros de console e sem links quebrados em 360, 768, 1024 e 1440px (e 390/1280/1920 na Home). **Lighthouse não foi executado** — metas de performance/SEO/acessibilidade ainda não medidas.

## Materiais provisórios (substituir quando enviados)
- `images/pastors/pastores-header.webp`, `images/branding/logo-family-worship.webp`, `images/hero/cruz-nascer-do-sol.webp` são **recortes da imagem de referência** (1280px; baixa resolução, fundo creme em vez de transparente). Substituir por PNG/WebP transparente do logotipo e dos pastores, e pela foto original da cruz (mantenha os mesmos nomes ou ajuste `build.mjs`).
- Seções de fotos da igreja/galeria exibem molduras "em breve"; a foto da cruz é usada provisoriamente em algumas seções.

## Pendências (config.js / content.mjs)
Redes sociais, canal/vídeos do YouTube, telefone/WhatsApp/e-mail, textos oficiais (história, missão, visão, valores, biografias), ministérios, eventos, galeria, ofertas (provedor/URL), **endpoint dos formulários** (`forms.endpoint`) e domínio (`siteUrl`, usado em canonical/Open Graph/sitemap — hoje o sitemap usa `https://DOMINIO-PENDENTE`).

## Formulários e segurança
Validação, honeypot, tempo mínimo e limite de envios rodam no navegador. **Sem `forms.endpoint`, nada é enviado** e o visitante é avisado. Rate limiting real, sanitização, armazenamento privado e controle de acesso precisam ser feitos no backend/serviço receptor (HTTPS obrigatório). Nunca guarde pedidos de oração em arquivos públicos. A Política de Privacidade é um texto-base que precisa de revisão da igreja/jurídico.
Ofertas: nenhuma integração de pagamento ativa; nenhum dado financeiro inventado.

Produzido por CAMALY — https://camaly.com.br/
