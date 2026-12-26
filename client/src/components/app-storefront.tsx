import { ArrowRight, Calculator, CheckCircle, MapPin, Truck, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { buildCalculatorUrl } from "@/utils/calculatorAttribution";
import { appProducts, productImage } from "@shared/app-products";
import { homeHero } from "@shared/home-hero";

const mainCta = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-yellow px-5 py-3 text-base font-bold text-black transition-colors hover:bg-brand-yellow/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow";
const outlineCta = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-base font-semibold text-white hover:border-brand-yellow hover:text-brand-yellow";

export function AppStorefrontHero() {
  return <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#252006] via-[#111111] to-black py-9 md:py-14" aria-labelledby="home-main-heading">
    <div className="container mx-auto grid items-center gap-8 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
      <div>
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-yellow/35 bg-brand-yellow/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-yellow"><CheckCircle className="h-4 w-4"/> Produção própria · Portugal</p>
        <h1 id="home-main-heading" className="max-w-[740px] text-4xl font-heading font-bold leading-[1.05] text-white sm:text-5xl xl:text-6xl">{homeHero.title} <span className="text-brand-yellow">{homeHero.highlight}</span>, <span className="block">{homeHero.ending}</span></h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">{homeHero.description}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={buildCalculatorUrl()} className={mainCta}><Calculator className="h-5 w-5"/> Calcular preço online <ArrowRight className="h-5 w-5" /></a>
          <a href="#produtos-online" className={outlineCta}>Ver produtos <ArrowRight className="h-4 w-4"/></a>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-300">
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-yellow"/> Atelier em Paredes</span>
          <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-brand-yellow"/> Envio nacional</span>
          <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-yellow"/> Sem compromisso</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Produtos personalizados disponíveis na APP">
        <a href={buildCalculatorUrl(undefined,"/etiquetas")} className="group relative col-span-2 overflow-hidden rounded-2xl border border-white/15 bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow">
          <img src={productImage("etiquetas")} alt="Etiquetas personalizadas para produtos e embalagens" width={640} height={360} className="aspect-[2.4/1] w-full object-cover transition-transform group-hover:scale-[1.025]" fetchPriority="high" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-4 pb-3 pt-10 text-base font-bold text-white">Etiquetas à medida <ArrowRight className="h-5 w-5 text-brand-yellow"/></span>
        </a>
        {([{id:"vinil-impresso",label:"Vinil impresso",path:"/vinil-impresso"},{id:"papel-parede",label:"Papel de parede",path:"/papel-parede"}]).map(p=><a key={p.id} href={buildCalculatorUrl(undefined,p.path)} className="group relative overflow-hidden rounded-xl border border-white/15 bg-black"><img src={productImage(p.id)} alt={p.label} width={640} height={360} className="aspect-[1.7/1] w-full object-cover transition-transform group-hover:scale-[1.025]"/><span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-3 pb-2 pt-8 text-sm font-bold text-white">{p.label}<ArrowRight className="h-4 w-4 text-brand-yellow"/></span></a>)}
      </div>
    </div>
  </section>;
}

export function AppProductGrid() {
  return <section id="produtos-online" className="scroll-mt-24 bg-[#090909] py-10 lg:py-14" aria-labelledby="products-heading"><div className="container mx-auto px-4">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow">Escolha e personalize</p><h2 id="products-heading" className="text-3xl font-bold text-white lg:text-4xl">O que pretende encomendar?</h2><p className="mt-2 text-gray-400">Entre diretamente na APP do produto que precisa. Veja o preço pelas suas medidas.</p></div>
      <a href={buildCalculatorUrl()} className="inline-flex items-center gap-2 text-sm font-bold text-brand-yellow hover:underline">Ver calculadora completa <ArrowRight className="h-4 w-4"/></a>
    </div>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
      {appProducts.map(product=><article key={product.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition hover:border-brand-yellow/50">
        <a href={buildCalculatorUrl(undefined,product.path)} aria-label={`Configurar ${product.name}`} className="group block overflow-hidden"><img src={productImage(product.id)} alt={product.name} className="aspect-[16/9] w-full object-cover transition-transform group-hover:scale-105" width={640} height={360} loading="lazy" decoding="async"/></a>
        <div className="flex flex-1 flex-col p-3 md:p-4"><h3 className="text-sm font-bold text-white sm:text-lg">{product.name}</h3><p className="mt-1 mb-4 text-xs leading-relaxed text-gray-400 sm:text-sm">{product.description}</p>
          <a href={buildCalculatorUrl(undefined,product.path)} className="mt-auto inline-flex min-h-10 items-center justify-center gap-1 rounded-lg bg-brand-yellow px-2 py-2 text-center text-xs font-bold text-black hover:bg-brand-yellow/90 sm:text-sm" aria-label={`Calcular preço: ${product.name}`}>Calcular preço <ArrowRight className="h-4 w-4 shrink-0"/></a>
          <Link href={product.service} className="mt-3 text-center text-xs text-gray-300 hover:text-brand-yellow hover:underline">Conhecer o serviço</Link>
        </div>
      </article>)}
      <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition hover:border-brand-yellow/50"><a href={buildCalculatorUrl(undefined,"/outros-trabalhos")} aria-label="Outros trabalhos personalizados" className="block"><img src={productImage("publicidade-geral")} alt="Outros projetos de comunicação visual" width={640} height={360} loading="lazy" className="aspect-[16/9] w-full object-cover"/></a><div className="flex flex-1 flex-col p-3 md:p-4"><h3 className="text-sm font-bold text-white sm:text-lg">Outros trabalhos</h3><p className="mb-4 mt-1 text-xs leading-relaxed text-gray-400 sm:text-sm">Não encontrou o que procura? Envie os detalhes na APP.</p><a href={buildCalculatorUrl(undefined,"/outros-trabalhos")} className="mt-auto inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-brand-yellow px-2 py-2 text-center text-xs font-bold text-brand-yellow hover:bg-brand-yellow/10 sm:text-sm">Pedir orçamento <ArrowRight className="h-4 w-4 shrink-0"/></a><Link href="/servico-espacos-comerciais" className="mt-3 text-center text-xs text-gray-300 hover:text-brand-yellow hover:underline">Conhecer o serviço</Link></div></article>
    </div>
  </div></section>;
}

export function AppSpecialProjects() {
  return <section className="border-y border-white/10 bg-[#111111] py-10"><div className="container mx-auto px-4"><div className="mb-7"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow">Serviço personalizado</p><h2 className="mt-2 text-3xl font-bold">Projetos que precisam de acompanhamento técnico</h2><p className="mt-2 max-w-3xl text-gray-400">Do design à aplicação. Para decoração integral, viaturas, montras e projetos especiais, analisamos o trabalho consigo antes de fechar o orçamento.</p></div><div className="grid gap-5 md:grid-cols-2">
    <article className="grid overflow-hidden rounded-2xl border border-white/10 bg-black sm:grid-cols-2"><img src={productImage("decoracao-viaturas")} alt="Decoração de viaturas" width={640} height={360} loading="lazy" className="h-full max-h-56 w-full object-cover sm:max-h-none"/><div className="p-5"><p className="mb-2 text-xs font-bold text-brand-yellow">Simulador de viaturas em breve</p><h3 className="text-xl font-bold">Decoração de viaturas</h3><p className="my-3 text-sm text-gray-400">Carrinhas, camiões e frotas. Design, impressão e aplicação profissional.</p><Link href="/servico-decoracao-viaturas" className="inline-flex items-center gap-2 font-semibold text-brand-yellow hover:underline">Ver serviço e pedir orçamento <ArrowRight className="h-4 w-4"/></Link></div></article>
    <article className="grid overflow-hidden rounded-2xl border border-white/10 bg-black sm:grid-cols-2"><img src={productImage("publicidade-geral")} alt="Comunicação visual e decoração comercial" width={640} height={360} loading="lazy" className="h-full max-h-56 w-full object-cover sm:max-h-none"/><div className="p-5"><p className="mb-2 text-xs font-bold text-brand-yellow">Orçamento sujeito a análise</p><h3 className="text-xl font-bold">Montras e outros projetos</h3><p className="my-3 text-sm text-gray-400">Envie fotografias, medidas e informação do que pretende.</p><a href={buildCalculatorUrl(undefined,"/outros-trabalhos")} className="inline-flex items-center gap-2 font-semibold text-brand-yellow hover:underline"><MessageCircle className="h-4 w-4"/> Pedir orçamento na APP <ArrowRight className="h-4 w-4"/></a></div></article>
  </div></div></section>;
}
