import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { informado, lares } from "../data/lares";
import UnitPhoto from "./UnitPhoto";

export default function UnidadesSection() {
  return (
    <section id="unidades" aria-labelledby="titulo-unidades">
      <div className="units-inner">
        <h2 id="titulo-unidades">Nossas unidades</h2>
        <div className="unit-grid">
          {lares.map((unidade) => (
            <article className="card unit-card" key={unidade.slug}>
              <UnitPhoto foto={unidade.fotos.find((foto) => informado(foto.src))} nome={unidade.nome} />
              <div>
                <h3>{unidade.nome}</h3>
                <p>{unidade.unidades.find(({ cidade }) => informado(cidade))?.cidade ?? "Localização a confirmar"}</p>
                <Link className="btn btn-primary" to={`/unidades/${unidade.slug}`}
                  aria-label={`Conhecer unidade — ${unidade.nome}`}>
                  Conhecer unidade <ChevronRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
