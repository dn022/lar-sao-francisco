export type Foto = { src: string; alt: string };

export type Unidade = {
  id: string;
  nome: string;
  endereco: string;
  bairro: string;
  cidade: string;
  telefone: string;
  whatsapp: string;
  mapsUrl: string;
  horarioVisita: string;
  fotos: Foto[];
};

export type Lar = {
  slug: string;
  nome: string;
  nomeCurto: string;
  descricao: string;
  diferenciais: string[];
  fotos: Foto[];
  unidades: Unidade[];
};

export type UnidadeDoLar = { lar: Lar; unidade: Unidade };

export const PENDENTE = "TODO: preencher";

export function informado(valor: string): boolean {
  const texto = valor.trim();
  return texto !== "" && texto !== PENDENTE;
}

function unidadePendente(id: string): Unidade {
  return {
    id,
    nome: PENDENTE,
    endereco: PENDENTE,
    bairro: PENDENTE,
    cidade: PENDENTE,
    telefone: PENDENTE,
    whatsapp: PENDENTE,
    mapsUrl: PENDENTE,
    horarioVisita: PENDENTE,
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
  };
}

export const lares: Lar[] = [
  {
    slug: "lar-sao-francisco-de-assis",
    nome: "Lar São Francisco de Assis",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    diferenciais: [PENDENTE],
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    unidades: [unidadePendente("1")],
  },
  {
    slug: "clara-e-francisco",
    nome: "Clara e Francisco Residencial Sênior",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    diferenciais: [PENDENTE],
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    unidades: [unidadePendente("1"), unidadePendente("2"), unidadePendente("3")],
  },
  {
    slug: "santa-clara-de-assis",
    nome: "Residencial Geriátrico Santa Clara de Assis",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    diferenciais: [PENDENTE],
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    unidades: [unidadePendente("1"), unidadePendente("2")],
  },
];

export function getLarBySlug(slug: string | null | undefined): Lar | undefined {
  return lares.find((lar) => lar.slug === slug);
}

export function getUnidadesDoLar(slug: string): Unidade[] {
  return getLarBySlug(slug)?.unidades ?? [];
}

export function getTodasUnidades(): UnidadeDoLar[] {
  return lares.flatMap((lar) => lar.unidades.map((unidade) => ({ lar, unidade })));
}

export function rotuloUnidades(quantidade: number): string {
  return quantidade === 1 ? "unidade" : "unidades";
}

export function contagemUnidades(quantidade: number): string {
  return `${quantidade} ${rotuloUnidades(quantidade)}`;
}

export function nomeDaUnidade(lar: Lar, unidade: Unidade): string {
  const posicao = lar.unidades.findIndex(({ id }) => id === unidade.id) + 1;
  return informado(unidade.nome) ? unidade.nome : `Unidade ${posicao}`;
}
