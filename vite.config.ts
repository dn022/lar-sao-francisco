import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import RouteHead from "./src/components/RouteHead";
import { unidades, type Unidade } from "./src/data/unidades";

function paginasDasUnidades(): Plugin {
  return {
    name: "paginas-das-unidades",
    enforce: "post",
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset" || typeof index.source !== "string") {
        this.error("O build não produziu o index.html.");
      }
      const template = index.source;
      const pagina = (unidade?: Unidade) => template.replace("<!--route-head-->", () =>
        renderToStaticMarkup(createElement(RouteHead, { unidade })));
      index.source = pagina();
      for (const unidade of unidades) {
        this.emitFile({ type: "asset", fileName: `unidades/${unidade.slug}/index.html`, source: pagina(unidade) });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), paginasDasUnidades()],
});
