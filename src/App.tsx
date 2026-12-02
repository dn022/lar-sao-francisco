import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import RouteHead from "./components/RouteHead";
import { getLarBySlug } from "./data/lares";
import { matchPath, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import LarPage from "./pages/LarPage";

import UnidadeDialog, { type Escolha } from "./components/UnidadeDialog";

function RedirecionarLar() {
  const { slug } = useParams();
  const { search, hash } = useLocation();
  const lar = getLarBySlug(slug);

  return <Navigate to={lar ? { pathname: `/lares/${lar.slug}`, search, hash } : "/"} replace />;
}

export default function App() {
  const location = useLocation();

  const match = matchPath("/lares/:slug", location.pathname);
  const unidade = getLarBySlug(match?.params.slug);
  const navigate = useNavigate();
  const [escolha, setEscolha] = useState<Escolha | null>(null);

  useLayoutEffect(() => {
    setEscolha(null);
    const anchor = location.pathname === "/" && location.hash === "#unidades" ? "lares" : location.hash.slice(1);
    const target = document.getElementById(anchor);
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
        <Route path="/unidades/:slug" element={<RedirecionarLar />} />
        <Route path="/lares/:slug" element={<LarPage abrirEscolha={setEscolha} />} />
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
