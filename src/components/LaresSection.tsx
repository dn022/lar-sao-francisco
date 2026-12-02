import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { contagemUnidades, informado, lares, PENDENTE } from "../data/lares";
import UnitPhoto from "./UnitPhoto";

export default function LaresSection() {
  return (
    <section id="lares" aria-labelledby="titulo-lares">
      <div className="units-inner">
        <h2 id="titulo-lares">Nossos lares</h2>
        <div className="unit-grid">
          {lares.map((lar) => {
            const cidades = [...new Set(lar.unidades.map(({ cidade }) => cidade.trim()).filter(informado))];
            return (
              <article className="card unit-card" key={lar.slug}>
                <UnitPhoto foto={lar.fotos.find((foto) => informado(foto.src))} nome={lar.nome} />
                <div>
                  <h3>{lar.nome}</h3>
                  <p>{cidades.length > 0 ? cidades.join(" · ") : `Cidade — ${PENDENTE}`}</p>
                  <p className="unit-count">{contagemUnidades(lar.unidades.length)}</p>
                  <Link className="btn btn-primary" to={`/lares/${lar.slug}`}
                    aria-label={`Conhecer lar — ${lar.nome}`}>
                    Conhecer lar <ChevronRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
