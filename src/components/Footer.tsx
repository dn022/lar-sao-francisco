import { localSaoFrancisco } from "../data/instituicao";

export default function Footer() {
  return (
    <footer style={{ background: "var(--forest-2)", color: "rgba(251,249,243,0.7)", padding: "2.2rem 1.5rem", textAlign: "center", fontSize: "0.85rem" }}>
      <p className="display" style={{ color: "var(--cream)", fontSize: "1.1rem", marginBottom: "0.4rem" }}>Lar São Francisco de Assis</p>
      <p>{localSaoFrancisco.endereco} — {localSaoFrancisco.bairro}, {localSaoFrancisco.cidade} — SC</p>
      <p style={{ marginTop: "0.6rem" }}>© {new Date().getFullYear()} Lar São Francisco de Assis · Humanização, respeito e solidariedade na arte de cuidar.</p>
    </footer>
  );
}
