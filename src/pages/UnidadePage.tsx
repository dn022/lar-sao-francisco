import { Link, Navigate, useParams } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import UnitPhoto from "../components/UnitPhoto";
import { informado, unidades } from "../data/unidades";

export default function UnidadePage() {
  const { slug } = useParams();
  const unidade = unidades.find((item) => item.slug === slug);
  if (!unidade) return <Navigate to="/" replace />;

  const fotos = unidade.fotos.filter((foto) => informado(foto.src));
  const diferenciais = unidade.diferenciais.filter(informado);
  const local = [unidade.endereco, unidade.cidade].filter(informado).join(" · ");
  const numero = unidade.whatsapp.replace(/\D/g, "");

  return (
    <main className="unit-page">
      <header className="unit-hero">
        <div>
          <Link className="unit-back" to="/#unidades">Voltar para nossas unidades</Link>
          <h1>{unidade.nome}</h1>
          <a className="btn btn-primary" href="#contato-unidade">Entrar em contato</a>
        </div>
        <UnitPhoto foto={fotos[0]} nome={unidade.nome} hero />
      </header>
      <section>
        <h2>Sobre a unidade</h2>
        <p>{informado(unidade.descricao) ? unidade.descricao : "A apresentação desta unidade estará disponível em breve."}</p>
      </section>
      <section>
        <h2>Galeria de fotos</h2>
        {fotos.length > 0 ? (
          <div className="unit-grid">
            {fotos.map((foto) => <UnitPhoto key={foto.src} foto={foto} nome={unidade.nome} />)}
          </div>
        ) : <p>As fotos desta unidade ainda não estão disponíveis.</p>}
      </section>
      <section>
        <h2>Diferenciais</h2>
        {diferenciais.length > 0 ? (
          <ul>{diferenciais.map((item) => <li key={item}>{item}</li>)}</ul>
        ) : <p>Os diferenciais desta unidade estarão disponíveis em breve.</p>}
      </section>
      <section>
        <h2>Localização</h2>
        <p>{local || "Consulte a instituição para confirmar o endereço desta unidade."}</p>
        {informado(unidade.mapsUrl) && (
          <a className="btn btn-ghost" href={unidade.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={18} /> Abrir no Google Maps
          </a>
        )}
      </section>
      <section id="contato-unidade">
        <h2>Contato</h2>
        {informado(unidade.horarioVisita) && <p>Horário de visita — {unidade.horarioVisita}</p>}
        {informado(unidade.telefone) && <p><a href={`tel:${unidade.telefone.replace(/[^+\d]/g, "")}`}>{unidade.telefone}</a></p>}
        {informado(unidade.email) && <p><a href={`mailto:${unidade.email}`}>{unidade.email}</a></p>}
        {numero ? (
          <a className="btn btn-primary" href={`https://wa.me/${numero}`}><Phone size={18} /> Conversar pelo WhatsApp</a>
        ) : <p>O WhatsApp desta unidade ainda não está disponível.</p>}
        <Link className="btn btn-ghost" to="/#contato">Falar com a instituição</Link>
      </section>
    </main>
  );
}
