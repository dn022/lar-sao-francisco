import { getLarBySlug, getUnidadesDoLar, type UnidadeDoLar } from "./data/lares";

export function unidadeAnchor(id: string): string {
  return `unidade-${id}`;
}

export function contatoDaUnidade({ lar, unidade }: UnidadeDoLar) {
  return {
    pathname: "/",
    search: "?" + new URLSearchParams({ lar: lar.slug, unidade: unidade.id }).toString(),
    hash: "#contato",
  };
}

export function destinoDoFormulario(params: URLSearchParams): UnidadeDoLar | undefined {
  const id = params.get("unidade");
  const slug = params.get("lar");
  const lar = getLarBySlug(slug ?? id);
  if (!lar) return;

  const unidades = getUnidadesDoLar(lar.slug);
  // URLs antigas identificavam apenas o lar. Recupera o destino quando ele é único.
  const unidade = slug ? unidades.find((item) => item.id === id)
    : unidades.length === 1 ? unidades[0] : undefined;
  if (unidade) return { lar, unidade };
}
