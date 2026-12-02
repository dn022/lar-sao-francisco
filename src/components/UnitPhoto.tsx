import { Camera } from "lucide-react";
import { informado, type Foto } from "../data/unidades";

type Props = { foto?: Foto; nome: string; hero?: boolean };

export default function UnitPhoto({ foto, nome, hero = false }: Props) {
  if (!foto || !informado(foto.src)) {
    return (
      <div className="unit-photo photo-pending">
        <Camera size={28} aria-hidden="true" />
        <span>Foto ainda não disponível</span>
      </div>
    );
  }
  return (
    <img className="unit-photo" src={foto.src} alt={informado(foto.alt) ? foto.alt : nome}
      loading={hero ? "eager" : "lazy"} />
  );
}
