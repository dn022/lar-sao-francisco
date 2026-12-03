import { Link } from "react-router-dom";
import { contatoDaUnidade, unidadeAnchor } from "../contato";
import { MapPin, Phone } from "lucide-react";
import { cidadeDaUnidade, informado, nomeDaUnidade, PENDENTE, type Lar, type Unidade } from "../data/lares";
import UnitPhoto from "./UnitPhoto";

type Props = {
  lar: Lar;
  unidade: Unidade;
};

export default function UnidadeContato({ lar, unidade }: Props) {
  const nome = nomeDaUnidade(lar, unidade);
  const foto = unidade.fotos.find(({ src }) => informado(src));
  const telefone = unidade.telefone.replace(/[^+\d]/g, "");
  const numero = unidade.whatsapp.replace(/\D/g, "");
  const email = unidade.email ?? "";
  const cep = unidade.cep ?? "";
  const whatsappText = encodeURIComponent(`Olá! Gostaria de saber mais sobre ${lar.nome} — ${nome}.`);

  return (
    <article id={unidadeAnchor(unidade.id)} className="unit-location">
      {foto && <UnitPhoto foto={foto} nome={nome} />}
      <h3>{nome}</h3>
      {!informado(unidade.nome) && <p>Nome oficial — {PENDENTE}</p>}
      <dl className="unit-address">
        <div><dt>Endereço</dt><dd>{unidade.endereco}</dd></div>
        <div><dt>Bairro</dt><dd>{unidade.bairro}</dd></div>
        <div><dt>Cidade</dt><dd>{cidadeDaUnidade(unidade) || PENDENTE}</dd></div>
        {informado(cep) && <div><dt>CEP</dt><dd>{cep}</dd></div>}
        <div><dt>Telefone</dt><dd>{telefone ? <a href={`tel:${telefone}`}>{unidade.telefone}</a> : PENDENTE}</dd></div>
        {informado(email) && <div><dt>E-mail</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
        <div><dt>Visitas</dt><dd>{unidade.horarioVisita}</dd></div>
        {!informado(unidade.mapsUrl) && <div><dt>Mapa</dt><dd>{PENDENTE}</dd></div>}
        {!numero && <div><dt>WhatsApp</dt><dd>{PENDENTE}</dd></div>}
      </dl>
      <div className="unit-actions">
        {informado(unidade.mapsUrl) && (
          <a className="btn btn-ghost" href={unidade.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={18} /> Abrir no Google Maps
          </a>
        )}
        {numero && (
          <a className="btn btn-ghost" href={`https://wa.me/${numero}?text=${whatsappText}`}>
            <Phone size={18} /> Abrir WhatsApp
          </a>
        )}
        <Link className="btn btn-primary" to={contatoDaUnidade({ lar, unidade })}>Usar o formulário</Link>
      </div>
    </article>
  );
}
