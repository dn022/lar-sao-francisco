import React from "react";
import { unidadeAnchor } from "../contato";
import { origem, fotoInstitucional } from "../data/instituicao";
import { informado, type Lar, type Unidade } from "../data/lares";

const instituicao = "Lar São Francisco de Assis";
const cidade = "Santo Amaro da Imperatriz/SC";
const base = origem + "/";

const organizacao = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": base + "#organizacao",
  name: instituicao,
  url: base,
  image: fotoInstitucional,
};

function localBusiness(lar: Lar, unidade: Unidade, url: string) {
  const rua = informado(unidade.endereco) ? unidade.endereco : undefined;
  const municipio = informado(unidade.cidade) ? unidade.cidade : undefined;
  const fotos = unidade.fotos.filter(({ src }) => informado(src));

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": url + "#" + unidadeAnchor(unidade.id),
    url: url + "#" + unidadeAnchor(unidade.id),
    name: informado(unidade.nome) ? unidade.nome : undefined,
    description: informado(lar.descricao) ? lar.descricao : undefined,
    parentOrganization: { "@id": organizacao["@id"] },
    telephone: informado(unidade.telefone) ? unidade.telefone : undefined,
    hasMap: informado(unidade.mapsUrl) ? unidade.mapsUrl : undefined,
    image: fotos.length > 0 ? fotos.map(({ src }) => new URL(src, base).href) : undefined,
    address: rua || municipio ? {
      "@type": "PostalAddress",
      streetAddress: rua,
      addressLocality: municipio,
    } : undefined,
  };
}

export default function RouteHead({ lar }: { lar?: Lar }) {
  const titulo = lar ? `${lar.nome} | Residencial sênior | ${cidade}` : `${instituicao} | Nossos lares | ${cidade}`;
  const descricao = lar
    ? `Conheça ${lar.nome}, veja as informações de cada unidade física e saiba como agendar uma visita. Rede de cuidados em ${cidade}.`
    : `Conheça os lares e as unidades físicas de ${instituicao}, centro geriátrico com 30 anos de história em ${cidade}.`;
  const url = lar ? `${base}lares/${lar.slug}` : base;
  const foto = lar?.fotos.find((item) => informado(item.src));
  const imagem = foto ? new URL(foto.src, base).href : fotoInstitucional;
  const imagemAlt = foto && lar ? (informado(foto.alt) ? foto.alt : lar.nome) : "Fachada do Lar São Francisco de Assis";
  const entidades = lar ? lar.unidades.map((unidade) => localBusiness(lar, unidade, url)) : [organizacao];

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
      {entidades.map((entidade) => (
        <script data-seo="" key={entidade["@id"]} type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entidade).replace(/</g, "\\u003c") }} />
      ))}
    </React.Fragment>
  );
}
