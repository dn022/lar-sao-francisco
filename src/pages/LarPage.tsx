import { Link, Navigate, useParams } from "react-router-dom";
import UnitPhoto from "../components/UnitPhoto";
import UnidadeContato from "../components/UnidadeContato";
import type { AbrirEscolha } from "../components/UnidadeDialog";
import { getLarBySlug, informado, PENDENTE } from "../data/lares";

export default function LarPage({ abrirEscolha }: { abrirEscolha: AbrirEscolha }) {
  const { slug } = useParams();
  const lar = getLarBySlug(slug);
  if (!lar) return <Navigate to="/" replace />;

  const fotos = lar.fotos.filter((foto) => informado(foto.src));
  const diferenciais = lar.diferenciais.filter(informado);
  const [primeiraUnidade] = lar.unidades;
  const unidadeUnica = lar.unidades.length === 1 ? primeiraUnidade : undefined;

  return (
    <main className="unit-page">
      <header className="unit-hero">
        <div>
          <Link className="unit-back" to="/#lares">Voltar para nossos lares</Link>
          <h1>{lar.nome}</h1>
          <button type="button" aria-haspopup={unidadeUnica ? undefined : "dialog"} className="btn btn-primary" onClick={(event) => abrirEscolha({ trigger: event.currentTarget, larSlug: lar.slug })}>
            Entrar em contato
          </button>
        </div>
        <UnitPhoto foto={fotos[0]} nome={lar.nome} hero />
      </header>
      <section>
        <h2>Sobre o lar</h2>
        <p>{lar.descricao}</p>
      </section>
      <section>
        <h2>Galeria de fotos</h2>
        {fotos.length > 0 ? (
          <div className="unit-grid">
            {fotos.map((foto) => <UnitPhoto key={foto.src} foto={foto} nome={lar.nome} />)}
          </div>
        ) : <p>{PENDENTE}</p>}
      </section>
      <section>
        <h2>Diferenciais</h2>
        {diferenciais.length > 0 ? (
          <ul>{diferenciais.map((item) => <li key={item}>{item}</li>)}</ul>
        ) : <p>{PENDENTE}</p>}
      </section>
      <section id="contato-unidade">
        <h2>{unidadeUnica ? "Localização e contato" : "Unidades"}</h2>
        {unidadeUnica ? (
          <UnidadeContato lar={lar} unidade={unidadeUnica} />
        ) : (
          <div className="unit-grid">
            {lar.unidades.map((unidade) => (
              <div className="card" key={unidade.id}>
                <UnidadeContato lar={lar} unidade={unidade} />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
