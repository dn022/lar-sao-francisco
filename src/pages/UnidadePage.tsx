import { Navigate, useParams } from "react-router-dom";
import { unidades } from "../data/unidades";

export default function UnidadePage() {
  const { slug } = useParams();
  const unidade = unidades.find((item) => item.slug === slug);
  if (!unidade) return <Navigate to="/" replace />;
  return <main><h1>{unidade.nome}</h1></main>;
}
