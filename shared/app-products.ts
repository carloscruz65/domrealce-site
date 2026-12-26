export const appProducts = [
  { name: "Etiquetas", id: "etiquetas", path: "/etiquetas", service: "/servico-autocolantes", description: "Personalize embalagens, produtos e marcas." },
  { name: "Vinil impresso", id: "vinil-impresso", path: "/vinil-impresso", service: "/servico-impressao-digital", description: "Impressão personalizada para montras e superfícies." },
  { name: "Vinil de corte", id: "vinil-corte", path: "/vinil-corte", service: "/servico-autocolantes", description: "Letras, logótipos e grafismos recortados." },
  { name: "Lonas", id: "lona", path: "/lonas", service: "/servico-impressao-digital", description: "Publicidade de grande formato para interior e exterior." },
  { name: "Placas em PVC", id: "pvc", path: "/pvc", service: "/servico-impressao-digital", description: "Placas rígidas com impressão à medida." },
  { name: "Telas em canvas", id: "canvas", path: "/canvas", service: "/servico-telas-artisticas", description: "Fotografias e arte impressas em tela." },
  { name: "Papel de parede", id: "papel-parede", path: "/papel-parede", service: "/servico-papel-parede", description: "Transforme paredes com imagens e texturas." },
] as const;
export const productImage = (id: string) => `/images/produtos-app/${id}.webp`;

// A categoria/título explícito orienta o visitante; trabalhos complexos nunca recebem um preço automático.
export function articleAppDestination(title: string, category = "") {
  const text = `${title} ${category}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/viatura|frota|carrinha|camiao|camioes|\btransit\b|\bsprinter\b|\bducato\b|\bkangoo\b|automovel|\bmota[s]?\b|\bcarro[s]?\b|contentor|montra|letreiro|sinaletica|decoracao comercial/.test(text)) return { path: "/outros-trabalhos", label: "Pedir orçamento na APP", review: true };
  const candidates = [
    [/etiqueta|autocolante/, "/etiquetas"], [/vinil de corte|vinil de recorte/, "/vinil-corte"],
    [/vinil impresso/, "/vinil-impresso"], [/lona/, "/lonas"], [/\bpvc\b/, "/pvc"],
    [/canvas|tela artistica|telas artisticas/, "/canvas"], [/papel de parede/, "/papel-parede"],
  ] as const;
  const matches = candidates.filter(([pattern])=>pattern.test(text));
  return { path: matches.length===1 ? matches[0][1] : "/", label: "Calcular preço online", review: false };
}
