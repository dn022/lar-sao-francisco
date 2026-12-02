export type Foto = { src: string; alt: string };

export type Unidade = {
  slug: string;
  nome: string;
  nomeCurto: string;
  descricao: string;
  endereco: string;
  cidade: string;
  telefone: string;
  whatsapp: string;
  email: string;
  mapsUrl: string;
  horarioVisita: string;
  fotos: Foto[];
  diferenciais: string[];
};

export const PENDENTE = "TODO: preencher";

export function informado(valor: string): boolean {
  return valor.trim() !== "" && valor !== PENDENTE;
}

export const unidades: Unidade[] = [
  {
    slug: "lar-sao-francisco-de-assis",
    nome: "Lar São Francisco de Assis",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    endereco: PENDENTE,
    cidade: PENDENTE,
    telefone: PENDENTE,
    whatsapp: PENDENTE,
    email: PENDENTE,
    mapsUrl: PENDENTE,
    horarioVisita: PENDENTE,
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    diferenciais: [PENDENTE],
  },
  {
    slug: "clara-e-francisco",
    nome: "Clara e Francisco Residencial Sênior",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    endereco: PENDENTE,
    cidade: PENDENTE,
    telefone: PENDENTE,
    whatsapp: PENDENTE,
    email: PENDENTE,
    mapsUrl: PENDENTE,
    horarioVisita: PENDENTE,
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    diferenciais: [PENDENTE],
  },
  {
    slug: "santa-clara-de-assis",
    nome: "Residencial Geriátrico Santa Clara de Assis",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    endereco: PENDENTE,
    cidade: PENDENTE,
    telefone: PENDENTE,
    whatsapp: PENDENTE,
    email: PENDENTE,
    mapsUrl: PENDENTE,
    horarioVisita: PENDENTE,
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    diferenciais: [PENDENTE],
  },
];
