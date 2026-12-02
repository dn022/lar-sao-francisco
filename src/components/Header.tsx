import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Phone, Trees, X } from "lucide-react";

type NavItem = { id: string; label: string };
const NAV: NavItem[] = [
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "estrutura", label: "Estrutura" },
  { id: "atividades", label: "Atividades" },
  { id: "unidades", label: "Unidades" },
  { id: "contato", label: "Contato" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
      <header
        style={{
          position: "sticky", top: 0, zIndex: 50,
          background: scrolled ? "rgba(251,249,243,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(38,56,44,0.08)" : "1px solid transparent",
          transition: "all .3s ease",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link to="/#topo" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--forest)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Trees size={20} color="#F4EFE2" />
            </div>
            <div>
              <div className="display" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--forest)", lineHeight: 1.1 }}>Lar São Francisco de Assis</div>
              <div style={{ fontSize: "0.68rem", color: "var(--ink-soft)", letterSpacing: "0.04em" }}>Santo Amaro da Imperatriz · SC</div>
            </div>
          </Link>

          <nav style={{ display: "flex", gap: "2rem" }} className="desktop-nav">
            {NAV.map((n) => (
              <Link key={n.id} to={`/#${n.id}`} className="nav-link">{n.label}</Link>
            ))}
          </nav>

          <a href="tel:+554832456011" className="btn btn-primary desktop-nav" style={{ padding: "0.6rem 1.1rem" }}>
            <Phone size={16} /> (48) 3245-6011
          </a>

          <button
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-nav"
            style={{ background: "none", border: "none", color: "var(--forest)", display: "none" }}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Menu principal" className="mobile-nav" style={{ background: "var(--cream)", borderTop: "1px solid rgba(38,56,44,0.08)", padding: "1rem 1.5rem", flexDirection: "column", gap: "0.9rem" }}>
            {NAV.map((n) => (
              <Link key={n.id} to={`/#${n.id}`} onClick={() => setMenuOpen(false)} className="nav-link">{n.label}</Link>
            ))}
            <a href="tel:+554832456011" className="btn btn-primary" style={{ justifyContent: "center" }}>
              <Phone size={16} /> (48) 3245-6011
            </a>
          </nav>
        )}

      </header>
  );
}
