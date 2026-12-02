import { useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import UnidadePage from "./pages/UnidadePage";

export default function App() {
  const location = useLocation();

  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="lsf-root">
      <Header key={location.key} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/unidades/:slug" element={<UnidadePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
