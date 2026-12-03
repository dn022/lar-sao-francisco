import { fotosSaoFrancisco, localSaoFrancisco } from "./instituicao";

export type Foto = { src: string; alt: string };

export type Unidade = {
  id: string;
  nome: string;
  endereco: string;
  bairro: string;
  cidade: string;
  uf?: string;
  cep?: string;
  telefone: string;
  whatsapp: string;
  email?: string;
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
    fotos: Object.values(fotosSaoFrancisco),
    unidades: [
      {
        ...unidadePendente("1"),
        ...localSaoFrancisco,
        nome: localSaoFrancisco.bairro,
        telefone: "(48) 3245-6011",
        whatsapp: "+554832451587",
      },
    ],
  },
  {
    slug: "clara-e-francisco",
    nome: "Clara e Francisco Residencial Sênior",
    nomeCurto: PENDENTE,
    descricao: PENDENTE,
    diferenciais: [PENDENTE],
    fotos: [{ src: PENDENTE, alt: PENDENTE }],
    unidades: [
      { ...unidadePendente("1"), endereco: "Rua Secundino Peixoto, 173" },
      { ...unidadePendente("2"), endereco: "Rua Secundino Peixoto, 148" },
    ],
  },
  {
    slug: "santa-clara-de-assis",
    nome: "Residencial Geriátrico Santa Clara de Assis",
    nomeCurto: "Residencial Santa Clara de Assis",
    descricao: "Instituição de longa permanência para pessoas idosas com mais de 30 anos de atuação. O residencial combina atendimento humanizado, equipe multidisciplinar e espaços adaptados para oferecer conforto e segurança no dia a dia.",
    diferenciais: [
      "Atendimento médico, enfermagem 24 horas e serviço móvel de urgência e emergência 24 horas",
      "Acompanhamento de nutrição, terapia ocupacional, fisioterapia, fonoaudiologia, podologia e gerontologia",
      "Equipe de cuidadores, coordenação e atividades de recreação",
      "Quartos individuais, duplos e triplos com camas e cômodas individuais e banheiros adaptados",
      "Área externa, sala de estar e refeitório",
      "Motorista, passeios, lavanderia, serviços de beleza e comemorações em datas festivas",
    ],
    fotos: [
      { src: "/fotos/santa-clara/area-externa.jpg", alt: "Varanda do Residencial Santa Clara de Assis, com plantas e cadeiras" },
      { src: "/fotos/santa-clara/sala-de-estar.jpg", alt: "Sala de estar com sofás, televisão e parede com pintura geométrica" },
      { src: "/fotos/santa-clara/refeitorio.jpg", alt: "Refeitório com mesas e cadeiras de madeira" },
      { src: "/fotos/santa-clara/quarto-duplo.jpg", alt: "Quarto duplo com duas camas e colchas azuis" },
      { src: "/fotos/santa-clara/quarto-triplo.jpg", alt: "Quarto triplo com três camas e parede decorada com círculos coloridos" },
      { src: "/fotos/santa-clara/quarto-individual.jpg", alt: "Quarto individual com cama e poltrona junto à janela" },
    ],
    unidades: [
      {
        ...unidadePendente("1"),
        nome: "Ponte do Imaruim",
        endereco: "Rua José Adão, 45",
        bairro: "Ponte do Imaruim",
        cidade: "Palhoça",
        uf: "SC",
        cep: "88130-465",
        telefone: "+55 (48) 3374-8265",
        whatsapp: "+5548996932227",
        email: "gestaosantaclara@hotmail.com",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Rua José Adão, 45, Ponte do Imaruim, Palhoça - SC, 88130-465"),
        horarioVisita: "Agendamento pelo WhatsApp",
      },
      { ...unidadePendente("2"), cidade: "São José" },
    ],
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

export function cidadeDaUnidade(unidade: Unidade): string {
  const cidade = unidade.cidade.trim();
  const uf = unidade.uf?.trim() ?? "";
  if (!informado(cidade)) return "";
  return informado(uf) ? `${cidade}/${uf}` : cidade;
}

export function cidadesDoLar(lar: Lar): string[] {
  return [...new Set(lar.unidades.map(cidadeDaUnidade).filter(Boolean))];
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
