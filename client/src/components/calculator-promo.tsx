import { ArrowRight, Calculator, CheckCircle } from "lucide-react";
import { buildCalculatorUrl } from "@/utils/calculatorAttribution";

const steps = [
  { title: "Escolha o produto", description: "Etiquetas, vinil impresso ou de corte, lonas, placas em PVC, canvas e papel de parede.", image: "escolher-produto.webp", alt: "Ecrã inicial da calculadora DOMREALCE com opções de impressão e decoração" },
  { title: "Indique as medidas", description: "Introduza largura, altura e quantidade. Escolha o material, acabamento e outras opções do produto.", image: "indicar-medidas.webp", alt: "Exemplo do formulário de etiquetas com quantidade, largura e altura" },
  { title: "Consulte o preço", description: "Reveja a configuração e o preço. Conclua online ou partilhe o pedido por WhatsApp ou email; os projetos especiais são sujeitos a revisão.", image: "consultar-preco.webp", alt: "Exemplo de resumo da configuração de etiquetas na calculadora DOMREALCE" },
];

export default function CalculatorPromo() {
  return (
    <section id="calculadora-online" aria-label="Como funciona a calculadora online" className="relative scroll-mt-24 overflow-hidden border-y border-brand-yellow/20 bg-gradient-to-br from-[#161404] via-[#0d0d0d] to-black py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-4 py-2 text-sm font-bold text-brand-yellow"><Calculator className="h-4 w-4" /> Calculadora online DOMREALCE</span>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl">O seu orçamento de impressão, <span className="text-brand-yellow">à medida</span></h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">Não precisa de esperar por uma resposta para conhecer o preço dos produtos disponíveis. Simule ao seu ritmo, compare opções e envie o pedido quando estiver pronto.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-200">
            {["Preço pelas suas medidas", "Simulação sem compromisso", "Apoio quando precisar"].map((benefit) => <span key={benefit} className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-brand-yellow" />{benefit}</span>)}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <article key={step.title} className="grid grid-cols-[136px_minmax(0,1fr)] items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[#151515] p-4 sm:grid-cols-[180px_minmax(0,1fr)] md:flex md:flex-col md:items-stretch md:p-5">
              <a href={`/images/calculadora/${step.image}`} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar ecrã: ${step.title}`} className="group relative mx-auto block w-full max-w-[240px] overflow-hidden rounded-lg border border-white/10 bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow md:aspect-[393/640]">
                <img src={`/images/calculadora/${step.image}`} alt={step.alt} className="block h-full w-full object-contain object-top" width={393} height={640} loading="lazy" decoding="async" />
                <span className="absolute bottom-1 right-1 rounded bg-black/90 px-1.5 py-1 text-[10px] font-medium text-brand-yellow ring-1 ring-brand-yellow/25 group-hover:bg-black">Ampliar</span>
              </a>
              <div className="min-w-0 md:flex-1">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-yellow">Passo {index + 1}</p>
                <h3 className="mb-2 text-lg font-bold text-white md:text-xl">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-300 md:text-base">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-gray-500">Ecrãs reais da calculadora, apresentados como exemplo. Consulte os preços e as opções atualizados na APP.</p>
        <div className="mt-7 text-center">
          <a href={buildCalculatorUrl()} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow px-6 py-3 text-base font-bold text-black transition-colors hover:bg-brand-yellow/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow sm:w-auto"><Calculator className="h-5 w-5" /> Calcular preço online <ArrowRight className="h-5 w-5" /></a>
        </div>
      </div>
    </section>
  );
}
