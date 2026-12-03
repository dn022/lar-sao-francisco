export const origem = "https://larsaofranciscodeassis.com.br";

const pastaFotos = origem + "/wp-content/uploads/2013/07/";

export const fotosSaoFrancisco = {
  fachada: { src: pastaFotos + "LAR-0181.jpg", alt: "Fachada do Lar São Francisco de Assis" },
  lago: { src: pastaFotos + "LAR-022.jpg", alt: "Lago São Francisco e Santa Clara, no jardim do Lar" },
  quarto: { src: pastaFotos + "LAR-027.jpg", alt: "Quarto duplo do Lar São Francisco de Assis" },
};

export const fotoInstitucional = fotosSaoFrancisco.fachada.src;

export const localSaoFrancisco = {
  endereco: "Rua Procópio Lohn, fundos, 1.711",
  bairro: "Varginha",
  cidade: "Santo Amaro da Imperatriz",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Proc%C3%B3pio+Lohn+1711+Varginha+Santo+Amaro+da+Imperatriz+SC",
  horarioVisita: "Visitas com agendamento prévio, todos os dias",
};
