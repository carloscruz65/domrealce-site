import { isFrontendRoute } from "../shared/frontend-routes";
import { homeHero } from "../shared/home-hero";
import { appProducts, productImage } from "../shared/app-products";
import { pageSEOData, DEFAULT_SOCIAL_IMAGE, SITE_CANONICAL_ORIGIN, isNonIndexableRoute } from "../shared/page-seo";

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// A resposta HTTP inicial deve indicar o mesmo endereço que a rota React.
// Atualizar os metadados existentes, sem criar tags duplicadas ou tratar robôs de forma diferente.
function withRouteMeta(template: string, route: string) {
  const page = Object.prototype.hasOwnProperty.call(pageSEOData, route) ? pageSEOData[route] : undefined;
  const canonical = escapeHtml(SITE_CANONICAL_ORIGIN + route);
  const replaceMeta = (html: string, key: "name" | "property", name: string, value: string) =>
    html.replace(new RegExp('<meta\\s+' + key + '="' + name + '"[^>]*>', "i"), () =>
      '<meta ' + key + '="' + name + '" content="' + escapeHtml(value) + '" />');
  let html = template.replace(/<link\s+rel="canonical"[^>]*>/i, () => '<link rel="canonical" href="' + canonical + '" />');
  html = replaceMeta(html, "property", "og:url", SITE_CANONICAL_ORIGIN + route);
  html = replaceMeta(html, "name", "twitter:url", SITE_CANONICAL_ORIGIN + route);
  if (isNonIndexableRoute(route)) return replaceMeta(html, "name", "robots", "noindex, nofollow");
  if (!page) return html;
  const title = page.title || pageSEOData["/"].title!;
  const description = page.description || pageSEOData["/"].description!;
  const image = page.image || DEFAULT_SOCIAL_IMAGE;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => "<title>" + escapeHtml(title) + "</title>");
  html = replaceMeta(html, "name", "description", description);
  html = replaceMeta(html, "name", "robots", page.noIndex ? "noindex, nofollow" : "index, follow");
  html = replaceMeta(html, "property", "og:title", title);
  html = replaceMeta(html, "property", "og:description", description);
  html = replaceMeta(html, "property", "og:type", page.type || "website");
  html = replaceMeta(html, "property", "og:image", image);
  html = replaceMeta(html, "name", "twitter:title", title);
  html = replaceMeta(html, "name", "twitter:description", description);
  html = replaceMeta(html, "name", "twitter:image", image);
  return html;
}

// Conteúdo inicial real, substituído pelo React quando a aplicação arranca.
// Não é um segundo H1 escondido nem uma resposta especial para robôs.
export function frontendHtml(template: string, pathname: string) {
  const known = isFrontendRoute(pathname);
  const route = pathname.replace(/\/+$/, "") || "/";
  const home = route === "/";
  if (known) template = withRouteMeta(template, route);
  let content = "";

  if (!known) {
    template = template
      .replace(/<title>[\s\S]*?<\/title>/i, "<title>Página não encontrada | DOMREALCE</title>")
      .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, follow" />')
      .replace(/<link\s+rel="canonical"[^>]*>/i, "");
    content = `<main class="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <section class="max-w-md text-center"><p class="text-brand-yellow font-bold">404</p>
      <h1 class="text-3xl font-bold mb-4">Página não encontrada</h1>
      <p class="text-gray-300 mb-6">A página que procura não existe ou foi movida.</p>
      <a class="text-brand-yellow underline" href="/">Voltar ao início</a>
      <a class="text-brand-yellow underline ml-4" href="/servicos">Ver serviços</a></section></main>`;
  } else if (home) {
    content = `<main class="min-h-screen bg-[#050505] text-white">
      <section class="pt-10 pb-10 md:pt-16 md:pb-12"><div class="container mx-auto px-4">
      <a href="/" class="text-brand-yellow font-bold">DOMREALCE</a>
      <div class="grid md:grid-cols-2 gap-8 items-center mt-6">
      <div class="text-center md:text-left">
      <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">${escapeHtml(homeHero.title)} <span class="text-brand-yellow">${escapeHtml(homeHero.highlight)}</span>,<br class="hidden sm:block" /> ${escapeHtml(homeHero.ending)}</h1>
      <p class="text-base sm:text-lg text-gray-300 mb-5">${escapeHtml(homeHero.description)}</p>
      <a class="text-brand-yellow underline" href="https://calcular.domrealce.com/">Calcular preço online</a>
      <a class="text-brand-yellow underline ml-4" href="#produtos-online">Ver produtos</a></div>
      <img src="${escapeHtml(homeHero.image)}" alt="Interior do atelier de impressão e acabamento da DOMREALCE em Paredes" class="w-full aspect-[4/3] object-cover rounded-2xl" fetchpriority="high" />
      </div></div></section>
      <section id="produtos-online" class="container mx-auto px-4 py-8" aria-label="Produtos online">
      <h2 class="text-3xl font-bold mb-4">O que pretende encomendar?</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">${appProducts.map(product => `<article class="rounded-xl border border-white/10 overflow-hidden"><img src="${escapeHtml(productImage(product.id))}" alt="${escapeHtml(product.name)}" class="w-full aspect-[16/9] object-cover" loading="lazy"><div class="p-3"><h3 class="font-bold">${escapeHtml(product.name)}</h3><p>${escapeHtml(product.description)}</p><a class="text-brand-yellow underline" href="https://calcular.domrealce.com${escapeHtml(product.path)}">Calcular preço</a> · <a class="underline" href="${escapeHtml(product.service)}">Conhecer o serviço</a></div></article>`).join("")}</div></section>
      <nav class="container mx-auto px-4 py-6" aria-label="Serviços">
        <a class="text-brand-yellow underline mr-4" href="/servico-decoracao-viaturas">Decoração de viaturas</a>
        <a class="text-brand-yellow underline mr-4" href="/servico-espacos-comerciais">Espaços comerciais e montras</a>
        <a class="text-brand-yellow underline mr-4" href="/servico-impressao-digital">Impressão digital</a>
        <a class="text-brand-yellow underline mr-4" href="/servico-autocolantes">Etiquetas e autocolantes</a>
        <a class="text-brand-yellow underline mr-4" href="/servico-papel-parede">Papel de parede personalizado</a>
        <a class="text-brand-yellow underline mr-4" href="/servico-telas-artisticas">Telas artísticas</a>
        <a class="text-brand-yellow underline mr-4" href="/loja">Loja Online</a>
        <a class="text-brand-yellow underline mr-4" href="/loja/papel-parede">Loja de papel de parede</a>
        <a class="text-brand-yellow underline mr-4" href="/portfolio">Portefólio</a>
        <a class="text-brand-yellow underline mr-4" href="/noticias">Notícias</a>
        <a class="text-brand-yellow underline" href="/sobre">Sobre a DOMREALCE</a>
      </nav></main>`;
  } else if (Object.prototype.hasOwnProperty.call(pageSEOData, route)) {
    const page = pageSEOData[route];
    if (page.title && page.description && !page.noIndex) {
      content = `<main class="min-h-screen bg-[#050505] text-white">
        <section class="container mx-auto px-4 py-12">
          <a class="text-brand-yellow underline" href="/">DOMREALCE</a>
          <h1 class="text-3xl font-bold mt-6 mb-4">${escapeHtml(page.title.replace(/ \| DOMREALCE$/, ""))}</h1>
          <p class="text-gray-300 mb-6">${escapeHtml(page.description)}</p>
          <a class="text-brand-yellow underline mr-4" href="/servicos">Ver serviços</a>
          <a class="text-brand-yellow underline" href="/contactos">Contactos</a>
        </section></main>`;
    }
  }

  return {
    status: known ? 200 : 404,
    html: template.replace(/<div id="root"><\/div>/, () => `<div id="root">${content}</div>`),
  };
}
