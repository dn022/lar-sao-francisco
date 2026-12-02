import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import RouteHead from "./components/RouteHead";
import { unidades } from "./data/unidades";
import { matchPath, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import UnidadePage from "./pages/UnidadePage";

import UnidadeDialog, { type Escolha } from "./components/UnidadeDialog";

export default function App() {
  const location = useLocation();

  const match = matchPath("/unidades/:slug", location.pathname);
  const unidade = unidades.find((item) => item.slug === match?.params.slug);
  const navigate = useNavigate();
  const [escolha, setEscolha] = useState<Escolha | null>(null);

  useLayoutEffect(() => {
    setEscolha(null);
    const target = document.getElementById(location.hash.slice(1));
    if (location.hash === "#contato" && new URLSearchParams(location.search).has("unidade")) {
      const field = document.getElementById("unidade");
      if (field) {
        field.focus({ preventScroll: true });
        field.scrollIntoView({ block: "center" });
        return;
      }
    }
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="lsf-root">
      {createPortal(<RouteHead unidade={unidade} />, document.head)}
      <Header key={location.key} />
      <Routes>
        <Route path="/" element={<HomePage abrirEscolha={setEscolha} />} />
        <Route path="/unidades/:slug" element={<UnidadePage abrirEscolha={setEscolha} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      {escolha && (
        <UnidadeDialog escolha={escolha} onClose={() => setEscolha(null)}
          onConfirm={(unidade) => {
            setEscolha(null);
            navigate({ pathname: "/", search: "?" + new URLSearchParams({ unidade: unidade.slug }), hash: "#contato" });
          }} />
      )}
    </div>
  );
}
