import React from "react";
import { origem, fotoInstitucional } from "../data/instituicao";
import { informado, type Lar } from "../data/lares";

const instituicao = "Lar São Francisco de Assis";
const cidade = "Santo Amaro da Imperatriz/SC";

export default function RouteHead({ unidade }: { unidade?: Lar }) {
  const titulo = unidade ? `${unidade.nome} | Unidade | ${cidade}` : `${instituicao} | ${cidade}`;
  const descricao = unidade
    ? `Conheça a unidade ${unidade.nome} do centro geriátrico de ${cidade}. Consulte informações e fale com a instituição para agendar uma visita.`
    : `Conheça as unidades do ${instituicao}, centro geriátrico com 30 anos de história em ${cidade}.`;
  const url = unidade ? `${origem}/unidades/${unidade.slug}` : origem + "/";
  const foto = unidade?.fotos.find((item) => informado(item.src));
  const imagem = foto ? new URL(foto.src, origem).href : fotoInstitucional;
  const imagemAlt = foto && unidade ? (informado(foto.alt) ? foto.alt : unidade.nome) : "Fachada do Lar São Francisco de Assis";
  const local = unidade?.unidades[0];
  const negocio = unidade && {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": url + "#unidade",
    name: unidade.nome,
    url,
    description: informado(unidade.descricao) ? unidade.descricao : undefined,
    telephone: local && informado(local.telefone) ? local.telefone : undefined,
    image: foto ? imagem : undefined,
    hasMap: local && informado(local.mapsUrl) ? local.mapsUrl : undefined,
    address: local && (informado(local.endereco) || informado(local.cidade)) ? {
      "@type": "PostalAddress",
      streetAddress: informado(local.endereco) ? local.endereco : undefined,
      addressLocality: informado(local.cidade) ? local.cidade : undefined,
    } : undefined,
  };

  return (
    <React.Fragment>
      <title data-seo="">{titulo}</title>
      <link data-seo="" rel="canonical" href={url} />
      <meta data-seo="" name="description" content={descricao} />
      <meta data-seo="" property="og:type" content="website" />
      <meta data-seo="" property="og:locale" content="pt_BR" />
      <meta data-seo="" property="og:site_name" content={instituicao} />
      <meta data-seo="" property="og:title" content={titulo} />
      <meta data-seo="" property="og:description" content={descricao} />
      <meta data-seo="" property="og:url" content={url} />
      <meta data-seo="" property="og:image" content={imagem} />
      <meta data-seo="" property="og:image:alt" content={imagemAlt} />
      {negocio && <script data-seo="" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio).replace(/</g, "\\u003c") }} />}
    </React.Fragment>
  );
}
